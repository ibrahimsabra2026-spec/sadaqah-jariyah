import React, {useMemo, useState} from 'react';
import {
  Bookmark,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  LogOut,
  RefreshCw,
  ShieldAlert,
  User,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import {AppLanguage, getLanguageMeta, getUiCopy} from '../data/i18n';
import {
  createLocalAccount,
  listSavedAccountProfiles,
  loginLocalAccount,
  logoutLocalAccount,
  PublicAccountProfile,
  syncActiveAccountSnapshot,
} from '../utils/userAccounts';
import {QuranRibbonMarker} from './QuranView';

interface AccountViewProps {
  lang: AppLanguage;
  activeAccount: PublicAccountProfile | null;
  lifetimeTasbih: number;
  todayTasbih: number;
  onAccountChanged: (nextAccount: PublicAccountProfile | null) => void;
}

export const AccountView: React.FC<AccountViewProps> = ({
  lang,
  activeAccount,
  lifetimeTasbih,
  todayTasbih,
  onAccountChanged,
}) => {
  const t = getUiCopy(lang);
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [nameInput, setNameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [carryGuestProgress, setCarryGuestProgress] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const savedAccounts = useMemo(
    () => listSavedAccountProfiles(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeAccount, mode]
  );

  const accountStats = useMemo(() => {
    if (typeof window === 'undefined') {
      return {ribbon: null as QuranRibbonMarker | null, duas: 0, hadiths: 0};
    }
    let ribbon: QuranRibbonMarker | null = null;
    let duas = 0;
    let hadiths = 0;
    try {
      const rRaw = window.localStorage.getItem('sakina_quran_ribbon');
      ribbon = rRaw ? (JSON.parse(rRaw) as QuranRibbonMarker) : null;
      const dRaw = window.localStorage.getItem('sakina_dua_bookmarks');
      duas = dRaw ? (JSON.parse(dRaw) as string[]).length : 0;
      const hRaw = window.localStorage.getItem('sakina_hadith_bookmarks');
      hadiths = hRaw ? (JSON.parse(hRaw) as string[]).length : 0;
    } catch {
      // Ignore parse errors
    }
    return {ribbon, duas, hadiths};
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeAccount, statusMsg]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);
    setIsSubmitting(true);

    try {
      if (mode === 'register') {
        const res = await createLocalAccount({
          name: nameInput,
          password: passwordInput,
          carryGuestProgress,
        });
        if (!res.ok) {
          if (res.errorCode === 'EMPTY_FIELDS') {
            setErrorMsg(
              lang === 'ar'
                ? 'يرجى إدخال الاسم وكلمة السر.'
                : 'Please enter both a name and password.'
            );
          } else if (res.errorCode === 'SHORT_PASSWORD') {
            setErrorMsg(
              lang === 'ar'
                ? 'يجب أن تكون كلمة السر 4 أحرف على الأقل.'
                : 'Password must be at least 4 characters.'
            );
          } else {
            setErrorMsg(
              lang === 'ar'
                ? 'يوجد حساب مسجل بهذا الاسم مسبقاً. اختر تسجيل الدخول.'
                : 'An account with this name already exists. Try signing in.'
            );
          }
          return;
        }
        onAccountChanged(res.profile);
        setNameInput('');
        setPasswordInput('');
        setStatusMsg(
          lang === 'ar'
            ? `تم إنشاء حساب «${res.profile.name}» وحفظ تقدمك بنجاح.`
            : `Account "${res.profile.name}" created and synced.`
        );
      } else {
        const res = await loginLocalAccount({
          name: nameInput,
          password: passwordInput,
        });
        if (!res.ok) {
          if (res.errorCode === 'EMPTY_FIELDS') {
            setErrorMsg(
              lang === 'ar'
                ? 'يرجى إدخال الاسم وكلمة السر.'
                : 'Please enter both name and password.'
            );
          } else if (res.errorCode === 'NOT_FOUND') {
            setErrorMsg(
              lang === 'ar'
                ? 'لا يوجد حساب محفوظ بهذا الاسم على هذا الجهاز.'
                : 'No account found with that name on this device.'
            );
          } else {
            setErrorMsg(
              lang === 'ar'
                ? 'كلمة السر غير صحيحة. حاول مرة أخرى.'
                : 'Incorrect password. Please try again.'
            );
          }
          return;
        }
        onAccountChanged(res.profile);
        setNameInput('');
        setPasswordInput('');
        setStatusMsg(
          lang === 'ar'
            ? `أهلاً بك يا ${res.profile.name} — تمت استعادة تقدمك المحفوظ.`
            : `Welcome back, ${res.profile.name} — saved progress restored.`
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleManualSync = () => {
    const updated = syncActiveAccountSnapshot();
    if (updated) {
      onAccountChanged(updated);
      setStatusMsg(
        lang === 'ar'
          ? 'تم حفظ ومزامنة جميع إنجازاتك وموضع القراءة الآن.'
          : 'All progress and reading ribbon saved now.'
      );
    }
  };

  const handleLogout = () => {
    logoutLocalAccount();
    onAccountChanged(null);
    setStatusMsg(
      lang === 'ar'
        ? 'تم حفظ حسابك وتسجيل الخروج بنجاح.'
        : 'Progress saved and signed out.'
    );
  };

  const formatSyncTime = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(getLanguageMeta(lang).locale, {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <section className="mx-auto max-w-3xl space-y-5">
      {/* Local-Only Storage Notice Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#B8924A]/45 bg-[#F4EFE3] p-4 dark:border-[#B8924A]/35 dark:bg-[#222019]">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6A2B] dark:text-[#D4AF6A]" />
        <p className="text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
          {t.account.privacyNote}
        </p>
      </div>

      {statusMsg && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#1B5E4B]/35 bg-[#E5EAE4] p-4 text-xs font-semibold text-[#1B5E4B] dark:border-[#4DB696]/35 dark:bg-[#222E2A] dark:text-[#4DB696]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Logged-In Profile Dashboard */}
      {activeAccount ? (
        <div className="space-y-4 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFDBD0] pb-4 dark:border-[#27312E]">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1B5E4B] text-lg font-bold text-white dark:bg-[#4DB696] dark:text-[#121615]">
                {activeAccount.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
                    {activeAccount.name}
                  </h2>
                  <UserCheck className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
                </div>
                <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                  {t.account.lastSynced}:{' '}
                  {formatSyncTime(activeAccount.lastSyncedAt)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleManualSync}
                className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-4 text-xs font-semibold text-white dark:bg-[#4DB696] dark:text-[#121615]"
              >
                <RefreshCw className="h-4 w-4" />
                <span>{t.account.saveNow}</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#A43B3B]/40 px-4 text-xs font-semibold text-[#A43B3B] hover:bg-[#A43B3B]/10 dark:text-[#E57373]"
              >
                <LogOut className="h-4 w-4" />
                <span>{t.account.signOut}</span>
              </button>
            </div>
          </div>

          {/* Saved Progress Overview */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] p-3.5 dark:border-[#27312E] dark:bg-[#161C1A]">
              <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
                {t.account.todayTasbih}
              </p>
              <p className="font-tabular mt-1 text-xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {todayTasbih.toLocaleString()}
              </p>
            </div>

            <div className="rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] p-3.5 dark:border-[#27312E] dark:bg-[#161C1A]">
              <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
                {t.account.lifetimeTasbih}
              </p>
              <p className="font-tabular mt-1 text-xl font-bold text-[#262928] dark:text-[#E4E2DC]">
                {lifetimeTasbih.toLocaleString()}
              </p>
            </div>

            <div className="rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] p-3.5 dark:border-[#27312E] dark:bg-[#161C1A]">
              <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
                {t.account.quranRibbon}
              </p>
              <p className="mt-1 flex items-center gap-1 truncate text-sm font-bold text-[#8C6A2B] dark:text-[#D4AF6A]">
                <Bookmark className="h-3.5 w-3.5 shrink-0 fill-[#A43B3B] text-[#A43B3B]" />
                <span className="truncate">
                  {accountStats.ribbon
                    ? `${
                        lang === 'ar'
                          ? accountStats.ribbon.surahNameAr
                          : accountStats.ribbon.surahNameEn
                      } (${accountStats.ribbon.ayahNumberInSurah})`
                    : t.account.notSet}
                </span>
              </p>
            </div>

            <div className="rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] p-3.5 dark:border-[#27312E] dark:bg-[#161C1A]">
              <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
                {t.account.savedBookmarks}
              </p>
              <p className="font-tabular mt-1 text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                {accountStats.duas + accountStats.hadiths}{' '}
                {t.account.itemsUnit}
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Sign In / Create Account Card */
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
          {/* Tabs */}
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#E2DED4] p-1 dark:bg-[#121615]">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={`touch-tap-fast flex min-h-[44px] items-center justify-center gap-2 rounded-lg text-xs font-bold transition-colors ${
                mode === 'login'
                  ? 'bg-[#EFECE4] text-[#1B5E4B] shadow-xs dark:bg-[#222E2A] dark:text-[#4DB696]'
                  : 'text-[#5D6B64] dark:text-[#98A8A0]'
              }`}
            >
              <LogIn className="h-4 w-4" />
              <span>{t.account.signInTab}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
              }}
              className={`touch-tap-fast flex min-h-[44px] items-center justify-center gap-2 rounded-lg text-xs font-bold transition-colors ${
                mode === 'register'
                  ? 'bg-[#EFECE4] text-[#1B5E4B] shadow-xs dark:bg-[#222E2A] dark:text-[#4DB696]'
                  : 'text-[#5D6B64] dark:text-[#98A8A0]'
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span>{t.account.createTab}</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="account-name-input"
                className="mb-1.5 block text-xs font-semibold text-[#424E48] dark:text-[#C5D1CB]"
              >
                {t.account.nameLabel}
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#78857E]" />
                <input
                  id="account-name-input"
                  type="text"
                  autoComplete="username"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder={t.account.namePlaceholder}
                  className="min-h-[46px] w-full rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] ps-10 pe-4 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#121615] dark:text-[#E4E2DC]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="account-pass-input"
                className="mb-1.5 block text-xs font-semibold text-[#424E48] dark:text-[#C5D1CB]"
              >
                {t.account.passwordLabel}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#78857E]" />
                <input
                  id="account-pass-input"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={
                    mode === 'register' ? 'new-password' : 'current-password'
                  }
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder={t.account.passwordPlaceholder}
                  className="min-h-[46px] w-full rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] ps-10 pe-12 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#121615] dark:text-[#E4E2DC]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword
                      ? lang === 'ar'
                        ? 'إخفاء كلمة السر'
                        : 'Hide password'
                      : lang === 'ar'
                        ? 'إظهار كلمة السر'
                        : 'Show password'
                  }
                  className="absolute top-1/2 end-1 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-lg text-[#5D6B64] dark:text-[#98A8A0]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#424E48] dark:text-[#C5D1CB]">
                <input
                  type="checkbox"
                  checked={carryGuestProgress}
                  onChange={(e) => setCarryGuestProgress(e.target.checked)}
                  className="h-4 w-4 accent-[#1B5E4B]"
                />
                <span>{t.account.carryProgress}</span>
              </label>
            )}

            {errorMsg && (
              <p className="rounded-xl border border-[#A43B3B]/35 bg-[#FDF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#A43B3B] dark:bg-[#2A1414] dark:text-[#E57373]">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="touch-tap-fast flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1B5E4B] px-5 text-sm font-bold text-white transition-opacity disabled:opacity-60 dark:bg-[#4DB696] dark:text-[#121615]"
            >
              {mode === 'register' ? (
                <UserPlus className="h-4 w-4" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              <span>
                {mode === 'register'
                  ? t.account.createBtn
                  : t.account.signInBtn}
              </span>
            </button>
          </form>

          {/* Existing Saved Accounts Quick-Select */}
          {savedAccounts.length > 0 && (
            <div className="mt-5 border-t border-[#DFDBD0] pt-4 dark:border-[#27312E]">
              <p className="mb-2 text-xs font-semibold text-[#5D6B64] dark:text-[#98A8A0]">
                {t.account.savedAccountsHint}
              </p>
              <div className="flex flex-wrap gap-2">
                {savedAccounts.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setNameInput(acc.name);
                      setErrorMsg(null);
                    }}
                    className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-3.5 text-xs font-semibold text-[#262928] hover:border-[#1B5E4B] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
                  >
                    <User className="h-3.5 w-3.5 text-[#1B5E4B] dark:text-[#4DB696]" />
                    <span>{acc.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <p className="pt-1 text-center text-xs font-semibold text-[#7A5920] dark:text-[#D4AF6A]">
        {t.appSubtitle}
      </p>
    </section>
  );
};
