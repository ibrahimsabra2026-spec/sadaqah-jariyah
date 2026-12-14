import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  HeartHandshake,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  Search,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
} from 'lucide-react';
import {AppLanguage, getUiCopy, isRtlLanguage} from '../data/i18n';
import {
  DUA_KHATM_QURAN,
  getJuzStartPage,
  getSurahStartPage,
  JUZ_NAMES_AR,
  JUZ_START_PAGES,
  TOTAL_MUSHAF_PAGES,
} from '../data/mushafIndex';
import {useLocalStorage} from '../hooks/useLocalStorage';
import {
  fetchMushafPage,
  fetchSurahList,
  MushafPageAyah,
  MushafPageData,
  SurahSummary,
} from '../services/islamicApis';
import {getCachedMushafPageNumbers} from '../utils/quranCache';
import {
  playPageFlipSound,
  speakArabicText,
  stopArabicSpeech,
} from '../utils/sound';

export interface QuranRibbonMarker {
  pageNumber: number;
  surahNumber: number;
  ayahNumberInSurah: number;
  surahNameAr: string;
  surahNameEn: string;
  savedAt: string;
}

interface QuranViewProps {
  lang: AppLanguage;
  fontSize: 'sm' | 'md' | 'lg';
  soundEnabled?: boolean;
  controlledPageNumber?: number | null;
  onChangePageNumber?: (pageNum: number | null) => void;
}

interface ReciterOption {
  id: string;
  bitrate: number;
  everyAyahFolder: string;
  preferEveryAyah?: boolean;
  nameAr: string;
  nameEn: string;
}

const QURAN_RECITERS: ReciterOption[] = [
  {
    id: 'ar.alafasy',
    bitrate: 128,
    everyAyahFolder: 'Alafasy_128kbps',
    nameAr: 'مشاري راشد العفاسي',
    nameEn: 'Mishary Alafasy',
  },
  {
    id: 'ar.abdulbasitmurattal',
    bitrate: 192,
    everyAyahFolder: 'Abdul_Basit_Murattal_64kbps',
    nameAr: 'عبد الباسط عبد الصمد',
    nameEn: 'Abdul Basit',
  },
  {
    id: 'ar.mahermuaiqly',
    bitrate: 128,
    everyAyahFolder: 'MaherAlMuaiqly128kbps',
    nameAr: 'ماهر المعيقلي',
    nameEn: 'Maher Al-Muaiqly',
  },
  {
    id: 'ar.minshawi',
    bitrate: 128,
    everyAyahFolder: 'Minshawy_Murattal_128kbps',
    nameAr: 'محمد صديق المنشاوي',
    nameEn: 'Al-Minshawi',
  },
  {
    id: 'everyayah.yasseraldossari',
    bitrate: 128,
    everyAyahFolder: 'Yasser_Ad-Dussary_128kbps',
    preferEveryAyah: true,
    nameAr: 'ياسر الدوسري',
    nameEn: 'Yasser Al-Dosari',
  },
  {
    id: 'everyayah.saadalghamdi',
    bitrate: 40,
    everyAyahFolder: 'Ghamadi_40kbps',
    preferEveryAyah: true,
    nameAr: 'سعد الغامدي',
    nameEn: 'Saad Al-Ghamdi',
  },
  {
    id: 'ar.husary',
    bitrate: 128,
    everyAyahFolder: 'Husary_128kbps',
    nameAr: 'محمود خليل الحصري',
    nameEn: 'Al-Husary',
  },
];

const PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5] as const;

function toArabicDigits(num: number): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num)
    .split('')
    .map((ch) => digits[Number(ch)] ?? ch)
    .join('');
}

function stripLeadingBismillah(text: string): string {
  const cleaned = text.replace(/^\uFEFF/, '');
  const isMark = (ch: string) => /[\u064B-\u065F\u0670\u06D6-\u06ED]/.test(ch);
  let base = '';
  let cutIndex = 0;
  const targets = ['بسم ٱلله ٱلرحمن ٱلرحيم', 'بسم الله الرحمن الرحيم'];

  for (let i = 0; i < cleaned.length && base.length < 22; i++) {
    const ch = cleaned[i];
    if (!isMark(ch)) {
      base += ch;
    }
    if (targets.includes(base)) {
      cutIndex = i + 1;
      while (
        cutIndex < cleaned.length &&
        (isMark(cleaned[cutIndex]) || cleaned[cutIndex] === ' ')
      ) {
        cutIndex++;
      }
      return cleaned.slice(cutIndex);
    }
  }
  return cleaned;
}

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

