import React, {useMemo} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  BookOpenText,
  CalendarClock,
  Droplets,
  HandHeart,
  HeartHandshake,
  Landmark,
  ShieldAlert,
} from 'lucide-react';
import {AppLanguage, getUiCopy, isRtlLanguage} from '../data/i18n';
import {
  getHijriDateParts,
  getUpcomingIslamicOccasions,
} from '../utils/hijriCalendar';
import {OccasionsView} from './more/OccasionsView';
import {HadithsView} from './more/HadithsView';
import {UmrahGuideView} from './more/UmrahGuideView';
import {WuduGuideView} from './more/WuduGuideView';
import {NullifiersView} from './more/NullifiersView';
import {ProhibitionsView} from './more/ProhibitionsView';
import {StoriesView} from './more/StoriesView';
import {QuizzesView} from './more/QuizzesView';
import {HabitsView} from './more/HabitsView';
import {DuasView} from './more/DuasView';

export type MoreSectionId =
  | 'duas'
  | 'quizzes'
  | 'habits'
  | 'occasions'
  | 'hadiths'
  | 'umrah'
  | 'wudu'
  | 'nullifiers'
  | 'prohibitions'
  | 'stories';

export interface MoreSectionMeta {
  id: MoreSectionId;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  icon: typeof CalendarClock;
}

export const MORE_SECTIONS: MoreSectionMeta[] = [
  {
    id: 'duas',
    titleAr: 'أدعية المسلم الشاملة',
    titleEn: 'Comprehensive Muslim Duas',
    descAr: 'أدعية النوم والضيق والفرح والحزن والشفاء والمنزل والسفر والهداية',
    descEn: 'Duas for sleep, distress, gratitude, healing, home, travel & guidance',
    icon: HandHeart,
  },
  {
    id: 'quizzes',
    titleAr: 'الاختبارات الدينية',
    titleEn: 'Islamic Quizzes',
    descAr: 'مستوى الصغار والكبار مع أسئلة «أكمل الآية» والنتيجة من ١٠٠',
    descEn: 'Kids & Adults levels with Complete-the-Verse & score /100',
    icon: Award,
  },
  {
    id: 'habits',
    titleAr: 'عادات محببة وأخلاق المسلم',
    titleEn: 'Beloved Habits & Ethics',
    descAr: 'أعمال يحبها الله ورسوله ﷺ والالتزام اليومي بالخلق الحسن',
    descEn: 'Deeds beloved to Allah & daily Islamic character checklist',
    icon: HeartHandshake,
  },
  {
    id: 'occasions',
    titleAr: 'المناسبات الإسلامية والتقويم',
    titleEn: 'Islamic Occasions & Calendar',
    descAr: 'التاريخ الهجري والميلادي والعد التنازلي لرمضان والأعياد',
    descEn: 'Hijri & Gregorian dates plus countdown to Ramadan & Eids',
    icon: CalendarClock,
  },
  {
    id: 'hadiths',
    titleAr: 'الأحاديث الشريفة',
    titleEn: 'Authentic Hadiths',
    descAr: 'أحاديث مصنفة حسب الموضوع مع الشرح والبحث والمفضلة',
    descEn: 'Topic-organized Hadiths with narrators, sources & bookmarks',
    icon: BookMarked,
  },
  {
    id: 'umrah',
    titleAr: 'طريقة أداء العمرة',
    titleEn: 'Umrah Guide (Men & Women)',
    descAr: 'دليل خطوة بخطوة لعمرة الرجال وعمرة النساء من الإحرام للتحلل',
    descEn: 'Chronological guide with separate Men & Women rulings',
    icon: Landmark,
  },
  {
    id: 'wudu',
    titleAr: 'طريقة الوضوء',
    titleEn: 'How to Perform Wudu',
    descAr: 'الخطوات المرتبة للوضوء الصحيح وتنبيهات تجنب الإسراف',
    descEn: 'Step-by-step ablution sequence with water-saving tips',
    icon: Droplets,
  },
  {
    id: 'nullifiers',
    titleAr: 'نواقض الوضوء',
    titleEn: 'Wudu Nullifiers',
    descAr: 'بيان النواقض المعتمدة مع توضيح الخلاف الفقهي بأسلوب ميسر',
    descEn: 'Clear list of nullifiers with balanced fiqh explanations',
    icon: AlertTriangle,
  },
  {
    id: 'prohibitions',
    titleAr: 'المنكرات والمحرمات',
    titleEn: 'Prohibitions & Major Sins',
    descAr: 'التحذير من الكبائر بالأدلة الشرعية وخطوات التوبة العملية',
    descEn: 'Major prohibitions with scriptural evidence and repentance guide',
    icon: ShieldAlert,
  },
  {
    id: 'stories',
    titleAr: 'القصص الدينية',
    titleEn: 'Islamic Stories',
    descAr: 'قصص الأنبياء والصحابة والعبر المستفادة بأسلوب تربوي مؤثر',
    descEn: 'Prophetic & righteous stories with moral lessons',
    icon: BookOpenText,
  },
];

