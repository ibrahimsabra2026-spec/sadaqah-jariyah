import React, {useEffect, useRef, useState} from 'react';
import {
  Baby,
  BookHeart,
  BookOpen,
  Bot,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  CircleDot,
  Clock,
  Compass,
  Globe,
  HelpCircle,
  Home,
  LayoutGrid,
  RefreshCw,
  Scale,
  SlidersHorizontal,
  UserCircle2,
  X,
} from 'lucide-react';
import {
  AppLanguage,
  getLanguageMeta,
  getUiCopy,
  isRtlLanguage,
  SUPPORTED_LANGUAGES,
} from '../data/i18n';

export type DrawerNavTab =
  | 'home'
  | 'prayers'
  | 'quran'
  | 'adhkar'
  | 'tasbih'
  | 'qibla'
  | 'kids'
  | 'more'
  | 'daily'
  | 'fatwa'
  | 'assistant'
  | 'help'
  | 'update'
  | 'account'
  | 'settings';

interface SideNavDrawerProps {
  open: boolean;
  lang: AppLanguage;
  activeTab: DrawerNavTab;
  activeAccountName: string | null;
  onClose: () => void;
  onSelectTab: (tab: DrawerNavTab) => void;
  onChangeLang: (lang: AppLanguage) => void;
}

