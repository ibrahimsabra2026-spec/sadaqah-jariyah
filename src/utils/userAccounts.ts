import {dispatchStorageSync} from '../hooks/useLocalStorage';

const ACCOUNTS_KEY = 'sadaqah_accounts_v1';
const ACTIVE_ACCOUNT_ID_KEY = 'sadaqah_active_account_id';
const GUEST_SNAPSHOT_KEY = 'sadaqah_guest_snapshot_v1';

export const USER_PROGRESS_KEYS = [
  'sakina_adhkar_progress',
  'sakina_today_tasbih',
  'sakina_daily_history',
  'sakina_daily_goal',
  'sakina_tasbih_count',
  'sakina_tasbih_target',
  'sakina_tasbih_cycles',
  'sakina_lifetime_tasbih',
  'sakina_tasbih_preset',
  'sakina_custom_phrases',
  'sakina_tasbih_bead_theme',
  'sakina_tasbih_style',
  'sakina_tasbih_auto_advance',
  'sakina_last_surah',
  'sakina_quran_page',
  'sakina_quran_ribbon',
  'sakina_quran_reciter',
  'sakina_hadith_bookmarks',
  'sakina_dua_bookmarks',
  'sakina_kids_completed',
  'sakina_umrah_steps_done',
  'sakina_quiz_best_scores',
  'sakina_daily_habits_checked',
] as const;

export interface LocalUserAccount {
  id: string;
  name: string;
  normalizedName: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
  lastSyncedAt: string;
  snapshot: Record<string, string>;
}

export interface PublicAccountProfile {
  id: string;
  name: string;
  createdAt: string;
  lastSyncedAt: string;
}

function readAccounts(): LocalUserAccount[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as LocalUserAccount[]) : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: LocalUserAccount[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore quota errors
  }
}

function generateSalt(): string {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint8Array(12);
    window.crypto.getRandomValues(arr);
    return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now().toString(16)}_${Math.random().toString(16).slice(2)}`;
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const input = `${salt}:${password}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    try {
      const encoded = new TextEncoder().encode(input);
      const buf = await window.crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(buf), (b) =>
        b.toString(16).padStart(2, '0')
      ).join('');
    } catch {
      // Fallback below
    }
  }
  // Deterministic fallback hash when Web Crypto subtle is unavailable on insecure origins
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b);
  }
  return `fb_${(h1 >>> 0).toString(16)}_${(h2 >>> 0).toString(16)}`;
}

export function captureCurrentProgressSnapshot(): Record<string, string> {
  const snap: Record<string, string> = {};
  if (typeof window === 'undefined') return snap;
  for (const key of USER_PROGRESS_KEYS) {
    const val = window.localStorage.getItem(key);
    if (val !== null) {
      snap[key] = val;
    }
  }
  return snap;
}

function applyProgressSnapshot(snap: Record<string, string>) {
  if (typeof window === 'undefined') return;
  for (const key of USER_PROGRESS_KEYS) {
    if (Object.prototype.hasOwnProperty.call(snap, key)) {
      window.localStorage.setItem(key, snap[key]);
    } else {
      window.localStorage.removeItem(key);
    }
  }
  dispatchStorageSync();
}

export function getActiveAccountProfile(): PublicAccountProfile | null {
  if (typeof window === 'undefined') return null;
  const activeId = window.localStorage.getItem(ACTIVE_ACCOUNT_ID_KEY);
  if (!activeId) return null;
  const acc = readAccounts().find((a) => a.id === activeId);
  if (!acc) return null;
  return {
    id: acc.id,
    name: acc.name,
    createdAt: acc.createdAt,
    lastSyncedAt: acc.lastSyncedAt,
  };
}

export function listSavedAccountProfiles(): PublicAccountProfile[] {
  return readAccounts().map((a) => ({
    id: a.id,
    name: a.name,
    createdAt: a.createdAt,
    lastSyncedAt: a.lastSyncedAt,
  }));
}

export function syncActiveAccountSnapshot(): PublicAccountProfile | null {
  if (typeof window === 'undefined') return null;
  const activeId = window.localStorage.getItem(ACTIVE_ACCOUNT_ID_KEY);
  if (!activeId) return null;
  const accounts = readAccounts();
  const idx = accounts.findIndex((a) => a.id === activeId);
  if (idx === -1) return null;

  const nowIso = new Date().toISOString();
  accounts[idx] = {
    ...accounts[idx],
    lastSyncedAt: nowIso,
    snapshot: captureCurrentProgressSnapshot(),
  };
  writeAccounts(accounts);
  return {
    id: accounts[idx].id,
    name: accounts[idx].name,
    createdAt: accounts[idx].createdAt,
    lastSyncedAt: nowIso,
  };
}

