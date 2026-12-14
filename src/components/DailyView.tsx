import React, {useState} from 'react';
import {ADHKAR_ITEMS} from '../data/adhkar';
import {AppLanguage, getUiCopy} from '../data/i18n';

export interface DailySnapshot {
  dateKey: string;
  tasbihCount: number;
  morningDone: number;
  morningTotal: number;
  eveningDone: number;
  eveningTotal: number;
}

interface DailyViewProps {
  lang: AppLanguage;
  history: Record<string, DailySnapshot>;
  todayKey: string;
  todayTasbih: number;
  dailyTasbihGoal: number;
  adhkarProgress: Record<string, number>;
  onChangeDailyGoal: (goal: number) => void;
}

function getLast7Days(): {key: string; dayOfWeek: number; dayNum: number}[] {
  const result = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    result.push({
      key,
      dayOfWeek: d.getDay(),
      dayNum: d.getDate(),
    });
  }
  return result;
}

export const DailyView: React.FC<DailyViewProps> = ({
  lang,
  history,
  todayKey,
  todayTasbih,
  dailyTasbihGoal,
  adhkarProgress,
  onChangeDailyGoal,
}) => {
  const t = getUiCopy(lang);
  const days = getLast7Days();
  const [selectedDayKey, setSelectedDayKey] = useState(todayKey);

  const morningItems = ADHKAR_ITEMS.filter((i) => i.category === 'morning');
  const eveningItems = ADHKAR_ITEMS.filter((i) => i.category === 'evening');

  const liveMorningDone = morningItems.filter(
    (i) => (adhkarProgress[i.id] ?? 0) >= i.targetCount
  ).length;
  const liveEveningDone = eveningItems.filter(
    (i) => (adhkarProgress[i.id] ?? 0) >= i.targetCount
  ).length;

  const getSnapshot = (key: string): DailySnapshot => {
    if (key === todayKey) {
      return {
        dateKey: todayKey,
        tasbihCount: todayTasbih,
        morningDone: liveMorningDone,
        morningTotal: morningItems.length,
        eveningDone: liveEveningDone,
        eveningTotal: eveningItems.length,
      };
    }
    return (
      history[key] ?? {
        dateKey: key,
        tasbihCount: 0,
        morningDone: 0,
        morningTotal: morningItems.length,
        eveningDone: 0,
        eveningTotal: eveningItems.length,
      }
    );
  };

  const activeSnapshot = getSnapshot(selectedDayKey);

  // Calculate active streak ending today
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    const snap = getSnapshot(days[i].key);
    if (snap.tasbihCount > 0 || snap.morningDone > 0 || snap.eveningDone > 0) {
      streak++;
    } else if (i < days.length - 1) {
      break;
    }
  }

  const tasbihPct = Math.min(
    Math.round((activeSnapshot.tasbihCount / Math.max(dailyTasbihGoal, 1)) * 100),
    100
  );
  const morningPct = Math.round(
    (activeSnapshot.morningDone / Math.max(activeSnapshot.morningTotal, 1)) * 100
  );
  const eveningPct = Math.round(
    (activeSnapshot.eveningDone / Math.max(activeSnapshot.eveningTotal, 1)) * 100
  );

  const renderRingCard = (
    title: string,
    valueLabel: string,
    pct: number,
    statusLabel: string
  ) => {
    const r = 24;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - pct / 100);
    return (
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 sm:p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div>
          <p className="text-xs font-medium text-[#5D6B64] dark:text-[#98A8A0]">
            {title}
          </p>
          <p className="font-tabular mt-1 text-2xl font-bold text-[#262928] dark:text-[#E4E2DC]">
            {valueLabel}
          </p>
          <p className="mt-1 text-xs text-[#1B5E4B] dark:text-[#4DB696]">
            {statusLabel}
          </p>
        </div>

        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
          <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90">
            <circle
              cx="30"
              cy="30"
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              className="text-[#E9EEEC] dark:text-[#27312E]"
            />
            <circle
              cx="30"
              cy="30"
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={offset}
              className="text-[#1B5E4B] transition-[stroke-dashoffset] duration-300 dark:text-[#4DB696]"
            />
          </svg>
          <span className="font-tabular absolute text-xs font-bold text-[#262928] dark:text-[#E4E2DC]">
            {pct}%
          </span>
        </div>
      </div>
    );
  };

  const getStatusText = (done: number, total: number) => {
    if (done >= total && total > 0) return t.daily.completed;
    if (done > 0) return t.daily.inProgress;
    return t.daily.notStarted;
  };

  return (
    <section className="space-y-5">
      {/* Header & Streak */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
            {t.daily.title}
          </h2>
          <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
            {t.daily.subtitle}
          </p>
        </div>
        <div className="text-end">
          <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
            {t.daily.streakLabel}
          </p>
          <p className="font-tabular text-lg font-bold text-[#1B5E4B] dark:text-[#4DB696]">
            {streak} {t.daily.daysUnit}
          </p>
        </div>
      </div>

      {/* Horizontal 7-Day Scroller */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        {days.map((day) => {
          const active = day.key === selectedDayKey;
          return (
            <button
              key={day.key}
              type="button"
              onClick={() => setSelectedDayKey(day.key)}
              className={`touch-tap-fast flex min-h-[58px] min-w-[54px] flex-1 flex-col items-center justify-center rounded-2xl px-2 py-2 transition-colors ${
                active
                  ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                  : 'border border-[#DFDBD0] bg-[#EFECE4] text-[#424E48] hover:bg-[#EEF2EF] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#C5D1CB]'
              }`}
            >
              <span className="text-[11px] font-medium">
                {t.daily.daysShort[day.dayOfWeek] ?? ''}
              </span>
              <span className="font-tabular mt-0.5 text-sm font-bold">
                {day.dayNum}
              </span>
            </button>
          );
        })}
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {renderRingCard(
          t.daily.morningGoal,
          `${activeSnapshot.morningDone}/${activeSnapshot.morningTotal}`,
          morningPct,
          getStatusText(activeSnapshot.morningDone, activeSnapshot.morningTotal)
        )}
        {renderRingCard(
          t.daily.eveningGoal,
          `${activeSnapshot.eveningDone}/${activeSnapshot.eveningTotal}`,
          eveningPct,
          getStatusText(activeSnapshot.eveningDone, activeSnapshot.eveningTotal)
        )}
        {renderRingCard(
          t.daily.todayTasbih,
          `${activeSnapshot.tasbihCount}`,
          tasbihPct,
          `${t.daily.tasbihGoal}: ${dailyTasbihGoal}`
        )}
      </div>

      {/* Daily Goal Stepper */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#262928] dark:text-[#E4E2DC]">
              {t.daily.dailyTargetLabel}
            </p>
            <p className="font-tabular mt-0.5 text-xs text-[#5D6B64] dark:text-[#98A8A0]">
              {dailyTasbihGoal}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {[100, 300, 500, 1000].map((goalOpt) => (
              <button
                key={goalOpt}
                type="button"
                onClick={() => onChangeDailyGoal(goalOpt)}
                className={`touch-tap-fast flex min-h-[44px] min-w-[56px] items-center justify-center rounded-xl px-3 font-tabular text-xs font-semibold transition-colors ${
                  dailyTasbihGoal === goalOpt
                    ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                    : 'bg-[#E7E3D9] text-[#424E48] hover:bg-[#E7ECE9] dark:bg-[#121615] dark:text-[#C5D1CB]'
                }`}
              >
                {goalOpt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
