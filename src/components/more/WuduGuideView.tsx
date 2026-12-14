import React from 'react';
import {Droplets} from 'lucide-react';
import {WUDU_STEPS, WUDU_TIPS_AR} from '../../data/islamicModules';

export const WuduGuideView: React.FC = () => {
  return (
    <section className="space-y-5">
      {/* Sequential Wudu Steps Grid */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {WUDU_STEPS.map((step) => (
          <article
            key={step.stepNumber}
            className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E5EAE4] text-sm font-bold text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]">
                  {step.stepNumber}
                </span>
                <h3 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                  {step.titleAr}
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                {step.countLabelAr}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
              {step.detailAr}
            </p>
          </article>
        ))}
      </div>

      {/* Anti-Waste & Common Mistakes */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex items-center gap-2.5">
          <Droplets className="h-5 w-5 text-[#1B5E4B] dark:text-[#4DB696]" />
          <h3 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
            تنبيهات مهمة وتجنب الإسراف في الماء
          </h3>
        </div>
        <ul className="mt-3.5 space-y-2.5">
          {WUDU_TIPS_AR.map((tip) => (
            <li
              key={tip}
              className="rounded-xl bg-[#F6F5F0] px-4 py-3 text-xs leading-relaxed text-[#35403B] dark:bg-[#121615] dark:text-[#C5D1CB]"
            >
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
