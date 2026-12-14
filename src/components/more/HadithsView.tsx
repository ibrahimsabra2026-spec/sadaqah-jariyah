import React, {useMemo, useState} from 'react';
import {Bookmark, Search} from 'lucide-react';
import {AppLanguage} from '../../data/i18n';
import {
  HADITH_COLLECTION,
  HADITH_TOPICS,
  HadithTopicId,
} from '../../data/islamicModules';
import {useLocalStorage} from '../../hooks/useLocalStorage';

interface HadithsViewProps {
  lang: AppLanguage;
}

export const HadithsView: React.FC<HadithsViewProps> = ({lang}) => {
  const [selectedTopic, setSelectedTopic] = useState<
    HadithTopicId | 'all' | 'saved'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>(
    'sakina_hadith_bookmarks',
    []
  );

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredHadiths = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HADITH_COLLECTION.filter((h) => {
      if (selectedTopic === 'saved' && !bookmarks.includes(h.id)) return false;
      if (
        selectedTopic !== 'all' &&
        selectedTopic !== 'saved' &&
        h.topic !== selectedTopic
      ) {
        return false;
      }
      if (!q) return true;
      return (
        h.arabic.includes(searchQuery.trim()) ||
        h.explanationAr.includes(searchQuery.trim()) ||
        h.narratorAr.includes(searchQuery.trim()) ||
        h.sourceAr.includes(searchQuery.trim()) ||
        h.translationEn.toLowerCase().includes(q)
      );
    });
  }, [bookmarks, searchQuery, selectedTopic]);

  return (
    <section className="space-y-5">
      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#78857E]" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            lang === 'ar'
              ? 'ابحث في نص الحديث أو الراوي أو المصدر...'
              : 'Search Hadith text, narrator, or source...'
          }
          className="min-h-[46px] w-full rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] ps-10 pe-4 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#E4E2DC]"
        />
      </div>

      {/* Topic Filter Tabs */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedTopic('all')}
          className={`touch-tap-fast min-h-[44px] shrink-0 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
            selectedTopic === 'all'
              ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
              : 'border border-[#DFDBD0] bg-[#EFECE4] text-[#424E48] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#C5D1CB]'
          }`}
        >
          {lang === 'ar' ? 'الكل' : 'All'}
        </button>

        <button
          type="button"
          onClick={() => setSelectedTopic('saved')}
          className={`touch-tap-fast flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
            selectedTopic === 'saved'
              ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
              : 'border border-[#DFDBD0] bg-[#EFECE4] text-[#424E48] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#C5D1CB]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" />
          <span>
            {lang === 'ar'
              ? `المحفوظة (${bookmarks.length})`
              : `Saved (${bookmarks.length})`}
          </span>
        </button>

        {HADITH_TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => setSelectedTopic(topic.id)}
            className={`touch-tap-fast min-h-[44px] shrink-0 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedTopic === topic.id
                ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                : 'border border-[#DFDBD0] bg-[#EFECE4] text-[#424E48] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#C5D1CB]'
            }`}
          >
            {lang === 'ar' ? topic.labelAr : topic.labelEn}
          </button>
        ))}
      </div>

      {/* Hadith Cards */}
      {filteredHadiths.length === 0 ? (
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-8 text-center text-sm text-[#5D6B64] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#98A8A0]">
          {lang === 'ar'
            ? 'لا توجد أحاديث مطابقة في هذا التصنيف.'
            : 'No matching Hadiths found.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredHadiths.map((hadith) => {
            const isSaved = bookmarks.includes(hadith.id);
            const topicObj = HADITH_TOPICS.find((t) => t.id === hadith.topic);
            return (
              <article
                key={hadith.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]"
              >
                <div>
                  {/* Unboxed Metadata Row */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                    <span className="truncate">
                      {lang === 'ar' ? topicObj?.labelAr : topicObj?.labelEn} ·{' '}
                      {hadith.sourceAr}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(hadith.id)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark Hadith'}
                      className={`touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors ${
                        isSaved
                          ? 'text-[#1B5E4B] dark:text-[#4DB696]'
                          : 'text-[#78857E] hover:bg-[#E7E3D9] dark:hover:bg-[#1B2924]'
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  <p
                    dir="rtl"
                    className="font-arabic-script mt-2 text-right text-xl leading-[2.1] text-[#262928] dark:text-[#E4E2DC]"
                  >
                    {hadith.arabic}
                  </p>

                  <p className="mt-3 text-xs font-medium text-[#1B5E4B] dark:text-[#4DB696]">
                    {lang === 'ar' ? 'الراوي: ' : 'Narrator: '}
                    {hadith.narratorAr}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#E2DED4] pt-3.5 text-xs leading-relaxed text-[#424E48] dark:border-[#27312E] dark:text-[#C5D1CB]">
                  <p>{hadith.explanationAr}</p>
                  {lang !== 'ar' && (
                    <p className="mt-2 italic text-[#5D6B64] dark:text-[#98A8A0]">
                      {hadith.translationEn}
                    </p>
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
