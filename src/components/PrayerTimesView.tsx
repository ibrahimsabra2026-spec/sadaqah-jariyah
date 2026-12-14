import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  Bell,
  BellRing,
  ChevronDown,
  ChevronUp,
  Clock,
  Loader2,
  MapPin,
  Navigation,
  Play,
  RefreshCw,
  Square,
  Volume2,
} from 'lucide-react';
import {AppLanguage, getUiCopy, isRtlLanguage} from '../data/i18n';
import {useLocalStorage} from '../hooks/useLocalStorage';
import {
  MUEZZIN_VOICES,
  playMuezzinAdhan,
  stopAdhanAudio,
} from '../services/adhanAudio';
import {
  CITY_PRESETS,
  CityPreset,
  fetchPrayerTimes,
  getCachedPrayerTimes,
  PrayerTimesData,
  UserCoordinates,
} from '../services/islamicApis';
import {playCalmReminderChime} from '../utils/sound';

interface PrayerTimesViewProps {
  lang: AppLanguage;
  coords: UserCoordinates;
  isLocating: boolean;
  locationDenied: boolean;
  prePrayerAlertEnabled: boolean;
  adhanAlertEnabled: boolean;
  selectedMuezzinId: string;
  onTogglePrePrayerAlert: () => void;
  onToggleAdhanAlert: () => void;
  onSelectMuezzin: (muezzinId: string) => void;
  onTriggerTestAlert: () => void;
  onRequestGps: () => void;
  onSelectCity: (city: CityPreset) => void;
  onCustomCity: (city: string, country: string) => void;
  onResolvedCoords?: (lat: number, lng: number) => void;
  onTimingsLoaded?: (data: PrayerTimesData) => void;
}

type PrayerKey = 'Fajr' | 'Sunrise' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';
const PRAYER_ORDER: PrayerKey[] = [
  'Fajr',
  'Sunrise',
  'Dhuhr',
  'Asr',
  'Maghrib',
  'Isha',
];

function parseTimeToDate(timeStr: string, dayOffset = 0): Date {
  const [hStr, mStr] = timeStr.split(':');
  const now = new Date();
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + dayOffset,
    Number(hStr) || 0,
    Number(mStr) || 0,
    0,
    0
  );
}

