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
      if (targetAyah) {
        setPendingScrollAyah(targetAyah);
      } else {
        setPendingScrollAyah(null);
        mushafContainerRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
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

        <div classNa
