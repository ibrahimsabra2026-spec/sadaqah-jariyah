import {
  getCachedMushafPage,
  getCachedSurah,
  setCachedMushafPage,
  setCachedSurah,
} from '../utils/quranCache';

export interface CityPreset {
  id: string;
  nameAr: string;
  nameEn: string;
  countryAr: string;
  countryEn: string;
  cityQuery: string;
  countryQuery: string;
  lat: number;
  lng: number;
}

export const CITY_PRESETS: CityPreset[] = [
  {
    id: 'makkah',
    nameAr: 'مكة المكرمة',
    nameEn: 'Makkah',
    countryAr: 'السعودية',
    countryEn: 'Saudi Arabia',
    cityQuery: 'Makkah',
    countryQuery: 'Saudi Arabia',
    lat: 21.4225,
    lng: 39.8262,
  },
  {
    id: 'madinah',
    nameAr: 'المدينة المنورة',
    nameEn: 'Madinah',
    countryAr: 'السعودية',
    countryEn: 'Saudi Arabia',
    cityQuery: 'Madinah',
    countryQuery: 'Saudi Arabia',
    lat: 24.4672,
    lng: 39.6111,
  },
  {
    id: 'riyadh',
    nameAr: 'الرياض',
    nameEn: 'Riyadh',
    countryAr: 'السعودية',
    countryEn: 'Saudi Arabia',
    cityQuery: 'Riyadh',
    countryQuery: 'Saudi Arabia',
    lat: 24.7136,
    lng: 46.6753,
  },
  {
    id: 'jeddah',
    nameAr: 'جدة',
    nameEn: 'Jeddah',
    countryAr: 'السعودية',
    countryEn: 'Saudi Arabia',
    cityQuery: 'Jeddah',
    countryQuery: 'Saudi Arabia',
    lat: 21.4858,
    lng: 39.1925,
  },
  {
    id: 'cairo',
    nameAr: 'القاهرة',
    nameEn: 'Cairo',
    countryAr: 'مصر',
    countryEn: 'Egypt',
    cityQuery: 'Cairo',
    countryQuery: 'Egypt',
    lat: 30.0444,
    lng: 31.2357,
  },
  {
    id: 'dubai',
    nameAr: 'دبي',
    nameEn: 'Dubai',
    countryAr: 'الإمارات',
    countryEn: 'UAE',
    cityQuery: 'Dubai',
    countryQuery: 'United Arab Emirates',
    lat: 25.2048,
    lng: 55.2708,
  },
  {
    id: 'doha',
    nameAr: 'الدوحة',
    nameEn: 'Doha',
    countryAr: 'قطر',
    countryEn: 'Qatar',
    cityQuery: 'Doha',
    countryQuery: 'Qatar',
    lat: 25.2854,
    lng: 51.531,
  },
  {
    id: 'kuwait',
    nameAr: 'الكويت',
    nameEn: 'Kuwait City',
    countryAr: 'الكويت',
    countryEn: 'Kuwait',
    cityQuery: 'Kuwait City',
    countryQuery: 'Kuwait',
    lat: 29.3759,
    lng: 47.9774,
  },
  {
    id: 'amman',
    nameAr: 'عمّان',
    nameEn: 'Amman',
    countryAr: 'الأردن',
    countryEn: 'Jordan',
    cityQuery: 'Amman',
    countryQuery: 'Jordan',
    lat: 31.9454,
    lng: 35.9284,
  },
  {
    id: 'casablanca',
    nameAr: 'الدار البيضاء',
    nameEn: 'Casablanca',
    countryAr: 'المغرب',
    countryEn: 'Morocco',
    cityQuery: 'Casablanca',
    countryQuery: 'Morocco',
    lat: 33.5731,
    lng: -7.5898,
  },
  {
    id: 'istanbul',
    nameAr: 'إسطنبول',
    nameEn: 'Istanbul',
    countryAr: 'تركيا',
    countryEn: 'Turkey',
    cityQuery: 'Istanbul',
    countryQuery: 'Turkey',
    lat: 41.0082,
    lng: 28.9784,
  },
  {
    id: 'london',
    nameAr: 'لندن',
    nameEn: 'London',
    countryAr: 'المملكة المتحدة',
    countryEn: 'UK',
    cityQuery: 'London',
    countryQuery: 'United Kingdom',
    lat: 51.5072,
    lng: -0.1276,
  },
  {
    id: 'jakarta',
    nameAr: 'جاكرتا',
    nameEn: 'Jakarta',
    countryAr: 'إندونيسيا',
    countryEn: 'Indonesia',
    cityQuery: 'Jakarta',
    countryQuery: 'Indonesia',
    lat: -6.2088,
    lng: 106.8456,
  },
  {
    id: 'kuala-lumpur',
    nameAr: 'كوالالمبور',
    nameEn: 'Kuala Lumpur',
    countryAr: 'ماليزيا',
    countryEn: 'Malaysia',
    cityQuery: 'Kuala Lumpur',
    countryQuery: 'Malaysia',
    lat: 3.139,
    lng: 101.6869,
  },
  {
    id: 'new-york',
    nameAr: 'نيويورك',
    nameEn: 'New York',
    countryAr: 'الولايات المتحدة',
    countryEn: 'USA',
    cityQuery: 'New York',
    countryQuery: 'United States',
    lat: 40.7128,
    lng: -74.006,
  },
];

