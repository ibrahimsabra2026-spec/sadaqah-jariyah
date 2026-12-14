import React, {useState} from 'react';
import {Check, RotateCcw} from 'lucide-react';
import {AppLanguage} from '../../data/i18n';
import {UMRAH_STEPS} from '../../data/islamicModules';
import {useLocalStorage} from '../../hooks/useLocalStorage';

interface UmrahGuideViewProps {
  lang: AppLanguage;
}

export const UmrahGuideView: React.FC<UmrahGuideViewProps> = ({lang}) => {
  const [audience, setAudience] = useState<'men' | 'women'>('men');
  const [completedSteps, setCompletedSteps] = useLocalStorage<string[]>(
    'sakina_umrah_steps_done',
    []
  );

  const toggleStep = (id: string) => {
    setCompletedSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="space-y-5">
      {/* Men / Women Segmented Selector & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div
          role="tablist"
          aria-label="Umrah guide mode"
          className="flex items-center gap-1.5 rounded-xl bg-[#E7E3D9] p-1 dark:bg-[#121615]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={audience === 'men'}
            onClick={() => setAudience('men')}
            className={`touch-tap-fast min-h-[44px] rounded-lg px-5 text-xs font-bold whitespace-nowrap transition-colors ${
              audience === 'men'
                ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                : 'text-[#5D6B64] dark:text-[#98A8A0]'
            }`}
          >
            عمرة الرجال
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={audience === 'women'}
            onClick={() => setAudience('women')}
            className={`touch-tap-fast min-h-[44px] rounded-lg px-5 text-xs font-bold whitespace-nowrap transition-colors ${
              audience === 'women'
                ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                : 'text-[#5D6B64] dark:text-[#98A8A0]'
            }`}
          >
            عمرة النساء
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-tabular text-xs font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
            {completedSteps.length} / {UMRAH_STEPS.length}
          </span>
          {completedSteps.length > 0 && (
            <button
              type="button"
              onClick={() => setCompletedSteps([])}
              className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DFDBD0] px-3.5 text-xs font-medium text-[#424E48] dark:border-[#2D3935] dark:text-[#C5D1CB]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Chronological Steps */}
      <div className="space-y-4">
        {UMRAH_STEPS.map((step) => {
          const isDone = completedSteps.includes(step.id);
          const specificNote =
            audience === 'men' ? step.menNoteAr : step.womenNoteAr;

          return (
            <article
              key={step.id}
              className={`rounded-2xl border p-5 transition-colors ${
                isDone
                  ? 'border-[#1B5E4B]/35 bg-[#E8ECE6] dark:border-[#4DB696]/35 dark:bg-[#182420]'
                  : 'border-[#DFDBD0] bg-[#EFECE4] dark:border-[#27312E] dark:bg-[#1B2220]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B5E4B] text-sm font-bold text-white dark:bg-[#4DB696] dark:text-[#121615]">
                    {step.stepNumber}
                  </span>
                  <h3 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                    {step.titleAr}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => toggleStep(step.id)}
                  aria-label={`Toggle step ${step.stepNumber}`}
                  className={`touch-tap-fast flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isDone
                      ? 'border-[#1B5E4B] bg-[#1B5E4B] text-white dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                      : 'border-[#D4DCD7] text-[#5D6B64] hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:text-[#98A8A0]'
                  }`}
                >
                  <Check className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#35403B] dark:text-[#C5D1CB]">
                {step.descriptionAr}
              </p>

              {/* Men vs Women Specific Guidance */}
              <div className="mt-3.5 rounded-xl bg-[#F6F5F0] p-3.5 dark:bg-[#121615]">
                <p className="text-xs font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                  {audience === 'men'
                    ? 'الأحكام الخاصة بالرجال:'
                    : 'الأحكام والضوابط الخاصة بالنساء:'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
                  {specificNote}
                </p>
              </div>

              {step.duaAr && (
                <p
                  dir="rtl"
                  className="font-arabic-script mt-3.5 border-t border-[#E2DED4] pt-3 text-right text-lg leading-loose text-[#1B5E4B] dark:border-[#27312E] dark:text-[#4DB696]"
                >
                  {step.duaAr}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
