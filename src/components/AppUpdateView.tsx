import React, {useEffect, useMemo, useState} from 'react';
import {
  CheckCircle2,
  Download,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Tag,
  WifiOff,
} from 'lucide-react';
import {AppLanguage, getLanguageMeta, getUiCopy} from '../data/i18n';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import {syncActiveAccountSnapshot} from '../utils/userAccounts';

interface AppUpdateViewProps {
  lang: AppLanguage;
  lifetimeTasbih: number;
  todayTasbih: number;
  currentVersionCode?: number;
  currentVersionName?: string;
}

interface RemoteVersionInfo {
  versionCode?: number;
  versionName?: string;
  apkUrl?: string;
  notes?: string;
  releaseNotes?: string;
}

type UpdatePhase =
  | 'idle'
  | 'checking'
  | 'updating-sw'
  | 'refreshing-assets'
  | 'completed'
  | 'uptodate'
  | 'offline';

interface StepLog {
  id: string;
  label: string;
  status: 'pending' | 'active' | 'done';
}

const DEFAULT_APK_URL =
  'https://github.com/ibrahimsabra2026-spec/sadaqah-jariyah/releases/latest/download/app-release.apk';

export const AppUpdateView: React.FC<AppUpdateViewProps> = ({
  lang,
  lifetimeTasbih,
  todayTasbih,
  currentVersionCode = 90,
  currentVersionName = 'v90',
}) => {
  const t = getUiCopy(lang);
  const langMeta = getLanguageMeta(lang);
  const isOnline = useOnlineStatus();

  const [phase, setPhase] = useState<UpdatePhase>('idle');
  const [progress, setProgress] = useState(0);
  const [lastCheckedAt, setLastCheckedAt] = useState<string | null>(null);
  const [needsReload, setNeedsReload] = useState(false);
  const [statusDetail, setStatusDetail] = useState<string | null>(null);
  const [remoteVersion, setRemoteVersion] = useState<RemoteVersionInfo | null>(
    null
  );

  const savedSummary = useMemo(() => {
    let ribbonLabel = t.update.notSet;
    let quizCount = 0;
    try {
      const rRaw = window.localStorage.getItem('sakina_quran_ribbon');
      if (rRaw) {
        const parsed = JSON.parse(rRaw) as {
          surahNameAr?: string;
          surahNameEn?: string;
          pageNumber?: number;
        };
        const sName =
          lang === 'ar'
            ? parsed.surahNameAr
            : parsed.surahNameEn || parsed.surahNameAr;
        if (sName) {
          ribbonLabel = `${sName} · ${t.update.pageLabel} ${
            parsed.pageNumber ?? ''
          }`;
        }
      }
      const qRaw = window.localStorage.getItem('sakina_quiz_best_scores');
      if (qRaw) {
        quizCount = Object.keys(
          JSON.parse(qRaw) as Record<string, unknown>
        ).length;
      }
    } catch {
      // Ignore parse errors
    }
    return {ribbonLabel, quizCount};
  }, [lang, t.update.notSet, t.update.pageLabel]);

  const fetchRemoteVersion = async (): Promise<RemoteVersionInfo | null> => {
    try {
      const res = await fetch(`/version.json?ts=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!res.ok) return null;
      const data = (await res.json()) as RemoteVersionInfo;
      setRemoteVersion(data);
      return data;
    } catch {
      return null;
    }
  };

  useEffect(() => {
    void fetchRemoteVersion();
  }, []);

  const hasNewerApkVersion = useMemo(() => {
    if (!remoteVersion) return false;
    if (
      typeof remoteVersion.versionCode === 'number' &&
      remoteVersion.versionCode > currentVersionCode
    ) {
      return true;
    }
    if (
      remoteVersion.versionName &&
      remoteVersion.versionName.trim() !== currentVersionName.trim()
    ) {
      return true;
    }
    return false;
  }, [remoteVersion, currentVersionCode, currentVersionName]);

  const resolvedApkUrl = remoteVersion?.apkUrl?.trim() || DEFAULT_APK_URL;
  const resolvedNotes = remoteVersion?.notes || remoteVersion?.releaseNotes;

  const steps: StepLog[] = [
    {
      id: 'snapshot',
      label: t.update.steps[0],
      status:
        phase === 'idle'
          ? 'pending'
          : phase === 'checking'
            ? 'active'
            : 'done',
    },
    {
      id: 'sw',
      label: t.update.steps[1],
      status:
        phase === 'idle' || phase === 'checking'
          ? 'pending'
          : phase === 'updating-sw'
            ? 'active'
            : phase === 'offline'
              ? 'pending'
              : 'done',
    },
    {
      id: 'cache',
      label: t.update.steps[2],
      status:
        phase === 'completed' || phase === 'uptodate'
          ? 'done'
          : phase === 'refreshing-assets'
            ? 'active'
            : 'pending',
    },
  ];

  const isRunning =
    phase === 'checking' ||
    phase === 'updating-sw' ||
    phase === 'refreshing-assets';

  const triggerApkDownload = (url: string) => {
    syncActiveAccountSnapshot();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const runInstantUpdate = async () => {
    if (isRunning) return;

    // Always protect & sync active account snapshot first
    syncActiveAccountSnapshot();

    if (!navigator.onLine) {
      setPhase('offline');
      setProgress(0);
      setStatusDetail(t.update.offlineDetail);
      return;
    }

    setNeedsReload(false);
    setStatusDetail(null);
    setPhase('checking');
    setProgress(25);

    const versionData = await fetchRemoteVersion();
    await new Promise((r) => window.setTimeout(r, 350));

    setPhase('updating-sw');
    setProgress(58);

    let foundNewServiceWorker = false;
    let liveManifestOk = Boolean(versionData);

    try {
      const manifestRes = await fetch(`/manifest.json?ts=${Date.now()}`, {
        cache: 'no-store',
      });
      liveManifestOk = liveManifestOk || manifestRes.ok;
    } catch {
      try {
        const rootRes = await fetch(`/?ts=${Date.now()}`, {cache: 'no-store'});
        liveManifestOk = liveManifestOk || rootRes.ok;
      } catch {
        liveManifestOk = liveManifestOk || false;
      }
    }

    if (!liveManifestOk && !navigator.onLine) {
      setPhase('offline');
      setProgress(0);
      setStatusDetail(t.update.offlineDetail);
      return;
    }

    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          await reg.update();
          if (reg.waiting) {
            foundNewServiceWorker = true;
            reg.waiting.postMessage({type: 'SKIP_WAITING'});
          } else if (reg.installing) {
            foundNewServiceWorker = true;

          
