import React, {useState} from 'react';
import {
  Check,
  Globe,
  Moon,
  Sun,
  Smartphone,
  Volume2,
  Vibrate,
  Trash2,
  UserCircle2,
} from 'lucide-react';
import {
  AppLanguage,
  getUiCopy,
  isRtlLanguage,
  SUPPORTED_LANGUAGES,
} from '../data/i18n';
import {PWAInstallButton} from './PWAInstallButton';

interface SettingsViewProps {
  lang: AppLanguage;
  theme: 'light' | 'dark';
  fontSize: 'sm' | 'md' | 'lg';
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  onChangeLang: (lang: AppLanguage) => void;
  onChangeTheme: (theme: 'light' | 'dark') => void;
  onChangeFontSize: (size: 'sm' | 'md' | 'lg') => void;
  onToggleHaptics: () => void;
  onToggleSound: () => void;
  onClearAllData: () => void;
  activeAccountName?: string | null;
  onOpenAccount?: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  lang,
  theme,
  fontSize,
  hapticsEnabled,
  soundEnabled,
  onChangeLang,
  onChangeTheme,
  onChangeFontSize,
  onToggleHaptics,
  onToggleSound,
  onClearAllData,
  activeAccountName,
  onOpenAccount,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);
  const t = getUiCopy(lang);
  const isRtl = isRtlLanguage(lang);

  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-start">
      {/* PWA & Account Cards Column */}
      <div className="space-y-4">
        {onOpenAccount && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1B5E4B]/25 bg-[#EFECE4] p-5 dark:border-[#4DB696]/25 dark:bg-[#1B2220]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5EAE4] text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]">
                <UserCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                  {activeAccountName
                    ? `${t.account.activePrefix} ${activeAccountName}`
                    : t.tabs.account}
                </h2>
                <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                  {t.account.carryProgress}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenAccount}
              className="touch-tap-fast min-h-[44px] rounded-xl bg-[#1B5E4B] px-4 text-xs font-semibold text-white dark:bg-[#4DB696] dark:text-[#121615]"
            >
              {activeAccountName ? t.tabs.account : t.account.signInTab}
            </button>
          </div>
        )}

        {/* PWA Home Screen Installation Card */}
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1B5E4B]/10 text-[#1B5E4B] dark:bg-[#4DB696]/15 dark:text-[#4DB696]">
              <Smartphone className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                {t.settings.pwaTitle}
              </h2>
              <p className="text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                {t.settings.pwaReadyDesc}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <PWAInstallButton lang={lang} variant="card" />
          </div>

          <p className="mt-4 border-t border-[#E2DED4] pt-3.5 text-xs leading-relaxed text-[#5D6B64] dark:border-[#27312E] dark:text-[#98A8A0]">
            {t.settings.capacitorNote}
          </p>
          <p className="mt-2 text-xs font-medium text-[#1B5E4B] dark:text-[#4DB696]">
            {t.appName} · {t.appSubtitle}
          </p>
        </div>
      </div>

      {/* Display, Language & Touch Feedback */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
          <h3 className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
            {t.settings.appearance}
          </h3>

          {/* 12-Language Selector Grid */}
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-[#424E48] dark:text-[#C5D1CB]">
                <Globe className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
                <span>{t.settings.language}</span>
              </span>
            </div>
            <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
              {t.settings.languageDesc}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SUPPORTED_LANGUAGES.map((opt) => {
                const selected = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onChangeLang(opt.code)}
                    className={`touch-tap-fast flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-start transition-colors ${
                      selected
                        ? 'border-[#1B5E4B] bg-[#1B5E4B] text-[#F6F5F0] shadow-xs dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                        : 'border-[#D4CFC2] bg-[#F6F5F0] text-[#262928] hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">
                        {opt.nativeName}
                      </p>
                      <p
                        className={`truncate text-[10px] ${
                          selected
                            ? 'opacity-85'
                            : 'text-[#5D6B64] dark:text-[#98A8A0]'
                        }`}
                      >
                        {opt.englishName}
                      </p>
                    </div>
                    <span className="flex shrink-0 items-center gap-1 text-[10px] font-bold opacity-85">
                      <span>{opt.shortCode}</span>
                      {selected && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme Toggle */}
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E2DED4] pt-4 dark:border-[#27312E]">
            <span className="text-sm text-[#424E48] dark:text-[#C5D1CB]">
              {t.settings.theme}
            </span>
            <div className="flex items-center gap-1 rounded-xl bg-[#E7E3D9] p-1 dark:bg-[#121615]">
              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                className={`touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                  theme === 'light'
                    ? 'bg-[#EFECE4] text-[#262928] shadow-xs dark:bg-[#222E2A] dark:text-[#E4E2DC]'
                    : 'text-[#5D6B64] dark:text-[#98A8A0]'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                <span>{t.settings.themeLight}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                className={`touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                  theme === 'dark'
                    ? 'bg-[#EFECE4] text-[#262928] shadow-xs dark:bg-[#222E2A] dark:text-[#E4E2DC]'
                    : 'text-[#5D6B64] dark:text-[#98A8A0]'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                <span>{t.settings.themeDark}</span>
              </button>
            </div>
          </div>

          {/* Arabic Font Size */}
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E2DED4] pt-4 dark:border-[#27312E]">
            <span className="text-sm text-[#424E48] dark:text-[#C5D1CB]">
              {t.settings.fontSize}
            </span>
            <div className="flex items-center gap-1 rounded-xl bg-[#E7E3D9] p-1 dark:bg-[#121615]">
              {(
                [
                  {id: 'sm', label: t.settings.fontSmall},
                  {id: 'md', label: t.settings.fontMedium},
                  {id: 'lg', label: t.settings.fontLarge},
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeFontSize(opt.id)}
                  className={`touch-tap-fast min-h-[44px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                    fontSize === opt.id
                      ? 'bg-[#EFECE4] text-[#262928] shadow-xs dark:bg-[#222E2A] dark:text-[#E4E2DC]'
                      : 'text-[#5D6B64] dark:text-[#98A8A0]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Touch Feedback & Data Reset */}
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
          <h3 className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
            {t.settings.feedback}
          </h3>

          <div className="mt-4 space-y-3">
            <button
              type="button"
              role="switch"
              aria-checked={hapticsEnabled}
              onClick={onToggleHaptics}
              className="touch-tap-fast flex min-h-[48px] w-full items-center justify-between rounded-xl px-1 text-start"
            >
              <span className="flex items-center gap-2.5 text-sm text-[#424E48] dark:text-[#C5D1CB]">
                <Vibrate className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
                <span>{t.settings.haptics}</span>
              </span>
              <span
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                  hapticsEnabled
                    ? 'bg-[#1B5E4B] dark:bg-[#4DB696]'
                    : 'bg-[#D6DDD9] dark:bg-[#2D3935]'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-[#EFECE4] transition-transform ${
                    hapticsEnabled
                      ? isRtl
                        ? '-translate-x-6'
                        : 'translate-x-6'
                      : isRtl
                        ? '-translate-x-1'
                        : 'translate-x-1'
                  }`}
                />
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={soundEnabled}
              onClick={onToggleSound}
              className="touch-tap-fast flex min-h-[48px] w-full items-center justify-between border-t border-[#E2DED4] px-1 pt-3 text-start dark:border-[#27312E]"
            >
              <span className="flex items-center gap-2.5 text-sm text-[#424E48] dark:text-[#C5D1CB]">
                <Volume2 className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
                <span>{t.settings.sound}</span>
              </span>
              <span
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                  soundEnabled
                    ? 'bg-[#1B5E4B] dark:bg-[#4DB696]'
                    : 'bg-[#D6DDD9] dark:bg-[#2D3935]'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-[#EFECE4] transition-transform ${
                    soundEnabled
                      ? isRtl
                        ? '-translate-x-6'
                        : 'translate-x-6'
                      : isRtl
                        ? '-translate-x-1'
                        : 'translate-x-1'
                  }`}
                />
              </span>
            </button>
          </div>

          <div className="mt-5 border-t border-[#E2DED4] pt-4 dark:border-[#27312E]">
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-xs font-semibold text-[#B43C3C] hover:bg-[#FDF2F2] dark:text-[#E57373] dark:hover:bg-[#2A1414]"
              >
                <Trash2 className="h-4 w-4" />
                <span>{t.settings.resetAllData}</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllData();
                    setConfirmClear(false);
                  }}
                  className="touch-tap-fast flex min-h-[44px] items-center rounded-xl bg-[#B43C3C] px-4 text-xs font-semibold text-white"
                >
                  {t.settings.resetConfirm}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="touch-tap-fast flex min-h-[44px] items-center rounded-xl border border-[#DFDBD0] px-4 text-xs font-semibold text-[#424E48] dark:border-[#2D3935] dark:text-[#C5D1CB]"
                >
                  {t.settings.cancel}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
