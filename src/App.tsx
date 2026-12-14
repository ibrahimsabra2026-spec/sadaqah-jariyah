import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, BellRing, Menu, X} from 'lucide-react';
import {
  ADHKAR_ITEMS,
  AdhkarCategoryId,
  TASBIH_PRESETS,
  TasbihPreset,
} from './data/adhkar';
import {AppLanguage, getUiCopy, isRtlLanguage} from './data/i18n';
import {useLocalStorage} from './hooks/useLocalStorage';
import {
  CITY_PRESETS,
  CityPreset,
  PrayerTimesData,
  UserCoordinates,
} from './services/islamicApis';
import {
  MUEZZIN_VOICES,
  playMuezzinAdhan,
  stopAdhanAudio,
} from './services/adhanAudio';
import {playCalmReminderChime} from './utils/sound';
import {PrayerTimesView} from './components/PrayerTimesView';
import {QuranView} from './components/QuranView';
import {QiblaView} from './components/QiblaView';
import {AdhkarView} from './components/AdhkarView';
import {TasbihView} from './components/TasbihView';
import {DailySnapshot, DailyView} from './components/DailyView';
import {SettingsView} from './components/SettingsView';
import {MoreHubView, MoreSectionId} from './components/MoreHubView';
import {KidsHubView} from './components/KidsHubView';
import {DrawerNavTab, SideNavDrawer} from './components/SideNavDrawer';
import {AccountView} from './components/AccountView';
import {HomeView} from './components/HomeView';
import {HelpView} from './components/HelpView';
import {AppUpdateView} from './components/AppUpdateView';
import {AIAssistantView} from './components/AIAssistantView';
import {FatwaView} from './components/FatwaView';
import {
  getActiveAccountProfile,
  PublicAccountProfile,
  syncActiveAccountSnapshot,
} from './utils/userAccounts';
import {
  OfflineIndicator,
  PWAInstallButton,
} from './components/PWAInstallButton';

type AppTab = DrawerNavTab;

interface NavRouteState {
  tab: AppTab;
  moreSection: MoreSectionId | null;
  storyId: string | null;
  mushafPage: number | null;
}

const DEFAULT_CITY = CITY_PRESETS[0];

const INITIAL_COORDS: UserCoordinates = {
  lat: DEFAULT_CITY.lat,
  lng: DEFAULT_CITY.lng,
  source: 'city',
  labelAr: `${DEFAULT_CITY.nameAr}، ${DEFAULT_CITY.countryAr}`,
  labelEn: `${DEFAULT_CITY.nameEn}, ${DEFAULT_CITY.countryEn}`,
  cityQuery: DEFAULT_CITY.cityQuery,
  countryQuery: DEFAULT_CITY.countryQuery,
};

function getTodayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function App() {
  const [route, setRoute] = useState<NavRouteState>({
    tab: 'home',
    moreSection: null,
    storyId: null,
    mushafPage: null,
  });
  const [historyStack, setHistoryStack] = useState<NavRouteState[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const edgeTouchStartRef = useRef<{x: number; y: number} | null>(null);

  const [activeAccount, setActiveAccount] =
    useState<PublicAccountProfile | null>(() => getActiveAccountProfile());

  const [lang, setLang] = useLocalStorage<AppLanguage>('sakina_lang', 'ar');
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>(
    'sakina_theme',
    'light'
  );
  const [fontSize, setFontSize] = useLocalStorage<'sm' | 'md' | 'lg'>(
    'sakina_font_size',
    'md'
  );
  const [hapticsEnabled, setHapticsEnabled] = useLocalStorage<boolean>(
    'sakina_haptics',
    true
  );
  const [soundEnabled, setSoundEnabled] = useLocalStorage<boolean>(
    'sakina_sound',
    true
  );
  const [hijriOffset, setHijriOffset] = useLocalStorage<number>(
    'sakina_hijri_offset',
    0
  );
  const [prePrayerAlertEnabled, setPrePrayerAlertEnabled] =
    useLocalStorage<boolean>('sakina_pre_prayer_alert', true);
  const [adhanAlertEnabled, setAdhanAlertEnabled] = useLocalStorage<boolean>(
    'sakina_adhan_alert',
    false
  );
  const [selectedMuezzinId, setSelectedMuezzinId] = useLocalStorage<string>(
    'sakina_muezzin_id',
    MUEZZIN_VOICES[0].id
  );
  const [liveTimings, setLiveTimings] = useState<PrayerTimesData | null>(null);
  const [activeAlertBanner, setActiveAlertBanner] = useState<{
    title: string;
    subtitle: string;
    isAdhan?: boolean;
  } | null>(null);
  const [firedAlertKeys, setFiredAlertKeys] = useState<Record<string, boolean>>(
    {}
  );

  // Location state (Geolocation + Manual City Fallback)
  const [coords, setCoords] = useLocalStorage<UserCoordinates>(
    'sakina_user_coords',
    INITIAL_COORDS
  );
  const [hasRequestedInitialGps, setHasRequestedInitialGps] =
    useLocalStorage<boolean>('sakina_gps_attempted', false);
  const [isLocating, setIsLocating] = useState(false);
  const [locationDenied, setLocationDenied] = useState(false);

  // Daily progress & date rollover tracking
  const [lastActiveDate, setLastActiveDate] = useLocalStorage<string>(
    'sakina_active_date',
    getTodayKey()
  );
  const [adhkarProgress, setAdhkarProgress] = useLocalStorage<
    Record<string, number>
  >('sakina_adhkar_progress', {});
  const [todayTasbih, setTodayTasbih] = useLocalStorage<number>(
    'sakina_today_tasbih',
    0
  );
  const [dailyHistory, setDailyHistory] = useLocalStorage<
    Record<string, DailySnapshot>
  >('sakina_daily_history', {});
  const [dailyTasbihGoal, setDailyTasbihGoal] = useLocalStorage<number>(
    'sakina_daily_goal',
    300
  );

  // Tasbih state
  const [tasbihCount, setTasbihCount] = useLocalStorage<number>(
    'sakina_tasbih_count',
    0
  );
  const [tasbihTarget, setTasbihTarget] = useLocalStorage<number>(
    'sakina_tasbih_target',
    33
  );
  const [tasbihCycles, setTasbihCycles] = useLocalStorage<number>(
    'sakina_tasbih_cycles',
    0
  );
  const [lifetimeTasbih, setLifetimeTasbih] = useLocalStorage<number>(
    'sakina_lifetime_tasbih',
    0
  );
  const [selectedPresetId, setSelectedPresetId] = useLocalStorage<string>(
    'sakina_tasbih_preset',
    TASBIH_PRESETS[0].id
  );
  const [customPhrases, setCustomPhrases] = useLocalStorage<TasbihPreset[]>(
    'sakina_custom_phrases',
    []
  );

  const todayKey = getTodayKey();

  const navigateTo = useCallback((next: Partial<NavRouteState>) => {
    setRoute((prev) => {
      const target: NavRouteState = {
        tab: next.tab ?? prev.tab,
        moreSection:
          next.moreSection !== undefined ? next.moreSection : prev.moreSection,
        storyId: next.storyId !== undefined ? next.storyId : prev.storyId,
        mushafPage:
          next.mushafPage !== undefined ? next.mushafPage : prev.mushafPage,
      };
      if (
        target.tab === prev.tab &&
        target.moreSection === prev.moreSection &&
        target.storyId === prev.storyId &&
        target.mushafPage === prev.mushafPage
      ) {
        return prev;
      }
      setHistoryStack((h) => [...h.slice(-19), prev]);
      return target;
    });
  }, []);

  const switchTopTab = useCallback(
    (tab: AppTab) => {
      navigateTo({
        tab,
        moreSection: tab === 'more' ? null : route.moreSection,
        storyId: null,
        mushafPage: tab === 'quran' ? route.mushafPage : null,
      });
    },
    [navigateTo, route.moreSection, route.mushafPage]
  );

  const handleGoBack = useCallback(() => {
    if (route.tab === 'more' && route.moreSection === 'stories' && route.storyId) {
      setRoute((prev) => ({...prev, storyId: null}));
      return;
    }
    if (route.tab === 'more' && route.moreSection !== null) {
      setRoute((prev) => ({...prev, moreSection: null, storyId: null}));
      return;
    }
    if (route.tab === 'quran' && route.mushafPage !== null) {
      setRoute((prev) => ({...prev, mushafPage: null}));
      return;
    }
    if (historyStack.length > 0) {
      const previous = historyStack[historyStack.length - 1];
      setHistoryStack((h) => h.slice(0, -1));
      setRoute(previous);
      return;
    }
    if (route.tab !== 'home') {
      setRoute({
        tab: 'home',
        moreSection: null,
        storyId: null,
        mushafPage: null,
      });
    }
  }, [historyStack, route]);

  const showHeaderBack =
    (route.tab === 'more' && route.moreSection !== null) ||
    (route.tab === 'quran' && route.mushafPage !== null);

  const requestGpsLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setLocationDenied(true);
      return;
    }

    setIsLocating(true);
    setLocationDenied(false);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          source: 'gps',
          labelAr: 'موقعي الحالي (GPS)',
          labelEn: 'Current Location (GPS)',
        });
        setIsLocating(false);
        setLocationDenied(false);
      },
      () => {
        setIsLocating(false);
        setLocationDenied(true);
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 300000,
      }
    );
  }, [setCoords]);

  useEffect(() => {
    if (!hasRequestedInitialGps) {
      setHasRequestedInitialGps(true);
      requestGpsLocation();
    }
  }, [hasRequestedInitialGps, requestGpsLocation, setHasRequestedInitialGps]);

  const handleSelectCity = useCallback(
    (city: CityPreset) => {
      setLocationDenied(false);
      setCoords({
        lat: city.lat,
        lng: city.lng,
        source: 'city',
        labelAr: `${city.nameAr}، ${city.countryAr}`,
        labelEn: `${city.nameEn}, ${city.countryEn}`,
        cityQuery: city.cityQuery,
        countryQuery: city.countryQuery,
      });
    },
    [setCoords]
  );

  const handleCustomCity = useCallback(
    (cityName: string, countryName: string) => {
      setLocationDenied(false);
      setCoords((prev) => ({
        lat: prev.lat,
        lng: prev.lng,
        source: 'city',
        labelAr: `${cityName}، ${countryName}`,
        labelEn: `${cityName}, ${countryName}`,
        cityQuery: cityName,
        countryQuery: countryName,
      }));
    },
    [setCoords]
  );

  const handleResolvedCoords = useCallback(
    (lat: number, lng: number) => {
      setCoords((prev) => {
        if (
          Math.abs(prev.lat - lat) < 0.001 &&
          Math.abs(prev.lng - lng) < 0.001
        ) {
          return prev;
        }
        return {...prev, lat, lng};
      });
    },
    [setCoords]
  );

  useEffect(() => {
    if (lastActiveDate !== todayKey) {
      const morningItems = ADHKAR_ITEMS.filter((i) => i.category === 'morning');
      const eveningItems = ADHKAR_ITEMS.filter((i) => i.category === 'evening');
      const morningDone = morningItems.filter(
        (i) => (adhkarProgress[i.id] ?? 0) >= i.targetCount
      ).length;
      const eveningDone = eveningItems.filter(
        (i) => (adhkarProgress[i.id] ?? 0) >= i.targetCount
      ).length;

      setDailyHistory((prev) => ({
        ...prev,
        [lastActiveDate]: {
          dateKey: lastActiveDate,
          tasbihCount: todayTasbih,
          morningDone,
          morningTotal: morningItems.length,
          eveningDone,
          eveningTotal: eveningItems.length,
        },
      }));
      setAdhkarProgress({});
      setTodayTasbih(0);
      setLastActiveDate(todayKey);
    }
  }, [
    lastActiveDate,
    todayKey,
    adhkarProgress,
    todayTasbih,
    setDailyHistory,
    setAdhkarProgress,
    setTodayTasbih,
    setLastActiveDate,
  ]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = isRtlLanguage(lang) ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const t = getUiCopy(lang);
  const isRtl = isRtlLanguage(lang);

  // Auto-sync active account snapshot whenever core progress updates, routes change, or page hides
  useEffect(() => {
    if (!activeAccount) return undefined;
    const timer = window.setTimeout(() => {
      syncActiveAccountSnapshot();
    }, 350);
    const flushSync = () => syncActiveAccountSnapshot();
    window.addEventListener('pagehide', flushSync);
    document.addEventListener('visibilitychange', flushSync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pagehide', flushSync);
      document.removeEventListener('visibilitychange', flushSync);
    };
  }, [
    activeAccount,
    adhkarProgress,
    dailyHistory,
    dailyTasbihGoal,
    lifetimeTasbih,
    route.tab,
    route.moreSection,
    route.mushafPage,
    tasbihCount,
    tasbihCycles,
    todayTasbih,
  ]);

  // Background check every 15s for 5-minute pre-prayer reminder & Adhan alert
  useEffect(() => {
    if (!liveTimings || (!prePrayerAlertEnabled && !adhanAlertEnabled)) {
      return undefined;
    }

    const checkPrayers = () => {
      const now = new Date();
      const prayers: ('Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha')[] = [
        'Fajr',
        'Dhuhr',
        'Asr',
        'Maghrib',
        'Isha',
      ];

      for (const p of prayers) {
        const [hh, mm] = liveTimings.timings[p].split(':').map(Number);
        if (Number.isNaN(hh) || Number.isNaN(mm)) continue;

        const target = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          hh,
          mm,
          0,
          0
        );
        const diffMs = target.getTime() - now.getTime();
        const diffMin = diffMs / 60000;

        // 5-minute pre-prayer reminder window (4.5m to 5.25m before prayer)
        const preKey = `${todayKey}-pre-${p}`;
        if (
          prePrayerAlertEnabled &&
          diffMin > 4.4 &&
          diffMin <= 5.2 &&
          !firedAlertKeys[preKey]
        ) {
          setFiredAlertKeys((prev) => ({...prev, [preKey]: true}));
          playCalmReminderChime();
          const pName = t.prayers.names[p];
          setActiveAlertBanner({
            title: `${t.prayers.prePrayerAlertTitle} ${pName}`,
            subtitle: t.prayers.prePrayerAlertSubtitle,
          });
        }

        // Exact prayer time Adhan window (-0.3m to +0.5m)
        const adhanKey = `${todayKey}-adhan-${p}`;
        if (
          adhanAlertEnabled &&
          diffMin >= -0.3 &&
          diffMin <= 0.5 &&
          !firedAlertKeys[adhanKey]
        ) {
          setFiredAlertKeys((prev) => ({...prev, [adhanKey]: true}));
          const pName = t.prayers.names[p];
          const voice =
            MUEZZIN_VOICES.find((v) => v.id === selectedMuezzinId) ??
            MUEZZIN_VOICES[0];
          setActiveAlertBanner({
            title: `${t.prayers.adhanNowTitle} ${pName}`,
            subtitle: isRtl ? voice.nameAr : voice.nameEn,
            isAdhan: true,
          });
          playMuezzinAdhan(selectedMuezzinId);
        }
      }
    };

    checkPrayers();
    const timer = window.setInterval(checkPrayers, 15000);
    return () => window.clearInterval(timer);
  }, [
    adhanAlertEnabled,
    firedAlertKeys,
    isRtl,
    liveTimings,
    prePrayerAlertEnabled,
    selectedMuezzinId,
    t.prayers.adhanNowTitle,
    t.prayers.names,
    t.prayers.prePrayerAlertSubtitle,
    t.prayers.prePrayerAlertTitle,
    todayKey,
  ]);

  const handleTriggerTestAlert = useCallback(() => {
    setActiveAlertBanner({
      title: t.prayers.testAlertTitle,
      subtitle: t.prayers.testAlertSubtitle,
    });
  }, [t.prayers.testAlertSubtitle, t.prayers.testAlertTitle]);

  const handleUpdateAdhkar = (dhikrId: string, nextCount: number) => {
    setAdhkarProgress((prev) => ({
      ...prev,
      [dhikrId]: nextCount,
    }));
  };

  const handleResetCategory = (categoryId: AdhkarCategoryId) => {
    const idsInCategory = new Set(
      ADHKAR_ITEMS.filter((item) => item.category === categoryId).map(
        (i) => i.id
      )
    );
    setAdhkarProgress((prev) => {
      const next = {...prev};
      idsInCategory.forEach((id) => {
        delete next[id];
      });
      return next;
    });
  };

  const handleTasbihIncrement = (
    completedCycle: boolean,
    autoAdvanceTo?: {preset: TasbihPreset; target: number}
  ) => {
    setTodayTasbih((prev) => prev + 1);
    setLifetimeTasbih((prev) => prev + 1);
    if (completedCycle) {
      setTasbihCycles((prev) => prev + 1);
    }
    if (autoAdvanceTo) {
      setSelectedPresetId(autoAdvanceTo.preset.id);
      setTasbihTarget(autoAdvanceTo.target);
      setTasbihCount(0);
    } else {
      setTasbihCount((prev) => prev + 1);
    }
  };

  const handleResetTasbih = () => {
    setTasbihCount(0);
  };

  const handleSelectPreset = (preset: TasbihPreset, overrideTarget?: number) => {
    setSelectedPresetId(preset.id);
    setTasbihTarget(overrideTarget ?? preset.defaultTarget);
    setTasbihCount(0);
  };

  const handleAddCustomPhrase = (arabicText: string) => {
    const id = `custom-${Date.now()}`;
    const newPreset: TasbihPreset = {
      id,
      arabic: arabicText,
      transliteration: arabicText,
      translation: '',
      defaultTarget: 33,
    };
    setCustomPhrases((prev) => [...prev, newPreset]);
    setSelectedPresetId(id);
    setTasbihTarget(33);
    setTasbihCount(0);
  };

  const handleClearAllData = () => {
    setAdhkarProgress({});
    setTodayTasbih(0);
    setDailyHistory({});
    setTasbihCount(0);
    setTasbihCycles(0);
    setLifetimeTasbih(0);
    setCustomPhrases([]);
  };

  // Edge swipe gesture to open Side Navigation Drawer
  const handleRootTouchStart = (e: React.TouchEvent) => {
    if (drawerOpen) return;
    const touch = e.touches[0];
    if (!touch) return;
    const nearEdge = isRtl
      ? window.innerWidth - touch.clientX <= 36
      : touch.clientX <= 36;
    if (nearEdge) {
      edgeTouchStartRef.current = {x: touch.clientX, y: touch.clientY};
    }
  };

  const handleRootTouchEnd = (e: React.TouchEvent) => {
    if (!edgeTouchStartRef.current || drawerOpen) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - edgeTouchStartRef.current.x;
    const dy = Math.abs(touch.clientY - edgeTouchStartRef.current.y);
    edgeTouchStartRef.current = null;
    if (dy > 60) return;
    if ((isRtl && dx < -48) || (!isRtl && dx > 48)) {
      setDrawerOpen(true);
    }
  };

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const activeTabLabel = t.tabs[route.tab];

  return (
    <div
      onTouchStart={handleRootTouchStart}
      onTouchEnd={handleRootTouchEnd}
      className="min-h-dvh bg-[#F6F5F0] text-[#262928] dark:bg-[#121615] dark:text-[#E4E2DC]"
    >
      {/* Clean Top App Bar with Side Drawer Toggle (No account icon at top) */}
      <header className="pt-safe sticky top-0 z-30 border-b border-[#DFDBD0] bg-[#F6F5F0]/95 backdrop-blur-md dark:border-[#27312E] dark:bg-[#1B2220]/90">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 pl-safe pr-safe sm:px-6">
          {/* Start Zone: Side Drawer Toggle + App Name */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.common.openMenu}
              className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#DFDBD0] bg-[#EFECE4] text-[#1B5E4B] transition-colors hover:bg-[#E4ECE7] dark:border-[#27312E] dark:bg-[#161C1A] dark:text-[#4DB696]"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => switchTopTab('home')}
              className="touch-tap-fast flex min-h-[44px] items-center gap-2 text-lg font-bold tracking-tight text-[#1B5E4B] whitespace-nowrap shrink-0 dark:text-[#4DB696]"
            >
              <img
                src="/app-logo.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span>{t.appName}</span>
            </button>
          </div>

          {/* End Zone: Subpage Back, Active Section Title & Install */}
          <div className="flex items-center gap-2 shrink-0">
            {showHeaderBack ? (
              <button
                type="button"
                onClick={handleGoBack}
                className="touch-tap-fast flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DFDBD0] bg-[#EFECE4] px-3 text-xs font-semibold text-[#262928] dark:border-[#27312E] dark:bg-[#161C1A] dark:text-[#E4E2DC]"
              >
                <BackIcon className="h-4 w-4" />
                <span>{t.common.back}</span>
              </button>
            ) : (
              <span className="hidden rounded-xl bg-[#EFECE4] px-3 py-1.5 text-xs font-bold text-[#1B5E4B] sm:inline-block dark:bg-[#161C1A] dark:text-[#4DB696]">
                {activeTabLabel}
              </span>
            )}

            <PWAInstallButton lang={lang} variant="header" />
          </div>
        </div>
      </header>

      {/* Smooth Slide-Out Side Navigation Drawer */}
      <SideNavDrawer
        open={drawerOpen}
        lang={lang}
        activeTab={route.tab}
        activeAccountName={activeAccount?.name ?? null}
        onClose={() => setDrawerOpen(false)}
        onSelectTab={(tab) => switchTopTab(tab)}
        onChangeLang={setLang}
      />

      {/* Main Content Canvas with Safe-Area Padding */}
      <main className="mx-auto max-w-6xl px-4 py-5 pb-12 pl-safe pr-safe pb-safe sm:px-6 sm:py-7">
        {activeAlertBanner && (
          <div
            role="status"
            className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-[#1B5E4B]/35 bg-[#E4ECE7] px-4 py-3.5 dark:border-[#4DB696]/35 dark:bg-[#182420]"
          >
            <div className="flex items-center gap-3">
              <BellRing className="h-5 w-5 shrink-0 text-[#1B5E4B] dark:text-[#4DB696]" />
              <div>
                <p className="text-sm font-bold text-[#262928] dark:text-[#E4E2DC]">
                  {activeAlertBanner.title}
                </p>
                <p className="text-xs text-[#5A5F5C] dark:text-[#A0AAA6]">
                  {activeAlertBanner.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (activeAlertBanner.isAdhan) stopAdhanAudio();
                setActiveAlertBanner(null);
              }}
              aria-label="Dismiss alert"
              className="touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#3E4340] hover:bg-black/5 dark:text-[#C5D1CB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {route.tab === 'home' && (
          <HomeView lang={lang} onNavigateTab={(tab) => switchTopTab(tab)} />
        )}

        {route.tab === 'prayers' && (
          <PrayerTimesView
            lang={lang}
            coords={coords}
            isLocating={isLocating}
            locationDenied={locationDenied}
            prePrayerAlertEnabled={prePrayerAlertEnabled}
            adhanAlertEnabled={adhanAlertEnabled}
            selectedMuezzinId={selectedMuezzinId}
            onTogglePrePrayerAlert={() =>
              setPrePrayerAlertEnabled((prev) => !prev)
            }
            onToggleAdhanAlert={() => setAdhanAlertEnabled((prev) => !prev)}
            onSelectMuezzin={setSelectedMuezzinId}
            onTriggerTestAlert={handleTriggerTestAlert}
            onRequestGps={requestGpsLocation}
            onSelectCity={handleSelectCity}
            onCustomCity={handleCustomCity}
            onResolvedCoords={handleResolvedCoords}
            onTimingsLoaded={setLiveTimings}
          />
        )}

        {route.tab === 'quran' && (
          <QuranView
            lang={lang}
            fontSize={fontSize}
            soundEnabled={soundEnabled}
            controlledPageNumber={route.mushafPage}
            onChangePageNumber={(pageNum) =>
              navigateTo({tab: 'quran', mushafPage: pageNum})
            }
          />
        )}

        {route.tab === 'adhkar' && (
          <AdhkarView
            lang={lang}
            fontSize={fontSize}
            hapticsEnabled={hapticsEnabled}
            soundEnabled={soundEnabled}
            progress={adhkarProgress}
            onUpdateProgress={handleUpdateAdhkar}
            onResetCategory={handleResetCategory}
          />
        )}

        {route.tab === 'tasbih' && (
          <TasbihView
            lang={lang}
            hapticsEnabled={hapticsEnabled}
            soundEnabled={soundEnabled}
            count={tasbihCount}
            target={tasbihTarget}
            cycles={tasbihCycles}
            lifetimeCount={lifetimeTasbih}
            selectedPresetId={selectedPresetId}
            customPhrases={customPhrases}
            onIncrement={handleTasbihIncrement}
            onResetCounter={handleResetTasbih}
            onSelectPreset={handleSelectPreset}
            onChangeTarget={setTasbihTarget}
            onAddCustomPhrase={handleAddCustomPhrase}
          />
        )}

        {route.tab === 'qibla' && (
          <QiblaView
            lang={lang}
            coords={coords}
            isLocating={isLocating}
            onRequestGps={requestGpsLocation}
          />
        )}

        {route.tab === 'kids' && <KidsHubView lang={lang} />}

        {route.tab === 'more' && (
          <MoreHubView
            lang={lang}
            activeSection={route.moreSection}
            selectedStoryId={route.storyId}
            hijriOffset={hijriOffset}
            onSelectSection={(sec) =>
              navigateTo({tab: 'more', moreSection: sec, storyId: null})
            }
            onSelectStory={(storyId) =>
              navigateTo({tab: 'more', moreSection: 'stories', storyId})
            }
            onChangeHijriOffset={setHijriOffset}
          />
        )}

        {route.tab === 'daily' && (
          <DailyView
            lang={lang}
            history={dailyHistory}
            todayKey={todayKey}
            todayTasbih={todayTasbih}
            dailyTasbihGoal={dailyTasbihGoal}
            adhkarProgress={adhkarProgress}
            onChangeDailyGoal={setDailyTasbihGoal}
          />
        )}

        {route.tab === 'fatwa' && <FatwaView lang={lang} />}

        {route.tab === 'assistant' && <AIAssistantView lang={lang} />}

        {route.tab === 'help' && (
          <HelpView lang={lang} onNavigateTab={(tab) => switchTopTab(tab)} />
        )}

        {route.tab === 'update' && (
          <AppUpdateView
            lang={lang}
            lifetimeTasbih={lifetimeTasbih}
            todayTasbih={todayTasbih}
          />
        )}

        {route.tab === 'account' && (
          <AccountView
            lang={lang}
            activeAccount={activeAccount}
            lifetimeTasbih={lifetimeTasbih}
            todayTasbih={todayTasbih}
            onAccountChanged={setActiveAccount}
          />
        )}

        {route.tab === 'settings' && (
          <SettingsView
            lang={lang}
            theme={theme}
            fontSize={fontSize}
            hapticsEnabled={hapticsEnabled}
            soundEnabled={soundEnabled}
            onChangeLang={setLang}
            onChangeTheme={setTheme}
            onChangeFontSize={setFontSize}
            onToggleHaptics={() => setHapticsEnabled((prev) => !prev)}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
            onClearAllData={handleClearAllData}
            activeAccountName={activeAccount?.name ?? null}
            onOpenAccount={() => switchTopTab('account')}
          />
        )}
      </main>

      {/* Offline Status Toast */}
      <OfflineIndicator lang={lang} />
    </div>
  );
}
