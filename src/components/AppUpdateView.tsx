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
            const installingWorker = reg.installing;
            await new Promise<void>((resolve) => {
              const timeoutId = window.setTimeout(resolve, 2500);
              installingWorker.addEventListener('statechange', () => {
                if (
                  installingWorker.state === 'installed' ||
                  installingWorker.state === 'activated' ||
                  installingWorker.state === 'redundant'
                ) {
                  window.clearTimeout(timeoutId);
                  resolve();
                }
              });
            });
            const waitingAfterInstall = reg.waiting as ServiceWorker | null;
            if (waitingAfterInstall) {
              waitingAfterInstall.postMessage({type: 'SKIP_WAITING'});
            }
          }
        }
      }
    } catch {
      // Service worker check gracefully ignored in unsupported contexts
    }

    setPhase('refreshing-assets');
    setProgress(86);

    try {
      if ('caches' in window) {
        const cacheKeys = await window.caches.keys();
        const workboxAppCaches = cacheKeys.filter(
          (name) =>
            name.includes('workbox-precache') || name.includes('vite-pwa')
        );
        await fetch(`/?refresh=${Date.now()}`, {cache: 'reload'}).catch(
          () => {}
        );
        if (workboxAppCaches.length > 0 && foundNewServiceWorker) {
          setNeedsReload(true);
        }
      }
    } catch {
      // Ignore CacheStorage errors
    }

    await new Promise((r) => window.setTimeout(r, 350));

    setProgress(100);
    setLastCheckedAt(
      new Intl.DateTimeFormat(langMeta.locale, {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
      }).format(new Date())
    );

    const hasRemoteUpgrade = Boolean(
      versionData &&
        ((typeof versionData.versionCode === 'number' &&
          versionData.versionCode > currentVersionCode) ||
          (versionData.versionName &&
            versionData.versionName.trim() !== currentVersionName.trim()))
    );

    if (foundNewServiceWorker || hasRemoteUpgrade) {
      setPhase('completed');
      setNeedsReload(foundNewServiceWorker);
      setStatusDetail(
        hasRemoteUpgrade && versionData?.versionName
          ? `${t.update.updatedDetail} (${versionData.versionName})`
          : t.update.updatedDetail
      );
    } else {
      setPhase('uptodate');
      setStatusDetail(t.update.uptodateDetail);
    }
  };

  return (
    <section className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1B5E4B]/12 text-[#1B5E4B] dark:bg-[#4DB696]/15 dark:text-[#4DB696]">
              <RefreshCw
                className={`h-6 w-6 ${isRunning ? 'animate-spin' : ''}`}
              />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#262928] sm:text-xl dark:text-[#E4E2DC]">
                {t.update.title}
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                {t.update.subtitle}
              </p>
            </div>
          </div>

          <span className="text-xs font-medium text-[#5D6B64] dark:text-[#98A8A0]">
            {isOnline ? t.update.online : t.update.offline}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-3.5 py-2.5 dark:border-[#27312E] dark:bg-[#161C1A]">
            <div className="flex items-center gap-1.5 text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
              <Tag className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'الإصدار الحالي' : 'Current Version'}</span>
            </div>
            <p className="font-tabular mt-1 text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
              {currentVersionName}
              {typeof currentVersionCode === 'number'
                ? ` (${currentVersionCode})`
                : ''}
            </p>
          </div>

          <div className="rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-3.5 py-2.5 dark:border-[#27312E] dark:bg-[#161C1A]">
            <div className="flex items-center gap-1.5 text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
              <Tag className="h-3.5 w-3.5 text-[#1B5E4B] dark:text-[#4DB696]" />
              <span>{lang === 'ar' ? 'أحدث إصدار متاح' : 'Latest Version'}</span>
            </div>
            <p className="font-tabular mt-1 text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
              {remoteVersion?.versionName || currentVersionName}
              {typeof remoteVersion?.versionCode === 'number'
                ? ` (${remoteVersion.versionCode})`
                : ''}
            </p>
          </div>
        </div>

        {resolvedNotes && (
          <p className="mt-3 rounded-xl border border-[#E2DED4] bg-[#F6F5F0]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[#424E48] dark:border-[#27312E] dark:bg-[#161C1A]/80 dark:text-[#C5D1CB]">
            {resolvedNotes}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={isRunning}
            onClick={runInstantUpdate}
            className="touch-tap-fast flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#1B5E4B] px-6 text-sm font-bold text-white transition-opacity disabled:opacity-70 sm:flex-none dark:bg-[#4DB696] dark:text-[#121615]"
          >
            {isRunning ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            <span>{isRunning ? t.update.updatingBtn : t.update.updateBtn}</span>
          </button>

          {hasNewerApkVersion && (
            <button
              type="button"
              onClick={() => triggerApkDownload(resolvedApkUrl)}
              className="touch-tap-fast flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#7A5920] px-5 text-xs font-bold text-white dark:bg-[#D4AF6A] dark:text-[#121615]"
            >
              <Download className="h-4 w-4" />
              <span>
                {lang === 'ar' ? 'تحميل APK الجديد' : 'Download New APK'}
              </span>
            </button>
          )}

          {needsReload && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="touch-tap-fast flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#1B5E4B] bg-[#E4ECE7] px-5 text-xs font-bold text-[#1B5E4B] dark:border-[#4DB696] dark:bg-[#222E2A] dark:text-[#4DB696]"
            >
              <span>{t.update.reloadBtn}</span>
            </button>
          )}
        </div>

        {phase !== 'idle' && (
          <div className="mt-5 space-y-4 border-t border-[#E2DED4] pt-4 dark:border-[#27312E]">
            {phase !== 'offline' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#424E48] dark:text-[#C5D1CB]">
                  <span>
                    {isRunning
                      ? t.update.checkingProgress
                      : t.update.doneProgress}
                  </span>
                  <span className="font-tabular">{progress}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#DFDBD0] dark:bg-[#121615]">
                  <div
                    className="h-full rounded-full bg-[#1B5E4B] transition-[width] duration-300 dark:bg-[#4DB696]"
                    style={{width: `${progress}%`}}
                  />
                </div>
              </div>
            )}

            <ul className="space-y-2">
              {steps.map((step) => (
                <li
                  key={step.id}
                  className="flex items-center gap-2.5 text-xs text-[#262928] dark:text-[#E4E2DC]"
                >
                  {step.status === 'done' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1B5E4B] dark:text-[#4DB696]" />
                  ) : step.status === 'active' ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#B8924A]" />
                  ) : (
                    <span className="h-4 w-4 shrink-0 rounded-full border border-[#B8B3A6] dark:border-[#394541]" />
                  )}
                  <span
                    className={
                      step.status === 'pending'
                        ? 'text-[#78857E]'
                        : 'font-medium'
                    }
                  >
                    {step.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {(phase === 'completed' || phase === 'uptodate') && (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#1B5E4B]/35 bg-[#E4ECE7] p-4 dark:border-[#4DB696]/35 dark:bg-[#222E2A]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E4B] dark:text-[#4DB696]" />
            <div>
              <p className="text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {t.update.successTitle}
              </p>
              {statusDetail && (
                <p className="mt-1 text-xs leading-relaxed text-[#35403B] dark:text-[#C5D1CB]">
                  {statusDetail}
                </p>
              )}
              {lastCheckedAt && (
                <p className="mt-1 text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
                  {t.update.lastChecked}{' '}
                  <span className="font-tabular">{lastCheckedAt}</span>
                </p>
              )}
            </div>
          </div>
        )}

        {phase === 'offline' && (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#B8924A]/45 bg-[#FFF9ED] p-4 dark:border-[#B8924A]/35 dark:bg-[#241C0E]">
            <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6A2B] dark:text-[#D4AF6A]" />
            <div>
              <p className="text-sm font-bold text-[#7A5616] dark:text-[#D4AF6A]">
                {t.update.offlineTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4924] dark:text-[#C5B38D]">
                {statusDetail}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-[#1B5E4B] dark:text-[#4DB696]" />
          <h2 className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
            {t.update.protectedTitle}
          </h2>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] p-3.5 dark:border-[#27312E] dark:bg-[#161C1A]">
            <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
              {t.update.tasbihTodayTotal}
            </p>
            <p className="font-tabular mt-1 text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
              {todayTasbih.toLocaleString()} / {lifetimeTasbih.toLocaleString()}
            </p>
          </div>

          <div className="rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] p-3.5 dark:border-[#27312E] dark:bg-[#161C1A]">
            <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
              {t.update.quranRibbon}
            </p>
            <p className="mt-1 truncate text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
              {savedSummary.ribbonLabel}
            </p>
          </div>

          <div className="col-span-2 rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] p-3.5 sm:col-span-1 dark:border-[#27312E] dark:bg-[#161C1A]">
            <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
              {t.update.savedQuizzes}
            </p>
            <p className="font-tabular mt-1 text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
              {savedSummary.quizCount}
            </p>
          </div>
        </div>
      </div>

      <p className="pt-1 text-center text-xs font-semibold text-[#7A5920] dark:text-[#D4AF6A]">
        {t.appSubtitle}
      </p>
    </section>
  );
};
