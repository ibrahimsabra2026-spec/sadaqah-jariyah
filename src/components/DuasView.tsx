import React, {useEffect, useMemo, useState} from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Search,
  Square,
  Volume2,
} from 'lucide-react';
import {
  DUA_CATEGORIES,
  DuaCategoryId,
  DUAS_COLLECTION,
} from '../../data/duasCollection';
import {AppLanguage} from '../../data/i18n';
import {useLocalStorage} from '../../hooks/useLocalStorage';
import {speakArabicText, stopArabicSpeech} from '../../utils/sound';

interface DuasViewProps {
  lang: AppLanguage;
}

export const DuasView: React.FC<DuasViewProps> = ({lang}) => {
  const [selectedCat, setSelectedCat] = useState<
    DuaCategoryId | 'all' | 'saved'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>(
    'sakina_dua_bookmarks',
    []
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopArabicSpeech();
    };
  }, []);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 1800);
    } catch {
      // Clipboard may be restricted in some preview frames
    }
  };

  const handleToggleSpeak = (id: string, arabicText: string) => {
    if (speakingId === id) {
      stopArabicSpeech();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(id);
    speakArabicText(arabicText, {
      onEnd: () => setSpeakingId((curr) => (curr === id ? null : curr)),
    });
  };

  const filteredDuas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DUAS_COLLECTION.filter((d) => {
      if (selectedCat === 'saved' && !bookmarks.includes(d.id)) return false;
      if (
        selectedCat !== 'all' &&
        selectedCat !== 'saved' &&
        d.category !== selectedCat
      ) {
        return false;
      }
      if (!q) return true;
      return (
        d.titleAr.includes(searchQuery.trim()) ||
        d.arabic.includes(searchQuery.trim()) ||
        d.titleEn.toLowerCase().includes(q) ||
        d.translationEn.toLowerCase().includes(q)
      );
    });
  }, [bookmarks, searchQuery, selectedCat]);

  return (
    <section className="space-y-4">
      {/* Search & Filter Strip */}
      <div className="space-y-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#78857E]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'ابحث في الأدعية (نوم، ضيق، رزق، سفر، شفاء...)'
                : 'Search supplications (sleep, worry, rizq, healing...)'
            }
            className="min-h-[46px] w-full rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] ps-10 pe-4 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none dark:border-[#27312E] dark:bg-[#121615] dark:text-[#E4E2DC]"
          />
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`touch-tap-fast min-h-[44px] shrink-0 rounded-xl px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCat === 'all'
                ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                : 'border border-[#DFDBD0] bg-[#F6F5F0] text-[#424E48] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB]'
            }`}
          >
            {lang === 'ar' ? 'جميع الأدعية' : 'All Duas'}
          </button>

          {DUA_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`touch-tap-fast min-h-[44px] shrink-0 rounded-xl px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                    : 'border border-[#DFDBD0] bg-[#F6F5F0] text-[#424E48] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB]'
                }`}
              >
                {lang === 'ar' ? cat.titleAr : cat.titleEn}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setSelectedCat('saved')}
            className={`touch-tap-fast flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCat === 'saved'
                ? 'bg-[#B8924A] text-white'
                : 'border border-[#DFDBD0] bg-[#F6F5F0] text-[#424E48] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>
              {lang === 'ar'
                ? `المحفوظة (${bookmarks.length})`
                : `Saved (${bookmarks.length})`}
            </span>
          </button>
        </div>
      </div>

      {/* Duas List */}
      {filteredDuas.length === 0 ? (
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] py-12 text-center text-sm text-[#5D6B64] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#98A8A0]">
          {lang === 'ar'
            ? 'لا توجد أدعية مطابقة للبحث أو التصنيف المختار.'
            : 'No supplications matched your filter.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {filteredDuas.map((dua) => {
            const isBookmarked = bookmarks.includes(dua.id);
            const isSpeaking = speakingId === dua.id;
            const isCopied = copiedId === dua.id;

            return (
              <article
                key={dua.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                      {lang === 'ar' ? dua.titleAr : dua.titleEn}
                    </h3>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggleSpeak(dua.id, dua.arabic)}
                        aria-label={
                          isSpeaking
                            ? lang === 'ar'
                              ? 'إيقاف الصوت'
                              : 'Stop audio'
                            : lang === 'ar'
                              ? 'استماع للدعاء'
                              : 'Listen to Dua'
                        }
                        className={`touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors ${
                          isSpeaking
                            ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                            : 'text-[#5D6B64] hover:bg-[#E7E3D9] dark:text-[#98A8A0] dark:hover:bg-[#222E2A]'
                        }`}
                      >
                        {isSpeaking ? (
                          <Square className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(dua.id, dua.arabic)}
                        aria-label={
                          lang === 'ar' ? 'نسخ الدعاء' : 'Copy supplication'
                        }
                        className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#5D6B64] transition-colors hover:bg-[#E7E3D9] dark:text-[#98A8A0] dark:hover:bg-[#222E2A]"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleBookmark(dua.id)}
                        aria-label={
                          lang === 'ar' ? 'حفظ في المفضلة' : 'Save bookmark'
                        }
                        className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#5D6B64] transition-colors hover:bg-[#E7E3D9] dark:text-[#98A8A0] dark:hover:bg-[#222E2A]"
                      >
                        <Bookmark
                          className={`h-4 w-4 ${
                            isBookmarked
                              ? 'fill-[#B8924A] text-[#B8924A]'
                              : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <p
                    dir="rtl"
                    className="font-arabic-script mt-3 text-xl font-bold leading-[2.1] text-[#262928] dark:text-[#E4E2DC]"
                  >
                    {dua.arabic}
                  </p>

                  {lang !== 'ar' && (
                    <p className="mt-2.5 text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
                      {dua.translationEn}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#DFDBD0] pt-3 text-xs text-[#5D6B64] dark:border-[#27312E] dark:text-[#98A8A0]">
                  <span>
                    {lang === 'ar' ? dua.sourceAr : dua.sourceEn}
                  </span>
                  {isCopied && (
                    <span className="font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                      {lang === 'ar' ? 'تم النسخ' : 'Copied'}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
