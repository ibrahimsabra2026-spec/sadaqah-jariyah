import React, {useEffect, useState} from 'react';
import {BookOpen, Check, RotateCcw, Square, Volume2} from 'lucide-react';
import {
  ADHKAR_CATEGORIES,
  ADHKAR_ITEMS,
  AdhkarCategoryId,
} from '../data/adhkar';
import {AppLanguage, getUiCopy, isRtlLanguage} from '../data/i18n';
import {
  playSoftClick,
  speakArabicText,
  stopArabicSpeech,
  triggerHaptic,
} from '../utils/sound';

interface AdhkarViewProps {
  lang: AppLanguage;
  fontSize: 'sm' | 'md' | 'lg';
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  progress: Record<string, number>;
  onUpdateProgress: (dhikrId: string, nextCount: number) => void;
  onResetCategory: (categoryId: AdhkarCategoryId) => void;
}

export const AdhkarView: React.FC<AdhkarViewProps> = ({
  lang,
  fontSize,
  hapticsEnabled,
  soundEnabled,
  progress,
  onUpdateProgress,
  onResetCategory,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<AdhkarCategoryId>('morning');
  const [expandedMeaning, setExpandedMeaning] = useState<
    Record<string, boolean>
  >({});
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopArabicSpeech();
    };
  }, []);

  const t = getUiCopy(lang);
  const isRtl = isRtlLanguage(lang);
  const categoryMeta = ADHKAR_CATEGORIES.find(
    (c) => c.id === selectedCategory
  )!;
  const items = ADHKAR_ITEMS.filter(
    (item) => item.category === selectedCategory
  );

  const completedCount = items.filter(
    (item) => (progress[item.id] ?? 0) >= item.targetCount
  ).length;
  const categoryPercent =
    items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  const fontSizeClass =
    fontSize === 'sm'
      ? 'text-[1.25rem] leading-[2.15]'
      : fontSize === 'lg'
        ? 'text-[1.625rem] leading-[2.3]'
        : 'text-[1.425rem] leading-[2.25]';

  const handleTapDhikr = (id: string, target: number) => {
    const current = progress[id] ?? 0;
    if (current >= target) return;
    const next = current + 1;
    const isNowComplete = next >= target;
    if (hapticsEnabled) triggerHaptic(isNowComplete);
    if (soundEnabled) playSoftClick(isNowComplete);
    onUpdateProgress(id, next);
  };

  const handleResetItem = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onUpdateProgress(id, 0);
  };

  const toggleMeaning = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setExpandedMeaning((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handleAudioToggle = (
    e: React.MouseEvent,
    id: string,
    arabicText: string
  ) => {
    e.stopPropagation();
    if (playingId === id) {
      stopArabicSpeech();
      setPlayingId(null);
      return;
    }

    speakArabicText(arabicText, {
      onStart: () => setPlayingId(id),
      onEnd: () => setPlayingId((curr) => (curr === id ? null : curr)),
      onFallback: () => {
        setPlayingId(id);
        window.setTimeout(() => {
          setPlayingId((curr) => (curr === id ? null : curr));
        }, 1200);
      },
    });
  };

  return (
    <section className="space-y-5">
      {/* Category Selector Tabs — thumb-friendly 44px+ buttons */}
      <div
        role="tablist"
        aria-label="Adhkar categories"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
      >
        {ADHKAR_CATEGORIES.map((cat) => {
          const active = cat.id === selectedCategory;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.id)}
              className={`touch-tap-fast flex min-h-[44px] shrink-0 items-center rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                  : 'border border-[#DFDBD0] bg-[#EFECE4] text-[#3E4340] hover:bg-[#E7E3D9] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#C5D1CB] dark:hover:bg-[#222E2A]'
              }`}
            >
              {lang === 'ar' ? cat.titleAr : cat.titleEn}
            </button>
          );
        })}
      </div>

      {/* Category Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 sm:p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
              {lang === 'ar' ? categoryMeta.titleAr : categoryMeta.titleEn}
            </h2>
            <span className="font-tabular text-xs font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
              {completedCount}/{items.length} · {categoryPercent}%
            </span>
          </div>
          <p className="text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
            {lang === 'ar' ? categoryMeta.subtitleAr : categoryMeta.subtitleEn}
          </p>
          <div className="pt-2">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DFDBD0] dark:bg-[#27312E]">
              <div
                className="h-full rounded-full bg-[#1B5E4B] transition-transform duration-300 dark:bg-[#4DB696]"
                style={{
                  transform: `scaleX(${items.length ? completedCount / items.length : 0})`,
                  transformOrigin: isRtl ? 'right' : 'left',
                }}
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onResetCategory(selectedCategory)}
          className="touch-tap-fast flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 py-2 text-xs font-medium text-[#3E4340] whitespace-nowrap transition-colors hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB] dark:hover:bg-[#222E2A]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t.adhkar.resetCategory}</span>
        </button>
      </div>

      {/* Completion Banner */}
      {completedCount === items.length && items.length > 0 && (
        <div className="flex items-center gap-3.5 rounded-2xl border border-[#1B5E4B]/25 bg-[#1B5E4B]/10 p-4 dark:border-[#4DB696]/30 dark:bg-[#4DB696]/10">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]">
            <Check className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
              {t.adhkar.allCompletedTitle}
            </p>
            <p className="text-xs text-[#484D4A] dark:text-[#C5D1CB]">
              {t.adhkar.allCompletedBody}
            </p>
          </div>
        </div>
      )}

      {/* Responsive Adhkar Cards Grid: 1-col mobile, 2-col desktop */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {items.map((item) => {
          const current = Math.min(progress[item.id] ?? 0, item.targetCount);
          const remaining = Math.max(item.targetCount - current, 0);
          const isDone = remaining === 0;
          const showMeaning = !!expandedMeaning[item.id];
          const isPlaying = playingId === item.id;

          return (
            <article
              key={item.id}
              onClick={() => handleTapDhikr(item.id, item.targetCount)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleTapDhikr(item.id, item.targetCount);
                }
              }}
              aria-label={`${item.sourceEn} - ${remaining} ${t.adhkar.remaining}`}
              className={`touch-tap-fast flex cursor-pointer flex-col justify-between rounded-2xl border p-5 transition-colors focus-visible:outline-2 focus-visible:outline-[#1B5E4B] ${
                isDone
                  ? 'border-[#1B5E4B]/35 bg-[#E6ECE7] dark:border-[#4DB696]/35 dark:bg-[#182420]'
                  : 'border-[#DFDBD0] bg-[#EFECE4] hover:border-[#C7C2B4] active:bg-[#E7E3D9] dark:border-[#27312E] dark:bg-[#1B2220] dark:hover:border-[#34423E]'
              }`}
            >
              <div>
                {/* Unboxed metadata row with audio button & meaning toggle */}
                <div className="flex items-center justify-between gap-2 text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
                  <div className="flex items-center gap-2 truncate">
                    <span>
                      {lang === 'ar' ? item.sourceAr : item.sourceEn}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-tabular">
                      {item.targetCount} {t.adhkar.repeatLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {/* Audio Playback Button */}
                    <button
                      type="button"
                      onClick={(e) =>
                        handleAudioToggle(e, item.id, item.arabic)
                      }
                      aria-label={
                        isPlaying
                          ? lang === 'ar'
                            ? 'إيقاف الصوت'
                            : 'Stop audio'
                          : lang === 'ar'
                            ? 'استماع للذكر'
                            : 'Listen to Dhikr'
                      }
                      className={`touch-tap-fast flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-medium transition-colors ${
                        isPlaying
                          ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                          : 'text-[#3E4340] hover:bg-[#E3DFD4] dark:text-[#C5D1CB] dark:hover:bg-[#24312C]'
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="h-3.5 w-3.5 fill-current" />
                          <span className="whitespace-nowrap">
                            {lang === 'ar' ? 'جاري القراءة' : 'Playing'}
                          </span>
                        </>
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => toggleMeaning(e, item.id)}
                      className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-xl px-2.5 text-xs font-medium text-[#3E4340] hover:bg-[#E3DFD4] dark:text-[#C5D1CB] dark:hover:bg-[#24312C]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span className="whitespace-nowrap">
                        {showMeaning
                          ? t.adhkar.hideTranslation
                          : t.adhkar.showTranslation}
                      </span>
                    </button>

                    {current > 0 && (
                      <button
                        type="button"
                        onClick={(e) => handleResetItem(e, item.id)}
                        aria-label={t.adhkar.resetCategory}
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#5A5F5C] hover:bg-[#E3DFD4] dark:text-[#A0AAA6] dark:hover:bg-[#24312C]"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Arabic Script */}
                <p
                  dir="rtl"
                  className={`font-arabic-script mt-3 text-right text-[#262928] dark:text-[#E4E2DC] ${fontSizeClass}`}
                >
                  {item.arabic}
                </p>

                {/* Optional Transliteration & Translation / Virtue */}
                {showMeaning && (
                  <div className="mt-4 space-y-2 border-t border-[#DCD8CC] pt-3 text-xs leading-relaxed text-[#3E4340] dark:border-[#27312E] dark:text-[#C5D1CB]">
                    {lang !== 'ar' && (
                      <>
                        <p className="italic text-[#5A5F5C] dark:text-[#A0AAA6]">
                          {item.transliteration}
                        </p>
                        <p>{item.translation}</p>
                      </>
                    )}
                    <p className="font-medium text-[#1B5E4B] dark:text-[#4DB696]">
                      {lang === 'ar' ? item.benefitAr : item.benefitEn}
                    </p>
                  </div>
                )}
              </div>

              {/* Mobile-Friendly Tap Footer */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#DCD8CC] pt-3.5 dark:border-[#27312E]">
                <span className="text-xs font-medium text-[#5A5F5C] dark:text-[#A0AAA6]">
                  {isDone ? t.adhkar.doneLabel : t.adhkar.tapToCount}
                </span>

                <div
                  className={`flex min-h-[44px] min-w-[84px] items-center justify-center gap-2 rounded-xl px-4 font-tabular text-sm font-bold transition-colors ${
                    isDone
                      ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                      : 'bg-[#E2E8E2] text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]'
                  }`}
                >
                  {isDone ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>
                        {item.targetCount}/{item.targetCount}
                      </span>
                    </>
                  ) : (
                    <span>
                      {remaining} / {item.targetCount}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
