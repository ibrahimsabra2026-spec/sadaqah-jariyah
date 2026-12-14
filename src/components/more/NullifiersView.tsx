import React from 'react';
import {AlertTriangle} from 'lucide-react';
import {WUDU_NULLIFIERS} from '../../data/islamicModules';

export const NullifiersView: React.FC = () => {
  return (
    <section className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {WUDU_NULLIFIERS.map((item, idx) => (
          <article
            key={item.id}
            className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]"
          >
            <div className="flex items-center gap-3">
              <span className="font-tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF6DF] text-sm font-bold text-[#9A6A16] dark:bg-[#261E0D] dark:text-[#B8924A]">
                {idx + 1}
              </span>
              <h3 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                {item.titleAr}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#35403B] dark:text-[#C5D1CB]">
              {item.summaryAr}
            </p>

            {item.fiqhNoteAr && (
              <div className="mt-3.5 rounded-xl bg-[#F6F5F0] p-3.5 text-xs leading-relaxed text-[#424E48] dark:bg-[#121615] dark:text-[#C5D1CB]">
                {item.fiqhNoteAr}
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Helpful Fiqh Reminder */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6A16] dark:text-[#B8924A]" />
        <p className="text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
          قاعدة فقهية ميسّرة: «اليقين لا يزول بالشك»؛ فمن تيقّن أنه توضأ ثم شكّ هل أحدث أم لا، فالأصل بقاء طهارته حتى يتيقن الحدث.
        </p>
      </div>
    </section>
  );
};
