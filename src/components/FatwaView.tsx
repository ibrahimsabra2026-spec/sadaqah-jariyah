import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  AlertCircle,
  BookOpenCheck,
  Check,
  Copy,
  Info,
  Loader2,
  MessageSquarePlus,
  Scale,
  Send,
  ShieldCheck,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import {
  FATWA_KNOWLEDGE_BASE,
  FATWA_TOPIC_IDS,
  FATWA_UI_COPY,
  FatwaStructuredAnswer,
  FatwaTopicId,
  matchOfflineFatwa,
} from '../data/fatwaData';
import {AppLanguage, getUiCopy} from '../data/i18n';
import {useLocalStorage} from '../hooks/useLocalStorage';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

interface FatwaViewProps {
  lang: AppLanguage;
}

interface FatwaChatMessage {
  id: string;
  role: 'user' | 'assistant';
  questionText?: string;
  answer?: FatwaStructuredAnswer;
  source?: 'live' | 'local';
  topicId?: FatwaTopicId | null;
  createdAt: string;
}

function formatAnswerForCopy(
  answer: FatwaStructuredAnswer,
  copy: (typeof FATWA_UI_COPY)['ar']
): string {
  const parts: string[] = [
    `${copy.rulingHeading}\n${answer.ruling}`,
    `${copy.evidenceHeading}\n${answer.evidenceSummary}`,
  ];
  if (answer.hadithArabic) {
    parts.push(
      answer.hadithSource
        ? `${answer.hadithArabic}\n(${copy.sourceLabel} ${answer.hadithSource})`
        : answer.hadithArabic
    );
  }
  parts.push(`${copy.disclaimerHeading}\n${answer.disclaimer}`);
  return parts.join('\n\n');
}

function toHistoryText(msg: FatwaChatMessage): string {
  if (msg.role === 'user') {
    return msg.questionText ?? '';
  }
  if (!msg.answer) return '';
  return [
    msg.answer.ruling,
    msg.answer.evidenceSummary,
    msg.answer.hadithArabic ?? '',
  ]
    .filter(Boolean)
    .join('\n');
}

