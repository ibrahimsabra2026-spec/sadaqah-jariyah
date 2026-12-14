import React, {useState} from 'react';
import {ArrowLeft, ArrowRight, BookOpen} from 'lucide-react';
import {AppLanguage, isRtlLanguage} from '../../data/i18n';
import {ISLAMIC_STORIES} from '../../data/islamicModules';

interface StoriesViewProps {
  lang: AppLanguage;
  selectedStoryId: string | null;
  onSelectStory: (storyId: string | null) => void;
}

export const StoriesView: React.FC<StoriesViewProps> = ({
  lang,
  selectedStoryId,
  onSelectStory,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const categories = ['all', 'السيرة النبوية', 'قصص الأنبياء', 'قصص الصحابة', 'عبر قرآنية'];

  const activeStory = selectedStoryId
    ? ISLAMIC_STORIES.find((s) => s.id === selectedStoryId)
    : undefined;

  if (activeStory) {
    const BackIcon = isRtlLanguage(lang) ? ArrowRight : ArrowLeft;
    return (
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
          <button
            type="button"
            onClick={() => onSelectStory(null)}
            className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DFDBD0] px-3.5 text-xs font-semibold text-[#262928] whitespace-nowrap hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:text-[#E4E2DC]"
          >
            <BackIcon className="h-4 w-4" />
            <span>{lang === 'ar' ? 'جميع القصص' : 'All Stories'}</span>
          </button>

          <span className="text-xs font-medium text-[#5D6B64] dark:text-[#98A8A0]">
            {activeStory.categoryAr}
          </span>
        </div>

        <article className="rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-8 dark:border-[#27312E] dark:bg-[#1B2220]">
          <h2 className="text-2xl font-bold text-[#262928] dark:text-[#E4E2DC]">
            {activeStory.titleAr}
          </h2>
          <p className="mt-2 text-sm text-[#5D6B64] dark:text-[#98A8A0]">
            {activeStory.summaryAr}
          </p>

          <div className="mt-6 space-y-4 border-t border-[#E2DED4] pt-5 text-base leading-[1.95] text-[#27302C] dark:border-[#27312E] dark:text-[#DCE4E0]">
            {activeStory.paragraphsAr.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-[#1B5E4B]/20 bg-[#E8ECE6] p-5 dark:border-[#4DB696]/25 dark:bg-[#182420]">
            <h3 className="text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
              العبر والدروس المستفادة
            </h3>
            <ul className="mt-3 space-y-2">
              {activeStory.lessonsAr.map((lesson) => (
                <li
                  key={lesson}
                  className="text-sm leading-relaxed text-[#27302C] dark:text-[#DCE4E0]"
                >
                  • {lesson}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>
    );
  }

  const filtered =
    categoryFilter === 'all'
      ? ISLAMIC_STORIES
      : ISLAMIC_STORIES.filter((s) => s.categoryAr === categoryFilter);

  return (
    <section className="space-y-5">
      {/* Category Filter */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`touch-tap-fast min-h-[44px] shrink-0 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
              categoryFilter === cat
                ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                : 'border border-[#DFDBD0] bg-[#EFECE4] text-[#424E48] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#C5D1CB]'
            }`}
          >
            {cat === 'all' ? (lang === 'ar' ? 'الكل' : 'All') : cat}
          </button>
        ))}
      </div>

      {/* Stories Directory */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((story) => (
          <button
            key={story.id}
            type="button"
            onClick={() => onSelectStory(story.id)}
            className="touch-tap-fast flex flex-col justify-between rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 text-start transition-colors hover:border-[#1B5E4B]/40 active:bg-[#F4F7F5] dark:border-[#27312E] dark:bg-[#1B2220] dark:hover:border-[#4DB696]/40"
          >
            <div>
              <span className="text-xs font-medium text-[#1B5E4B] dark:text-[#4DB696]">
                {story.categoryAr}
              </span>
              <h3 className="mt-1.5 text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
                {story.titleAr}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                {story.summaryAr}
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-[#E2DED4] pt-3 text-xs font-semibold text-[#1B5E4B] dark:border-[#27312E] dark:text-[#4DB696]">
              <BookOpen className="h-4 w-4" />
              <span>{lang === 'ar' ? 'قراءة القصة والعبر' : 'Read Story'}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