export async function createLocalAccount(params: {
  name: string;
  password: string;
  carryGuestProgress: boolean;
}): Promise<{
  ok: true;
  profile: PublicAccountProfile;
} | {
  ok: false;
  errorCode: 'EMPTY_FIELDS' | 'SHORT_PASSWORD' | 'DUPLICATE_NAME';
}> {
  const cleanName = params.name.trim();
  const normalizedName = cleanName.toLowerCase();
  if (!cleanName || !params.password) {
    return {ok: false, errorCode: 'EMPTY_FIELDS'};
  }
  if (params.password.length < 4) {
    return {ok: false, errorCode: 'SHORT_PASSWORD'};
  }

  const accounts = readAccounts();
  if (accounts.some((a) => a.normalizedName === normalizedName)) {
    return {ok: false, errorCode: 'DUPLICATE_NAME'};
  }

  // Save current session before switching
  const currentActiveId = window.localStorage.getItem(ACTIVE_ACCOUNT_ID_KEY);
  if (currentActiveId) {
    syncActiveAccountSnapshot();
  } else {
    window.localStorage.setItem(
      GUEST_SNAPSHOT_KEY,
      JSON.stringify(captureCurrentProgressSnapshot())
    );
  }

  const salt = generateSalt();
  const passwordHash = await hashPassword(params.password, salt);
  const nowIso = new Date().toISOString();
  const initialSnapshot = params.carryGuestProgress
    ? captureCurrentProgressSnapshot()
    : {};

  const newAccount: LocalUserAccount = {
    id: `acc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    normalizedName,
    salt,
    passwordHash,
    createdAt: nowIso,
    lastSyncedAt: nowIso,
    snapshot: initialSnapshot,
  };

  const updatedAccounts = [...accounts, newAccount];
  writeAccounts(updatedAccounts);
  window.localStorage.setItem(ACTIVE_ACCOUNT_ID_KEY, newAccount.id);
  applyProgressSnapshot(initialSnapshot);

  return {
    ok: true,
    profile: {
      id: newAccount.id,
      name: newAccount.name,
      createdAt: newAccount.createdAt,
      lastSyncedAt: newAccount.lastSyncedAt,
    },
  };
}

export async function loginLocalAccount(params: {
  name: string;
  password: string;
}): Promise<{
  ok: true;
  profile: PublicAccountProfile;
} | {
  ok: false;
  errorCode: 'EMPTY_FIELDS' | 'NOT_FOUND' | 'WRONG_PASSWORD';
}> {
  const cleanName = params.name.trim();
  const normalizedName = cleanName.toLowerCase();
  if (!cleanName || !params.password) {
    return {ok: false, errorCode: 'EMPTY_FIELDS'};
  }

  const accounts = readAccounts();
  const target = accounts.find((a) => a.normalizedName === normalizedName);
  if (!target) {
    return {ok: false, errorCode: 'NOT_FOUND'};
  }

  const candidateHash = await hashPassword(params.password, target.salt);
  if (candidateHash !== target.passwordHash) {
    return {ok: false, errorCode: 'WRONG_PASSWORD'};
  }

  // Save current active account or guest progress before loading target snapshot
  const currentActiveId = window.localStorage.getItem(ACTIVE_ACCOUNT_ID_KEY);
  if (currentActiveId && currentActiveId !== target.id) {
    syncActiveAccountSnapshot();
  } else if (!currentActiveId) {
    window.localStorage.setItem(
      GUEST_SNAPSHOT_KEY,
      JSON.stringify(captureCurrentProgressSnapshot())
    );
  }

  window.localStorage.setItem(ACTIVE_ACCOUNT_ID_KEY, target.id);
  applyProgressSnapshot(target.snapshot);

  return {
    ok: true,
    profile: {
      id: target.id,
      name: target.name,
      createdAt: target.createdAt,
      lastSyncedAt: target.lastSyncedAt,
    },
  };
}

export function logoutLocalAccount(): void {
  if (typeof window === 'undefined') return;
  syncActiveAccountSnapshot();
  window.localStorage.removeItem(ACTIVE_ACCOUNT_ID_KEY);

  let guestSnap: Record<string, string> = {};
  try {
    const rawGuest = window.localStorage.getItem(GUEST_SNAPSHOT_KEY);
    if (rawGuest) {
      guestSnap = JSON.parse(rawGuest) as Record<string, string>;
    }
  } catch {
    guestSnap = {};
  }
  applyProgressSnapshot(guestSnap);
}