export const FatwaView: React.FC<FatwaViewProps> = ({lang}) => {
  const t = getUiCopy(lang);
  const copy = FATWA_UI_COPY[lang] ?? FATWA_UI_COPY.ar;
  const isOnline = useOnlineStatus();

  const [messages, setMessages] = useLocalStorage<FatwaChatMessage[]>(
    'sakina_fatwa_history',
    []
  );
  const [selectedTopic, setSelectedTopic] = useState<FatwaTopicId | null>(null);
  const [input, setInput] = useState('');
  const [followUpTarget, setFollowUpTarget] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [liveStatus, setLiveStatus] = useState<
    'checking' | 'available' | 'unavailable'
  >('checking');
  const [noticeText, setNoticeText] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let active = true;
    if (!isOnline) {
      setLiveStatus('unavailable');
      return undefined;
    }
    fetch('/api/ai-assistant/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {configured?: boolean} | null) => {
        if (!active) return;
        setLiveStatus(data?.configured ? 'available' : 'unavailable');
      })
      .catch(() => {
        if (!active) return;
        setLiveStatus('unavailable');
      });
    return () => {
      active = false;
    };
  }, [isOnline]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  }, [messages.length, isSending]);

  const starterEntries = useMemo(() => {
    if (selectedTopic) {
      return FATWA_KNOWLEDGE_BASE.filter((e) => e.topicId === selectedTopic);
    }
    // One representative starter question from each of the 6 core topics
    const picked: typeof FATWA_KNOWLEDGE_BASE = [];
    for (const topicId of FATWA_TOPIC_IDS) {
      const first = FATWA_KNOWLEDGE_BASE.find((e) => e.topicId === topicId);
      if (first) picked.push(first);
    }
    return picked;
  }, [selectedTopic]);

  const sendQuestion = async (
    rawQuestion: string,
    explicitTopic?: FatwaTopicId | null
  ) => {
    const clean = rawQuestion.trim();
    if (!clean || isSending) return;

    const effectiveTopic = explicitTopic ?? selectedTopic;
    const composedQuestion = followUpTarget
      ? `${copy.followUpPrefix}${followUpTarget}\n${clean}`
      : clean;

    const userMsg: FatwaChatMessage = {
      id: `fu_${Date.now()}`,
      role: 'user',
      questionText: composedQuestion,
      topicId: effectiveTopic,
      createdAt: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setFollowUpTarget(null);
    setNoticeText(null);
    setIsSending(true);

    try {
      if (!navigator.onLine) {
        throw new Error('OFFLINE');
      }

      const res = await fetch('/api/fatwa', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          question: composedQuestion,
          topic: effectiveTopic ? copy.topics[effectiveTopic] : '',
          lang,
          history: messages.slice(-6).map((m) => ({
            role: m.role,
            text: toHistoryText(m),
          })),
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        answer?: {
          ruling: string;
          evidenceSummary: string;
          hadithArabic?: string;
          hadithSource?: string;
          citationType: 'verified_hadith' | 'general_guidance';
          disclaimer?: string;
        };
      } | null;

      if (res.ok && data?.ok && data.answer) {
        setLiveStatus('available');
        const assistantMsg: FatwaChatMessage = {
          id: `fa_${Date.now()}`,
          role: 'assistant',
          source: 'live',
          topicId: effectiveTopic,
          answer: {
            ruling: data.answer.ruling,
            evidenceSummary: data.answer.evidenceSummary,
            hadithArabic: data.answer.hadithArabic,
            hadithSource: data.answer.hadithSource,
            citationType: data.answer.citationType,
            disclaimer: data.answer.disclaimer || copy.defaultDisclaimer,
          },
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
        return;
      }

      if (data?.code === 'API_NOT_CONFIGURED') {
        setLiveStatus('unavailable');
      }
      setNoticeText(data?.message || copy.serverFallbackNotice);
      const localAnswer = matchOfflineFatwa(clean, effectiveTopic, lang);
      const fallbackMsg: FatwaChatMessage = {
        id: `fa_${Date.now()}`,
        role: 'assistant',
        source: 'local',
        topicId: effectiveTopic,
        answer: localAnswer,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } catch {
      setNoticeText(copy.offlineNotice);
      const localAnswer = matchOfflineFatwa(clean, effectiveTopic, lang);
      const fallbackMsg: FatwaChatMessage = {
        id: `fa_${Date.now()}`,
        role: 'assistant',
        source: 'local',
        topicId: effectiveTopic,
        answer: localAnswer,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleCopy = (msg: FatwaChatMessage) => {
    if (!navigator.clipboard || !msg.answer) return;
    navigator.clipboard
      .writeText(formatAnswerForCopy(msg.answer, copy))
      .catch(() => {});
    setCopiedId(msg.id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const handleFollowUp = (summarySnippet: string) => {
    const snippet =
      summarySnippet.length > 75
        ? `${summarySnippet.slice(0, 75)}...`
        : summarySnippet;
    setFollowUpTarget(snippet);
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
  };

  const handleClearChat = () => {
    setMessages([]);
    setNoticeText(null);
    setFollowUpTarget(null);
  };

  return (
    <section className="mx-auto flex max-w-4xl flex-col gap-4">
      {/* Header, Topic Browser & Starter Questions */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B8924A]/35 bg-[#FAF6EB] text-[#1B5E4B] dark:border-[#B8924A]/30 dark:bg-[#161C1A] dark:text-[#4DB696]">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#262928] sm:text-xl dark:text-[#E4E2DC]">
                {copy.title}
              </h1>
              <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                {!isOnline || liveStatus === 'unavailable'
                  ? copy.subtitleLocal
                  : liveStatus === 'available'
                    ? copy.subtitleLive
                    : copy.subtitleChecking}
              </p>
            </div>
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClearChat}
              className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 text-xs font-semibold text-[#A43B3B] hover:bg-[#FDF2F2] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E57373]"
            >
              <Trash2 className="h-4 w-4" />
              <span>{copy.clearChat}</span>
            </button>
          )}
        </div>

        {/* Common Topics Selector */}
        <div className="mt-4 border-t border-[#E2DED4] pt-3.5 dark:border-[#27312E]">
          <p className="mb-2 text-xs font-semibold text-[#5D6B64] dark:text-[#98A8A0]">
            {copy.topicsLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              className={`touch-tap-fast min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                selectedTopic === null
                  ? 'border-[#1B5E4B] bg-[#1B5E4B] text-[#F6F5F0] dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                  : 'border-[#DFDBD0] bg-[#F6F5F0] text-[#262928] hover:border-[#1B5E4B]/50 dark:border-[#27312E] dark:bg-[#161C1A] dark:text-[#E4E2DC]'
              }`}
            >
              {copy.allTopics}
            </button>
            {FATWA_TOPIC_IDS.map((topicId) => {
              const active = selectedTopic === topicId;
              return (
                <button
                  key={topicId}
                  type="button"
                  onClick={() =>
                    setSelectedTopic((prev) =>
                      prev === topicId ? null : topicId
                    )
                  }
                  className={`touch-tap-fast min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                    active
                      ? 'border-[#1B5E4B] bg-[#1B5E4B] text-[#F6F5F0] dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                      : 'border-[#DFDBD0] bg-[#F6F5F0] text-[#262928] hover:border-[#1B5E4B]/50 dark:border-[#27312E] dark:bg-[#161C1A] dark:text-[#E4E2DC]'
                  }`}
                >
                  {copy.topics[topicId]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Starter Questions */}
        <div className="mt-3.5 border-t border-[#E2DED4] pt-3.5 dark:border-[#27312E]">
          <p className="mb-2 text-xs font-semibold text-[#5D6B64] dark:text-[#98A8A0]">
            {copy.starterQuestionsLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {starterEntries.map((entry) => {
              const label =
                lang === 'ar' ? entry.questionAr : entry.questionEn;
              return (
                <button
                  key={entry.id}
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendQuestion(label, entry.topicId)}
                  className="touch-tap-fast min-h-[40px] rounded-xl border border-[#DFDBD0] bg-[#FAF6EB] px-3.5 py-2 text-start text-xs font-semibold text-[#262928] transition-colors hover:border-[#B8924A] hover:bg-[#F3ECD9] disabled:opacity-60 dark:border-[#27312E] dark:bg-[#161C1A] dark:text-[#E4E2DC] dark:hover:border-[#B8924A]/60"
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Offline / Fallback Notice */}
      {noticeText && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-2xl border border-[#B8924A]/40 bg-[#FFF9ED] px-4 py-3 text-xs font-medium text-[#7A5616] dark:border-[#B8924A]/35 dark:bg-[#241C0E] dark:text-[#D4AF6A]"
        >
          {!isOnline ? (
            <WifiOff className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{noticeText}</span>
        </div>
      )}

      {/* Structured Q&A Stream */}
      <div className="flex min-h-[340px] flex-col justify-between rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 sm:p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="max-h-[58vh] space-y-4 overflow-y-auto pe-1">
          {messages.length === 0 ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center px-4 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B8924A]/35 bg-[#FAF6EB] text-[#1B5E4B] dark:border-[#B8924A]/30 dark:bg-[#222E2A] dark:text-[#4DB696]">
                <BookOpenCheck className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                {copy.welcomeTitle}
              </p>
              <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                {copy.welcomeBody}
              </p>
              <div className="mt-4 max-w-lg rounded-xl border border-[#B8924A]/35 bg-[#FAF6EB] px-4 py-2.5 text-start text-[11px] leading-relaxed text-[#7A5920] dark:border-[#B8924A]/30 dark:bg-[#1A1E1B] dark:text-[#D4AF6A]">
                <span className="font-bold">{copy.disclaimerHeading} </span>
                <span>{copy.defaultDisclaimer}</span>
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="max-w-[90%] rounded-2xl bg-[#1B5E4B] px-4 py-3 text-sm font-medium leading-relaxed text-[#F6F5F0] whitespace-pre-line sm:max-w-[82%] dark:bg-[#4DB696] dark:text-[#121615]">
                      {msg.questionText}
                    </div>
                  </div>
                );
              }

              const answer = msg.answer;
              if (!answer) return null;

              const isVerified = answer.citationType === 'verified_hadith';

              return (
                <div key={msg.id} className="flex justify-end">
                  <article className="w-full rounded-2xl border border-[#DFDBD0] bg-[#FAF6EB] p-4 shadow-sm sm:p-5 dark:border-[#27312E] dark:bg-[#151B19]">
                    {/* Card Metadata Bar */}
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E1D6] pb-2.5 dark:border-[#232D2A]">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#EFECE4] px-2.5 py-1 text-[#424E48] dark:bg-[#1F2724] dark:text-[#C5D1CB]">
                          {msg.source === 'live'
                            ? copy.liveAiBadge
                            : copy.offlineLibraryBadge}
                        </span>

                        <span
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 ${
                            isVerified
                              ? 'bg-[#E4ECE7] text-[#1B5E4B] dark:bg-[#1E332B] dark:text-[#4DB696]'
                              : 'bg-[#FFF5E1] text-[#8A6118] dark:bg-[#2B2212] dark:text-[#D4AF6A]'
                          }`}
                        >
                          {isVerified ? (
                            <ShieldCheck className="h-3.5 w-3.5" />
                          ) : (
                            <Info className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {isVerified
                              ? copy.verifiedCitationBadge
                              : copy.generalGuidanceBadge}
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleFollowUp(answer.ruling)}
                          className="touch-tap-fast inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#DFDBD0] bg-[#F6F5F0] px-2.5 text-[11px] font-bold text-[#1B5E4B] hover:bg-[#E4ECE7] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#4DB696] dark:hover:bg-[#222E2A]"
                        >
                          <MessageSquarePlus className="h-3.5 w-3.5" />
                          <span>{copy.followUpBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopy(msg)}
                          className="touch-tap-fast inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#DFDBD0] bg-[#F6F5F0] px-2.5 text-[11px] font-bold text-[#262928] hover:bg-[#EAE6DC] dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#E4E2DC]"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#1B5E4B] dark:text-[#4DB696]" />
                              <span>{t.common.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{t.common.copy}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* 1. Ruling / Fatwa Summary */}
                    <div className="space-y-1.5">
                      <h2 className="text-xs font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                        {copy.rulingHeading}
                      </h2>
                      <p className="whitespace-pre-line text-sm leading-[1.85] text-[#262928] dark:text-[#E4E2DC]">
                        {answer.ruling}
                      </p>
                    </div>

                    {/* 2. Evidence from Hadith & Trusted Scholarship */}
                    <div className="mt-4 space-y-2.5 border-t border-[#E5E1D6] pt-3.5 dark:border-[#232D2A]">
                      <h3 className="text-xs font-bold text-[#7A5920] dark:text-[#D4AF6A]">
                        {copy.evidenceHeading}
                      </h3>

                      {answer.hadithArabic && (
                        <blockquote
                          dir="rtl"
                          className="rounded-xl border-s-4 border-[#B8924A] bg-[#F4EFE2] px-4 py-3 dark:bg-[#1D221E]"
                        >
                          <p className="font-arabic-script text-[1.12rem] leading-[2.05] text-[#1E2421] dark:text-[#F0ECE1]">
                            {answer.hadithArabic}
                          </p>
                          {answer.hadithSource && (
                            <footer className="mt-1.5 text-xs font-bold text-[#7A5920] dark:text-[#D4AF6A]">
                              {copy.sourceLabel} {answer.hadithSource}
                            </footer>
                          )}
                        </blockquote>
                      )}

                      <p className="whitespace-pre-line text-sm leading-[1.8] text-[#3E4743] dark:text-[#C5D1CB]">
                        {answer.evidenceSummary}
                      </p>
                    </div>

                    {/* 3. Polite Scholarly Disclaimer */}
                    <div className="mt-4 rounded-xl border border-[#B8924A]/35 bg-[#FFF9ED] px-3.5 py-2.5 text-xs leading-relaxed text-[#7A5616] dark:border-[#B8924A]/30 dark:bg-[#231C10] dark:text-[#D4AF6A]">
                      <span className="font-bold">{copy.disclaimerHeading} </span>
                      <span>{answer.disclaimer}</span>
                    </div>
                  </article>
                </div>
              );
            })
          )}

          {isSending && (
            <div className="flex justify-end">
              <div className="flex items-center gap-2 rounded-2xl border border-[#DFDBD0] bg-[#FAF6EB] px-4 py-3 text-xs font-semibold text-[#5D6B64] dark:border-[#27312E] dark:bg-[#151B19] dark:text-[#98A8A0]">
                <Loader2 className="h-4 w-4 animate-spin text-[#1B5E4B] dark:text-[#4DB696]" />
                <span>{copy.preparingReply}</span>
              </div>
            </div>
          )}

          <div ref={listEndRef} />
        </div>

        {/* Follow-up Context Chip + Input Composer */}
        <div className="mt-4 border-t border-[#E2DED4] pt-4 dark:border-[#27312E]">
          {followUpTarget && (
            <div className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-[#1B5E4B]/30 bg-[#E4ECE7] px-3 py-2 text-xs font-semibold text-[#1B5E4B] dark:border-[#4DB696]/30 dark:bg-[#1B2B25] dark:text-[#4DB696]">
              <span className="truncate">
                {copy.followUpPrefix}
                {followUpTarget}
              </span>
              <button
                type="button"
                onClick={() => setFollowUpTarget(null)}
                aria-label={t.common.back}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg hover:bg-black/10"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.inputPlaceholder}
              className="min-h-[48px] flex-1 rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-4 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#121615] dark:text-[#E4E2DC]"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label={copy.sendBtn}
              className="touch-tap-fast flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-xl bg-[#1B5E4B] px-4 text-xs font-bold text-white transition-opacity disabled:opacity-50 dark:bg-[#4DB696] dark:text-[#121615]"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">{copy.sendBtn}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Exact Preserved Attribution */}
      <p className="pt-1 text-center text-xs font-semibold text-[#7A5920] dark:text-[#D4AF6A]">
        {t.appSubtitle}
      </p>
    </section>
  );
};
