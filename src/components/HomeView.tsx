import React, {useEffect, useState} from 'react';
import {
  Baby,
  BookHeart,
  BookOpen,
  CalendarDays,
  Check,
  CircleDot,
  Clock,
  Compass,
  Copy,
  HeartHandshake,
  LayoutGrid,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import {AppLanguage, getUiCopy} from '../data/i18n';
import {speakArabicText, stopArabicSpeech} from '../utils/sound';
import {DrawerNavTab} from './SideNavDrawer';

interface HomeViewProps {
  lang: AppLanguage;
  onNavigateTab: (tab: DrawerNavTab) => void;
}

const CREATOR_DUA_PARAGRAPHS_AR = [
  'اللَّهُمَّ يَا رَبَّ الْعَالَمِينَ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، بَارِكْ لِصَاحِبِ وَمُبْتَكِرِ هَذَا التَّطْبِيقِ، وَاغْفِرْ لَهُ وَلِوَالِدَيْهِ — أُمِّهِ وَأَبِيهِ — وَلِذُرِّيَّتِهِمَا، وَاجْعَلْهُمْ فِي كَنَفِكَ وَحِفْظِكَ وَرِعَايَتِكَ.',
  'اللَّهُمَّ ارْزُقْهُمْ فِي الدُّنْيَا وَالْآخِرَةِ الْبَرَكَةَ فِي الْعُمُرِ وَالرِّزْقِ وَالْعَمَلِ، وَأَنِرْ قُلُوبَهُمْ بِالْهِدَايَةِ وَالتَّقْوَى، وَاغْفِرْ لَهُمْ مَا تَقَدَّمَ مِنْ ذُنُوبِهِمْ وَمَا تَأَخَّرَ، وَتَقَبَّلْ مِنْهُمْ صَالِحَ الْأَعْمَالِ.',
  'اللَّهُمَّ أَصْلِحْ لَهُمْ ذُرِّيَّتَهُمْ وَاجْعَلْهُمْ قُرَّةَ عَيْنٍ لَهُمْ فِي الدِّينِ وَالدُّنْيَا، وَارْزُقْهُمْ جَمِيعًا حُسْنَ الْخَاتِمَةِ وَالْفِرْدَوْسَ الْأَعْلَى مِنَ الْجَنَّةِ بِغَيْرِ حِسَابٍ وَلَا سَابِقَةِ عَذَابٍ.',
  'اللَّهُمَّ اجْعَلْ هَذَا الْعَمَلَ خَالِصًا لِوَجْهِكَ الْكَرِيمِ، وَتَقَبَّلْهُ صَدَقَةً جَارِيَةً يَنْتَفِعُ بِهَا النَّاسُ وَيَثْقُلُ بِهَا مِيزَانُ حَسَنَاتِهِمْ يَوْمَ يَلْقَوْنَكَ، وَصَلِّ اللَّهُمَّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.',
];

const CREATOR_DUA_PARAGRAPHS_EN = [
  'O Allah, Lord of all the worlds, Possessor of Majesty and Honor, bless the creator and inventor of this application, and forgive him, his parents — his mother and his father — and their offspring and descendants.',
  'O Allah, grant them blessing in life, provision, and deeds; illuminate their hearts with guidance and piety; forgive all their sins; and accept their righteous works.',
  'O Allah, rectify their offspring, make them a source of joy and righteousness, grant them all a good ending (Husn al-Khatimah) and Al-Firdaus Al-A‘la in Paradise.',
  'O Allah, make this work purely and sincerely for Your Noble Face, and accept it as an ongoing charity (Sadaqah Jariyah) whose benefit endures and weighs heavy on their scale of good deeds.',
];

type ShortcutKey =
  | 'prayers'
  | 'quran'
  | 'adhkar'
  | 'tasbih'
  | 'qibla'
  | 'kids'
  | 'more'
  | 'daily';

export const HomeView: React.FC<HomeViewProps> = ({lang, onNavigateTab}) => {
  const t = getUiCopy(lang);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [ameenCount, setAmeenCount] = useState(0);

  useEffect(() => {
    return () => {
      stopArabicSpeech();
    };
  }, []);

  const fullDuaAr = CREATOR_DUA_PARAGRAPHS_AR.join('\n\n');

  const handleToggleAudio = () => {
    if (isSpeaking) {
      stopArabicSpeech();
      setIsSpeaking(false);
      return;
    }
    speakArabicText(fullDuaAr, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onFallback: () => setIsSpeaking(false),
    });
  };

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullDuaAr).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const quickShortcuts: {
    id: ShortcutKey;
    label: string;
    desc: string;
    icon: typeof Clock;
  }[] = [
    {
      id: 'prayers',
      label: t.tabs.prayers,
      desc: t.home.shortcuts.prayers,
      icon: Clock,
    },
    {
      id: 'quran',
      label: t.tabs.quran,
      desc: t.home.shortcuts.quran,
      icon: BookOpen,
    },
    {
      id: 'adhkar',
      label: t.tabs.adhkar,
      desc: t.home.shortcuts.adhkar,
      icon: BookHeart,
    },
    {
      id: 'tasbih',
      label: t.tabs.tasbih,
      desc: t.home.shortcuts.tasbih,
      icon: CircleDot,
    },
    {
      id: 'qibla',
      label: t.tabs.qibla,
      desc: t.home.shortcuts.qibla,
      icon: Compass,
    },
    {
      id: 'kids',
      label: t.tabs.kids,
      desc: t.home.shortcuts.kids,
      icon: Baby,
    },
    {
      id: 'more',
      label: t.tabs.more,
      desc: t.home.shortcuts.more,
      icon: LayoutGrid,
    },
    {
      id: 'daily',
      label: t.tabs.daily,
      desc: t.home.shortcuts.daily,
      icon: CalendarDays,
    },
  ];

  return (
    <section className="space-y-6">
      {/* Prominent Heartfelt Dua Hero for Creator, Parents & Offspring */}
      <div className="rounded-[28px] border-4 border-double border-[#B8924A]/65 bg-[#FAF6EB] p-3 shadow-sm sm:p-5 dark:border-[#B8924A]/45 dark:bg-[#181D1B]">
        <article className="rounded-[20px] border border-[#B8924A]/40 bg-[#FAF6EB] p-5 sm:p-8 dark:border-[#B8924A]/30 dark:bg-[#181D1B]">
          <div className="mb-6 rounded-2xl border-2 border-[#B8924A]/55 bg-gradient-to-b from-[#F2EAD5] to-[#F7F1E2] px-4 py-4 text-center dark:from-[#212622] dark:to-[#1B201E]">
            <div className="mb-1.5 flex items-center justify-center gap-2 text-[#B8924A]">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h1 className="font-arabic-script text-2xl font-bold text-[#1B5E4B] sm:text-3xl dark:text-[#4DB696]">
              {t.home.heroTitle}
            </h1>
            <p className="mt-1.5 text-xs font-medium text-[#7A5920] dark:text-[#D4AF6A]">
              {t.home.heroSubtitle}
            </p>
          </div>

          <div dir="rtl" className="space-y-4">
            {CREATOR_DUA_PARAGRAPHS_AR.map((para, idx) => (
              <p
                key={idx}
                className="font-arabic-script text-justify text-[1.45rem] leading-[2.35] text-[#262928] sm:text-[1.68rem] dark:text-[#E4E2DC]"
              >
                {para}
              </p>
            ))}
          </div>

          {lang !== 'ar' && (
            <div
              dir="ltr"
              className="mt-5 space-y-2.5 border-t border-[#B8924A]/30 pt-4 text-sm leading-relaxed text-[#484D4A] dark:text-[#C5D1CB]"
            >
              {CREATOR_DUA_PARAGRAPHS_EN.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#B8924A]/30 pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleAudio}
                className={`touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs font-bold transition-colors ${
                  isSpeaking
                    ? 'bg-[#A43B3B] text-white'
                    : 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" />
                    <span>{t.home.stop}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" />
                    <span>{t.home.listen}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 text-xs font-semibold text-[#262928] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span>{copied ? t.home.copiedDua : t.home.copyDua}</span>
              </button>

              <button
                type="button"
                onClick={() => setAmeenCount((c) => c + 1)}
                className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#B8924A] bg-[#F4EFE3] px-4 text-xs font-bold text-[#7A5920] hover:bg-[#EFE6D2] dark:bg-[#222019] dark:text-[#E5C47E]"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {ameenCount > 0
                    ? `${t.home.ameen} (${ameenCount})`
                    : t.home.ameen}
                </span>
              </button>
            </div>

            <p className="text-xs font-semibold text-[#7A5920] dark:text-[#D4AF6A]">
              {t.appSubtitle}
            </p>
          </div>
        </article>
      </div>

      {/* Quick Access to All Sections */}
      <div>
        <h2 className="mb-3 text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
          {t.home.exploreTitle}
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickShortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateTab(item.id)}
                className="touch-tap-fast flex min-h-[76px] items-center gap-3.5 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 text-start transition-colors hover:border-[#1B5E4B]/50 active:bg-[#E7E3D9] dark:border-[#27312E] dark:bg-[#1B2220] dark:hover:border-[#4DB696]/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E4ECE7] text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
