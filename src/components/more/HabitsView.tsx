import React, {useState} from 'react';
import {Check, HeartHandshake} from 'lucide-react';
import {AppLanguage} from '../../data/i18n';
import {HabitCategory, ISLAMIC_HABITS} from '../../data/quizzesAndHabits';
import {useLocalStorage} from '../../hooks/useLocalStorage';

interface HabitsViewProps {
  lang: AppLanguage;
}

function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(now.getDate()).padStart(2, '0')}`;
}

export const HabitsView: React.FC<HabitsViewProps> = ({lang}) => {
  const [activeTab, setActiveTab] = useState<HabitCategory>('beloved-deeds');
  const todayKey = getTodayKey();

  const [dailyChecks, setDailyChecks] = useLocalStorage<{
    date: string;
    ids: string[];
  }>('sakina_daily_habits_checked', {date: todayKey, ids: []});

  const checkedIds = dailyChecks.date === todayKey ? dailyChecks.ids : [];

  const toggleHabit = (id: string) => {
    const currentList = dailyChecks.date === todayKey ? dailyChecks.ids : [];
    const nextList = currentList.includes(id)
      ? currentList.filter((item) => item !== id)
      : [...currentList, id];
    setDailyChecks({date: todayKey, ids: nextList});
  };

  const items = ISLAMIC_HABITS.filter((h) => h.category === activeTab);

  return (
    <section className="space-y-5">
      {/* Header & Daily Progress */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4ECE7] text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]">
            <HeartHandshake className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
              عادات محببة وأخلاق المسلم
            </h2>
            <p className="mt-0.5 text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
              أعمال يحبها الله ورسوله ﷺ وخطوات عملية لترسيخ الخلق الحسن يومياً
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#F6F5F0] px-4 py-2 text-center dark:bg-[#161C1A]">
          <span className="block text-[11px] text-[#5A5F5C] dark:text-[#A0AAA6]">
            {lang === 'ar' ? 'تطبيق اليوم' : 'Today'}
          </span>
          <span className="font-tabular text-base font-bold text-[#1B5E4B] dark:text-[#4DB696]">
            {checkedIds.length} / {ISLAMIC_HABITS.length}
          </span>
        </div>
      </div>

      {/* Category Tabs */}
      <div
        role="tablist"
        className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#EAE6DC] p-1.5 dark:bg-[#161C1A]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'beloved-deeds'}
          onClick={() => setActiveTab('beloved-deeds')}
          className={`touch-tap-fast min-h-[44px] flex-1 rounded-xl px-4 text-xs font-bold whitespace-nowrap transition-colors ${
            activeTab === 'beloved-deeds'
              ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
              : 'text-[#5A5F5C] dark:text-[#A0AAA6]'
          }`}
        >
          أعمال يحبها الله ورسوله ﷺ
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ethics'}
          onClick={() => setActiveTab('ethics')}
          className={`touch-tap-fast min-h-[44px] flex-1 rounded-xl px-4 text-xs font-bold whitespace-nowrap transition-colors ${
            activeTab === 'ethics'
              ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
              : 'text-[#5A5F5C] dark:text-[#A0AAA6]'
          }`}
        >
          الالتزام بالدين والخلق الحسن
        </button>
      </div>

      {/* Habits Cards Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {items.map((habit) => {
          const isChecked = checkedIds.includes(habit.id);
          return (
            <article
              key={habit.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                isChecked
                  ? 'border-[#1B5E4B]/40 bg-[#E6ECE7] dark:border-[#4DB696]/40 dark:bg-[#182420]'
                  : 'border-[#DFDBD0] bg-[#EFECE4] dark:border-[#27312E] dark:bg-[#1B2220]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                    {habit.titleAr}
                  </h3>
                  <button
                    type="button"
                    onClick={() => toggleHabit(habit.id)}
                    aria-label={isChecked ? 'Unmark habit' : 'Mark habit practiced today'}
                    className={`touch-tap-fast flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isChecked
                        ? 'border-[#1B5E4B] bg-[#1B5E4B] text-[#F6F5F0] dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                        : 'border-[#D4CFC2] bg-[#F6F5F0] text-[#5A5F5C] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#A0AAA6]'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#3E4340] dark:text-[#C5D1CB]">
                  {habit.descriptionAr}
                </p>

                <p
                  dir="rtl"
                  className="font-arabic-script mt-3 text-right text-base leading-loose text-[#1B5E4B] dark:text-[#4DB696]"
                >
                  {habit.evidenceAr}
                </p>
              </div>

              <div className="mt-4 rounded-xl bg-[#F6F5F0] px-3.5 py-2.5 text-xs leading-relaxed text-[#5A5F5C] dark:bg-[#161C1A] dark:text-[#A0AAA6]">
                <span className="font-bold text-[#B8924A]">تطبيق عملي: </span>
                {habit.practiceTipAr}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
