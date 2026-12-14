import React from 'react';
import {ShieldAlert} from 'lucide-react';
import {PROHIBITIONS_LIST} from '../../data/islamicModules';

export const ProhibitionsView: React.FC = () => {
  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-5 w-5 text-[#B43C3C] dark:text-[#E57373]" />
          <h2 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
            المنكرات والمحرمات وسبل الوقاية والتوبة
          </h2>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
          التعرف على كبائر الذنوب والمنكرات يعين المسلم على اجتنابها وحفظ قلبه وعمله، وباب التوبة مفتوح دائماً لمن صدق مع الله.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {PROHIBITIONS_LIST.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]"
          >
            <div>
              <h3 className="text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                {item.titleAr}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#35403B] dark:text-[#C5D1CB]">
                {item.descriptionAr}
              </p>
              <p
                dir="rtl"
                className="font-arabic-script mt-3 text-right text-base leading-loose text-[#1B5E4B] dark:text-[#4DB696]"
              >
                {item.evidenceAr}
              </p>
            </div>

            <div className="mt-4 border-t border-[#E2DED4] pt-3.5 text-xs leading-relaxed text-[#424E48] dark:border-[#27312E] dark:text-[#C5D1CB]">
              <span className="font-bold text-[#262928] dark:text-[#E4E2DC]">
                العلاج والتوبة:{' '}
              </span>
              {item.remedyAr}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