export const SideNavDrawer: React.FC<SideNavDrawerProps> = ({
  open,
  lang,
  activeTab,
  activeAccountName,
  onClose,
  onSelectTab,
  onChangeLang,
}) => {
  const t = getUiCopy(lang);
  const currentLangMeta = getLanguageMeta(lang);
  const [langPickerOpen, setLangPickerOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const isRtl = isRtlLanguage(lang);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const primaryItems: {
    id: DrawerNavTab;
    label: string;
    icon: typeof Clock;
  }[] = [
    {id: 'home', label: t.tabs.home, icon: Home},
    {id: 'prayers', label: t.tabs.prayers, icon: Clock},
    {id: 'quran', label: t.tabs.quran, icon: BookOpen},
    {id: 'adhkar', label: t.tabs.adhkar, icon: BookHeart},
    {id: 'tasbih', label: t.tabs.tasbih, icon: CircleDot},
    {id: 'qibla', label: t.tabs.qibla, icon: Compass},
    {id: 'kids', label: t.tabs.kids, icon: Baby},
    {id: 'more', label: t.tabs.more, icon: LayoutGrid},
    {id: 'daily', label: t.tabs.daily, icon: CalendarDays},
    {id: 'fatwa', label: t.tabs.fatwa, icon: Scale},
  ];

  const utilityItems: {
    id: DrawerNavTab;
    label: string;
    icon: typeof Clock;
  }[] = [
    {id: 'assistant', label: t.tabs.assistant, icon: Bot},
    {id: 'help', label: t.tabs.help, icon: HelpCircle},
    {id: 'update', label: t.tabs.update, icon: RefreshCw},
  ];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;
    // In RTL drawer is on the right edge: swiping right (+deltaX) closes it.
    // In LTR drawer is on the left edge: swiping left (-deltaX) closes it.
    if ((isRtl && deltaX > 48) || (!isRtl && deltaX < -48)) {
      onClose();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        open
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
      />

      {/* Sliding Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t.common.mainNav}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`pt-safe pb-safe absolute inset-y-0 start-0 flex w-72 max-w-[85vw] flex-col justify-between border-e border-[#DFDBD0] bg-[#F6F5F0] shadow-2xl transition-transform duration-200 ease-out dark:border-[#27312E] dark:bg-[#151B19] ${
          open
            ? 'translate-x-0'
            : isRtl
              ? 'translate-x-full'
              : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#DFDBD0] px-4 py-3.5 dark:border-[#27312E]">
          <div className="flex items-center gap-2.5">
            <img
              src="/app-logo.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <div>
              <p className="text-base font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {t.appName}
              </p>
              <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
                {t.common.mainNav}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#424E48] hover:bg-[#EAE6DC] dark:text-[#C5D1CB] dark:hover:bg-[#1E2724]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Primary Links + Assistant/Help/Update + Language */}
        <nav
          aria-label="Primary drawer navigation"
          className="flex-1 space-y-1 overflow-y-auto px-3 py-3"
        >
          {primaryItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  onClose();
                }}
                className={`touch-tap-fast flex min-h-[46px] w-full items-center gap-3 rounded-xl px-3.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                    : 'text-[#35403B] hover:bg-[#EAE6DC] dark:text-[#C5D1CB] dark:hover:bg-[#1E2724]'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="my-2 border-t border-[#DFDBD0] pt-2 dark:border-[#27312E]">
            <p className="px-3.5 pb-1 text-[11px] font-semibold text-[#5D6B64] dark:text-[#98A8A0]">
              {t.common.supportNav}
            </p>
            <div className="space-y-1">
              {utilityItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectTab(item.id);
                      onClose();
                    }}
                    className={`touch-tap-fast flex min-h-[46px] w-full items-center gap-3 rounded-xl px-3.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                        : 'text-[#35403B] hover:bg-[#EAE6DC] dark:text-[#C5D1CB] dark:hover:bg-[#1E2724]'
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collapsible 12-Language Switcher */}
          <div className="my-2 border-t border-[#DFDBD0] pt-2 dark:border-[#27312E]">
            <button
              type="button"
              aria-expanded={langPickerOpen}
              onClick={() => setLangPickerOpen((prev) => !prev)}
              className="touch-tap-fast flex min-h-[46px] w-full items-center justify-between gap-2 rounded-xl px-3.5 text-sm font-semibold text-[#35403B] transition-colors hover:bg-[#EAE6DC] dark:text-[#C5D1CB] dark:hover:bg-[#1E2724]"
            >
              <span className="flex items-center gap-3 truncate">
                <Globe className="h-5 w-5 shrink-0 text-[#1B5E4B] dark:text-[#4DB696]" />
                <span className="truncate">{t.common.chooseLanguage}</span>
              </span>
              <span className="flex items-center gap-1.5 shrink-0 text-xs font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                <span>{currentLangMeta.nativeName}</span>
                <span className="font-tabular opacity-75">
                  {currentLangMeta.shortCode}
                </span>
                {langPickerOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </span>
            </button>

            {langPickerOpen && (
              <div className="mt-1.5 grid grid-cols-2 gap-1.5 px-1 pb-1">
                {SUPPORTED_LANGUAGES.map((opt) => {
                  const selected = opt.code === lang;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        onChangeLang(opt.code);
                        setLangPickerOpen(false);
                      }}
                      className={`touch-tap-fast flex min-h-[40px] items-center justify-between gap-1.5 rounded-xl border px-2.5 py-1.5 text-start text-xs font-semibold transition-colors ${
                        selected
                          ? 'border-[#1B5E4B] bg-[#1B5E4B] text-[#F6F5F0] dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                          : 'border-[#DFDBD0] bg-[#EFECE4] text-[#262928] hover:bg-[#E7E3D9] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#E4E2DC]'
                      }`}
                    >
                      <span className="truncate">{opt.nativeName}</span>
                      <span className="flex shrink-0 items-center gap-1 text-[10px] font-bold opacity-80">
                        <span>{opt.shortCode}</span>
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Bottom Drawer Zone: Account Right Next to Settings */}
        <div className="space-y-2 border-t border-[#DFDBD0] bg-[#EFECE4] p-3 dark:border-[#27312E] dark:bg-[#1B2220]">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onSelectTab('account');
                onClose();
              }}
              className={`touch-tap-fast flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-2.5 text-xs font-bold transition-colors ${
                activeTab === 'account'
                  ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                  : 'border border-[#D4CFC2] bg-[#F6F5F0] text-[#262928] hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]'
              }`}
            >
              <UserCircle2 className="h-4 w-4 shrink-0" />
              <span className="truncate">
                {activeAccountName ? activeAccountName : t.tabs.account}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectTab('settings');
                onClose();
              }}
              className={`touch-tap-fast flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-2.5 text-xs font-bold transition-colors ${
                activeTab === 'settings'
                  ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                  : 'border border-[#D4CFC2] bg-[#F6F5F0] text-[#262928] hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4 shrink-0" />
              <span className="truncate">{t.tabs.settings}</span>
            </button>
          </div>

          <p className="text-center text-[11px] leading-snug text-[#5D6B64] dark:text-[#98A8A0]">
            {t.appSubtitle}
          </p>
        </div>
      </aside>
    </div>
  );
};