function formatPrayerClock(
  timeStr: string,
  format: '12h' | '24h',
  lang: AppLanguage
): string {
  const [hStr, mStr] = timeStr.split(':');
  const hours24 = Number(hStr);
  const mins = (mStr ?? '00').padStart(2, '0');
  if (Number.isNaN(hours24)) return timeStr;
  if (format === '24h') {
    return `${String(hours24).padStart(2, '0')}:${mins}`;
  }
  const isPm = hours24 >= 12;
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const suffix =
    lang === 'ar' ? (isPm ? 'م' : 'ص') : isPm ? 'PM' : 'AM';
  return `${hours12}:${mins} ${suffix}`;
}

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(
    2,
    '0'
  )}:${String(secs).padStart(2, '0')}`;
}

export const PrayerTimesView: React.FC<PrayerTimesViewProps> = ({
  lang,
  coords,
  isLocating,
  locationDenied,
  prePrayerAlertEnabled,
  adhanAlertEnabled,
  selectedMuezzinId,
  onTogglePrePrayerAlert,
  onToggleAdhanAlert,
  onSelectMuezzin,
  onTriggerTestAlert,
  onRequestGps,
  onSelectCity,
  onCustomCity,
  onResolvedCoords,
  onTimingsLoaded,
}) => {
  const t = getUiCopy(lang);
  const isRtl = isRtlLanguage(lang);
  const [timeFormat, setTimeFormat] = useLocalStorage<'12h' | '24h'>(
    'sakina_time_format',
    '12h'
  );
  const [data, setData] = useState<PrayerTimesData | null>(() => {
    const locKey =
      coords.source === 'city' && coords.cityQuery && coords.countryQuery
        ? `city:${coords.cityQuery}:${coords.countryQuery}`
        : `gps:${coords.lat.toFixed(2)},${coords.lng.toFixed(2)}`;
    return getCachedPrayerTimes(locKey);
  });
  const [loading, setLoading] = useState<boolean>(!data);
  const [error, setError] = useState<string | null>(null);
  const [showCityPicker, setShowCityPicker] = useState<boolean>(locationDenied);
  const [showMuezzinPanel, setShowMuezzinPanel] = useState<boolean>(false);
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [customCityInput, setCustomCityInput] = useState('');
  const [customCountryInput, setCustomCountryInput] = useState('');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const loadTimes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchPrayerTimes(coords, 4);
      setData(result);
      onTimingsLoaded?.(result);
      if (
        coords.source === 'city' &&
        typeof result.resolvedLat === 'number' &&
        typeof result.resolvedLng === 'number' &&
        onResolvedCoords
      ) {
        onResolvedCoords(result.resolvedLat, result.resolvedLng);
      }
    } catch {
      setError(t.prayers.fetchErrorMsg);
    } finally {
      setLoading(false);
    }
  }, [coords, onResolvedCoords, onTimingsLoaded, t.prayers.fetchErrorMsg]);

  useEffect(() => {
    loadTimes();
  }, [loadTimes]);

  useEffect(() => {
    if (locationDenied) {
      setShowCityPicker(true);
    }
  }, [locationDenied]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => {
      window.clearInterval(timer);
      stopAdhanAudio();
    };
  }, []);

  const nextPrayerInfo = useMemo(() => {
    if (!data) return null;
    for (const key of PRAYER_ORDER) {
      const dt = parseTimeToDate(data.timings[key], 0);
      if (dt.getTime() > nowMs) {
        return {
          key,
          timeStr: data.timings[key],
          remainingMs: dt.getTime() - nowMs,
        };
      }
    }
    const tomorrowFajr = parseTimeToDate(data.timings.Fajr, 1);
    return {
      key: 'Fajr' as PrayerKey,
      timeStr: data.timings.Fajr,
      remainingMs: tomorrowFajr.getTime() - nowMs,
    };
  }, [data, nowMs]);

  const handleCustomCitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const city = customCityInput.trim();
    const country = customCountryInput.trim();
    if (!city || !country) return;
    onCustomCity(city, country);
    setShowCityPicker(false);
  };

  const handlePreviewMuezzin = (id: string) => {
    if (previewingId === id) {
      stopAdhanAudio();
      setPreviewingId(null);
      return;
    }
    playMuezzinAdhan(id, {
      onStart: () => setPreviewingId(id),
      onEnd: () => setPreviewingId((curr) => (curr === id ? null : curr)),
    });
  };

  const selectedMuezzin =
    MUEZZIN_VOICES.find((m) => m.id === selectedMuezzinId) ??
    MUEZZIN_VOICES[0];
  const saudiMuezzins = MUEZZIN_VOICES.filter((m) => m.country === 'saudi');
  const egyptMuezzins = MUEZZIN_VOICES.filter((m) => m.country === 'egypt');

  return (
    <section className="space-y-5">
      {/* Location & Date Hero Card */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 sm:p-6 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1B5E4B] dark:text-[#4DB696]" />
              <span className="font-semibold text-[#262928] dark:text-[#E4E2DC]">
                {lang === 'ar' ? coords.labelAr : coords.labelEn}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.prayers.methodNote}</span>
            </div>

            {data && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
                <span>
                  {lang === 'ar' ? data.hijriDateAr : data.hijriDateEn}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-tabular">{data.gregorianDate}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRequestGps}
              disabled={isLocating}
              className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 text-xs font-semibold text-[#262928] whitespace-nowrap transition-colors hover:bg-[#E7E3D9] disabled:opacity-60 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC] dark:hover:bg-[#222E2A]"
            >
              {isLocating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Navigation className="h-3.5 w-3.5 text-[#1B5E4B] dark:text-[#4DB696]" />
              )}
              <span>{isLocating ? t.prayers.locating : t.prayers.useGps}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setTimeFormat((prev) => (prev === '12h' ? '24h' : '12h'))
              }
              className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3 text-xs font-semibold text-[#262928] whitespace-nowrap transition-colors hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            >
              <Clock className="h-3.5 w-3.5 text-[#1B5E4B] dark:text-[#4DB696]" />
              <span>
                {timeFormat === '12h'
                  ? lang === 'ar'
                    ? 'نظام ١٢ ساعة'
                    : '12-Hour'
                  : lang === 'ar'
                    ? 'نظام ٢٤ ساعة'
                    : '24-Hour'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowCityPicker((prev) => !prev)}
              className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#E4ECE7] px-3.5 text-xs font-semibold text-[#1B5E4B] whitespace-nowrap transition-colors hover:bg-[#D5E2DA] dark:bg-[#222E2A] dark:text-[#4DB696]"
            >
              <span>{t.prayers.changeCity}</span>
              {showCityPicker ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Location Denied Notice */}
        {locationDenied && (
          <p className="mt-4 rounded-xl border border-[#B8924A]/35 bg-[#F6EFE0] px-4 py-2.5 text-xs text-[#6B511F] dark:border-[#B8924A]/30 dark:bg-[#241E14] dark:text-[#E2C98E]">
            {t.prayers.locationDeniedMsg}
          </p>
        )}

        {/* Next Prayer Live Countdown */}
        {data && nextPrayerInfo && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCD8CC] pt-5 dark:border-[#27312E]">
            <div>
              <p className="text-xs font-medium text-[#5A5F5C] dark:text-[#A0AAA6]">
                {t.prayers.nextPrayer}
              </p>
              <div className="mt-1 flex items-baseline gap-3">
                <h2 className="text-2xl font-bold text-[#262928] dark:text-[#E4E2DC]">
                  {t.prayers.names[nextPrayerInfo.key]}
                </h2>
                <span className="font-tabular text-base font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                  {formatPrayerClock(nextPrayerInfo.timeStr, timeFormat, lang)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl bg-[#1B5E4B] px-5 py-3 text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]">
              <Clock className="h-4 w-4 shrink-0" />
              <div className="text-end">
                <span className="block text-[10px] opacity-85">
                  {t.prayers.remainingPrefix}
                </span>
                <span className="font-tabular text-xl font-bold tracking-tight">
                  {formatCountdown(nextPrayerInfo.remainingMs)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Manual City / Country Fallback Picker */}
      {showCityPicker && (
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
          <h3 className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
            {t.prayers.chooseCityTitle}
          </h3>

          <div className="mt-3 flex flex-wrap gap-2">
            {CITY_PRESETS.map((city) => {
              const active =
                coords.source === 'city' && coords.cityQuery === city.cityQuery;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => {
                    onSelectCity(city);
                    setShowCityPicker(false);
                  }}
                  className={`touch-tap-fast min-h-[44px] rounded-xl px-3.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                      : 'border border-[#D4CFC2] bg-[#F6F5F0] text-[#35403B] hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#C5D1CB]'
                  }`}
                >
                  {lang === 'ar' ? city.nameAr : city.nameEn}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleCustomCitySubmit}
            className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#DCD8CC] pt-4 sm:grid-cols-12 dark:border-[#27312E]"
          >
            <input
              type="text"
              value={customCityInput}
              onChange={(e) => setCustomCityInput(e.target.value)}
              placeholder={t.prayers.customCityPlaceholder}
              className="min-h-[44px] rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none sm:col-span-5 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            />
            <input
              type="text"
              value={customCountryInput}
              onChange={(e) => setCustomCountryInput(e.target.value)}
              placeholder={t.prayers.customCountryPlaceholder}
              className="min-h-[44px] rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none sm:col-span-5 dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            />
            <button
              type="submit"
              className="touch-tap-fast min-h-[44px] rounded-xl bg-[#1B5E4B] px-4 text-xs font-semibold text-[#F6F5F0] whitespace-nowrap sm:col-span-2 dark:bg-[#4DB696] dark:text-[#121615]"
            >
              {t.prayers.applyCity}
            </button>
          </form>
        </div>
      )}

      {/* Loading State */}
      {loading && !data && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] py-12 dark:border-[#27312E] dark:bg-[#1B2220]">
          <Loader2 className="h-7 w-7 animate-spin text-[#1B5E4B] dark:text-[#4DB696]" />
          <p className="text-sm text-[#5A5F5C] dark:text-[#A0AAA6]">
            {t.prayers.loadingTimes}
          </p>
        </div>
      )}

      {/* Error State */}
      {error && !data && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#A43B3B]/30 bg-[#EFECE4] p-8 text-center dark:border-[#E57373]/30 dark:bg-[#1B2220]">
          <AlertCircle className="h-7 w-7 text-[#A43B3B] dark:text-[#E57373]" />
          <p className="max-w-md text-sm text-[#3E4340] dark:text-[#C5D1CB]">
            {error}
          </p>
          <button
            type="button"
            onClick={loadTimes}
            className="touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1B5E4B] px-5 text-xs font-semibold text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]"
          >
            <RefreshCw className="h-4 w-4" />
            <span>{t.prayers.retry}</span>
          </button>
        </div>
      )}

      {/* Prayer Times Grid */}
      {data && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PRAYER_ORDER.map((key) => {
            const isNext = nextPrayerInfo?.key === key;
            return (
              <div
                key={key}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                  isNext
                    ? 'border-[#1B5E4B] bg-[#E3EAE5] dark:border-[#4DB696] dark:bg-[#192622]'
                    : 'border-[#DFDBD0] bg-[#EFECE4] dark:border-[#27312E] dark:bg-[#1B2220]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      isNext
                        ? 'text-[#1B5E4B] dark:text-[#4DB696]'
                        : 'text-[#3E4340] dark:text-[#C5D1CB]'
                    }`}
                  >
                    {t.prayers.names[key]}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="font-tabular text-xl font-bold text-[#262928] sm:text-2xl dark:text-[#E4E2DC]">
                    {formatPrayerClock(data.timings[key], timeFormat, lang)}
                  </p>
                  {isNext && (
                    <p className="mt-1 text-[11px] font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                      {t.prayers.nextPrayer}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pre-Prayer 5-Minute Alert & Saudi/Egyptian Muezzin Voices */}
      <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BellRing className="h-5 w-5 text-[#1B5E4B] dark:text-[#4DB696]" />
            <div>
              <h3 className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                {lang === 'ar'
                  ? 'التنبيهات وأصوات المؤذنين'
                  : 'Prayer Alerts & Muezzin Voices'}
              </h3>
              <p className="text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
                {lang === 'ar' ? selectedMuezzin.nameAr : selectedMuezzin.nameEn}{' '}
                ·{' '}
                {lang === 'ar'
                  ? selectedMuezzin.mosqueAr
                  : selectedMuezzin.mosqueEn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playCalmReminderChime();
                onTriggerTestAlert();
              }}
              className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4CFC2] bg-[#F6F5F0] px-3.5 text-xs font-semibold text-[#262928] whitespace-nowrap hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
            >
              <Bell className="h-3.5 w-3.5 text-[#B8924A]" />
              <span>
                {lang === 'ar' ? 'تجربة التنبيه' : 'Test Alert'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowMuezzinPanel((prev) => !prev)}
              className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#E4ECE7] px-3.5 text-xs font-semibold text-[#1B5E4B] whitespace-nowrap dark:bg-[#222E2A] dark:text-[#4DB696]"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>
                {lang === 'ar' ? 'اختيار المؤذن' : 'Select Muezzin'}
              </span>
              {showMuezzinPanel ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Two Reminder Switches */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#DCD8CC] pt-4 sm:grid-cols-2 dark:border-[#27312E]">
          <button
            type="button"
            role="switch"
            aria-checked={prePrayerAlertEnabled}
            onClick={onTogglePrePrayerAlert}
            className="touch-tap-fast flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-[#F6F5F0] px-4 py-2.5 text-start dark:bg-[#161C1A]"
          >
            <div>
              <p className="text-xs font-bold text-[#262928] dark:text-[#E4E2DC]">
                {lang === 'ar'
                  ? 'تنبيه قبل الصلاة بـ 5 دقائق'
                  : '5-Minute Pre-Prayer Alert'}
              </p>
              <p className="text-[11px] text-[#5A5F5C] dark:text-[#A0AAA6]">
                {lang === 'ar'
                  ? 'نغمة هادئة قبل دخول وقت الصلاة للاستعداد'
                  : 'Calm chime 5 minutes before each prayer'}
              </p>
            </div>
            <span
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                prePrayerAlertEnabled
                  ? 'bg-[#1B5E4B] dark:bg-[#4DB696]'
                  : 'bg-[#D0CBC0] dark:bg-[#2D3935]'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-[#F6F5F0] transition-transform ${
                  prePrayerAlertEnabled
                    ? isRtl
                      ? '-translate-x-6'
                      : 'translate-x-6'
                    : isRtl
                      ? '-translate-x-1'
                      : 'translate-x-1'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={adhanAlertEnabled}
            onClick={onToggleAdhanAlert}
            className="touch-tap-fast flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-[#F6F5F0] px-4 py-2.5 text-start dark:bg-[#161C1A]"
          >
            <div>
              <p className="text-xs font-bold text-[#262928] dark:text-[#E4E2DC]">
                {lang === 'ar'
                  ? 'تشغيل الأذان عند دخول الوقت'
                  : 'Play Adhan at Prayer Time'}
              </p>
              <p className="text-[11px] text-[#5A5F5C] dark:text-[#A0AAA6]">
                {lang === 'ar'
                  ? 'بصوت المؤذن المختار (أو نغمة بديلة دون اتصال)'
                  : 'Selected Muezzin voice (with offline chime fallback)'}
              </p>
            </div>
            <span
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                adhanAlertEnabled
                  ? 'bg-[#1B5E4B] dark:bg-[#4DB696]'
                  : 'bg-[#D0CBC0] dark:bg-[#2D3935]'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-[#F6F5F0] transition-transform ${
                  adhanAlertEnabled
                    ? isRtl
                      ? '-translate-x-6'
                      : 'translate-x-6'
                    : isRtl
                      ? '-translate-x-1'
                      : 'translate-x-1'
                }`}
              />
            </span>
          </button>
        </div>

        {/* Categorized Saudi & Egyptian Muezzin Selector */}
        {showMuezzinPanel && (
          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#DCD8CC] pt-4 lg:grid-cols-2 dark:border-[#27312E]">
            {/* Saudi Muezzins */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {lang === 'ar'
                  ? 'مؤذنو السعودية (الحرمين الشريفين)'
                  : 'Saudi Muezzins (Al-Haramain)'}
              </h4>
              {saudiMuezzins.map((voice) => {
                const isSelected = selectedMuezzinId === voice.id;
                const isPlaying = previewingId === voice.id;
                return (
                  <div
                    key={voice.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition-colors ${
                      isSelected
                        ? 'border-[#1B5E4B] bg-[#E4ECE7] dark:border-[#4DB696] dark:bg-[#192622]'
                        : 'border-[#D4CFC2] bg-[#F6F5F0] dark:border-[#2D3935] dark:bg-[#161C1A]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectMuezzin(voice.id)}
                      className="touch-tap-fast min-h-[44px] flex-1 text-start"
                    >
                      <p className="text-xs font-bold text-[#262928] dark:text-[#E4E2DC]">
                        {lang === 'ar' ? voice.nameAr : voice.nameEn}
                      </p>
                      <p className="text-[11px] text-[#5A5F5C] dark:text-[#A0AAA6]">
                        {lang === 'ar' ? voice.mosqueAr : voice.mosqueEn}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePreviewMuezzin(voice.id)}
                      aria-label={isPlaying ? 'Stop preview' : 'Preview voice'}
                      className={`touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors ${
                        isPlaying
                          ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                          : 'bg-[#EAE6DC] text-[#262928] dark:bg-[#222E2A] dark:text-[#E4E2DC]'
                      }`}
                    >
                      {isPlaying ? (
                        <Square className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Egyptian Muezzins */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {lang === 'ar'
                  ? 'مؤذنو مصر (مدرسة الإذاعة والتراث)'
                  : 'Egyptian Muezzins (Classic Radio)'}
              </h4>
              {egyptMuezzins.map((voice) => {
                const isSelected = selectedMuezzinId === voice.id;
                const isPlaying = previewingId === voice.id;
                return (
                  <div
                    key={voice.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition-colors ${
                      isSelected
                        ? 'border-[#1B5E4B] bg-[#E4ECE7] dark:border-[#4DB696] dark:bg-[#192622]'
                        : 'border-[#D4CFC2] bg-[#F6F5F0] dark:border-[#2D3935] dark:bg-[#161C1A]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectMuezzin(voice.id)}
                      className="touch-tap-fast min-h-[44px] flex-1 text-start"
                    >
                      <p className="text-xs font-bold text-[#262928] dark:text-[#E4E2DC]">
                        {lang === 'ar' ? voice.nameAr : voice.nameEn}
                      </p>
                      <p className="text-[11px] text-[#5A5F5C] dark:text-[#A0AAA6]">
                        {lang === 'ar' ? voice.mosqueAr : voice.mosqueEn}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePreviewMuezzin(voice.id)}
                      aria-label={isPlaying ? 'Stop preview' : 'Preview voice'}
                      className={`touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors ${
                        isPlaying
                          ? 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                          : 'bg-[#EAE6DC] text-[#262928] dark:bg-[#222E2A] dark:text-[#E4E2DC]'
                      }`}
                    >
                      {isPlaying ? (
                        <Square className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