export const QuranView: React.FC<QuranViewProps> = ({
  lang,
  fontSize,
  soundEnabled = true,
  controlledPageNumber,
  onChangePageNumber,
}) => {
  const t = getUiCopy(lang);
  const isRtl = isRtlLanguage(lang);
  const [surahs, setSurahs] = useState<SurahSummary[]>([]);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [directoryTab, setDirectoryTab] = useState<'surahs' | 'juz'>('surahs');
  const [jumpPageInput, setJumpPageInput] = useState('');
  const [showDuaKhatm, setShowDuaKhatm] = useState(false);
  const [duaSpeaking, setDuaSpeaking] = useState(false);
  const [duaCopied, setDuaCopied] = useState(false);

  const [internalPageNumber, setInternalPageNumber] = useState<number | null>(
    null
  );
  const activePageNumber =
    controlledPageNumber !== undefined
      ? controlledPageNumber
      : internalPageNumber;
  const setActivePageNumber = useCallback(
    (val: number | null) => {
      setInternalPageNumber(val);
      onChangePageNumber?.(val);
    },
    [onChangePageNumber]
  );

  const [pageData, setPageData] = useState<MushafPageData | null>(null);
  const [pageLoading, setPageLoading] = useState(false);
  const [pageError, setPageError] = useState<string | null>(null);
  const [cachedPages, setCachedPages] = useState<number[]>([]);
  const [lastReadPage, setLastReadPage] = useLocalStorage<number>(
    'sakina_quran_page',
    1
  );

  // Interactive Reading Ribbon Marker (شريط العلامة)
  const [quranRibbon, setQuranRibbon] =
    useLocalStorage<QuranRibbonMarker | null>('sakina_quran_ribbon', null);
  const [ribbonMode, setRibbonMode] = useState(false);
  const [pendingScrollAyah, setPendingScrollAyah] = useState<{
    surahNumber: number;
    ayahNumberInSurah: number;
  } | null>(null);

  // Selected Ayah (tapping an Ayah ONLY selects it — never auto-plays)
  const [selectedAyahIdx, setSelectedAyahIdx] = useState<number | null>(null);

  // Manual Audio player state
  const [reciterId, setReciterId] = useLocalStorage<string>(
    'sakina_quran_reciter',
    QURAN_RECITERS[0].id
  );
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [playingAyahIdx, setPlayingAyahIdx] = useState<number | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mushafContainerRef = useRef<HTMLDivElement | null>(null);

  // Swipe-to-turn Mushaf page state
  const [swipeOffsetX, setSwipeOffsetX] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const swipeStartRef = useRef<{
    pointerId: number;
    x: number;
    y: number;
  } | null>(null);
  const didSwipeRef = useRef(false);

  const reciter =
    QURAN_RECITERS.find((r) => r.id === reciterId) ?? QURAN_RECITERS[0];

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
      audioRef.current = null;
    }
    setIsAudioPlaying(false);
    setIsAudioLoading(false);
  }, []);

  useEffect(() => {
    return () => {
      stopAudio();
      stopArabicSpeech();
    };
  }, [stopAudio]);

  // Manual playback ONLY triggered by explicit Play buttons
  const playAyahAtIndex = useCallback(
    (idx: number, detail: MushafPageData, currentReciter: ReciterOption) => {
      const ayah = detail.ayahs[idx];
      if (!ayah) {
        stopAudio();
        setPlayingAyahIdx(null);
        return;
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }

      const everyAyahUrl = `https://everyayah.com/data/${currentReciter.everyAyahFolder}/${pad3(
        ayah.surah.number
      )}${pad3(ayah.numberInSurah)}.mp3`;
      const cdnUrl = `https://cdn.islamic.network/quran/audio/${currentReciter.bitrate}/${currentReciter.id}/${ayah.number}.mp3`;

      const primaryUrl = currentReciter.preferEveryAyah ? everyAyahUrl : cdnUrl;
      const fallbackUrl = currentReciter.preferEveryAyah
        ? everyAyahUrl
        : everyAyahUrl;

      const audio = new Audio(primaryUrl);
      audio.playbackRate = playbackSpeed;
      audioRef.current = audio;
      let triedFallback = currentReciter.preferEveryAyah === true;

      setPlayingAyahIdx(idx);
      setSelectedAyahIdx(idx);
      setIsAudioLoading(true);
      setAudioError(null);

      audio.oncanplay = () => {
        setIsAudioLoading(false);
      };
      audio.onplay = () => {
        setIsAudioPlaying(true);
        setIsAudioLoading(false);
      };
      audio.onended = () => {
        const nextIdx = idx + 1;
        if (nextIdx < detail.ayahs.length) {
          playAyahAtIndex(nextIdx, detail, currentReciter);
        } else {
          setIsAudioPlaying(false);
          setPlayingAyahIdx(null);
        }
      };
      audio.onerror = () => {
        if (!triedFallback && fallbackUrl !== primaryUrl) {
          triedFallback = true;
          audio.src = fallbackUrl;
          audio.playbackRate = playbackSpeed;
          audio.play().catch(() => {
            setIsAudioPlaying(false);
            setIsAudioLoading(false);
            setAudioError(
              lang === 'ar'
                ? 'تعذر تشغيل التلاوة — تحقق من الاتصال.'
                : 'Audio playback unavailable offline.'
            );
          });
        } else {
          setIsAudioPlaying(false);
          setIsAudioLoading(false);
          setAudioError(
            lang === 'ar'
              ? 'تعذر تشغيل التلاوة — تحقق من الاتصال.'
              : 'Audio playback unavailable offline.'
          );
        }
      };

      audio.play().catch(() => {
        setIsAudioPlaying(false);
        setIsAudioLoading(false);
      });
    },
    [lang, playbackSpeed, stopAudio]
  );

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed]);

  const loadList = useCallback(async () => {
    setListLoading(true);
    setListError(null);
    try {
      const data = await fetchSurahList();
      setSurahs(data);
      const cached = await getCachedMushafPageNumbers();
      setCachedPages(cached);
    } catch {
      setListError(t.quran.listError);
    } finally {
      setListLoading(false);
    }
  }, [t.quran.listError]);

  useEffect(() => {
    loadList();
  }, [loadList]);

  const openPage = useCallback(
    async (
      pageNum: number,
      targetAyah?: {surahNumber: number; ayahNumberInSurah: number},
      withFlipSound = true
    ) => {
      const safePage = Math.max(1, Math.min(TOTAL_MUSHAF_PAGES, pageNum));
      if (withFlipSound && soundEnabled && safePage !== activePageNumber) {
        playPageFlipSound();
      }
      stopAudio();
      stopArabicSpeech();
      setDuaSpeaking(false);
      setShowDuaKhatm(false);
      setPlayingAyahIdx(null);
      setSelectedAyahIdx(null);
      setAudioError(null);
      setRibbonMode(false);
      setActivePageNumber(safePage);
      setPageLoading(true);
      setPageError(null);
      setPageData(null);
      if (targetAyah) {
        setPendingScrollAyah(targetAyah);
      } else {
        setPendingScrollAyah(null);
        window.scrollTo({top: 0, behavior: 'smooth'});
      }

      try {
        const {page} = await fetchMushafPage(safePage);
        setPageData(page);
        setLastReadPage(safePage);
        setCachedPages((prev) =>
          prev.includes(safePage) ? prev : [...prev, safePage]
        );
      } catch {
        setPageError(t.quran.surahError);
      } finally {
        setPageLoading(false);
      }
    },
    [
      activePageNumber,
      setActivePageNumber,
      setLastReadPage,
      soundEnabled,
      stopAudio,
      t.quran.surahError,
    ]
  );

  // Sync controlledPageNumber changes (e.g. from back navigation)
  useEffect(() => {
    if (
      controlledPageNumber !== undefined &&
      controlledPageNumber !== null &&
      pageData?.pageNumber !== controlledPageNumber &&
      !pageLoading
    ) {
      // Load requested page silently without auto-playing audio or flip sound
      openPage(controlledPageNumber, undefined, false);
    }
  }, [controlledPageNumber]); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll smoothly to target Ayah once page is loaded (e.g. from Reading Ribbon)
  useEffect(() => {
    if (!pageData || pageLoading || !pendingScrollAyah) return;
    const timer = window.setTimeout(() => {
      const container = mushafContainerRef.current;
      const targetEl = container?.querySelector(
        `[data-ayah-key="${pendingScrollAyah.surahNumber}-${pendingScrollAyah.ayahNumberInSurah}"]`
      );
      if (targetEl) {
        targetEl.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
      setPendingScrollAyah(null);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pendingScrollAyah, pageData, pageLoading]);

  useEffect(() => {
    if (activePageNumber === null) {
      stopAudio();
      setPlayingAyahIdx(null);
      setSelectedAyahIdx(null);
      setRibbonMode(false);
    }
  }, [activePageNumber, stopAudio]);

  const handlePlaceRibbonOnAyah = (
    pageNum: number,
    ayah: MushafPageAyah
  ) => {
    setQuranRibbon({
      pageNumber: pageNum,
      surahNumber: ayah.surah.number,
      ayahNumberInSurah: ayah.numberInSurah,
      surahNameAr: ayah.surah.name,
      surahNameEn: ayah.surah.englishName,
      savedAt: new Date().toISOString(),
    });
    setRibbonMode(false);
  };

  const handleJumpToRibbon = () => {
    if (!quranRibbon) return;
    const targetPage =
      quranRibbon.pageNumber ?? getSurahStartPage(quranRibbon.surahNumber);
    if (activePageNumber === targetPage && pageData && !pageLoading) {
      const el = mushafContainerRef.current?.querySelector(
        `[data-ayah-key="${quranRibbon.surahNumber}-${quranRibbon.ayahNumberInSurah}"]`
      );
      el?.scrollIntoView({behavior: 'smooth', block: 'center'});
      return;
    }
    openPage(targetPage, {
      surahNumber: quranRibbon.surahNumber,
      ayahNumberInSurah: quranRibbon.ayahNumberInSurah,
    });
  };

  const handleTogglePlayPause = () => {
    if (!pageData) return;
    if (isAudioPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
      return;
    }
    if (audioRef.current && playingAyahIdx !== null) {
      audioRef.current.play().catch(() => {});
      setIsAudioPlaying(true);
      return;
    }
    const startIndex = selectedAyahIdx ?? 0;
    playAyahAtIndex(startIndex, pageData, reciter);
  };

  const handleChangeReciter = (nextReciterId: string) => {
    setReciterId(nextReciterId);
    const nextRec =
      QURAN_RECITERS.find((r) => r.id === nextReciterId) ?? QURAN_RECITERS[0];
    if (pageData && isAudioPlaying && playingAyahIdx !== null) {
      playAyahAtIndex(playingAyahIdx, pageData, nextRec);
    }
  };

  const handleJumpPageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(jumpPageInput.trim(), 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= TOTAL_MUSHAF_PAGES) {
      openPage(parsed);
      setJumpPageInput('');
    }
  };

  const filteredSurahs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return surahs;
    return surahs.filter(
      (s) =>
        s.name.includes(searchQuery.trim()) ||
        s.englishName.toLowerCase().includes(q) ||
        s.englishNameTranslation.toLowerCase().includes(q) ||
        String(s.number) === q
    );
  }, [surahs, searchQuery]);

  const ayahFontClass =
    fontSize === 'sm'
      ? 'text-[1.45rem] leading-[2.45]'
      : fontSize === 'lg'
        ? 'text-[2rem] leading-[2.75]'
        : 'text-[1.72rem] leading-[2.6]';

  // Group consecutive ayahs on the current Mushaf page by Surah so multi-surah pages render headers cleanly
  const pageSurahGroups = useMemo(() => {
    if (!pageData) return [];
    const groups: {
      surah: MushafPageAyah['surah'];
      items: {ayah: MushafPageAyah; flatIndex: number}[];
    }[] = [];

    pageData.ayahs.forEach((ayah, flatIndex) => {
      const lastGroup = groups[groups.length - 1];
      if (!lastGroup || lastGroup.surah.number !== ayah.surah.number) {
        groups.push({
          surah: ayah.surah,
          items: [{ayah, flatIndex}],
        });
      } else {
        lastGroup.items.push({ayah, flatIndex});
      }
    });
    return groups;
  }, [pageData]);

  // ---------------- Dua Khatm Al-Quran View ----------------
  if (showDuaKhatm) {
    const BackIcon = isRtl ? ArrowRight : ArrowLeft;
    const fullDuaText = DUA_KHATM_QURAN.paragraphsAr.join('\n\n');

    const handleCopyDua = () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(fullDuaText).catch(() => {});
        setDuaCopied(true);
        window.setTimeout(() => setDuaCopied(false), 1800);
      }
    };

    const handleToggleDuaAudio = () => {
      if (duaSpeaking) {
        stopArabicSpeech();
        setDuaSpeaking(false);
        return;
      }
      speakArabicText(fullDuaText, {
        onStart: () => setDuaSpeaking(true),
        onEnd: () => setDuaSpeaking(false),
        onFallback: () => setDuaSpeaking(false),
      });
    };

    return (
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
          <button
            type="button"
            onClick={() => {
              stopArabicSpeech();
              setDuaSpeaking(false);
              setShowDuaKhatm(false);
            }}
            className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 text-xs font-semibold text-[#262928] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
          >
            <BackIcon className="h-4 w-4" />
            <span>
              {activePageNumber !== null
                ? lang === 'ar'
                  ? `العودة إلى صفحة ${toArabicDigits(activePageNumber)}`
                  : `Back to Page ${activePageNumber}`
                : t.quran.backToList}
            </span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleDuaAudio}
              className={`touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors ${
                duaSpeaking
                  ? 'bg-[#A43B3B] text-white'
                  : 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
              }`}
            >
              {duaSpeaking ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span>{lang === 'ar' ? 'إيقاف الصوت' : 'Stop Audio'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  <span>{lang === 'ar' ? 'استماع للدعاء' : 'Listen'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyDua}
              className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 text-xs font-semibold text-[#262928] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            >
              {duaCopied ? (
                <Check className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>
                {duaCopied
                  ? lang === 'ar'
                    ? 'تم النسخ'
                    : 'Copied'
                  : lang === 'ar'
                    ? 'نسخ'
                    : 'Copy'}
              </span>
            </button>
          </div>
        </div>

        <div className="rounded-[28px] border-4 border-double border-[#B8924A]/65 bg-[#FAF6EB] p-3 shadow-sm sm:p-5 dark:border-[#B8924A]/45 dark:bg-[#181D1B]">
          <article className="rounded-[20px] border border-[#B8924A]/40 bg-[#FAF6EB] p-5 sm:p-8 dark:border-[#B8924A]/30 dark:bg-[#181D1B]">
            <div className="mb-6 rounded-2xl border-2 border-[#B8924A]/55 bg-gradient-to-b from-[#F2EAD5] to-[#F7F1E2] px-4 py-4 text-center dark:from-[#212622] dark:to-[#1B201E]">
              <div className="mb-1 flex items-center justify-center gap-2 text-[#B8924A]">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h2 className="font-arabic-script text-2xl font-bold text-[#1B5E4B] sm:text-3xl dark:text-[#4DB696]">
                {lang === 'ar'
                  ? DUA_KHATM_QURAN.titleAr
                  : DUA_KHATM_QURAN.titleEn}
              </h2>
            </div>

            <div dir="rtl" className="space-y-5">
              {DUA_KHATM_QURAN.paragraphsAr.map((para, i) => (
                <p
                  key={i}
                  className={`font-arabic-script text-justify text-[#262928] dark:text-[#E4E2DC] ${ayahFontClass}`}
                >
                  {para}
                </p>
              ))}
            </div>

            {lang !== 'ar' && (
              <div className="mt-6 space-y-3 border-t border-[#B8924A]/30 pt-5 text-sm leading-relaxed text-[#484D4A] dark:text-[#C5D1CB]">
                {DUA_KHATM_QURAN.paragraphsEn.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}

            <p className="mt-6 rounded-xl border border-[#B8924A]/30 bg-[#F2EAD5]/55 px-4 py-3 text-xs leading-relaxed text-[#6B511F] dark:bg-[#222019] dark:text-[#D4AF6A]">
              {lang === 'ar' ? DUA_KHATM_QURAN.noteAr : DUA_KHATM_QURAN.noteEn}
            </p>
          </article>
        </div>
      </section>
    );
  }

  // ---------------- 604-Page Authentic Mushaf Reader ----------------
  if (activePageNumber !== null) {
    const BackIcon = isRtl ? ArrowRight : ArrowLeft;
    const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
    const NextIcon = isRtl ? ArrowLeft : ArrowRight;

    const firstAyah = pageData?.ayahs[0];
    const currentJuz = firstAyah?.juz ?? 1;
    const currentSurahNum = firstAyah?.surah.number ?? 1;
    const uniqueSurahNames = pageSurahGroups
      .map((g) => (lang === 'ar' ? g.surah.name : g.surah.englishName))
      .join(' · ');

    const selectedAyah =
      selectedAyahIdx !== null && pageData
        ? pageData.ayahs[selectedAyahIdx]
        : null;

    return (
      <section className="space-y-4">
        {/* Mushaf Top Bar: Back, Quick Surah/Juz/Page Jump, Next/Prev Page */}
        <div className="space-y-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-3.5 sm:p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setActivePageNumber(null)}
              className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 text-xs font-semibold text-[#262928] whitespace-nowrap hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            >
              <BackIcon className="h-4 w-4" />
              <span>{t.quran.backToList}</span>
            </button>

            <div className="text-center">
              <p className="font-arabic-script text-lg font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {uniqueSurahNames ||
                  (lang === 'ar' ? 'المصحف الشريف' : 'Holy Mushaf')}
              </p>
              <p className="font-tabular text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
                {lang === 'ar'
                  ? `صفحة ${toArabicDigits(activePageNumber)} من ${toArabicDigits(
                      TOTAL_MUSHAF_PAGES
                    )} · ${JUZ_NAMES_AR[currentJuz - 1] ?? `الجزء ${currentJuz}`}`
                  : `Page ${activePageNumber} of ${TOTAL_MUSHAF_PAGES} · Juz ${currentJuz}`}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={activePageNumber <= 1}
                onClick={() => openPage(activePageNumber - 1)}
                className="touch-tap-fast flex min-h-[44px] items-center gap-1 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3 text-xs font-semibold text-[#3E4340] whitespace-nowrap disabled:opacity-40 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB]"
              >
                <PrevIcon className="h-3.5 w-3.5" />
                <span>{t.quran.prevSurah}</span>
              </button>
              <button
                type="button"
                disabled={activePageNumber >= TOTAL_MUSHAF_PAGES}
                onClick={() => openPage(activePageNumber + 1)}
                className="touch-tap-fast flex min-h-[44px] items-center gap-1 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3 text-xs font-semibold text-[#3E4340] whitespace-nowrap disabled:opacity-40 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB]"
              >
                <span>{t.quran.nextSurah}</span>
                <NextIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Jump Controls: Surah, Juz, Page (1-604), Dua Khatm */}
          <div className="grid grid-cols-1 gap-2 border-t border-[#DCD8CC] pt-3 sm:grid-cols-12 dark:border-[#27312E]">
            {surahs.length > 0 && (
              <select
                aria-label={lang === 'ar' ? 'الانتقال لسورة' : 'Jump to Surah'}
                value={currentSurahNum}
                onChange={(e) => openPage(getSurahStartPage(Number(e.target.value)))}
                className="min-h-[44px] rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3 text-xs font-semibold text-[#262928] focus:border-[#1B5E4B] focus:outline-none sm:col-span-4 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
              >
                {surahs.map((s) => (
                  <option key={s.number} value={s.number}>
                    {s.number}. {lang === 'ar' ? s.name : s.englishName}
                  </option>
                ))}
              </select>
            )}

            <select
              aria-label={lang === 'ar' ? 'الانتقال لجزء' : 'Jump to Juz'}
              value={currentJuz}
              onChange={(e) => openPage(getJuzStartPage(Number(e.target.value)))}
              className="min-h-[44px] rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3 text-xs font-semibold text-[#262928] focus:border-[#1B5E4B] focus:outline-none sm:col-span-3 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            >
              {JUZ_START_PAGES.map((_, idx) => {
                const juzNum = idx + 1;
                return (
                  <option key={juzNum} value={juzNum}>
                    {lang === 'ar'
                      ? JUZ_NAMES_AR[idx]
                      : `Juz ${juzNum}`}
                  </option>
                );
              })}
            </select>

            <form
              onSubmit={handleJumpPageSubmit}
              className="flex gap-1.5 sm:col-span-3"
            >
              <input
                type="number"
                min={1}
                max={TOTAL_MUSHAF_PAGES}
                value={jumpPageInput}
                onChange={(e) => setJumpPageInput(e.target.value)}
                placeholder={
                  lang === 'ar' ? 'صفحة (١-٦٠٤)' : 'Page (1-604)'
                }
                className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3 text-xs text-[#262928] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
              />
              <button
                type="submit"
                className="touch-tap-fast min-h-[44px] shrink-0 rounded-xl bg-[#E4ECE7] px-3 text-xs font-bold text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]"
              >
                {lang === 'ar' ? 'انتقال' : 'Go'}
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                stopAudio();
                setShowDuaKhatm(true);
              }}
              className="touch-tap-fast flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#B8924A]/60 bg-[#FAF6EB] px-3 text-xs font-bold text-[#7A5920] whitespace-nowrap sm:col-span-2 dark:bg-[#222019] dark:text-[#E5C47E]"
            >
              <HeartHandshake className="h-4 w-4 shrink-0" />
              <span>{lang === 'ar' ? 'دعاء الختم' : 'Khatm Dua'}</span>
            </button>
          </div>
        </div>

        {/* Reading Ribbon Action Strip */}
        {pageData && !pageLoading && (
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#B8924A]/35 bg-[#F4EFE3] px-4 py-3 dark:border-[#B8924A]/30 dark:bg-[#222019]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setRibbonMode((prev) => !prev)}
                className={`touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                  ribbonMode
                    ? 'bg-[#A43B3B] text-white'
                    : 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                }`}
              >
                <Bookmark className="h-4 w-4" />
                <span>
                  {ribbonMode
                    ? lang === 'ar'
                      ? 'اضغط على أي آية لوضع العلامة (إلغاء)'
                      : 'Tap any Ayah to place ribbon (Cancel)'
                    : lang === 'ar'
                      ? 'وضع شريط العلامة على آية'
                      : 'Place Reading Ribbon'}
                </span>
              </button>

              {selectedAyah && selectedAyahIdx !== null && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      handlePlaceRibbonOnAyah(pageData.pageNumber, selectedAyah)
                    }
                    className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#B8924A]/50 bg-[#FAF6EB] px-3 text-xs font-semibold text-[#7A5920] dark:border-[#B8924A]/40 dark:bg-[#191D1B] dark:text-[#E5C47E]"
                  >
                    <BookmarkCheck className="h-4 w-4" />
                    <span>
                      {lang === 'ar'
                        ? `حفظ العلامة عند آية ${toArabicDigits(
                            selectedAyah.numberInSurah
                          )}`
                        : `Mark Ayah ${selectedAyah.numberInSurah}`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      playAyahAtIndex(selectedAyahIdx, pageData, reciter)
                    }
                    className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1B5E4B] px-3.5 text-xs font-semibold text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>
                      {lang === 'ar'
                        ? `تشغيل من آية ${toArabicDigits(
                            selectedAyah.numberInSurah
                          )}`
                        : `Play from Ayah ${selectedAyah.numberInSurah}`}
                    </span>
                  </button>
                </>
              )}
            </div>

            {quranRibbon && (
              <button
                type="button"
                onClick={handleJumpToRibbon}
                className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#B8924A] bg-[#FAF6EB] px-3.5 text-xs font-bold text-[#7A5920] hover:bg-[#EFE6D2] dark:bg-[#191D1B] dark:text-[#E5C47E]"
              >
                <Bookmark className="h-4 w-4 fill-[#A43B3B] text-[#A43B3B]" />
                <span>
                  {lang === 'ar'
                    ? `العلامة: ص ${toArabicDigits(
                        quranRibbon.pageNumber ??
                          getSurahStartPage(quranRibbon.surahNumber)
                      )} (${quranRibbon.surahNameAr})`
                    : `Ribbon: p.${
                        quranRibbon.pageNumber ??
                        getSurahStartPage(quranRibbon.surahNumber)
                      }`}
                </span>
              </button>
            )}
          </div>
        )}

        {/* Manual-Only Quran Audio Player Bar */}
        {pageData && !pageLoading && (
          <div className="rounded-2xl border border-[#1B5E4B]/25 bg-[#EFECE4] p-4 dark:border-[#4DB696]/25 dark:bg-[#1B2220]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Play / Pause & Ayah Skip Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={playingAyahIdx === null || playingAyahIdx <= 0}
                  onClick={() => {
                    if (playingAyahIdx !== null && playingAyahIdx > 0) {
                      playAyahAtIndex(playingAyahIdx - 1, pageData, reciter);
                    }
                  }}
                  aria-label={lang === 'ar' ? 'الآية السابقة' : 'Previous Ayah'}
                  className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] text-[#262928] disabled:opacity-40 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
                >
                  <SkipBack className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleTogglePlayPause}
                  className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-4 text-xs font-semibold text-[#F6F5F0] whitespace-nowrap dark:bg-[#4DB696] dark:text-[#121615]"
                >
                  {isAudioLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : isAudioPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  <span>
                    {isAudioPlaying
                      ? lang === 'ar'
                        ? 'إيقاف مؤقت'
                        : 'Pause'
                      : lang === 'ar'
                        ? 'تشغيل تلاوة الصفحة'
                        : 'Play Page'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={
                    playingAyahIdx === null ||
                    playingAyahIdx >= pageData.ayahs.length - 1
                  }
                  onClick={() => {
                    if (
                      playingAyahIdx !== null &&
                      playingAyahIdx < pageData.ayahs.length - 1
                    ) {
                      playAyahAtIndex(playingAyahIdx + 1, pageData, reciter);
                    }
                  }}
                  aria-label={lang === 'ar' ? 'الآية التالية' : 'Next Ayah'}
                  className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] text-[#262928] disabled:opacity-40 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              {/* Expanded Reciters & Speed Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <Volume2 className="h-4 w-4 text-[#1B5E4B] dark:text-[#4DB696]" />
                  <select
                    aria-label={lang === 'ar' ? 'اختيار القارئ' : 'Select Reciter'}
                    value={reciterId}
                    onChange={(e) => handleChangeReciter(e.target.value)}
                    className="min-h-[44px] rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3 text-xs font-semibold text-[#262928] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
                  >
                    {QURAN_RECITERS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {lang === 'ar' ? r.nameAr : r.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-1 rounded-xl bg-[#E4E0D5] p-1 dark:bg-[#161C1A]">
                  {PLAYBACK_SPEEDS.map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`touch-tap-fast min-h-[36px] rounded-lg px-2.5 font-tabular text-xs font-semibold transition-colors ${
                        playbackSpeed === spd
                          ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                          : 'text-[#5A5F5C] dark:text-[#A0AAA6]'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
              <span>
                {ribbonMode
                  ? lang === 'ar'
                    ? 'وضع العلامة مفعّل: اضغط على الآية التي توقفت عندها لحفظ شريط العلامة'
                    : 'Ribbon mode active: tap the Ayah where you paused reading'
                  : playingAyahIdx !== null && pageData.ayahs[playingAyahIdx]
                    ? lang === 'ar'
                      ? `${pageData.ayahs[playingAyahIdx].surah.name} · آية ${toArabicDigits(
                          pageData.ayahs[playingAyahIdx].numberInSurah
                        )} · ${reciter.nameAr}`
                      : `${pageData.ayahs[playingAyahIdx].surah.englishName} · Ayah ${pageData.ayahs[playingAyahIdx].numberInSurah} · ${reciter.nameEn}`
                    : lang === 'ar'
                      ? 'التشغيل يدوي فقط: اضغط زر التشغيل للاستماع، أو حدد آية أولاً'
                      : 'Manual audio: tap Play to listen, or tap an Ayah to select it'}
              </span>
              {audioError && (
                <span className="font-medium text-[#A43B3B] dark:text-[#E57373]">
                  {audioError}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Loading Page */}
        {pageLoading && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] py-16 dark:border-[#27312E] dark:bg-[#1B2220]">
            <Loader2 className="h-8 w-8 animate-spin text-[#1B5E4B] dark:text-[#4DB696]" />
            <p className="text-sm text-[#5A5F5C] dark:text-[#A0AAA6]">
              {t.quran.loadingSurah}
            </p>
          </div>
        )}

        {/* Error Loading Page */}
        {pageError && !pageLoading && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#A43B3B]/30 bg-[#EFECE4] p-8 text-center dark:border-[#E57373]/30 dark:bg-[#1B2220]">
            <AlertCircle className="h-8 w-8 text-[#A43B3B] dark:text-[#E57373]" />
            <p className="max-w-md text-sm text-[#3E4340] dark:text-[#C5D1CB]">
              {pageError}
            </p>
            <button
              type="button"
              onClick={() => openPage(activePageNumber)}
              className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-5 text-xs font-semibold text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]"
            >
              <RefreshCw className="h-4 w-4" />
              <span>{t.quran.retry}</span>
            </button>
          </div>
        )}

        {/* Authentic Madani 604-Page Mushaf Frame (Swipeable left/right to turn pages) */}
        {pageData && !pageLoading && (
          <div
            ref={mushafContainerRef}
            onPointerDown={(e) => {
              if (e.pointerType === 'mouse' && e.button !== 0) return;
              didSwipeRef.current = false;
              swipeStartRef.current = {
                pointerId: e.pointerId,
                x: e.clientX,
                y: e.clientY,
              };
            }}
            onPointerMove={(e) => {
              const start = swipeStartRef.current;
              if (!start || start.pointerId !== e.pointerId) return;
              const dx = e.clientX - start.x;
              const dy = e.clientY - start.y;
              if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.15) {
                didSwipeRef.current = true;
                setIsSwiping(true);
                const clamped = Math.max(-72, Math.min(72, dx * 0.45));
                setSwipeOffsetX(clamped);
              }
            }}
            onPointerUp={(e) => {
              const start = swipeStartRef.current;
              swipeStartRef.current = null;
              setIsSwiping(false);
              setSwipeOffsetX(0);
              if (!start || start.pointerId !== e.pointerId) return;
              const dx = e.clientX - start.x;
              const dy = e.clientY - start.y;
              if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                didSwipeRef.current = true;
                window.setTimeout(() => {
                  didSwipeRef.current = false;
                }, 60);
                // RTL Mushaf: swipe right (+dx) advances forward; swipe left (-dx) goes back
                const goNext = isRtl ? dx > 0 : dx < 0;
                if (goNext && activePageNumber < TOTAL_MUSHAF_PAGES) {
                  openPage(activePageNumber + 1);
                } else if (!goNext && activePageNumber > 1) {
                  openPage(activePageNumber - 1);
                }
              }
            }}
            onPointerCancel={() => {
              swipeStartRef.current = null;
              setIsSwiping(false);
              setSwipeOffsetX(0);
            }}
            style={{
              transform:
                swipeOffsetX !== 0 ? `translateX(${swipeOffsetX}px)` : undefined,
              transition: isSwiping
                ? 'none'
                : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="touch-pan-y overscroll-x-contain relative select-none rounded-[28px] border-4 border-double border-[#B8924A]/65 bg-[#FAF6EB] p-2.5 shadow-sm sm:p-4 dark:border-[#B8924A]/45 dark:bg-[#181D1B]"
          >
            {isSwiping && Math.abs(swipeOffsetX) > 12 && (
              <div className="pointer-events-none sticky top-20 z-10 mx-auto mb-2 w-fit rounded-xl border border-[#B8924A]/50 bg-[#1B5E4B]/90 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm dark:bg-[#4DB696]/95 dark:text-[#121615]">
                {(isRtl ? swipeOffsetX > 0 : swipeOffsetX < 0)
                  ? activePageNumber < TOTAL_MUSHAF_PAGES
                    ? lang === 'ar'
                      ? `الصفحة التالية (${toArabicDigits(activePageNumber + 1)})`
                      : `Next Page (${activePageNumber + 1})`
                    : lang === 'ar'
                      ? 'آخر صفحة في المصحف'
                      : 'Last Page'
                  : activePageNumber > 1
                    ? lang === 'ar'
                      ? `الصفحة السابقة (${toArabicDigits(activePageNumber - 1)})`
                      : `Previous Page (${activePageNumber - 1})`
                    : lang === 'ar'
                      ? 'أول صفحة في المصحف'
                      : 'First Page'}
              </div>
            )}
            <article className="rounded-[20px] border border-[#B8924A]/40 bg-[#FAF6EB] p-4 sm:p-8 dark:border-[#B8924A]/30 dark:bg-[#181D1B]">
              {/* Top Running Mushaf Header */}
              <div className="mb-5 flex items-center justify-between border-b border-[#B8924A]/30 pb-2.5 text-xs font-semibold text-[#7A5920] dark:text-[#D4AF6A]">
                <span>
                  {lang === 'ar'
                    ? JUZ_NAMES_AR[currentJuz - 1] ?? `الجزء ${currentJuz}`
                    : `Juz ${currentJuz}`}
                </span>
                <span className="font-arabic-script text-sm">
                  {uniqueSurahNames}
                </span>
                <span className="font-tabular">
                  {lang === 'ar'
                    ? `ص ${toArabicDigits(pageData.pageNumber)}`
                    : `p. ${pageData.pageNumber}`}
                </span>
              </div>

              <div className="space-y-6">
                {pageSurahGroups.map((group) => {
                  const startsOnThisPage =
                    group.items[0]?.ayah.numberInSurah === 1;
                  return (
                    <div key={`${group.surah.number}-${group.items[0]?.flatIndex}`}>
                      {startsOnThisPage && (
                        <>
                          {/* Ornamental Mushaf Surah Header Cartouche */}
                          <div className="mb-5 rounded-2xl border-2 border-[#B8924A]/55 bg-gradient-to-b from-[#F2EAD5] to-[#F7F1E2] px-4 py-3 text-center dark:from-[#212622] dark:to-[#1B201E]">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#7A5920] dark:text-[#D4AF6A]">
                              <span>
                                {group.surah.revelationType === 'Meccan'
                                  ? lang === 'ar'
                                    ? 'مكية'
                                    : 'Meccan'
                                  : lang === 'ar'
                                    ? 'مدنية'
                                    : 'Medinan'}
                              </span>
                              <h3
                                dir="rtl"
                                className="font-arabic-script text-2xl font-bold text-[#1B5E4B] sm:text-3xl dark:text-[#4DB696]"
                              >
                                {group.surah.name}
                              </h3>
                              <span className="font-tabular">
                                {lang === 'ar'
                                  ? `آياتها ${toArabicDigits(
                                      group.surah.numberOfAyahs
                                    )}`
                                  : `${group.surah.numberOfAyahs} Ayahs`}
                              </span>
                            </div>
                          </div>

                          {group.surah.number !== 1 &&
                            group.surah.number !== 9 && (
                              <p
                                dir="rtl"
                                className="font-arabic-script mb-5 text-center text-2xl font-bold text-[#1B5E4B] sm:text-3xl dark:text-[#4DB696]"
                              >
                                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                              </p>
                            )}
                        </>
                      )}

                      <div
                        dir="rtl"
                        className={`font-arabic-script text-justify text-[#262928] dark:text-[#E4E2DC] ${ayahFontClass}`}
                      >
                        {group.items.map(({ayah, flatIndex}) => {
                          const rawText = ayah.text.replace(/^\uFEFF/, '');
                          const displayText =
                            ayah.numberInSurah === 1 &&
                            ayah.surah.number !== 1 &&
                            ayah.surah.number !== 9
                              ? stripLeadingBismillah(rawText)
                              : rawText;
                          const isPlayingAyah = playingAyahIdx === flatIndex;
                          const isSelectedAyah = selectedAyahIdx === flatIndex;
                          const isRibbonHere =
                            quranRibbon?.surahNumber === ayah.surah.number &&
                            quranRibbon?.ayahNumberInSurah ===
                              ayah.numberInSurah;

                          return (
                            <span
                              key={ayah.number}
                              data-ayah-key={`${ayah.surah.number}-${ayah.numberInSurah}`}
                              onClick={() => {
                                if (didSwipeRef.current) return;
                                if (ribbonMode) {
                                  handlePlaceRibbonOnAyah(
                                    pageData.pageNumber,
                                    ayah
                                  );
                                } else {
                                  // Select Ayah ONLY (never auto-play on text click)
                                  setSelectedAyahIdx((prev) =>
                                    prev === flatIndex ? null : flatIndex
                                  );
                                }
                              }}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  if (ribbonMode) {
                                    handlePlaceRibbonOnAyah(
                                      pageData.pageNumber,
                                      ayah
                                    );
                                  } else {
                                    setSelectedAyahIdx((prev) =>
                                      prev === flatIndex ? null : flatIndex
                                    );
                                  }
                                }
                              }}
                              className={`relative inline cursor-pointer rounded-lg px-0.5 transition-colors ${
                                isRibbonHere
                                  ? 'bg-[#B8924A]/22 ring-1 ring-[#B8924A]/65 dark:bg-[#B8924A]/20'
                                  : isPlayingAyah
                                    ? 'bg-[#1B5E4B]/18 text-[#1B5E4B] dark:bg-[#4DB696]/22 dark:text-[#4DB696]'
                                    : isSelectedAyah
                                      ? 'bg-[#1B5E4B]/10 ring-1 ring-[#1B5E4B]/40 dark:bg-[#4DB696]/12 dark:ring-[#4DB696]/40'
                                      : ribbonMode
                                        ? 'hover:bg-[#A43B3B]/12'
                                        : 'hover:bg-[#1B5E4B]/6 dark:hover:bg-[#4DB696]/8'
                              }`}
                            >
                              {isRibbonHere && (
                                <span
                                  aria-label={
                                    lang === 'ar'
                                      ? 'شريط العلامة هنا'
                                      : 'Reading Ribbon here'
                                  }
                                  className="mx-1 inline-flex items-center gap-1 rounded-md bg-[#A43B3B] px-1.5 py-0.5 align-middle font-sans text-[11px] font-bold text-white shadow-xs"
                                >
                                  <Bookmark className="h-3 w-3 fill-white" />
                                  <span>
                                    {lang === 'ar' ? 'العلامة' : 'Ribbon'}
                                  </span>
                                </span>
                              )}
                              <span>{displayText}</span>{' '}
                              <span className="mx-1 inline-block text-[0.82em] font-semibold text-[#8C6A2B] dark:text-[#D4AF6A]">
                                ﴿{toArabicDigits(ayah.numberInSurah)}﴾
                              </span>{' '}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Page 604 Completion Banner: Dua Khatm Al-Quran */}
              {pageData.pageNumber === TOTAL_MUSHAF_PAGES && (
                <div className="mt-7 rounded-2xl border-2 border-[#B8924A]/55 bg-[#F2EAD5]/70 p-5 text-center dark:border-[#B8924A]/35 dark:bg-[#222019]">
                  <p className="font-arabic-script text-xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                    {lang === 'ar'
                      ? 'تمّت صفحات المصحف الشريف بحمد الله'
                      : 'You have reached the final page of the Holy Mushaf'}
                  </p>
                  <p className="mt-1 text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
                    {lang === 'ar'
                      ? 'نسأل الله أن يتقبل تلاوتكم ويجعلها نوراً وبركة'
                      : 'May Allah accept your recitation and bless you with its light'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      stopAudio();
                      setShowDuaKhatm(true);
                    }}
                    className="touch-tap-fast mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-5 text-xs font-bold text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]"
                  >
                    <HeartHandshake className="h-4 w-4" />
                    <span>
                      {lang === 'ar'
                        ? 'قراءة دعاء ختم القرآن الكريم'
                        : 'Read Dua Khatm Al-Quran'}
                    </span>
                  </button>
                </div>
              )}

              {/* Bottom Page Number & Flip Controls */}
              <div className="mt-7 space-y-2.5 border-t border-[#B8924A]/30 pt-4">
                <p className="text-center text-[11px] font-medium text-[#7A5920]/85 dark:text-[#D4AF6A]/80">
                  {lang === 'ar'
                    ? 'اسحب الصفحة يميناً للانتقال للتالية أو يساراً للعودة للسابقة'
                    : isRtl
                      ? 'Swipe right for next page or left for previous page'
                      : 'Swipe left for next page or right for previous page'}
                </p>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    disabled={activePageNumber <= 1}
                    onClick={() => openPage(activePageNumber - 1)}
                    className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#B8924A]/45 bg-[#F4EFE3] px-3.5 text-xs font-bold text-[#7A5920] disabled:opacity-40 dark:bg-[#222019] dark:text-[#D4AF6A]"
                  >
                    <PrevIcon className="h-4 w-4" />
                    <span>{lang === 'ar' ? 'الصفحة السابقة' : 'Previous Page'}</span>
                  </button>

                  <span className="font-tabular rounded-xl border border-[#B8924A]/45 px-3.5 py-1.5 text-sm font-bold text-[#7A5920] dark:text-[#D4AF6A]">
                    {lang === 'ar'
                      ? toArabicDigits(pageData.pageNumber)
                      : pageData.pageNumber}
                  </span>

                  <button
                    type="button"
                    disabled={activePageNumber >= TOTAL_MUSHAF_PAGES}
                    onClick={() => openPage(activePageNumber + 1)}
                    className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#B8924A]/45 bg-[#F4EFE3] px-3.5 text-xs font-bold text-[#7A5920] disabled:opacity-40 dark:bg-[#222019] dark:text-[#D4AF6A]"
                  >
                    <span>{lang === 'ar' ? 'الصفحة التالية' : 'Next Page'}</span>
                    <NextIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        )}
      </section>
    );
  }

  // ---------------- Mushaf Directory: 604-Page Entry, 114 Surahs, 30 Juz & Dua Khatm ----------------
  return (
    <section className="space-y-5">
      {/* Mushaf Entry Hero + Reading Ribbon + Dua Khatm */}
      <div className="rounded-3xl border border-[#B8924A]/45 bg-gradient-to-b from-[#F5EFE0] to-[#EFECE4] p-5 dark:border-[#B8924A]/30 dark:from-[#21241E] dark:to-[#1B2220]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-arabic-script text-2xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
              {lang === 'ar'
                ? 'المصحف الشريف (٦٠٤ صفحة)'
                : 'The Holy Mushaf (604 Pages)'}
            </h2>
            <p className="mt-1 text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
              {lang === 'ar'
                ? 'تصفح المصحف بالصفحات أو السور أو الأجزاء مع حفظ موضع شريط العلامة والعمل دون اتصال'
                : 'Browse by 604 Mushaf pages, 114 Surahs, or 30 Juz with offline caching & reading ribbon'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => openPage(lastReadPage || 1)}
              className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-4 text-xs font-bold text-[#F6F5F0] whitespace-nowrap dark:bg-[#4DB696] dark:text-[#121615]"
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>
                {lastReadPage > 1
                  ? lang === 'ar'
                    ? `متابعة المصحف (صفحة ${toArabicDigits(lastReadPage)})`
                    : `Continue Mushaf (Page ${lastReadPage})`
                  : lang === 'ar'
                    ? 'فتح المصحف (صفحة ١)'
                    : 'Open Mushaf (Page 1)'}
              </span>
            </button>

            {quranRibbon && (
              <button
                type="button"
                onClick={handleJumpToRibbon}
                className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#B8924A] bg-[#FAF6EB] px-4 text-xs font-bold text-[#7A5920] whitespace-nowrap dark:bg-[#191D1B] dark:text-[#E5C47E]"
              >
                <Bookmark className="h-4 w-4 shrink-0 fill-[#A43B3B] text-[#A43B3B]" />
                <span>
                  {lang === 'ar'
                    ? `شريط العلامة: ص ${toArabicDigits(
                        quranRibbon.pageNumber ??
                          getSurahStartPage(quranRibbon.surahNumber)
                      )}`
                    : `Ribbon: Page ${
                        quranRibbon.pageNumber ??
                        getSurahStartPage(quranRibbon.surahNumber)
                      }`}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowDuaKhatm(true)}
              className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#B8924A]/65 bg-[#FAF6EB] px-4 text-xs font-bold text-[#7A5920] whitespace-nowrap dark:bg-[#222019] dark:text-[#E5C47E]"
            >
              <HeartHandshake className="h-4 w-4 shrink-0" />
              <span>
                {lang === 'ar' ? 'دعاء ختم القرآن الكريم' : 'Dua Khatm Al-Quran'}
              </span>
            </button>
          </div>
        </div>

        {/* Page Number Jump + Surah/Juz Tab Switch */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD8CC] pt-4 dark:border-[#27312E]">
          <div className="flex items-center gap-1.5 rounded-xl bg-[#E4E0D5] p-1 dark:bg-[#161C1A]">
            <button
              type="button"
              onClick={() => setDirectoryTab('surahs')}
              className={`touch-tap-fast min-h-[40px] rounded-lg px-4 text-xs font-bold transition-colors ${
                directoryTab === 'surahs'
                  ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                  : 'text-[#5A5F5C] dark:text-[#A0AAA6]'
              }`}
            >
              {lang === 'ar' ? 'فهرس السور (١١٤)' : 'Surahs (114)'}
            </button>
            <button
              type="button"
              onClick={() => setDirectoryTab('juz')}
              className={`touch-tap-fast min-h-[40px] rounded-lg px-4 text-xs font-bold transition-colors ${
                directoryTab === 'juz'
                  ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                  : 'text-[#5A5F5C] dark:text-[#A0AAA6]'
              }`}
            >
              {lang === 'ar' ? 'الأجزاء (٣٠)' : 'Juz Index (30)'}
            </button>
          </div>

          <form onSubmit={handleJumpPageSubmit} className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={TOTAL_MUSHAF_PAGES}
              value={jumpPageInput}
              onChange={(e) => setJumpPageInput(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'اكتب رقم الصفحة (١ إلى ٦٠٤)'
                  : 'Jump to page (1 - 604)'
              }
              className="min-h-[44px] w-48 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3 text-xs text-[#262928] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            />
            <button
              type="submit"
              className="touch-tap-fast min-h-[44px] rounded-xl bg-[#1B5E4B] px-4 text-xs font-bold text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]"
            >
              {lang === 'ar' ? 'فتح الصفحة' : 'Open Page'}
            </button>
          </form>
        </div>
      </div>

      {/* Juz 1..30 Grid */}
      {directoryTab === 'juz' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {JUZ_START_PAGES.map((startPage, idx) => {
            const juzNum = idx + 1;
            const isCached = cachedPages.includes(startPage);
            return (
              <button
                key={juzNum}
                type="button"
                onClick={() => openPage(startPage)}
                className="touch-tap-fast flex min-h-[72px] flex-col justify-between rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 text-start transition-colors hover:border-[#1B5E4B]/45 dark:border-[#27312E] dark:bg-[#1B2220] dark:hover:border-[#4DB696]/45"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-tabular flex h-8 w-8 items-center justify-center rounded-lg bg-[#E4ECE7] text-xs font-bold text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]">
                    {lang === 'ar' ? toArabicDigits(juzNum) : juzNum}
                  </span>
                  {isCached && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1B5E4B] dark:text-[#4DB696]" />
                  )}
                </div>
                <div className="mt-2">
                  <p className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                    {lang === 'ar' ? JUZ_NAMES_AR[idx] : `Juz ${juzNum}`}
                  </p>
                  <p className="font-tabular text-[11px] text-[#5A5F5C] dark:text-[#A0AAA6]">
                    {lang === 'ar'
                      ? `يبدأ من صفحة ${toArabicDigits(startPage)}`
                      : `Starts page ${startPage}`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Surah Search & 114 Surahs Grid */}
      {directoryTab === 'surahs' && (
        <>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#78857E]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.quran.searchPlaceholder}
              className="min-h-[46px] w-full rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] ps-10 pe-4 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none dark:border-[#27312E] dark:bg-[#1B2220] dark:text-[#E4E2DC]"
            />
          </div>

          {listLoading && (
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] py-14 dark:border-[#27312E] dark:bg-[#1B2220]">
              <Loader2 className="h-7 w-7 animate-spin text-[#1B5E4B] dark:text-[#4DB696]" />
              <p className="text-sm text-[#5A5F5C] dark:text-[#A0AAA6]">
                {t.quran.loadingList}
              </p>
            </div>
          )}

          {listError && !listLoading && (
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#A43B3B]/30 bg-[#EFECE4] p-8 text-center dark:border-[#E57373]/30 dark:bg-[#1B2220]">
              <AlertCircle className="h-7 w-7 text-[#A43B3B] dark:text-[#E57373]" />
              <p className="max-w-md text-sm text-[#3E4340] dark:text-[#C5D1CB]">
                {listError}
              </p>
              <button
                type="button"
                onClick={loadList}
                className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-5 text-xs font-semibold text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]"
              >
                <RefreshCw className="h-4 w-4" />
                <span>{t.quran.retry}</span>
              </button>
            </div>
          )}

          {!listLoading && !listError && filteredSurahs.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] py-12 text-center dark:border-[#27312E] dark:bg-[#1B2220]">
              <BookOpen className="h-6 w-6 text-[#78857E]" />
              <p className="text-sm text-[#5A5F5C] dark:text-[#A0AAA6]">
                {t.quran.noResults}
              </p>
            </div>
          )}

          {!listLoading && !listError && filteredSurahs.length > 0 && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSurahs.map((surah) => {
                const startPage = getSurahStartPage(surah.number);
                const isCached = cachedPages.includes(startPage);
                const hasRibbon = quranRibbon?.surahNumber === surah.number;
                return (
                  <button
                    key={surah.number}
                    type="button"
                    onClick={() => openPage(startPage)}
                    className={`touch-tap-fast flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-start transition-colors active:bg-[#E7E3D9] ${
                      hasRibbon
                        ? 'border-[#B8924A] bg-[#F4EFE3] dark:border-[#B8924A]/65 dark:bg-[#222019]'
                        : 'border-[#DFDBD0] bg-[#EFECE4] hover:border-[#1B5E4B]/40 dark:border-[#27312E] dark:bg-[#1B2220] dark:hover:border-[#4DB696]/40'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="font-tabular flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4ECE7] text-sm font-bold text-[#1B5E4B] dark:bg-[#222E2A] dark:text-[#4DB696]">
                        {surah.number}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                            {lang === 'ar' ? surah.name : surah.englishName}
                          </span>
                          {hasRibbon && (
                            <Bookmark className="h-3.5 w-3.5 shrink-0 fill-[#A43B3B] text-[#A43B3B]" />
                          )}
                          {isCached && (
                            <CheckCircle2
                              aria-label={t.quran.savedOffline}
                              className="h-3.5 w-3.5 shrink-0 text-[#1B5E4B] dark:text-[#4DB696]"
                            />
                          )}
                        </div>
                        <p className="truncate text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
                          {surah.revelationType === 'Meccan'
                            ? t.quran.meccan
                            : t.quran.medinan}{' '}
                          · {surah.numberOfAyahs} {t.quran.ayahsLabel} ·{' '}
                          {lang === 'ar'
                            ? `ص ${toArabicDigits(startPage)}`
                            : `p. ${startPage}`}
                        </p>
                      </div>
                    </div>

                    <span
                      dir="rtl"
                      className="font-arabic-script shrink-0 text-lg font-bold text-[#1B5E4B] dark:text-[#4DB696]"
                    >
                      {surah.name.replace('سُورَةُ ', '')}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
};
