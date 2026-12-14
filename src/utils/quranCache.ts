const DB_NAME = 'sakina_quran_db';
const DB_VERSION = 2;
const SURAH_STORE_NAME = 'surahs';
const PAGE_STORE_NAME = 'mushaf_pages';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(SURAH_STORE_NAME)) {
        db.createObjectStore(SURAH_STORE_NAME, {keyPath: 'number'});
      }
      if (!db.objectStoreNames.contains(PAGE_STORE_NAME)) {
        db.createObjectStore(PAGE_STORE_NAME, {keyPath: 'pageNumber'});
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function getCachedSurah<T>(surahNumber: number): Promise<T | null> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(SURAH_STORE_NAME, 'readonly');
      const store = tx.objectStore(SURAH_STORE_NAME);
      const req = store.get(surahNumber);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(`sakina_surah_${surahNumber}`);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
}

export async function setCachedSurah<T extends {number: number}>(
  surah: T
): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(SURAH_STORE_NAME, 'readwrite');
      const store = tx.objectStore(SURAH_STORE_NAME);
      const req = store.put(surah);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      localStorage.setItem(
        `sakina_surah_${surah.number}`,
        JSON.stringify(surah)
      );
    } catch {
      // Ignore quota exceeded
    }
  }
}

export async function getCachedSurahNumbers(): Promise<number[]> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(SURAH_STORE_NAME, 'readonly');
      const store = tx.objectStore(SURAH_STORE_NAME);
      const req = store.getAllKeys();
      req.onsuccess = () =>
        resolve((req.result as number[]).map((k) => Number(k)));
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function getCachedMushafPage<T>(
  pageNumber: number
): Promise<T | null> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(PAGE_STORE_NAME, 'readonly');
      const store = tx.objectStore(PAGE_STORE_NAME);
      const req = store.get(pageNumber);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(`sakina_mushaf_page_${pageNumber}`);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
}

export async function setCachedMushafPage<T extends {pageNumber: number}>(
  pageData: T
): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(PAGE_STORE_NAME, 'readwrite');
      const store = tx.objectStore(PAGE_STORE_NAME);
      const req = store.put(pageData);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      localStorage.setItem(
        `sakina_mushaf_page_${pageData.pageNumber}`,
        JSON.stringify(pageData)
      );
    } catch {
      // Ignore quota exceeded
    }
  }
}

export async function getCachedMushafPageNumbers(): Promise<number[]> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(PAGE_STORE_NAME, 'readonly');
      const store = tx.objectStore(PAGE_STORE_NAME);
      const req = store.getAllKeys();
      req.onsuccess = () =>
        resolve((req.result as number[]).map((k) => Number(k)));
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}
