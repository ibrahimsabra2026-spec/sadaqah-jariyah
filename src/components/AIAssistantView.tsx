import React, {useEffect, useRef, useState} from 'react';
import {
  AlertCircle,
  Bot,
  Check,
  Copy,
  Loader2,
  Send,
  Trash2,
  WifiOff,
} from 'lucide-react';
import {AppLanguage, getUiCopy, UiCopyShape} from '../data/i18n';
import {useLocalStorage} from '../hooks/useLocalStorage';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

interface AIAssistantViewProps {
  lang: AppLanguage;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'live' | 'local';
  createdAt: string;
}

function getLocalFallbackReply(query: string, t: UiCopyShape): string {
  const q = query.trim().toLowerCase();
  const prompts = t.assistant.quickPrompts;

  for (const prompt of prompts) {
    if (q === prompt.label.toLowerCase()) {
      return prompt.answer;
    }
  }

  if (
    q.includes('أذكار') ||
    q.includes('صباح') ||
    q.includes('مساء') ||
    q.includes('adhkar') ||
    q.includes('zikr') ||
    q.includes('dzikir')
  ) {
    return prompts[0]?.answer ?? t.assistant.genericFallback;
  }
  if (
    q.includes('وضوء') ||
    q.includes('wudu') ||
    q.includes('abdest') ||
    q.includes('wudhu') ||
    q.includes('ablution')
  ) {
    return prompts[1]?.answer ?? t.assistant.genericFallback;
  }
  if (
    q.includes('دعاء') ||
    q.includes('رزق') ||
    q.includes('سكينة') ||
    q.includes('dua') ||
    q.includes('supplication')
  ) {
    return prompts[2]?.answer ?? t.assistant.genericFallback;
  }
  if (
    q.includes('مصحف') ||
    q.includes('قرآن') ||
    q.includes('سبحة') ||
    q.includes('علامة') ||
    q.includes('mushaf') ||
    q.includes('tasbih') ||
    q.includes('quran')
  ) {
    return prompts[3]?.answer ?? t.assistant.genericFallback;
  }
  if (
    q.includes('صلاة') ||
    q.includes('مواقيت') ||
    q.includes('أذان') ||
    q.includes('prayer') ||
    q.includes('namaz') ||
    q.includes('salat') ||
    q.includes('sholat')
  ) {
    return t.assistant.prayerFallback;
  }

  return t.assistant.genericFallback;
}

