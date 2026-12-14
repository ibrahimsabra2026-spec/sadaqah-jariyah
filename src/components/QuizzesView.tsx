import React, {useMemo, useState} from 'react';
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {AppLanguage, isRtlLanguage} from '../../data/i18n';
import {QUIZ_QUESTIONS, QuizLevel} from '../../data/quizzesAndHabits';
import {useLocalStorage} from '../../hooks/useLocalStorage';

interface QuizzesViewProps {
  lang: AppLanguage;
}

export const QuizzesView: React.FC<QuizzesViewProps> = ({lang}) => {
  const [selectedLevel, setSelectedLevel] = useState<QuizLevel | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const [bestScores, setBestScores] = useLocalStorage<{
    kids: number | null;
    adults: number | null;
  }>('sakina_quiz_best_scores', {kids: null, adults: null});

  const questions = useMemo(
    () =>
      selectedLevel
        ? QUIZ_QUESTIONS.filter((q) => q.level === selectedLevel)
        : [],
    [selectedLevel]
  );

  const startQuiz = (level: QuizLevel) => {
    setSelectedLevel(level);
    setCurrentIdx(0);
    setAnswers({});
    setIsFinished(false);
  };

  const handleSelectOption = (questionId: string, optIndex: number) => {
    setAnswers((prev) => ({...prev, [questionId]: optIndex}));
  };

  const handleFinishOrNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      return;
    }

    // Calculate score out of 100 and record best
    const correctCount = questions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const score100 = Math.round((correctCount / questions.length) * 100);
    if (selectedLevel) {
      setBestScores((prev) => {
        const currentBest = prev[selectedLevel];
        if (currentBest === null || score100 > currentBest) {
          return {...prev, [selectedLevel]: score100};
        }
        return prev;
      });
    }
    setIsFinished(true);
  };

  // ---------------- Quiz Intro Screen ----------------
  if (!selectedLevel) {
    return (
      <section className="space-y-5">
        <div className="rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#262928] dark:text-[#E4E2DC]">
                {lang === 'ar'
                  ? 'الاختبارات الدينية التفاعلية'
                  : 'Interactive Islamic Quizzes'}
              </h2>
              <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#5A5F5C] dark:text-[#A0AAA6]">
                {lang === 'ar'
                  ? 'اختبر معلوماتك في السيرة النبوية وعلوم القرآن وفقه العبادات والتاريخ الإسلامي مع أسئلة «أكمل الآية الكريمة» واحصل على نتيجتك من ١٠٠.'
                  : 'Test your knowledge across Seerah, Quranic verses, Fiqh, and Islamic history with scoring out of 100.'}
              </p>
            </div>
            {bestScores.adults !== null && (
              <span className="font-tabular text-sm font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {lang === 'ar'
                  ? `أفضل نتيجة: ${bestScores.adults} / 100`
                  : `Best Score: ${bestScores.adults} / 100`}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => startQuiz('adults')}
            className="touch-tap-fast mt-5 flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#1B5E4B] px-6 text-sm font-bold text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]"
          >
            <Sparkles className="h-4 w-4" />
            <span>
              {lang === 'ar'
                ? 'بدء الاختبار (١٠ أسئلة · من ١٠٠)'
                : 'Start Quiz (10 Questions · /100)'}
            </span>
          </button>
        </div>
      </section>
    );
  }

  // ---------------- Results & Review Screen ----------------
  if (isFinished) {
    const correctCount = questions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const score100 = Math.round((correctCount / questions.length) * 100);

    const feedbackMessage =
      score100 >= 90
        ? 'ما شاء الله! نتيجة ممتازة تدل على علم واهتمام راسخ.'
        : score100 >= 70
          ? 'أحسنت! نتيجة طيبة ومستوى مشجع، استمر في التعلم.'
          : score100 >= 50
            ? 'بداية جيدة! راجع الإجابات الصحيحة لترسخ المعلومات.'
            : 'بارك الله في محاولتك؛ المعرفة الدينية رحلة مستمرة، جرّب مجدداً.';

    return (
      <section className="space-y-5">
        {/* Celebratory Score Card Out of 100 */}
        <div className="rounded-3xl border border-[#1B5E4B]/30 bg-[#EFECE4] p-6 text-center sm:p-8 dark:border-[#4DB696]/30 dark:bg-[#1B2220]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]">
            <Award className="h-7 w-7" />
          </div>

          <p className="mt-3 text-xs font-semibold text-[#5A5F5C] dark:text-[#A0AAA6]">
            {selectedLevel === 'kids' ? 'مستوى الصغار' : 'مستوى الكبار'}
          </p>

          <div className="mt-2 flex items-baseline justify-center gap-1.5">
            <span className="font-tabular text-5xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
              {score100}
            </span>
            <span className="font-tabular text-xl font-bold text-[#5A5F5C] dark:text-[#A0AAA6]">
              / 100
            </span>
          </div>

          <p className="mt-2 font-tabular text-xs font-medium text-[#5A5F5C] dark:text-[#A0AAA6]">
            {correctCount} إجابات صحيحة من أصل {questions.length}
          </p>

          <p className="mx-auto mt-3 max-w-md text-sm font-medium text-[#262928] dark:text-[#E4E2DC]">
            {feedbackMessage}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => startQuiz(selectedLevel)}
              className="touch-tap-fast flex min-h-[46px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-5 text-xs font-bold text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>إعادة الاختبار</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedLevel(null)}
              className="touch-tap-fast flex min-h-[46px] items-center rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-5 text-xs font-bold text-[#262928] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            >
              تغيير المستوى
            </button>
          </div>
        </div>

        {/* Review of Answers */}
        <div className="space-y-3">
          {questions.map((q, idx) => {
            const userIdx = answers[q.id];
            const isCorrect = userIdx === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 sm:p-5 dark:border-[#27312E] dark:bg-[#1B2220]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="font-tabular text-xs font-semibold text-[#5A5F5C] dark:text-[#A0AAA6]">
                      السؤال {idx + 1}
                    </span>
                    <p className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                      {q.promptAr}
                    </p>
                    {q.versePrefixAr && (
                      <p
                        dir="rtl"
                        className="font-arabic-script text-base text-[#1B5E4B] dark:text-[#4DB696]"
                      >
                        {q.versePrefixAr}
                      </p>
                    )}
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                      isCorrect
                        ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                        : 'bg-[#A43B3B] text-[#F6F5F0] dark:bg-[#E57373] dark:text-[#121615]'
                    }`}
                  >
                    {isCorrect ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <X className="h-4 w-4" />
                    )}
                  </span>
                </div>

                <div className="mt-3 space-y-1 text-xs">
                  {!isCorrect && userIdx !== undefined && (
                    <p className="text-[#A43B3B] dark:text-[#E57373]">
                      إجابتك: {q.optionsAr[userIdx]}
                    </p>
                  )}
                  <p className="font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                    الإجابة الصحيحة: {q.optionsAr[q.correctIndex]}
                  </p>
                  <p className="pt-1 leading-relaxed text-[#5A5F5C] dark:text-[#A0AAA6]">
                    {q.explanationAr}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  // ---------------- Active Question Screen ----------------
  const question = questions[currentIdx];
  const selectedOpt = answers[question.id];
  const isRtl = isRtlLanguage(lang);
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <section className="space-y-5">
      {/* Progress Bar */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-[#1B5E4B] dark:text-[#4DB696]">
            {selectedLevel === 'kids' ? 'مستوى الصغار' : 'مستوى الكبار'}
            {question.type === 'complete-verse' ? ' · أكمل الآية الكريمة' : ''}
          </span>
          <span className="font-tabular text-[#5A5F5C] dark:text-[#A0AAA6]">
            {currentIdx + 1} / {questions.length}
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#DFDBD0] dark:bg-[#27312E]">
          <div
            className="h-full rounded-full bg-[#1B5E4B] transition-transform duration-300 dark:bg-[#4DB696]"
            style={{
              transform: `scaleX(${(currentIdx + 1) / questions.length})`,
              transformOrigin: isRtl ? 'right' : 'left',
            }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-7 dark:border-[#27312E] dark:bg-[#1B2220]">
        {question.type === 'complete-verse' && (
          <div className="mb-3 flex items-center gap-1.5 text-xs font-bold text-[#B8924A]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>أكمل الآية الكريمة</span>
            {question.surahRefAr && <span>· {question.surahRefAr}</span>}
          </div>
        )}

        <h3 className="text-lg font-bold leading-relaxed text-[#262928] dark:text-[#E4E2DC]">
          {question.promptAr}
        </h3>

        {question.versePrefixAr && (
          <div className="mt-4 rounded-2xl border border-[#D4CFC2] bg-[#F6F5F0] p-4 text-center dark:border-[#2D3935] dark:bg-[#161C1A]">
            <p
              dir="rtl"
              className="font-arabic-script text-2xl leading-[2.1] text-[#1B5E4B] dark:text-[#4DB696]"
            >
              {question.versePrefixAr}
            </p>
          </div>
        )}

        {/* Options */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {question.optionsAr.map((opt, idx) => {
            const isSelected = selectedOpt === idx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelectOption(question.id, idx)}
                className={`touch-tap-fast flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-start text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'border-[#1B5E4B] bg-[#1B5E4B] text-[#F6F5F0] dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                    : 'border-[#D4CFC2] bg-[#F6F5F0] text-[#262928] hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC] dark:hover:bg-[#222E2A]'
                }`}
              >
                <span>{opt}</span>
                <span className="font-tabular text-xs opacity-75">
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation Footer */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#DCD8CC] pt-4 dark:border-[#27312E]">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
            className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-4 text-xs font-semibold text-[#3E4340] disabled:opacity-40 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB]"
          >
            <PrevIcon className="h-4 w-4" />
            <span>السابق</span>
          </button>

          <button
            type="button"
            disabled={selectedOpt === undefined}
            onClick={handleFinishOrNext}
            className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1B5E4B] px-5 text-xs font-bold text-[#F6F5F0] disabled:opacity-40 dark:bg-[#4DB696] dark:text-[#121615]"
          >
            <span>
              {currentIdx === questions.length - 1 ? 'عرض النتيجة' : 'التالي'}
            </span>
            <NextIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
