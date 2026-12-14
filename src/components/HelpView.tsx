import React, {useMemo, useRef, useState} from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  HelpCircle,
  RefreshCw,
  Save,
  Search,
  Smartphone,
  Upload,
  Volume2,
} from 'lucide-react';
import {AppLanguage, getUiCopy} from '../data/i18n';
import {dispatchStorageSync} from '../hooks/useLocalStorage';
import {USER_PROGRESS_KEYS} from '../utils/userAccounts';
import {DrawerNavTab} from './SideNavDrawer';

interface HelpViewProps {
  lang: AppLanguage;
  onNavigateTab: (tab: DrawerNavTab) => void;
}

type HelpCategoryId =
  | 'all'
  | 'audio'
  | 'prayers'
  | 'progress'
  | 'quran'
  | 'install';

const BACKUP_EXTRA_KEYS = [
  'sadaqah_accounts_v1',
  'sadaqah_active_account_id',
  'sadaqah_guest_snapshot_v1',
  'sakina_lang',
  'sakina_theme',
  'sakina_font_size',
  'sakina_haptics',
  'sakina_sound',
  'sakina_hijri_offset',
  'sakina_pre_prayer_alert',
  'sakina_adhan_alert',
  'sakina_muezzin_id',
] as const;

export const HelpView: React.FC<HelpViewProps> = ({lang, onNavigateTab}) => {
  const t = getUiCopy(lang);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<HelpCategoryId>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'audio-lockscreen-autoplay': true,
  });
  const [backupNotice, setBackupNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const categories: {
    id: HelpCategoryId;
    label: string;
    icon: typeof HelpCircle;
  }[] = [
    {id: 'all', label: t.help.categories.all, icon: HelpCircle},
    {id: 'audio', label: t.help.categories.audio, icon: Volume2},
    {id: 'prayers', label: t.help.categories.prayers, icon: Clock},
    {id: 'progress', label: t.help.categories.progress, icon: Save},
    {id: 'quran', label: t.help.categories.quran, icon: BookOpen},
    {id: 'install', label: t.help.categories.install, icon: Smartphone},
  ];

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return t.help.faqs.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [item.title, item.summary, ...item.steps]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory, t.help.faqs]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handleExportBackup = () => {
    try {
      const payload: Record<string, string> = {};
      const allKeys = [...USER_PROGRESS_KEYS, ...BACKUP_EXTRA_KEYS];
      for (const key of allKeys) {
        const val = window.localStorage.getItem(key);
        if (val !== null) {
          payload[key] = val;
        }
      }
      const backupObj = {
        app: 'sadaqah-jariyah',
        exportedAt: new Date().toISOString(),
        data: payload,
      };
      const blob = new Blob([JSON.stringify(backupObj, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const dateStr = new Date().toISOString().slice(0, 10);
      a.download = `sadaqah-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setBackupNotice({
        type: 'success',
        text: t.help.backupSuccess,
      });
    } catch {
      setBackupNotice({
        type: 'error',
        text: t.help.backupError,
      });
    }
  };

  const handleImportBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as {
          app?: string;
          data?: Record<string, string>;
        };
        if (
          !parsed ||
          parsed.app !== 'sadaqah-jariyah' ||
          !parsed.data ||
          typeof parsed.data !== 'object'
        ) {
          setBackupNotice({
            type: 'error',
            text: t.help.backupError,
          });
          return;
        }
        const allowedKeys = new Set<string>([
          ...USER_PROGRESS_KEYS,
          ...BACKUP_EXTRA_KEYS,
        ]);
        for (const [k, v] of Object.entries(parsed.data)) {
          if (allowedKeys.has(k) && typeof v === 'string') {
            window.localStorage.setItem(k, v);
          }
        }
        dispatchStorageSync();
        setBackupNotice({
          type: 'success',
          text: t.help.backupImportSuccess,
        });
      } catch {
        setBackupNotice({
          type: 'error',
          text: t.help.backupError,
        });
      }
    };
    reader.readAsText(file);
  };

  return (
    <section className="mx-auto max-w-4xl space-y-5">
      {/* Header Banner */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1B5E4B]/12 text-[#1B5E4B] dark:bg-[#4DB696]/15 dark:text-[#4DB696]">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#262928] sm:text-xl dark:text-[#E4E2DC]">
                {t.help.title}
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                {t.help.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('update')}
            className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1B5E4B]/30 bg-[#E4ECE7] px-3.5 text-xs font-bold text-[#1B5E4B] hover:bg-[#D7E5DD] dark:border-[#4DB696]/30 dark:bg-[#222E2A] dark:text-[#4DB696]"
          >
            <RefreshCw className="h-4 w-4" />
            <span>{t.help.checkUpdateBtn}</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#78857E]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.help.searchPlaceholder}
            className="min-h-[46px] w-full rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] ps-10 pe-4 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#121615] dark:text-[#E4E2DC]"
          />
        </div>

        {/* Category Filter Buttons */}
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`touch-tap-fast flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                    : 'border border-[#DFDBD0] bg-[#F6F5F0] text-[#424E48] hover:bg-[#E7E3D9] dark:border-[#27312E] dark:bg-[#161C1A] dark:text-[#C5D1CB]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable Troubleshooting Accordions */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-8 text-center dark:border-[#27312E] dark:bg-[#1B2220]">
          <p className="text-sm font-semibold text-[#424E48] dark:text-[#C5D1CB]">
            {t.help.emptySearch}
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab('assistant')}
            className="touch-tap-fast mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1B5E4B] px-5 text-xs font-bold text-white dark:bg-[#4DB696] dark:text-[#121615]"
          >
            {t.help.askAiBtn}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const isOpen = Boolean(expandedIds[item.id] || query.trim());

            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] dark:border-[#27312E] dark:bg-[#1B2220]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleExpanded(item.id)}
                  className="touch-tap-fast flex min-h-[60px] w-full items-center justify-between gap-3 px-5 py-4 text-start transition-colors hover:bg-[#E8E4DA] dark:hover:bg-[#1F2725]"
                >
                  <span className="text-sm font-bold leading-relaxed text-[#262928] sm:text-base dark:text-[#E4E2DC]">
                    {item.title}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6F5F0] text-[#1B5E4B] dark:bg-[#151B19] dark:text-[#4DB696]">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="space-y-4 border-t border-[#E2DED4] bg-[#F6F5F0]/70 px-5 py-4 dark:border-[#27312E] dark:bg-[#151B19]/70">
                    <p className="text-xs leading-relaxed text-[#48524D] sm:text-sm dark:text-[#B9C5BF]">
                      {item.summary}
                    </p>

                    <ol className="space-y-2.5">
                      {item.steps.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#262928] sm:text-sm dark:text-[#E4E2DC]"
                        >
                          <span className="font-tabular mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#1B5E4B]/12 text-[11px] font-bold text-[#1B5E4B] dark:bg-[#4DB696]/15 dark:text-[#4DB696]">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>

                    {item.showBackupTools && (
                      <div className="space-y-3 rounded-xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
                        <p className="text-xs font-bold text-[#262928] dark:text-[#E4E2DC]">
                          {t.help.backupTitle}
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={handleExportBackup}
                            className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-4 text-xs font-bold text-white dark:bg-[#4DB696] dark:text-[#121615]"
                          >
                            <Download className="h-4 w-4" />
                            <span>{t.help.exportBackupBtn}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-4 text-xs font-bold text-[#262928] hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
                          >
                            <Upload className="h-4 w-4" />
                            <span>{t.help.restoreBackupBtn}</span>
                          </button>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="application/json,.json"
                            onChange={handleImportBackupFile}
                            className="hidden"
                          />
                        </div>

                        {backupNotice && (
                          <div
                            className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold ${
                              backupNotice.type === 'success'
                                ? 'bg-[#E4ECE7] text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]'
                                : 'bg-[#FDF2F2] text-[#A43B3B] dark:bg-[#2A1414] dark:text-[#E57373]'
                            }`}
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            <span>{backupNotice.text}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {item.actionTab && item.actionLabel && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => onNavigateTab(item.actionTab!)}
                          className="touch-tap-fast inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1B5E4B]/30 bg-[#E4ECE7] px-4 text-xs font-bold text-[#1B5E4B] hover:bg-[#D7E5DD] dark:border-[#4DB696]/30 dark:bg-[#222E2A] dark:text-[#4DB696]"
                        >
                          <span>{item.actionLabel}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      <p className="pt-1 text-center text-xs font-semibold text-[#7A5920] dark:text-[#D4AF6A]">
        {t.appSubtitle}
      </p>
    </section>
  );
};