export const AIAssistantView: React.FC<AIAssistantViewProps> = ({lang}) => {
  const t = getUiCopy(lang);
  const isOnline = useOnlineStatus();
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>(
    'sakina_ai_chat_history',
    []
  );
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [liveStatus, setLiveStatus] = useState<
    'checking' | 'available' | 'unavailable'
  >('checking');
  const [noticeText, setNoticeText] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);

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

  const sendQuestion = async (questionText: string) => {
    const clean = questionText.trim();
    if (!clean || isSending) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: clean,
      createdAt: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setNoticeText(null);
    setIsSending(true);

    try {
      if (!navigator.onLine) {
        throw new Error('OFFLINE');
      }

      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: clean,
          lang,
          history: messages.slice(-8).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        reply?: string;
        code?: string;
        message?: string;
      } | null;

      if (res.ok && data?.ok && data.reply) {
        setLiveStatus('available');
        const assistantMsg: ChatMessage = {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          source: 'live',
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
        return;
      }

      if (data?.code === 'API_NOT_CONFIGURED') {
        setLiveStatus('unavailable');
      }
      setNoticeText(data?.message || t.assistant.serverFallbackNotice);
      const fallbackMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: 'assistant',
        text: getLocalFallbackReply(clean, t),
        source: 'local',
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } catch {
      setNoticeText(t.assistant.offlineNotice);
      const fallbackMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: 'assistant',
        text: getLocalFallbackReply(clean, t),
        source: 'local',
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

  const handleCopy = (msg: ChatMessage) => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(msg.text).catch(() => {});
    setCopiedId(msg.id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const handleClearChat = () => {
    setMessages([]);
    setNoticeText(null);
  };

  return (
    <section className="mx-auto flex max-w-4xl flex-col gap-4">
      {/* Header & Mode Info */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1B5E4B]/12 text-[#1B5E4B] dark:bg-[#4DB696]/15 dark:text-[#4DB696]">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#262928] sm:text-xl dark:text-[#E4E2DC]">
                {t.assistant.title}
              </h1>
              <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                {!isOnline || liveStatus === 'unavailable'
                  ? t.assistant.subtitleLocal
                  : liveStatus === 'available'
                    ? t.assistant.subtitleLive
                    : t.assistant.subtitleDefault}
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
              <span>{t.assistant.clearChat}</span>
            </button>
          )}
        </div>

        {/* Quick Questions */}
        <div className="mt-4 border-t border-[#E2DED4] pt-3.5 dark:border-[#27312E]">
          <p className="mb-2 text-xs font-semibold text-[#5D6B64] dark:text-[#98A8A0]">
            {t.assistant.quickQuestionsLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {t.assistant.quickPrompts.map((q) => (
              <button
                key={q.id}
                type="button"
                disabled={isSending}
                onClick={() => void sendQuestion(q.label)}
                className="touch-tap-fast min-h-[40px] rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-3.5 py-2 text-start text-xs font-semibold text-[#262928] transition-colors hover:border-[#1B5E4B]/50 hover:bg-[#E4ECE7]/60 disabled:opacity-60 dark:border-[#27312E] dark:bg-[#161C1A] dark:text-[#E4E2DC] dark:hover:border-[#4DB696]/50"
              >
                {q.label}
              </button>
            ))}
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

      {/* Conversation Container */}
      <div className="flex min-h-[340px] flex-col justify-between rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 sm:p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="max-h-[52vh] space-y-4 overflow-y-auto pe-1">
          {messages.length === 0 ? (
            <div className="flex min-h-[220px] flex-col items-center justify-center px-4 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4ECE7] text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]">
                <Bot className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                {t.assistant.welcomeTitle}
              </p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
                {t.assistant.welcomeBody}
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-start' : 'justify-end'}`}
                >
                  <article
                    className={`max-w-[90%] rounded-2xl px-4 py-3 sm:max-w-[82%] ${
                      isUser
                        ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                        : 'border border-[#DFDBD0] bg-[#F6F5F0] text-[#262928] dark:border-[#27312E] dark:bg-[#151B19] dark:text-[#E4E2DC]'
                    }`}
                  >
                    {!isUser && (
                      <div className="mb-1.5 flex items-center justify-between gap-4 border-b border-[#E5E1D6] pb-1.5 text-[11px] text-[#5D6B64] dark:border-[#232D2A] dark:text-[#98A8A0]">
                        <span>
                          {msg.source === 'local'
                            ? t.assistant.localBadge
                            : t.assistant.aiBadge}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(msg)}
                          className="touch-tap-fast inline-flex min-h-[28px] items-center gap-1 rounded-lg px-2 font-semibold text-[#1B5E4B] hover:bg-[#E4ECE7] dark:text-[#4DB696] dark:hover:bg-[#222E2A]"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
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
                    )}

                    <div className="whitespace-pre-line text-sm leading-[1.85]">
                      {msg.text}
                    </div>
                  </article>
                </div>
              );
            })
          )}

          {isSending && (
            <div className="flex justify-end">
              <div className="flex items-center gap-2 rounded-2xl border border-[#DFDBD0] bg-[#F6F5F0] px-4 py-3 text-xs font-semibold text-[#5D6B64] dark:border-[#27312E] dark:bg-[#151B19] dark:text-[#98A8A0]">
                <Loader2 className="h-4 w-4 animate-spin text-[#1B5E4B] dark:text-[#4DB696]" />
                <span>{t.assistant.preparingReply}</span>
              </div>
            </div>
          )}

          <div ref={listEndRef} />
        </div>

        {/* Input Composer */}
        <form
          onSubmit={handleSubmit}
          className="mt-4 flex items-center gap-2 border-t border-[#E2DED4] pt-4 dark:border-[#27312E]"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.assistant.inputPlaceholder}
            className="min-h-[48px] flex-1 rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-4 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#121615] dark:text-[#E4E2DC]"
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            aria-label={t.assistant.sendBtn}
            className="touch-tap-fast flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-xl bg-[#1B5E4B] px-4 text-xs font-bold text-white transition-opacity disabled:opacity-50 dark:bg-[#4DB696] dark:text-[#121615]"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">{t.assistant.sendBtn}</span>
          </button>
        </form>
      </div>

      <p className="pt-1 text-center text-xs font-semibold text-[#7A5920] dark:text-[#D4AF6A]">
        {t.appSubtitle}
      </p>
    </section>
  );
};
