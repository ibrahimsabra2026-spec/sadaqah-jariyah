import React, {useState} from 'react';
import {Download, Share, Smartphone, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import {AppLanguage, getUiCopy} from '../data/i18n';

interface PWAInstallButtonProps {
  lang: AppLanguage;
  variant?: 'header' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  lang,
  variant = 'header',
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const t = getUiCopy(lang);

  if (isInstalled) {
    if (variant === 'card') {
      return (
        <div className="flex items-center gap-3 rounded-xl border border-[#1B5E4B]/25 bg-[#1B5E4B]/8 px-4 py-3 text-sm font-medium text-[#1B5E4B] dark:border-[#4DB696]/30 dark:bg-[#4DB696]/10 dark:text-[#4DB696]">
          <Smartphone className="h-5 w-5 shrink-0" />
          <span>{t.settings.pwaInstalled}</span>
        </div>
      );
    }
    return null;
  }

  // Chromium / Android / Desktop direct install prompt
  if (isInstallable) {
    if (variant === 'card') {
      return (
        <button
          type="button"
          onClick={install}
          className="touch-tap-fast flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#1B5E4B] px-5 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] hover:bg-[#154B3B] dark:bg-[#4DB696] dark:text-[#121615] dark:hover:bg-[#249E7A]"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">{t.settings.installNow}</span>
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={install}
        className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-4 py-2 text-xs font-semibold text-white transition-transform active:scale-[0.97] hover:bg-[#154B3B] dark:bg-[#4DB696] dark:text-[#121615]"
      >
        <Download className="h-4 w-4 shrink-0" />
        <span className="whitespace-nowrap">{t.installBtn}</span>
      </button>
    );
  }

  // iOS Safari fallback guide (WebKit does not emit beforeinstallprompt)
  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={
            variant === 'card'
              ? 'touch-tap-fast flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#1B5E4B] px-5 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] dark:bg-[#4DB696] dark:text-[#121615]'
              : 'touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4DCD7] bg-[#EFECE4] px-3.5 py-2 text-xs font-semibold text-[#262928] transition-colors hover:bg-[#EEF2EF] dark:border-[#2D3935] dark:bg-[#1B2220] dark:text-[#E4E2DC]'
          }
        >
          <Share className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">{t.installBtn}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 pb-safe sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-t-3xl border border-[#DFDBD0] bg-[#EFECE4] p-6 shadow-xl sm:rounded-2xl dark:border-[#27312E] dark:bg-[#1B2220]">
              <div className="flex items-center justify-between gap-4">
                <h3
                  id="ios-install-title"
                  className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]"
                >
                  {t.settings.iosGuideTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t.close}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#5D6B64] hover:bg-[#EAE6DC] dark:text-[#98A8A0] dark:hover:bg-[#1C2A25]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
                <li className="flex items-start gap-2.5">
                  <span className="font-tabular font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                    1.
                  </span>
                  <span>{t.settings.iosStep1}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-tabular font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                    2.
                  </span>
                  <span>{t.settings.iosStep2}</span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#1B5E4B] text-sm font-semibold text-white dark:bg-[#4DB696] dark:text-[#121615]"
              >
                {t.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // In Settings card on browsers before beforeinstallprompt fires (e.g. desktop Safari/Firefox or preview iframe)
  if (variant === 'card') {
    return (
      <p className="rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-4 py-3 text-xs leading-relaxed text-[#526059] dark:border-[#27312E] dark:bg-[#121615] dark:text-[#98A8A0]">
        {t.settings.androidFallback}
      </p>
    );
  }

  return null;
};

interface OfflineIndicatorProps {
  lang: AppLanguage;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({lang}) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 rounded-xl border border-[#B8924A]/30 bg-[#FFF9ED] px-4 py-2 text-xs font-medium text-[#7A5616] shadow-sm whitespace-nowrap dark:border-[#B8924A]/30 dark:bg-[#241C0E] dark:text-[#B8924A]"
    >
      {getUiCopy(lang).offline}
    </div>
  );
};
