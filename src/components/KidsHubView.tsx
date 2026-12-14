import React, {useEffect, useMemo, useState} from 'react';
import {
  Award,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  PawPrint,
  RotateCcw,
  Sparkles,
  Square,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import {AppLanguage, getUiCopy, isRtlLanguage} from '../data/i18n';
import {KIDS_LESSONS} from '../data/islamicModules';
import {
  KIDS_ANIMALS,
  KIDS_STORIES,
  KIDS_WUDU_STEPS,
} from '../data/kidsHubData';
import {QUIZ_QUESTIONS} from '../data/quizzesAndHabits';
import {useLocalStorage} from '../hooks/useLocalStorage';
import {speakArabicText, stopArabicSpeech} from '../utils/sound';
import {KidsIllustration} from './more/KidsIllustrations';

interface KidsHubViewProps {
  lang: AppLanguage;
}

type KidsSectionTab = 'learn' | 'wudu' | 'animals' | 'stories' | 'quiz';

export const KidsHubView: React.FC<KidsHubViewProps> = ({lang}) => {
  const t = getUiCopy(lang);
  const isRtl = isRtlLanguage(lang);
  const [activeTab, setActiveTab] = useState<KidsSectionTab>('learn');

  const [completedLessons, setCompletedLessons] = useLocalStorage<string[]>(
    'sakina_kids_completed',
    []
  );
  const [bestScores, setBestScores] = useLocalStorage<{
    kids: number | null;
    adults: number | null;
  }>('sakina_quiz_best_scores', {kids: null, adults: null});

  // Kids Quiz state
  const kidsQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.level === 'kids'),
    []
  );
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [speakingWuduStep, setSpeakingWuduStep] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      stopArabicSpeech();
    };
  }, []);

  const handleSpeakWuduStep = (stepNum: number, text: string) => {
    if (speakingWuduStep === stepNum) {
      stopArabicSpeech();
      setSpeakingWuduStep(null);
      return;
    }
    speakArabicText(text, {
      onStart: () => setSpeakingWuduStep(stepNum),
      onEnd: () =>
        setSpeakingWuduStep((curr) => (curr === stepNum ? null : curr)),
      onFallback: () => setSpeakingWuduStep(null),
    });
  };

  const toggleLesson = (id: string) => {
    setCompletedLessons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const startKidsQuiz = () => {
    setQuizStarted(true);
    setQuizIdx(0);
    setQuizAnswers({});
    setQuizFinished(false);
  };

  const handleFinishOrNextQuiz = () => {
    if (quizIdx < kidsQuestions.length - 1) {
      setQuizIdx((prev) => prev + 1);
      return;
    }
    const correctCount = kidsQuestions.filter(
      (q) => quizAnswers[q.id] === q.correctIndex
    ).length;
    const score100 = Math.round((correctCount / kidsQuestions.length) * 100);
    setBestScores((prev) => ({
      ...prev,
      kids:
        prev.kids === null || score100 > prev.kids ? score100 : prev.kids,
    }));
    setQuizFinished(true);
  };

  const tabs: {id: KidsSectionTab; label: string; icon: typeof Star}[] = [
    {id: 'learn', label: t.kids.tabs.learn, icon: Star},
    {id: 'wudu', label: t.kids.tabs.wudu, icon: Droplets},
    {id: 'animals', label: t.kids.tabs.animals, icon: PawPrint},
    {id: 'stories', label: t.kids.tabs.stories, icon: BookOpen},
    {id: 'quiz', label: t.kids.tabs.quiz, icon: Award},
  ];

  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <section className="space-y-5">
      {/* Unified Kids Hub Banner */}
      <div className="rounded-3xl border border-[#B8924A]/35 bg-[#F4EFE3] p-5 sm:p-6 dark:border-[#B8924A]/30 dark:bg-[#1E221D]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
              {t.kids.bannerTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
              {t.kids.bannerSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="font-tabular text-[#8C6A2B] dark:text-[#D4AF6A]">
              {t.kids.lessonsCountLabel}: {completedLessons.length}/
              {KIDS_LESSONS.length}
            </span>
            {bestScores.kids !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-tabular text-[#1B5E4B] dark:text-[#4DB696]">
                  {t.kids.bestQuizLabel}: {bestScores.kids}/100
                </span>
              </>
            )}
          </div>
        </div>

        {/* 5 Sub-Section Filter Buttons */}
        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`touch-tap-fast flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-4 text-xs font-bold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                    : 'border border-[#DFDBD0] bg-[#FAF6EB] text-[#35403B] hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. تعليم الدين من الصغر */}
      {activeTab === 'learn' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {KIDS_LESSONS.map((lesson) => {
            const isDone = completedLessons.includes(lesson.id);
            return (
              <article
                key={lesson.id}
                className="flex flex-col justify-between rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]"
              >
                <div>
                  <KidsIllustration
                    type={lesson.illustrationKey}
                    className="h-32 w-full rounded-2xl"
                  />
                  <h3 className="mt-4 text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
                    {lesson.titleAr}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                    {lesson.summaryAr}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {lesson.points.map((pt) => (
                      <li
                        key={pt.titleAr}
                        className="rounded-xl bg-[#F6F5F0] px-3.5 py-2.5 dark:bg-[#121615]"
                      >
                        <p className="text-xs font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                          {pt.titleAr}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#35403B] dark:text-[#C5D1CB]">
                          {pt.detailAr}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 rounded-xl border border-[#E5A93B]/30 bg-[#FFF9ED] px-3.5 py-2.5 text-xs font-medium text-[#7A5616] dark:border-[#B8924A]/30 dark:bg-[#241C0E] dark:text-[#B8924A]">
                    {lesson.tipAr}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleLesson(lesson.id)}
                  className={`touch-tap-fast mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl text-xs font-bold transition-colors ${
                    isDone
                      ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                      : 'bg-[#E5EAE4] text-[#1B5E4B] hover:bg-[#DFEAE4] dark:bg-[#222E2A] dark:text-[#4DB696]'
                  }`}
                >
                  {isDone ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>{t.kids.done}</span>
                    </>
                  ) : (
                    <>
                      <Star className="h-4 w-4" />
                      <span>{t.kids.markDone}</span>
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* 2. صور تعليم الوضوء — أسلوب اللوحة المصورة المرقمة */}
      {activeTab === 'wudu' && (
        <div className="space-y-4">
          {/* Illustrated Poster Header */}
          <div className="rounded-3xl border-2 border-[#3B9AB8]/35 bg-gradient-to-b from-[#E8F4F8] to-[#F3F8FA] p-5 text-center dark:border-[#4DB696]/30 dark:from-[#172427] dark:to-[#1B2220]">
            <h3 className="text-xl font-extrabold text-[#1B5E4B] sm:text-2xl dark:text-[#4DB696]">
              {lang === 'ar'
                ? 'تعليم الوضوء خطوة بخطوة للأطفال'
                : 'Step-by-Step Illustrated Wudu Poster'}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#3B5560] dark:text-[#A0AAA6]">
              {lang === 'ar'
                ? 'لوحة مصورة مرتبة من النية وحتى الدعاء بعد الوضوء · نقتصد في الماء ولا نسرف'
                : '11 clear numbered steps from Niyyah to post-Wudu Dua with gentle water-saving reminders'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {KIDS_WUDU_STEPS.map((step) => {
              const isSpeaking = speakingWuduStep === step.stepNumber;
              return (
                <article
                  key={step.stepNumber}
                  className="flex flex-col justify-between rounded-3xl border border-[#C8DFE6] bg-[#F4F9FB] p-4 shadow-xs dark:border-[#27312E] dark:bg-[#1B2220]"
                >
                  <div>
                    <div className="relative">
                      <KidsIllustration
                        type={step.illustrationKey}
                        className="h-32 w-full rounded-2xl"
                      />
                      {/* Numbered Circle Badge on Poster Card */}
                      <span className="font-tabular absolute top-2.5 start-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#1B5E4B] text-sm font-extrabold text-white shadow-sm dark:bg-[#4DB696] dark:text-[#121615]">
                        {step.stepNumber}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-[#2B7A9B] dark:text-[#73C4DE]">
                        {step.repeatAr}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          handleSpeakWuduStep(
                            step.stepNumber,
                            `${step.titleAr}. ${step.descAr}`
                          )
                        }
                        aria-label={isSpeaking ? t.kids.stop : t.kids.listen}
                        className={`touch-tap-fast flex min-h-[36px] items-center gap-1 rounded-xl px-2.5 text-[11px] font-bold transition-colors ${
                          isSpeaking
                            ? 'bg-[#A43B3B] text-white'
                            : 'bg-[#E2EFF4] text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]'
                        }`}
                      >
                        {isSpeaking ? (
                          <>
                            <Square className="h-3 w-3 fill-current" />
                            <span>{t.kids.stop}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" />
                            <span>{t.kids.listen}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <h4 className="mt-1.5 text-base font-bold text-[#262928] dark:text-[#E4E2DC]">
                      {lang === 'ar' ? step.titleAr : step.titleEn}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
                      {step.descAr}
                    </p>
                  </div>

                  <p className="mt-3 rounded-xl bg-[#E8F3F7] px-3 py-2 text-[11px] font-semibold text-[#1B5E4B] dark:bg-[#141D1B] dark:text-[#4DB696]">
                    {step.tipAr}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Poster Footer Tips: Water Conservation & Prayer Readiness */}
          <div className="grid grid-cols-1 gap-3 rounded-3xl border border-[#B8924A]/40 bg-[#FAF6EB] p-4 sm:grid-cols-2 dark:border-[#B8924A]/30 dark:bg-[#222019]">
            <div className="rounded-2xl bg-[#F2EAD5]/65 p-3.5 dark:bg-[#181D1B]">
              <p className="text-xs font-extrabold text-[#1B5E4B] dark:text-[#4DB696]">
                {lang === 'ar'
                  ? 'لا تُسرف في الماء يا بطل'
                  : 'Never Waste Water'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
                {lang === 'ar'
                  ? 'كان النبي ﷺ يتوضأ بالماء القليل دون إسراف، فنفتح الصنبور على قدر الحاجة فقط ونغلقه جيداً بعد الوضوء.'
                  : 'Prophet Muhammad ﷺ used water gently without waste. Keep the tap low and close it right after Wudu.'}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F2EAD5]/65 p-3.5 dark:bg-[#181D1B]">
              <p className="text-xs font-extrabold text-[#7A5920] dark:text-[#E5C47E]">
                {lang === 'ar'
                  ? 'الاستعداد للصلاة بخشوع'
                  : 'Ready for Prayer'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
                {lang === 'ar'
                  ? 'بعد الوضوء النظيف وقول الدعاء، نتوجه إلى القبلة بقلب مطمئن لنصلي وندعو الله بما نحب.'
                  : 'After clean Wudu and the Dua, face the Qibla calmly to perform your prayer.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 3. صور الحيوانات */}
      {activeTab === 'animals' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KIDS_ANIMALS.map((animal) => (
            <article
              key={animal.id}
              className="flex flex-col justify-between rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]"
            >
              <div>
                <KidsIllustration
                  type={animal.illustrationKey}
                  className="h-32 w-full rounded-2xl"
                />
                <p className="mt-3 text-xs font-semibold text-[#8C6A2B] dark:text-[#D4AF6A]">
                  {animal.quranRefAr}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
                  {lang === 'ar' ? animal.nameAr : animal.nameEn}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#424E48] dark:text-[#C5D1CB]">
                  {animal.factAr}
                </p>
              </div>

              <p className="mt-4 rounded-xl bg-[#F6F5F0] px-3.5 py-2.5 text-xs font-semibold text-[#1B5E4B] dark:bg-[#121615] dark:text-[#4DB696]">
                {animal.lessonAr}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* 4. قصص مصورة مسلية للأطفال */}
      {activeTab === 'stories' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {KIDS_STORIES.map((story) => (
            <article
              key={story.id}
              className="flex flex-col justify-between rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]"
            >
              <div>
                <KidsIllustration
                  type={story.illustrationKey}
                  className="h-36 w-full rounded-2xl"
                />
                <p className="mt-3 text-xs font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                  {story.badgeAr}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
                  {story.titleAr}
                </h3>
                <p className="mt-1 text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                  {story.summaryAr}
                </p>

                <ol className="mt-3 space-y-2">
                  {story.scenesAr.map((scene, idx) => (
                    <li
                      key={scene}
                      className="rounded-xl bg-[#F6F5F0] px-3.5 py-2.5 text-xs leading-relaxed text-[#35403B] dark:bg-[#121615] dark:text-[#C5D1CB]"
                    >
                      <span className="font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                        {idx + 1}.{' '}
                      </span>
                      {scene}
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-4 rounded-xl border border-[#B8924A]/35 bg-[#FFF9ED] px-3.5 py-2.5 text-xs font-semibold text-[#7A5616] dark:bg-[#241C0E] dark:text-[#D4AF6A]">
                {lang === 'ar' ? 'العبرة: ' : 'Lesson: '}
                {story.moralAr}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* 5. اختبارات الأطفال */}
      {activeTab === 'quiz' && (
        <div className="space-y-4">
          {!quizStarted ? (
            <div className="rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-6 text-center sm:p-8 dark:border-[#27312E] dark:bg-[#1B2220]">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]">
                <Award className="h-7 w-7" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#262928] dark:text-[#E4E2DC]">
                {lang === 'ar'
                  ? 'مسابقة الأذكياء الصغار'
                  : 'Kids Islamic Challenge'}
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                {lang === 'ar'
                  ? '١٠ أسئلة ممتعة ومشجعة في أركان الإسلام وقصص الأنبياء وإكمال قصار السور، والنتيجة من ١٠٠.'
                  : '10 fun questions covering Pillars of Islam, short Surahs, and good manners, scored out of 100.'}
              </p>
              {bestScores.kids !== null && (
                <p className="font-tabular mt-3 text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                  {t.kids.bestQuizLabel}: {bestScores.kids} / 100
                </p>
              )}
              <button
                type="button"
                onClick={startKidsQuiz}
                className="touch-tap-fast mx-auto mt-5 flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#1B5E4B] px-6 text-sm font-bold text-white dark:bg-[#4DB696] dark:text-[#121615]"
              >
                <Sparkles className="h-4 w-4" />
                <span>{t.kids.startQuiz}</span>
              </button>
            </div>
          ) : quizFinished ? (
            <div className="space-y-4">
              {(() => {
                const correctCount = kidsQuestions.filter(
                  (q) => quizAnswers[q.id] === q.correctIndex
                ).length;
                const score100 = Math.round(
                  (correctCount / kidsQuestions.length) * 100
                );
                return (
                  <div className="rounded-3xl border border-[#1B5E4B]/30 bg-[#EFECE4] p-6 text-center dark:border-[#4DB696]/30 dark:bg-[#1B2220]">
                    <h3 className="text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
                      {score100 >= 80
                        ? 'ما شاء الله! بطل متفوق ومتميز!'
                        : score100 >= 50
                          ? 'أحسنت يا بطل! محاولة رائعة!'
                          : 'بارك الله فيك! جرّب مرة أخرى لتتعلم أكثر'}
                    </h3>
                    <div className="mt-2 flex items-baseline justify-center gap-1.5">
                      <span className="font-tabular text-5xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                        {score100}
                      </span>
                      <span className="font-tabular text-lg font-bold text-[#5D6B64]">
                        / 100
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                      {correctCount} إجابات صحيحة من {kidsQuestions.length}
                    </p>
                    <button
                      type="button"
                      onClick={startKidsQuiz}
                      className="touch-tap-fast mx-auto mt-5 flex min-h-[46px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-5 text-xs font-bold text-white dark:bg-[#4DB696] dark:text-[#121615]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>{t.kids.playAgain}</span>
                    </button>
                  </div>
                );
              })()}

              <div className="space-y-2.5">
                {kidsQuestions.map((q, idx) => {
                  const isCorrect = quizAnswers[q.id] === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                          {idx + 1}. {q.promptAr}
                        </p>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            isCorrect
                              ? 'bg-[#1B5E4B] text-white'
                              : 'bg-[#A43B3B] text-white'
                          }`}
                        >
                          {isCorrect ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <X className="h-4 w-4" />
                          )}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                        الإجابة الصحيحة: {q.optionsAr[q.correctIndex]}
                      </p>
                      <p className="mt-1 text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                        {q.explanationAr}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            (() => {
              const q = kidsQuestions[quizIdx];
              const chosen = quizAnswers[q.id];
              return (
                <div className="rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1B5E4B] dark:text-[#4DB696]">
                      {q.type === 'complete-verse'
                        ? 'أكمل الآية الكريمة'
                        : 'سؤال للأطفال'}
                    </span>
                    <span className="font-tabular text-[#5D6B64]">
                      {quizIdx + 1} / {kidsQuestions.length}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
                    {q.promptAr}
                  </h3>

                  {q.versePrefixAr && (
                    <p
                      dir="rtl"
                      className="font-arabic-script mt-3 rounded-2xl border border-[#DFDBD0] bg-[#FAF6EB] p-4 text-center text-2xl text-[#1B5E4B] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#4DB696]"
                    >
                      {q.versePrefixAr}
                    </p>
                  )}

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {q.optionsAr.map((opt, i) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setQuizAnswers((prev) => ({...prev, [q.id]: i}))
                        }
                        className={`touch-tap-fast flex min-h-[52px] items-center justify-between rounded-2xl border px-4 text-start text-sm font-semibold transition-colors ${
                          chosen === i
                            ? 'border-[#1B5E4B] bg-[#1B5E4B] text-white dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                            : 'border-[#D4CFC2] bg-[#F6F5F0] text-[#262928] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]'
                        }`}
                      >
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#DCD8CC] pt-4 dark:border-[#27312E]">
                    <button
                      type="button"
                      disabled={quizIdx === 0}
                      onClick={() => setQuizIdx((p) => Math.max(0, p - 1))}
                      className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-4 text-xs font-semibold text-[#3E4340] disabled:opacity-40 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB]"
                    >
                      <PrevIcon className="h-4 w-4" />
                      <span>السابق</span>
                    </button>

                    <button
                      type="button"
                      disabled={chosen === undefined}
                      onClick={handleFinishOrNextQuiz}
                      className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1B5E4B] px-5 text-xs font-bold text-white disabled:opacity-40 dark:bg-[#4DB696] dark:text-[#121615]"
                    >
                      <span>
                        {quizIdx === kidsQuestions.length - 1
                          ? 'عرض النتيجة'
                          : 'التالي'}
                      </span>
                      <NextIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })()
          )}
        </div>
      )}
    </section>
  );
};
