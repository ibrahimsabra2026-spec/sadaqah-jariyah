import React, {useMemo, useState} from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  CloudSun,
  Flower2,
  Leaf,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Snowflake,
  Sun,
} from 'lucide-react';
import {AppLanguage, getLanguageMeta, isRtlLanguage} from '../../data/i18n';
import {
  ALL_SEASONS,
  CalendarDayCell,
  getAstronomicalSeason,
  getGregorianMonthCalendar,
  getHijriDateParts,
  getUpcomingIslamicOccasions,
  isSacredHijriMonth,
  SACRED_MONTHS_LIST,
  SeasonId,
} from '../../utils/hijriCalendar';

interface OccasionsViewProps {
  lang: AppLanguage;
  hijriOffset: number;
  onChangeOffset: (nextOffset: number) => void;
}

const SEASON_ICONS: Record<SeasonId, typeof Sun> = {
  spring: Flower2,
  summer: Sun,
  autumn: Leaf,
  winter: Snowflake,
};

const WEEK_HEADERS_AR = [
  'سبت',
  'أحد',
  'إثنين',
  'ثلاثاء',
  'أربعاء',
  'خميس',
  'جمعة',
];

const WEEK_HEADERS_EN = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export const OccasionsView: React.FC<OccasionsViewProps> = ({
  lang,
  hijriOffset,
  onChangeOffset,
}) => {
  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date>(today);

  const hijriParts = useMemo(
    () => getHijriDateParts(today, hijriOffset),
    [today, hijriOffset]
  );
  const currentSeason = useMemo(() => getAstronomicalSeason(today), [today]);
  const todayIsSacred = isSacredHijriMonth(hijriParts.month);

  const occasions = useMemo(
    () => getUpcomingIslamicOccasions(today, hijriOffset),
    [today, hijriOffset]
  );

  const calendarData = useMemo(
    () => getGregorianMonthCalendar(viewYear, viewMonth, hijriOffset),
    [viewYear, viewMonth, hijriOffset]
  );

  const selectedCell: CalendarDayCell | undefined = useMemo(() => {
    return (
      calendarData.cells.find(
        (c) =>
          c.date.getFullYear() === selectedDate.getFullYear() &&
          c.date.getMonth() === selectedDate.getMonth() &&
          c.date.getDate() === selectedDate.getDate()
      ) ?? {
        date: selectedDate,
        gregorianDay: selectedDate.getDate(),
        isCurrentMonth: selectedDate.getMonth() === viewMonth,
        isToday: false,
        hijri: getHijriDateParts(selectedDate, hijriOffset),
        isSacredMonth: isSacredHijriMonth(
          getHijriDateParts(selectedDate, hijriOffset).month
        ),
      }
    );
  }, [calendarData.cells, hijriOffset, selectedDate, viewMonth]);

  const locale = getLanguageMeta(lang).locale;

  const gregorianFormatted = useMemo(() => {
    return new Intl.DateTimeFormat(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(today);
  }, [locale, today]);

  const viewMonthLabel = useMemo(() => {
    const d = new Date(viewYear, viewMonth, 1);
    return new Intl.DateTimeFormat(locale, {
      month: 'long',
      year: 'numeric',
    }).format(d);
  }, [locale, viewMonth, viewYear]);

  const formatTargetGregorian = (date: Date) =>
    new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleGoToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setSelectedDate(today);
  };

  const ActiveSeasonIcon = SEASON_ICONS[currentSeason.id];
  const inspectedSeason = getAstronomicalSeason(selectedCell.date);
  const isRtl = isRtlLanguage(lang);
  const PrevChevron = isRtl ? ChevronRight : ChevronLeft;
  const NextChevron = isRtl ? ChevronLeft : ChevronRight;

  return (
    <section className="space-y-5">
      {/* Today's Hijri & Gregorian Hero Card */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#5D6B64] dark:text-[#98A8A0]">
              <Calendar className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
              <span>
                {lang === 'ar'
                  ? 'التقويم الهجري والميلادي'
                  : 'Hijri & Gregorian Calendar'}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#262928] dark:text-[#E4E2DC]">
              {lang === 'ar'
                ? `${hijriParts.weekdayAr}، ${hijriParts.day} ${hijriParts.monthNameAr} ${hijriParts.year} هـ`
                : `${hijriParts.weekdayEn}, ${hijriParts.day} ${hijriParts.monthNameEn} ${hijriParts.year} AH`}
            </h2>
            <p className="font-tabular text-sm text-[#5D6B64] dark:text-[#98A8A0]">
              {gregorianFormatted}
            </p>
          </div>

          {/* Fine-tune Sighting Offset (-2 to +2 days) */}
          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <span className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
              {lang === 'ar' ? 'تعديل الرؤية الهلالية' : 'Sighting Offset'}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={hijriOffset <= -2}
                onClick={() => onChangeOffset(Math.max(-2, hijriOffset - 1))}
                aria-label="Decrease Hijri offset"
                className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#DFDBD0] text-[#262928] disabled:opacity-40 dark:border-[#2D3935] dark:text-[#E4E2DC]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-tabular min-w-[52px] text-center text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {hijriOffset > 0 ? `+${hijriOffset}` : hijriOffset}{' '}
                {lang === 'ar' ? 'ي' : 'd'}
              </span>
              <button
                type="button"
                disabled={hijriOffset >= 2}
                onClick={() => onChangeOffset(Math.min(2, hijriOffset + 1))}
                aria-label="Increase Hijri offset"
                className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#DFDBD0] text-[#262928] disabled:opacity-40 dark:border-[#2D3935] dark:text-[#E4E2DC]"
              >
                <Plus className="h-4 w-4" />
              </button>
              {hijriOffset !== 0 && (
                <button
                  type="button"
                  onClick={() => onChangeOffset(0)}
                  aria-label="Reset offset"
                  className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#DFDBD0] text-[#5D6B64] dark:border-[#2D3935] dark:text-[#98A8A0]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Monthly Hijri + Gregorian Calendar Grid */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 sm:p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFDBD0] pb-4 dark:border-[#27312E]">
          <div>
            <h3 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
              {viewMonthLabel}
            </h3>
            <p className="text-xs font-medium text-[#1B5E4B] dark:text-[#4DB696]">
              {lang === 'ar'
                ? calendarData.hijriSpanAr
                : calendarData.hijriSpanEn}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label={lang === 'ar' ? 'الشهر السابق' : 'Previous month'}
              className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] text-[#262928] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            >
              <PrevChevron className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleGoToday}
              className="touch-tap-fast min-h-[44px] rounded-xl bg-[#E5EAE4] px-3.5 text-xs font-semibold text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]"
            >
              {lang === 'ar' ? 'اليوم' : 'Today'}
            </button>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label={lang === 'ar' ? 'الشهر التالي' : 'Next month'}
              className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] text-[#262928] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            >
              <NextChevron className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="mt-3 grid grid-cols-7 gap-1 text-center">
          {(lang === 'ar' ? WEEK_HEADERS_AR : WEEK_HEADERS_EN).map((dayName) => (
            <div
              key={dayName}
              className="py-1.5 text-[11px] font-semibold text-[#5D6B64] dark:text-[#98A8A0]"
            >
              {dayName}
            </div>
          ))}
        </div>

        {/* Day Cells */}
        <div className="grid grid-cols-7 gap-1.5">
          {calendarData.cells.map((cell) => {
            const isSelected =
              cell.date.getFullYear() === selectedCell.date.getFullYear() &&
              cell.date.getMonth() === selectedCell.date.getMonth() &&
              cell.date.getDate() === selectedCell.date.getDate();

            return (
              <button
                key={cell.date.toISOString()}
                type="button"
                onClick={() => {
                  setSelectedDate(cell.date);
                  if (!cell.isCurrentMonth) {
                    setViewYear(cell.date.getFullYear());
                    setViewMonth(cell.date.getMonth());
                  }
                }}
                className={`touch-tap-fast relative flex min-h-[54px] flex-col items-center justify-center rounded-xl border p-1 transition-colors sm:min-h-[60px] ${
                  isSelected
                    ? 'border-[#1B5E4B] bg-[#1B5E4B] text-white dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                    : cell.isToday
                      ? 'border-[#1B5E4B] bg-[#E5EAE4] text-[#262928] dark:border-[#4DB696] dark:bg-[#222E2A] dark:text-[#E4E2DC]'
                      : cell.isSacredMonth && cell.isCurrentMonth
                        ? 'border-[#B8924A]/40 bg-[#F6F1E5] text-[#262928] dark:border-[#B8924A]/35 dark:bg-[#242119] dark:text-[#E4E2DC]'
                        : cell.isCurrentMonth
                          ? 'border-[#DFDBD0]/80 bg-[#F6F5F0] text-[#262928] hover:border-[#1B5E4B]/40 dark:border-[#27312E] dark:bg-[#161C1A] dark:text-[#E4E2DC]'
                          : 'border-transparent bg-transparent text-[#8F9994] opacity-50 dark:text-[#6E7A74]'
                }`}
              >
                <span className="font-tabular text-sm font-bold leading-none">
                  {cell.gregorianDay}
                </span>
                <span
                  className={`font-tabular mt-1 text-[11px] font-medium leading-none ${
                    isSelected
                      ? 'opacity-90'
                      : 'text-[#1B5E4B] dark:text-[#4DB696]'
                  }`}
                >
                  {cell.hijri.day}
                </span>
                {cell.occasionTitleAr && (
                  <span
                    className={`mt-0.5 h-1 w-4 rounded-full ${
                      isSelected ? 'bg-white dark:bg-[#121615]' : 'bg-[#B8924A]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Day Inspector */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] p-3.5 dark:border-[#27312E] dark:bg-[#161C1A]">
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
              {lang === 'ar'
                ? `${selectedCell.hijri.weekdayAr}، ${selectedCell.hijri.day} ${selectedCell.hijri.monthNameAr} ${selectedCell.hijri.year} هـ`
                : `${selectedCell.hijri.weekdayEn}, ${selectedCell.hijri.day} ${selectedCell.hijri.monthNameEn} ${selectedCell.hijri.year} AH`}
            </p>
            <p className="font-tabular text-xs text-[#5D6B64] dark:text-[#98A8A0]">
              {formatTargetGregorian(selectedCell.date)} ·{' '}
              {lang === 'ar' ? inspectedSeason.nameAr : inspectedSeason.nameEn}
            </p>
            {selectedCell.occasionTitleAr && (
              <p className="text-xs font-semibold text-[#8C6A2B] dark:text-[#D4AF6A]">
                {lang === 'ar'
                  ? selectedCell.occasionTitleAr
                  : selectedCell.occasionTitleEn}
              </p>
            )}
          </div>

          {selectedCell.isSacredMonth && (
            <span className="text-xs font-semibold text-[#8C6A2B] dark:text-[#D4AF6A]">
              {lang === 'ar' ? 'من الأشهر الحرم' : 'Sacred Month'}
            </span>
          )}
        </div>
      </div>

      {/* Seasons & Sacred Months Two-Column Section */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Four Sacred Months Card (الأشهر الحرام) */}
        <div
          className={`rounded-2xl border p-5 ${
            todayIsSacred
              ? 'border-[#B8924A] bg-[#F5EFE2] dark:border-[#B8924A]/60 dark:bg-[#221F17]'
              : 'border-[#DFDBD0] bg-[#EFECE4] dark:border-[#27312E] dark:bg-[#1B2220]'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B8924A]/15 text-[#8C6A2B] dark:text-[#D4AF6A]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                  {lang === 'ar'
                    ? 'الأشهر الحُرُم في الإسلام'
                    : 'The Four Sacred Months'}
                </h3>
                <p className="text-xs font-semibold text-[#8C6A2B] dark:text-[#D4AF6A]">
                  {todayIsSacred
                    ? lang === 'ar'
                      ? `أنت الآن في شهر حرام (${hijriParts.monthNameAr})`
                      : `Currently in a Sacred Month (${hijriParts.monthNameEn})`
                    : lang === 'ar'
                      ? `الشهر الحالي (${hijriParts.monthNameAr}) ليس من الأشهر الحرم`
                      : `Current month (${hijriParts.monthNameEn}) is not a Sacred Month`}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
            {lang === 'ar'
              ? '﴿إِنَّ عِدَّةَ الشُّهُورِ عِندَ اللَّهِ اثْنَا عَشَرَ شَهْرًا... مِنْهَا أَرْبَعَةٌ حُرُمٌ﴾ — تُعظَّم فيها الطاعات ويشتد فيها النهي عن الظلم والآثام.'
              : 'Allah ordained four Sacred Months in the lunar year where good deeds are magnified and wrongdoing is strictly forbidden.'}
          </p>

          <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {SACRED_MONTHS_LIST.map((m) => {
              const isNow = hijriParts.month === m.monthNumber;
              return (
                <div
                  key={m.monthNumber}
                  className={`rounded-xl border p-3 ${
                    isNow
                      ? 'border-[#1B5E4B] bg-[#EFECE4] dark:border-[#4DB696] dark:bg-[#1B2220]'
                      : 'border-[#DFDBD0] bg-[#F6F5F0]/80 dark:border-[#27312E] dark:bg-[#161C1A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                      {lang === 'ar' ? m.nameAr : m.nameEn}
                    </span>
                    {isNow && (
                      <span className="text-[11px] font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                        {lang === 'ar' ? 'الحالي' : 'Now'}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                    {lang === 'ar' ? m.noteAr : m.noteEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Seasons Card (فصول السنة) */}
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EAE4] text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]">
              <CloudSun className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                {lang === 'ar' ? 'فصول السنة' : 'Seasons of the Year'}
              </h3>
              <p className="text-xs font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                {lang === 'ar'
                  ? `الفصل الحالي: فصل ${currentSeason.nameAr}`
                  : `Current Season: ${currentSeason.nameEn}`}
              </p>
            </div>
          </div>

          {/* Active Season Highlight */}
          <div className="mt-3 rounded-xl border border-[#1B5E4B]/25 bg-[#F6F5F0] p-3.5 dark:border-[#4DB696]/25 dark:bg-[#161C1A]">
            <div className="flex items-center gap-2">
              <ActiveSeasonIcon className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
              <span className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                {lang === 'ar' ? currentSeason.nameAr : currentSeason.nameEn}
              </span>
              <span className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                · {lang === 'ar' ? currentSeason.rangeAr : currentSeason.rangeEn}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
              {lang === 'ar'
                ? currentSeason.reflectionAr
                : currentSeason.reflectionEn}
            </p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {ALL_SEASONS.map((s) => {
              const SIcon = SEASON_ICONS[s.id];
              const isCurrent = s.id === currentSeason.id;
              return (
                <div
                  key={s.id}
                  className={`rounded-xl border p-3 ${
                    isCurrent
                      ? 'border-[#1B5E4B] bg-[#E5EAE4] dark:border-[#4DB696] dark:bg-[#222E2A]'
                      : 'border-[#DFDBD0] bg-[#F6F5F0]/70 dark:border-[#27312E] dark:bg-[#161C1A]'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <SIcon className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
                    <span className="text-xs font-bold text-[#262928] dark:text-[#E4E2DC]">
                      {lang === 'ar' ? s.nameAr : s.nameEn}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
                    {lang === 'ar' ? s.rangeAr : s.rangeEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Occasions Countdown Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
          {lang === 'ar'
            ? 'العد التنازلي للمناسبات الإسلامية'
            : 'Countdown to Islamic Occasions'}
        </h3>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {occasions.map((occ) => {
            const isToday = occ.daysRemaining === 0;
            return (
              <div
                key={occ.id}
                className={`flex items-center justify-between gap-4 rounded-2xl border p-4 sm:p-5 ${
                  isToday
                    ? 'border-[#1B5E4B] bg-[#EFF6F3] dark:border-[#4DB696] dark:bg-[#192622]'
                    : 'border-[#DFDBD0] bg-[#EFECE4] dark:border-[#27312E] dark:bg-[#1B2220]'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <h4 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                    {lang === 'ar' ? occ.titleAr : occ.titleEn}
                  </h4>
                  <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                    {lang === 'ar' ? occ.subtitleAr : occ.subtitleEn}
                  </p>
                  <p className="font-tabular text-xs font-medium text-[#424E48] dark:text-[#C5D1CB]">
                    {lang === 'ar' ? occ.hijriLabelAr : occ.hijriLabelEn} ·{' '}
                    {formatTargetGregorian(occ.targetGregorianDate)}
                  </p>
                </div>

                <div className="shrink-0 rounded-2xl bg-[#E5EAE4] px-4 py-2.5 text-center dark:bg-[#222E2A]">
                  {isToday ? (
                    <span className="text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                      {lang === 'ar' ? 'اليوم' : 'Today'}
                    </span>
                  ) : (
                    <>
                      <span className="font-tabular block text-2xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                        {occ.daysRemaining}
                      </span>
                      <span className="block text-[11px] font-medium text-[#424E48] dark:text-[#C5D1CB]">
                        {lang === 'ar' ? 'يوم متبقي' : 'days left'}
                      </span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
