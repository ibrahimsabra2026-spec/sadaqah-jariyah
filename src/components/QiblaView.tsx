import React, {useCallback, useEffect, useState} from 'react';
import {Compass, Loader2, MapPin, Navigation} from 'lucide-react';
import {AppLanguage, getUiCopy} from '../data/i18n';
import {
  calculateDistanceToKaabaKm,
  calculateQiblaBearing,
  fetchAladhanQiblaBearing,
  UserCoordinates,
} from '../services/islamicApis';

interface QiblaViewProps {
  lang: AppLanguage;
  coords: UserCoordinates;
  isLocating: boolean;
  onRequestGps: () => void;
}

type CompassStatus = 'idle' | 'active' | 'denied' | 'unavailable';

interface DeviceOrientationEventWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

interface WebkitDeviceOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

function getCardinalDirection(deg: number, lang: AppLanguage): string {
  const dirsEn = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const dirsAr = [
    'شمال',
    'شمال شرق',
    'شرق',
    'جنوب شرق',
    'جنوب',
    'جنوب غرب',
    'غرب',
    'شمال غرب',
  ];
  const idx = Math.round(((deg % 360) / 45)) % 8;
  return lang === 'ar' ? dirsAr[idx] : dirsEn[idx];
}

export const QiblaView: React.FC<QiblaViewProps> = ({
  lang,
  coords,
  isLocating,
  onRequestGps,
}) => {
  const t = getUiCopy(lang);
  const localBearing = calculateQiblaBearing(coords.lat, coords.lng);
  const [apiBearing, setApiBearing] = useState<number | null>(null);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [compassStatus, setCompassStatus] = useState<CompassStatus>('idle');

  const qiblaBearing = apiBearing ?? localBearing;
  const distanceKm = calculateDistanceToKaabaKm(coords.lat, coords.lng);

  // Sync with Aladhan Qibla endpoint when online, falling back cleanly to spherical trig
  useEffect(() => {
    let active = true;
    fetchAladhanQiblaBearing(coords.lat, coords.lng)
      .then((bearing) => {
        if (active) setApiBearing(bearing);
      })
      .catch(() => {
        if (active) setApiBearing(null);
      });
    return () => {
      active = false;
    };
  }, [coords.lat, coords.lng]);

  const handleOrientation = useCallback((event: Event) => {
    const e = event as WebkitDeviceOrientationEvent;
    let heading: number | null = null;

    if (typeof e.webkitCompassHeading === 'number') {
      heading = e.webkitCompassHeading;
    } else if (typeof e.alpha === 'number') {
      heading = (360 - e.alpha) % 360;
    }

    if (heading !== null && !Number.isNaN(heading)) {
      setDeviceHeading(heading);
      setCompassStatus('active');
    }
  }, []);

  const startCompassListener = useCallback(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setCompassStatus('unavailable');
      return () => {};
    }

    window.addEventListener('deviceorientationabsolute', handleOrientation, true);
    window.addEventListener('deviceorientation', handleOrientation, true);

    const timeout = window.setTimeout(() => {
      setCompassStatus((prev) => (prev === 'idle' ? 'unavailable' : prev));
    }, 1800);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener(
        'deviceorientationabsolute',
        handleOrientation,
        true
      );
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [handleOrientation]);

  useEffect(() => {
    const DeviceOrient =
      typeof window !== 'undefined'
        ? (window.DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission)
        : undefined;

    // On non-iOS devices that don't require explicit requestPermission, attach automatically
    if (DeviceOrient && typeof DeviceOrient.requestPermission !== 'function') {
      return startCompassListener();
    }
    return undefined;
  }, [startCompassListener]);

  const requestCompassPermission = async () => {
    const DeviceOrient =
      window.DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
    if (!DeviceOrient) {
      setCompassStatus('unavailable');
      return;
    }

    if (typeof DeviceOrient.requestPermission === 'function') {
      try {
        const res = await DeviceOrient.requestPermission();
        if (res === 'granted') {
          setCompassStatus('active');
          startCompassListener();
        } else {
          setCompassStatus('denied');
        }
      } catch {
        setCompassStatus('denied');
      }
    } else {
      startCompassListener();
    }
  };

  // Angle of the Qibla needle relative to device screen top (or True North if no compass)
  const dialRotation = deviceHeading !== null ? -deviceHeading : 0;
  const pointerRotation =
    deviceHeading !== null ? qiblaBearing - deviceHeading : qiblaBearing;

  // Shortest signed delta (-180..180)
  const signedDelta =
    deviceHeading !== null
      ? ((qiblaBearing - deviceHeading + 540) % 360) - 180
      : null;
  const isAligned = signedDelta !== null && Math.abs(signedDelta) <= 5;

  const needsPermissionButton =
    compassStatus === 'idle' &&
    typeof window !== 'undefined' &&
    typeof (
      window.DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission
    )?.requestPermission === 'function';

  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Info & Metrics Column */}
      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#262928] dark:text-[#E4E2DC]">
                {t.qibla.title}
              </h2>
              <p className="mt-0.5 text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                {t.qibla.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestGps}
              disabled={isLocating}
              className="touch-tap-fast flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-[#DFDBD0] px-3 text-xs font-semibold text-[#262928] whitespace-nowrap hover:bg-[#E7E3D9] dark:border-[#2D3935] dark:text-[#E4E2DC]"
            >
              {isLocating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Navigation className="h-3.5 w-3.5 text-[#1B5E4B] dark:text-[#4DB696]" />
              )}
              <span>{t.qibla.updateLocation}</span>
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-[#5D6B64] dark:text-[#98A8A0]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1B5E4B] dark:text-[#4DB696]" />
            <span>{lang === 'ar' ? coords.labelAr : coords.labelEn}</span>
            <span aria-hidden="true">·</span>
            <span className="font-tabular">
              {coords.lat.toFixed(2)}°, {coords.lng.toFixed(2)}°
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 divide-x divide-[#E9EEEC] border-t border-[#E9EEEC] pt-4 rtl:divide-x-reverse dark:divide-[#27312E] dark:border-[#27312E]">
            <div className="px-2">
              <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                {t.qibla.bearingLabel}
              </p>
              <p className="font-tabular mt-1 text-2xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {qiblaBearing.toFixed(1)}°{' '}
                <span className="text-sm font-semibold">
                  {getCardinalDirection(qiblaBearing, lang)}
                </span>
              </p>
            </div>
            <div className="px-2">
              <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                {t.qibla.distanceLabel}
              </p>
              <p className="font-tabular mt-1 text-2xl font-bold text-[#262928] dark:text-[#E4E2DC]">
                {distanceKm.toLocaleString()}{' '}
                <span className="text-sm font-normal text-[#5D6B64] dark:text-[#98A8A0]">
                  {t.qibla.kmUnit}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Compass Status / iOS Permission Card */}
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-5 dark:border-[#27312E] dark:bg-[#1B2220]">
          {needsPermissionButton && (
            <button
              type="button"
              onClick={requestCompassPermission}
              className="touch-tap-fast flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1B5E4B] px-5 text-sm font-semibold text-white dark:bg-[#4DB696] dark:text-[#121615]"
            >
              <Compass className="h-4 w-4" />
              <span>{t.qibla.enableCompass}</span>
            </button>
          )}

          {compassStatus === 'active' && (
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                {isAligned ? t.qibla.compassAligned : t.qibla.compassActive}
              </p>
              {signedDelta !== null && !isAligned && (
                <p className="font-tabular text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                  {signedDelta > 0 ? t.qibla.turnRight : t.qibla.turnLeft}:{' '}
                  {Math.abs(Math.round(signedDelta))}°
                </p>
              )}
              {deviceHeading !== null && (
                <p className="font-tabular text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                  {t.qibla.headingLabel}: {Math.round(deviceHeading)}°
                </p>
              )}
            </div>
          )}

          {compassStatus === 'denied' && (
            <p className="text-xs leading-relaxed text-[#B43C3C] dark:text-[#E57373]">
              {t.qibla.compassDenied}
            </p>
          )}

          {compassStatus === 'unavailable' && (
            <p className="text-xs leading-relaxed text-[#5D6B64] dark:text-[#98A8A0]">
              {t.qibla.compassUnavailable}
            </p>
          )}
        </div>
      </div>

      {/* Precision SVG Compass Dial */}
      <div className="flex flex-col items-center justify-center rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-6 sm:p-10 lg:col-span-7 dark:border-[#27312E] dark:bg-[#1B2220]">
        <div
          className={`relative flex h-72 w-72 items-center justify-center rounded-full border-2 transition-colors sm:h-80 sm:w-80 ${
            isAligned
              ? 'border-[#1B5E4B] bg-[#EFF7F4] dark:border-[#4DB696] dark:bg-[#192622]'
              : 'border-[#DFDBD0] bg-[#F9FBFA] dark:border-[#2D3935] dark:bg-[#161C1A]'
          }`}
        >
          {/* Rotating Cardinal Ring */}
          <svg
            viewBox="0 0 260 260"
            className="h-full w-full transition-transform duration-150"
            style={{transform: `rotate(${dialRotation}deg)`}}
          >
            <circle
              cx="130"
              cy="130"
              r="112"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-[#D4DDD8] dark:text-[#2D3935]"
            />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
              (deg) => (
                <line
                  key={deg}
                  x1="130"
                  y1="18"
                  x2="130"
                  y2={deg % 90 === 0 ? '30' : '25'}
                  stroke="currentColor"
                  strokeWidth={deg % 90 === 0 ? '2.5' : '1.5'}
                  transform={`rotate(${deg} 130 130)`}
                  className={
                    deg === 0
                      ? 'text-[#B43C3C] dark:text-[#E57373]'
                      : 'text-[#899690] dark:text-[#4F625B]'
                  }
                />
              )
            )}
            <text
              x="130"
              y="46"
              textAnchor="middle"
              className="fill-[#B43C3C] text-[13px] font-bold dark:fill-[#E57373]"
            >
              {t.qibla.northLabel}
            </text>
            <text
              x="216"
              y="134"
              textAnchor="middle"
              className="fill-[#5D6B64] text-[12px] font-semibold dark:fill-[#98A8A0]"
            >
              {t.qibla.eastLabel}
            </text>
            <text
              x="130"
              y="224"
              textAnchor="middle"
              className="fill-[#5D6B64] text-[12px] font-semibold dark:fill-[#98A8A0]"
            >
              {t.qibla.southLabel}
            </text>
            <text
              x="44"
              y="134"
              textAnchor="middle"
              className="fill-[#5D6B64] text-[12px] font-semibold dark:fill-[#98A8A0]"
            >
              {t.qibla.westLabel}
            </text>
          </svg>

          {/* Qibla Pointer Needle */}
          <svg
            viewBox="0 0 260 260"
            className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-150"
            style={{transform: `rotate(${pointerRotation}deg)`}}
          >
            {/* Kaaba Pointer Arrow */}
            <polygon
              points="130,34 140,126 130,118 120,126"
              className="fill-[#1B5E4B] dark:fill-[#4DB696]"
            />
            {/* Tail */}
            <polygon
              points="130,206 136,134 130,142 124,134"
              className="fill-[#C5D0CA] dark:fill-[#31473F]"
            />
            {/* Small Kaaba Emblem at Tip */}
            <rect
              x="122"
              y="48"
              width="16"
              height="16"
              rx="3"
              className="fill-[#262928] stroke-[#B8924A] stroke-2"
            />
            <circle
              cx="130"
              cy="130"
              r="7"
              className="fill-white stroke-[#1B5E4B] stroke-[3] dark:fill-[#161C1A] dark:stroke-[#4DB696]"
            />
          </svg>
        </div>

        <p className="font-tabular mt-5 text-sm font-semibold text-[#262928] dark:text-[#E4E2DC]">
          {qiblaBearing.toFixed(1)}° · {getCardinalDirection(qiblaBearing, lang)}
        </p>
      </div>
    </section>
  );
};