export interface UserCoordinates {
  lat: number;
  lng: number;
  source: 'gps' | 'city';
  labelAr: string;
  labelEn: string;
  cityQuery?: string;
  countryQuery?: string;
}

export interface PrayerTimesData {
  timings: {
    Fajr: string;
    Sunrise: string;
    Dhuhr: string;
    Asr: string;
    Maghrib: string;
    Isha: string;
  };
  hijriDateAr: string;
  hijriDateEn: string;
  gregorianDate: string;
  timezone: string;
  methodName: string;
  resolvedLat?: number;
  resolvedLng?: number;
  dateKey: string;
  locationKey: string;
  fetchedAt: number;
}

const PRAYER_CACHE_KEY = 'sakina_prayer_times_cache_v1';

function getTodayFormattedDDMMYYYY(): {apiDate: string; isoDate: string} {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return {
    apiDate: `${dd}-${mm}-${yyyy}`,
    isoDate: `${yyyy}-${mm}-${dd}`,
  };
}

function stripTimeZoneSuffix(timeStr: string): string {
  return timeStr.split(' ')[0].trim();
}

export function getCachedPrayerTimes(locationKey: string): PrayerTimesData | null {
  try {
    const raw = localStorage.getItem(PRAYER_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PrayerTimesData;
    const {isoDate} = getTodayFormattedDDMMYYYY();
    if (parsed.dateKey === isoDate && parsed.locationKey === locationKey) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function fetchPrayerTimes(
  coords: UserCoordinates,
  method = 4
): Promise<PrayerTimesData> {
  const {apiDate, isoDate} = getTodayFormattedDDMMYYYY();
  const locationKey =
    coords.source === 'city' && coords.cityQuery && coords.countryQuery
      ? `city:${coords.cityQuery}:${coords.countryQuery}`
      : `gps:${coords.lat.toFixed(2)},${coords.lng.toFixed(2)}`;

  const url =
    coords.source === 'city' && coords.cityQuery && coords.countryQuery
      ? `https://api.aladhan.com/v1/timingsByCity/${apiDate}?city=${encodeURIComponent(
          coords.cityQuery
        )}&country=${encodeURIComponent(coords.countryQuery)}&method=${method}`
      : `https://api.aladhan.com/v1/timings/${apiDate}?latitude=${coords.lat}&longitude=${coords.lng}&method=${method}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const json = await response.json();
    if (json.code !== 200 || !json.data?.timings) {
      throw new Error('Invalid Aladhan API response');
    }

    const {timings, date, meta} = json.data;
    const hijri = date?.hijri;
    const gregorian = date?.gregorian;

    const hijriDateAr = hijri
      ? `${hijri.weekday?.ar ?? ''} ${hijri.day ?? ''} ${hijri.month?.ar ?? ''} ${hijri.year ?? ''} هـ`.trim()
      : '';
    const hijriDateEn = hijri
      ? `${hijri.weekday?.en ?? ''}, ${hijri.day ?? ''} ${hijri.month?.en ?? ''} ${hijri.year ?? ''} AH`.trim()
      : '';
    const gregorianDate = gregorian
      ? `${gregorian.day ?? ''} ${gregorian.month?.en ?? ''} ${gregorian.year ?? ''}`.trim()
      : isoDate;

    const result: PrayerTimesData = {
      timings: {
        Fajr: stripTimeZoneSuffix(timings.Fajr),
        Sunrise: stripTimeZoneSuffix(timings.Sunrise),
        Dhuhr: stripTimeZoneSuffix(timings.Dhuhr),
        Asr: stripTimeZoneSuffix(timings.Asr),
        Maghrib: stripTimeZoneSuffix(timings.Maghrib),
        Isha: stripTimeZoneSuffix(timings.Isha),
      },
      hijriDateAr,
      hijriDateEn,
      gregorianDate,
      timezone: meta?.timezone ?? '',
      methodName: meta?.method?.name ?? 'Umm Al-Qura University, Makkah',
      resolvedLat:
        typeof meta?.latitude === 'number' ? meta.latitude : undefined,
      resolvedLng:
        typeof meta?.longitude === 'number' ? meta.longitude : undefined,
      dateKey: isoDate,
      locationKey,
      fetchedAt: Date.now(),
    };

    try {
      localStorage.setItem(PRAYER_CACHE_KEY, JSON.stringify(result));
    } catch {
      // Ignore storage error
    }

    return result;
  } catch (err) {
    const cached = getCachedPrayerTimes(locationKey);
    if (cached) {
      return cached;
    }
    throw err;
  }
}

// ---------------- Holy Quran API ----------------

export interface SurahSummary {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan' | string;
}

export interface AyahItem {
  number: number;
  numberInSurah: number;
  text: string;
  juz: number;
  page: number;
}

export interface SurahDetail extends SurahSummary {
  ayahs: AyahItem[];
}

const SURAH_LIST_CACHE_KEY = 'sakina_quran_surah_list_v1';

export async function fetchSurahList(): Promise<SurahSummary[]> {
  try {
    const cachedRaw = localStorage.getItem(SURAH_LIST_CACHE_KEY);
    if (cachedRaw) {
      const parsed = JSON.parse(cachedRaw) as SurahSummary[];
      if (Array.isArray(parsed) && parsed.length === 114) {
        return parsed;
      }
    }
  } catch {
    // Continue to network fetch
  }

  const response = await fetch('https://api.alquran.cloud/v1/surah');
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const json = await response.json();
  if (json.code !== 200 || !Array.isArray(json.data)) {
    throw new Error('Invalid Quran Surah list response');
  }

  const list: SurahSummary[] = json.data;
  try {
    localStorage.setItem(SURAH_LIST_CACHE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage error
  }
  return list;
}

export async function fetchSurahDetail(
  surahNumber: number
): Promise<{surah: SurahDetail; fromCache: boolean}> {
  const cached = await getCachedSurah<SurahDetail>(surahNumber);
  if (cached && Array.isArray(cached.ayahs) && cached.ayahs.length > 0) {
    return {surah: cached, fromCache: true};
  }

  const response = await fetch(
    `https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`
  );
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const json = await response.json();
  if (json.code !== 200 || !json.data?.ayahs) {
    throw new Error('Invalid Surah detail response');
  }

  const detail: SurahDetail = {
    number: json.data.number,
    name: json.data.name,
    englishName: json.data.englishName,
    englishNameTranslation: json.data.englishNameTranslation,
    numberOfAyahs: json.data.numberOfAyahs,
    revelationType: json.data.revelationType,
    ayahs: json.data.ayahs,
  };

  await setCachedSurah(detail);
  return {surah: detail, fromCache: false};
}

export interface MushafPageAyah {
  number: number;
  numberInSurah: number;
  text: string;
  juz: number;
  page: number;
  surah: {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: 'Meccan' | 'Medinan' | string;
  };
}

export interface MushafPageData {
  pageNumber: number;
  ayahs: MushafPageAyah[];
}

export async function fetchMushafPage(
  pageNumber: number
): Promise<{page: MushafPageData; fromCache: boolean}> {
  const safePage = Math.max(1, Math.min(604, Math.floor(pageNumber)));
  const cached = await getCachedMushafPage<MushafPageData>(safePage);
  if (cached && Array.isArray(cached.ayahs) && cached.ayahs.length > 0) {
    return {page: cached, fromCache: true};
  }

  const response = await fetch(
    `https://api.alquran.cloud/v1/page/${safePage}/quran-uthmani`
  );
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const json = await response.json();
  if (json.code !== 200 || !Array.isArray(json.data?.ayahs)) {
    throw new Error('Invalid Mushaf page response');
  }

  const pageData: MushafPageData = {
    pageNumber: json.data.number ?? safePage,
    ayahs: json.data.ayahs,
  };

  await setCachedMushafPage(pageData);
  return {page: pageData, fromCache: false};
}

// ---------------- Qibla Direction & Spherical Trigonometry ----------------

const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

/**
 * Computes initial great-circle bearing from (lat, lng) to the Holy Kaaba (21.4225, 39.8262)
 * using spherical trigonometry. Returns degrees clockwise from True North [0, 360).
 */
export function calculateQiblaBearing(lat: number, lng: number): number {
  const phi1 = toRadians(lat);
  const phi2 = toRadians(KAABA_LAT);
  const deltaLambda = toRadians(KAABA_LNG - lng);

  const y = Math.sin(deltaLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);

  const theta = Math.atan2(y, x);
  return (toDegrees(theta) + 360) % 360;
}

/**
 * Computes great-circle distance in kilometers to the Holy Kaaba using the Haversine formula.
 */
export function calculateDistanceToKaabaKm(lat: number, lng: number): number {
  const R = 6371;
  const dLat = toRadians(KAABA_LAT - lat);
  const dLng = toRadians(KAABA_LNG - lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat)) *
      Math.cos(toRadians(KAABA_LAT)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export async function fetchAladhanQiblaBearing(
  lat: number,
  lng: number
): Promise<number> {
  const response = await fetch(
    `https://api.aladhan.com/v1/qibla/${lat}/${lng}`
  );
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const json = await response.json();
  if (json.code === 200 && typeof json.data?.direction === 'number') {
    return json.data.direction;
  }
  throw new Error('Invalid Qibla response');
}