interface MoreHubViewProps {
  lang: AppLanguage;
  activeSection: MoreSectionId | null;
  selectedStoryId: string | null;
  hijriOffset: number;
  onSelectSection: (section: MoreSectionId | null) => void;
  onSelectStory: (storyId: string | null) => void;
  onChangeHijriOffset: (offset: number) => void;
}

export const MoreHubView: React.FC<MoreHubViewProps> = ({
  lang,
  activeSection,
  selectedStoryId,
  hijriOffset,
  onSelectSection,
  onSelectStory,
  onChangeHijriOffset,
}) => {
  const today = useMemo(() => new Date(), []);
  const hijri = useMemo(
    () => getHijriDateParts(today, hijriOffset),
    [today, hijriOffset]
  );
  const nextOccasion = useMemo(
    () => getUpcomingIslamicOccasions(today, hijriOffset)[0],
    [today, hijriOffset]
  );

  const t = getUiCopy(lang);
  const BackIcon = isRtlLanguage(lang) ? ArrowRight : ArrowLeft;

  if (activeSection !== null) {
    const meta = MORE_SECTIONS.find((s) => s.id === activeSection)!;
    return (
      <div className="space-y-5">
        {/* Sub-page Header with Clear Back Button */}
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-3.5 sm:p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
          <button
            type="button"
            onClick={() => {
              if (activeSection === 'stories' && selectedStoryId) {
                onSelectStory(null);
              } else {
                onSelectSection(null);
              }
            }}
            className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DFDBD0] px-3.5 text-xs font-semibold text-[#262928] whitespace-nowrap hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:text-[#E4E2DC]"
          >
            <BackIcon className="h-4 w-4" />
            <span>{lang === 'ar' ? 'الأقسام الإسلامية' : 'Islamic Sections'}</span>
          </button>

          <h2 className="truncate text-sm font-bold text-[#262928] sm:text-base dark:text-[#E4E2DC]">
            {lang === 'ar' ? meta.titleAr : meta.titleEn}
          </h2>
        </div>

        {activeSection === 'duas' && <DuasView lang={lang} />}
        {activeSection === 'quizzes' && <QuizzesView lang={lang} />}
        {activeSection === 'habits' && <HabitsView lang={lang} />}
        {activeSection === 'occasions' && (
          <OccasionsView
            lang={lang}
            hijriOffset={hijriOffset}
            onChangeOffset={onChangeHijriOffset}
          />
        )}
        {activeSection === 'hadiths' && <HadithsView lang={lang} />}
        {activeSection === 'umrah' && <UmrahGuideView lang={lang} />}
        {activeSection === 'wudu' && <WuduGuideView />}
        {activeSection === 'nullifiers' && <NullifiersView />}
        {activeSection === 'prohibitions' && <ProhibitionsView />}
        {activeSection === 'stories' && (
          <StoriesView
            lang={lang}
            selectedStoryId={selectedStoryId}
            onSelectStory={onSelectStory}
          />
        )}
      </div>
    );
  }

  return (
    <section className="space-y-5">
      {/* Hub Header + Live Hijri & Nearest Occasion Banner */}
      <button
        type="button"
        onClick={() => onSelectSection('occasions')}
        className="touch-tap-fast flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1B5E4B]/25 bg-[#E8ECE6] p-5 text-start transition-colors hover:border-[#1B5E4B]/50 dark:border-[#4DB696]/30 dark:bg-[#182420]"
      >
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#1B5E4B] dark:text-[#4DB696]">
            {t.appName} · {t.appSubtitle}
          </p>
          <h2 className="text-xl font-bold text-[#262928] dark:text-[#E4E2DC]">
            {lang === 'ar'
              ? `${hijri.weekdayAr}، ${hijri.day} ${hijri.monthNameAr} ${hijri.year} هـ`
              : `${hijri.weekdayEn}, ${hijri.day} ${hijri.monthNameEn} ${hijri.year} AH`}
          </h2>
        </div>

        {nextOccasion && (
          <div className="rounded-xl bg-[#EFECE4] px-4 py-2.5 text-end shadow-xs dark:bg-[#1B2220]">
            <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
              {lang === 'ar' ? nextOccasion.titleAr : nextOccasion.titleEn}
            </p>
            <p className="font-tabular text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
              {nextOccasion.daysRemaining === 0
                ? lang === 'ar'
                  ? 'اليوم'
                  : 'Today'
                : lang === 'ar'
                  ? `بعد ${nextOccasion.daysRemaining} يوم`
                  : `In ${nextOccasion.daysRemaining} days`}
            </p>
          </div>
        )}
      </button>

      {/* Structured 8-Module Directory Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {MORE_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onSelectSection(sec.id)}
              className="touch-tap-fast flex min-h-[120px] flex-col justify-between rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 text-start transition-colors hover:border-[#1B5E4B]/40 active:bg-[#F4F7F5] dark:border-[#27312E] dark:bg-[#1B2220] dark:hover:border-[#4DB696]/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EAE4] text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]">
                <Icon className="h-5 w-5" />
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                  {lang === 'ar' ? sec.titleAr : sec.titleEn}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                  {lang === 'ar' ? sec.descAr : sec.descEn}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
