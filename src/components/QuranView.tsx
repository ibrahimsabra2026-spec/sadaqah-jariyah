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
  return String(num
                
