import {ATTRIBUTION_EXACT} from './i18nConstants';
import {EXTRA_UI_COPY} from './i18nPacks';

export type AppLanguage =
  | 'ar'
  | 'en'
  | 'hi'
  | 'ur'
  | 'bn'
  | 'tl'
  | 'id'
  | 'zh'
  | 'tr'
  | 'fr'
  | 'ms'
  | 'fa';

export interface LanguageMeta {
  code: AppLanguage;
  shortCode: string;
  nativeName: string;
  englishName: string;
  dir: 'rtl' | 'ltr';
  locale: string;
}

export {ATTRIBUTION_EXACT};

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {
    code: 'ar',
    shortCode: 'AR',
    nativeName: 'العربية',
    englishName: 'Arabic',
    dir: 'rtl',
    locale: 'ar-SA',
  },
  {
    code: 'en',
    shortCode: 'EN',
    nativeName: 'English',
    englishName: 'English',
    dir: 'ltr',
    locale: 'en-US',
  },
  {
    code: 'ur',
    shortCode: 'UR',
    nativeName: 'اردو',
    englishName: 'Urdu',
    dir: 'rtl',
    locale: 'ur-PK',
  },
  {
    code: 'fa',
    shortCode: 'FA',
    nativeName: 'فارسی',
    englishName: 'Persian',
    dir: 'rtl',
    locale: 'fa-IR',
  },
  {
    code: 'hi',
    shortCode: 'HI',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    dir: 'ltr',
    locale: 'hi-IN',
  },
  {
    code: 'bn',
    shortCode: 'BN',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    dir: 'ltr',
    locale: 'bn-BD',
  },
  {
    code: 'id',
    shortCode: 'ID',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    dir: 'ltr',
    locale: 'id-ID',
  },
  {
    code: 'ms',
    shortCode: 'MS',
    nativeName: 'Bahasa Melayu',
    englishName: 'Malay',
    dir: 'ltr',
    locale: 'ms-MY',
  },
  {
    code: 'tl',
    shortCode: 'TL',
    nativeName: 'Filipino',
    englishName: 'Filipino / Tagalog',
    dir: 'ltr',
    locale: 'fil-PH',
  },
  {
    code: 'tr',
    shortCode: 'TR',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    dir: 'ltr',
    locale: 'tr-TR',
  },
  {
    code: 'fr',
    shortCode: 'FR',
    nativeName: 'Français',
    englishName: 'French',
    dir: 'ltr',
    locale: 'fr-FR',
  },
  {
    code: 'zh',
    shortCode: 'ZH',
    nativeName: '中文',
    englishName: 'Chinese',
    dir: 'ltr',
    locale: 'zh-CN',
  },
];

export function isRtlLanguage(lang: AppLanguage): boolean {
  return lang === 'ar' || lang === 'ur' || lang === 'fa';
}

export function getLanguageMeta(lang: AppLanguage): LanguageMeta {
  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === lang) ?? SUPPORTED_LANGUAGES[0]
  );
}

export interface HelpFaqTranslation {
  id: string;
  category: 'audio' | 'prayers' | 'progress' | 'quran' | 'install';
  title: string;
  summary: string;
  steps: string[];
  actionTab?: 'settings' | 'prayers' | 'account' | 'quran' | 'update';
  actionLabel?: string;
  showBackupTools?: boolean;
}

export interface QuickPromptTranslation {
  id: string;
  label: string;
  answer: string;
}

export interface UiCopyShape {
  appName: string;
  appSubtitle: string;
  tabs: {
    home: string;
    prayers: string;
    quran: string;
    adhkar: string;
    tasbih: string;
    qibla: string;
    kids: string;
    more: string;
    daily: string;
    fatwa: string;
    assistant: string;
    help: string;
    update: string;
    settings: string;
    account: string;
  };
  common: {
    back: string;
    openMenu: string;
    copy: string;
    copied: string;
    mainNav: string;
    supportNav: string;
    chooseLanguage: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    listen: string;
    stop: string;
    copyDua: string;
    copiedDua: string;
    ameen: string;
    exploreTitle: string;
    shortcuts: {
      prayers: string;
      quran: string;
      adhkar: string;
      tasbih: string;
      qibla: string;
      kids: string;
      more: string;
      daily: string;
    };
  };
  prayers: {
    title: string;
    methodNote: string;
    nextPrayer: string;
    remainingPrefix: string;
    useGps: string;
    locating: string;
    changeCity: string;
    chooseCityTitle: string;
    customCityPlaceholder: string;
    customCountryPlaceholder: string;
    applyCity: string;
    locationDeniedMsg: string;
    fetchErrorMsg: string;
    retry: string;
    loadingTimes: string;
    prePrayerAlertTitle: string;
    prePrayerAlertSubtitle: string;
    adhanNowTitle: string;
    testAlertTitle: string;
    testAlertSubtitle: string;
    names: {
      Fajr: string;
      Sunrise: string;
      Dhuhr: string;
      Asr: string;
      Maghrib: string;
      Isha: string;
    };
  };
  quran: {
    title: string;
    searchPlaceholder: string;
    loadingList: string;
    loadingSurah: string;
    listError: string;
    surahError: string;
    retry: string;
    backToList: string;
    ayahsLabel: string;
    meccan: string;
    medinan: string;
    savedOffline: string;
    continueReading: string;
    prevSurah: string;
    nextSurah: string;
    noResults: string;
  };
  qibla: {
    title: string;
    subtitle: string;
    bearingLabel: string;
    distanceLabel: string;
    kmUnit: string;
    enableCompass: string;
    compassActive: string;
    compassAligned: string;
    compassUnavailable: string;
    compassDenied: string;
    northLabel: string;
    eastLabel: string;
    southLabel: string;
    westLabel: string;
    headingLabel: string;
    turnRight: string;
    turnLeft: string;
    updateLocation: string;
  };
  adhkar: {
    completedOf: string;
    resetCategory: string;
    showTranslation: string;
    hideTranslation: string;
    tapToCount: string;
    doneLabel: string;
    remaining: string;
    repeatLabel: string;
    allCompletedTitle: string;
    allCompletedBody: string;
  };
  tasbih: {
    tapSurfaceHint: string;
    cycleTarget: string;
    unlimited: string;
    cycles: string;
    totalLifetime: string;
    resetCurrent: string;
    customPhrasePlaceholder: string;
    addCustom: string;
    styleBeads: string;
    styleClassic: string;
    styleMinimal: string;
    styleSequence: string;
    beadEmerald: string;
    beadOud: string;
    beadAmber: string;
    encouragingDuas: string[];
  };
  daily: {
    title: string;
    subtitle: string;
    morningGoal: string;
    eveningGoal: string;
    tasbihGoal: string;
    dailyTargetLabel: string;
    todayTasbih: string;
    streakLabel: string;
    daysUnit: string;
    completed: string;
    inProgress: string;
    notStarted: string;
    daysShort: string[];
  };
  kids: {
    bannerTitle: string;
    bannerSubtitle: string;
    lessonsCountLabel: string;
    bestQuizLabel: string;
    tabs: {
      learn: string;
      wudu: string;
      animals: string;
      stories: string;
      quiz: string;
    };
    listen: string;
    stop: string;
    startQuiz: string;
    playAgain: string;
    scoreOutOf100: string;
    markDone: string;
    done: string;
  };
  help: {
    title: string;
    subtitle: string;
    checkUpdateBtn: string;
    searchPlaceholder: string;
    emptySearch: string;
    askAiBtn: string;
    backupTitle: string;
    exportBackupBtn: string;
    restoreBackupBtn: string;
    backupSuccess: string;
    backupImportSuccess: string;
    backupError: string;
    categories: {
      all: string;
      audio: string;
      prayers: string;
      progress: string;
      quran: string;
      install: string;
    };
    faqs: HelpFaqTranslation[];
  };
  update: {
    title: string;
    subtitle: string;
    online: string;
    offline: string;
    updateBtn: string;
    updatingBtn: string;
    reloadBtn: string;
    checkingProgress: string;
    doneProgress: string;
    successTitle: string;
    updatedDetail: string;
    uptodateDetail: string;
    lastChecked: string;
    offlineTitle: string;
    offlineDetail: string;
    protectedTitle: string;
    tasbihTodayTotal: string;
    quranRibbon: string;
    savedQuizzes: string;
    notSet: string;
    pageLabel: string;
    steps: [string, string, string];
  };
  assistant: {
    title: string;
    subtitleLocal: string;
    subtitleLive: string;
    subtitleDefault: string;
    clearChat: string;
    quickQuestionsLabel: string;
    offlineNotice: string;
    serverFallbackNotice: string;
    welcomeTitle: string;
    welcomeBody: string;
    localBadge: string;
    aiBadge: string;
    preparingReply: string;
    inputPlaceholder: string;
    sendBtn: string;
    genericFallback: string;
    prayerFallback: string;
    quickPrompts: QuickPromptTranslation[];
  };
  account: {
    privacyNote: string;
    activePrefix: string;
    lastSynced: string;
    saveNow: string;
    signOut: string;
    todayTasbih: string;
    lifetimeTasbih: string;
    quranRibbon: string;
    savedBookmarks: string;
    itemsUnit: string;
    notSet: string;
    signInTab: string;
    createTab: string;
    nameLabel: string;
    passwordLabel: string;
    namePlaceholder: string;
    passwordPlaceholder: string;
    carryProgress: string;
    createBtn: string;
    signInBtn: string;
    savedAccountsHint: string;
  };
  settings: {
    title: string;
    appearance: string;
    language: string;
    languageDesc: string;
    theme: string;
    themeLight: string;
    themeDark: string;
    fontSize: string;
    fontSmall: string;
    fontMedium: string;
    fontLarge: string;
    feedback: string;
    haptics: string;
    sound: string;
    pwaTitle: string;
    pwaReadyDesc: string;
    pwaInstalled: string;
    installNow: string;
    iosGuideTitle: string;
    iosStep1: string;
    iosStep2: string;
    androidFallback: string;
    capacitorNote: string;
    resetAllData: string;
    resetConfirm: string;
    cancel: string;
  };
  offline: string;
  installBtn: string;
  close: string;
}

export const CORE_UI_COPY: Record<'ar' | 'en', UiCopyShape> = {
  ar: {
    appName: 'صدقة جارية',
    appSubtitle: ATTRIBUTION_EXACT,
    tabs: {
      home: 'الصفحة الرئيسية',
      prayers: 'الصلاة',
      quran: 'القرآن',
      adhkar: 'الأذكار',
      tasbih: 'المسبحة',
      qibla: 'القبلة',
      kids: 'ركن الأطفال',
      more: 'المزيد',
      daily: 'السجل',
      fatwa: 'الفتوى',
      assistant: 'الذكاء الاصطناعي',
      help: 'المساعدة',
      update: 'تحديث التطبيق',
      settings: 'الإعدادات',
      account: 'حسابي',
    },
    common: {
      back: 'رجوع',
      openMenu: 'فتح القائمة الجانبية',
      copy: 'نسخ',
      copied: 'تم النسخ',
      mainNav: 'القائمة الرئيسية',
      supportNav: 'المساعدة والتحديث',
      chooseLanguage: 'اللغة',
    },
    home: {
      heroTitle: 'دعاء لصاحب التطبيق ووالديه وذريتهما',
      heroSubtitle: 'صدقة جارية خالصة لوجه الله الكريم',
      listen: 'استماع للدعاء',
      stop: 'إيقاف الصوت',
      copyDua: 'نسخ الدعاء',
      copiedDua: 'تم النسخ',
      ameen: 'اللهم آمين',
      exploreTitle: 'أقسام تطبيق صدقة جارية',
      shortcuts: {
        prayers: 'المواقيت بنظام ١٢ ساعة والأذان',
        quran: 'المصحف الشريف ٦٠٤ صفحة بالسحب',
        adhkar: 'أذكار الصباح والمساء والصلاة',
        tasbih: 'السبحة التفاعلية والأوراد المتتابعة',
        qibla: 'اتجاه الكعبة والبوصلة الدقيقة',
        kids: 'الدين، صور الوضوء، الحيوانات، والقصص',
        more: 'الأدعية، التقويم الهجري، الفقه، والقصص',
        daily: 'متابعة وردك اليومي والأسبوعي',
      },
    },
    prayers: {
      title: 'مواقيت الصلاة',
      methodNote: 'حساب أم القرى (مكة المكرمة)',
      nextPrayer: 'الصلاة القادمة',
      remainingPrefix: 'متبقي',
      useGps: 'تحديد موقعي تلقائياً',
      locating: 'جاري تحديد الموقع...',
      changeCity: 'اختيار مدينة',
      chooseCityTitle: 'اختر مدينة أو أدخل اسم المدينة والدولة',
      customCityPlaceholder: 'المدينة (مثال: Cairo)',
      customCountryPlaceholder: 'الدولة (مثال: Egypt)',
      applyCity: 'تطبيق',
      locationDeniedMsg:
        'تعذر الوصول إلى الموقع الجغرافي. يمكنك اختيار مدينتك يدوياً أدناه.',
      fetchErrorMsg:
        'تعذر تحميل مواقيت الصلاة حالياً. تحقق من الاتصال أو حاول مجدداً.',
      retry: 'إعادة المحاولة',
      loadingTimes: 'جاري جلب مواقيت الصلاة...',
      prePrayerAlertTitle: 'متبقي 5 دقائق على صلاة',
      prePrayerAlertSubtitle: 'استعد للوضوء والخشوع بين يدي الله',
      adhanNowTitle: 'حان الآن موعد صلاة',
      testAlertTitle: 'تنبيه تجريبي: متبقي 5 دقائق على الصلاة',
      testAlertSubtitle:
        'ستظهر نغمة هادئة وتنبيه الاستعداد قبل كل صلاة بـ 5 دقائق',
      names: {
        Fajr: 'الفجر',
        Sunrise: 'الشروق',
        Dhuhr: 'الظهر',
        Asr: 'العصر',
        Maghrib: 'المغرب',
        Isha: 'العشاء',
      },
    },
    quran: {
      title: 'القرآن الكريم',
      searchPlaceholder: 'ابحث باسم السورة أو رقمها...',
      loadingList: 'جاري تحميل فهرس السور...',
      loadingSurah: 'جاري تحميل آيات السورة...',
      listError: 'تعذر تحميل قائمة السور. تحقق من اتصالك بالإنترنت.',
      surahError: 'تعذر تحميل هذه السورة. تحقق من اتصالك بالإنترنت أو حاول مجدداً.',
      retry: 'إعادة المحاولة',
      backToList: 'قائمة السور',
      ayahsLabel: 'آية',
      meccan: 'مكية',
      medinan: 'مدنية',
      savedOffline: 'محفوظة دون إنترنت',
      continueReading: 'متابعة القراءة',
      prevSurah: 'السابقة',
      nextSurah: 'التالية',
      noResults: 'لا توجد سورة مطابقة لبحثك.',
    },
    qibla: {
      title: 'اتجاه القبلة',
      subtitle: 'الزاوية نحو الكعبة المشرفة',
      bearingLabel: 'زاوية القبلة',
      distanceLabel: 'المسافة إلى مكة',
      kmUnit: 'كم',
      enableCompass: 'تفعيل البوصلة الحية',
      compassActive: 'البوصلة نشطة — وجّه الهاتف أفقياً',
      compassAligned: 'أنت تتجه نحو القبلة الآن',
      compassUnavailable:
        'مستشعر البوصلة غير متاح على هذا المتصفح. استخدم الزاوية الدقيقة أعلاه بالنسبة للشمال الحقيقي.',
      compassDenied:
        'تم رفض إذن مستشعر الاتجاه. يمكنك تفعيله من إعدادات المتصفح أو الاعتماد على زاوية الشمال.',
      northLabel: 'ش',
      eastLabel: 'شر',
      southLabel: 'ج',
      westLabel: 'غ',
      headingLabel: 'اتجاه الهاتف',
      turnRight: 'أدر لليمين',
      turnLeft: 'أدر لليسار',
      updateLocation: 'تحديث الموقع',
    },
    adhkar: {
      completedOf: 'أُنجز',
      resetCategory: 'إعادة ضبط القسم',
      showTranslation: 'عرض المعنى',
      hideTranslation: 'إخفاء المعنى',
      tapToCount: 'اضغط للعد',
      doneLabel: 'تم بحمد الله',
      remaining: 'المتبقي',
      repeatLabel: 'مرة',
      allCompletedTitle: 'تم إتمام جميع أذكار هذا القسم',
      allCompletedBody: 'تقبّل الله طاعتك وبارك في يومك.',
    },
    tasbih: {
      tapSurfaceHint: 'المس الدائرة في أي مكان للتسبيح',
      cycleTarget: 'الهدف',
      unlimited: 'مفتوح',
      cycles: 'دورات',
      totalLifetime: 'المجموع الكلي',
      resetCurrent: 'تصفير العداد',
      customPhrasePlaceholder: 'أضف ذكرًا مخصصًا...',
      addCustom: 'إضافة',
      styleBeads: 'السبحة الخرزية',
      styleClassic: 'الإلكترونية الكلاسيكية',
      styleMinimal: 'العداد الهادئ',
      styleSequence: 'الأوراد المتتابعة ٣٣×٣',
      beadEmerald: 'زمردي',
      beadOud: 'خشب عود',
      beadAmber: 'كهرمان',
      encouragingDuas: [
        'ما شاء الله! تقبّل الله تسبيحك، اللهم أعنّا على ذكرك وشكرك وحسن عبادتك، وبارك لنا في أوقاتنا.',
        'أحسنت وبارك الله فيك! اللهم اجعل ألسنتنا رطبة بذكرك، وقلوبنا مطمئنة بحبك، واغفر لنا ذنوبنا.',
        'تقبّل الله طاعتك! اللهم اجعل هذا التسبيح نوراً في القلب، وسعةً في الرزق، ورفعةً في الدرجات.',
        'زادك الله ثباتاً ونوراً! اللهم اغفر لنا ولوالدينا واجعلنا من الذاكرين الله كثيراً والذاكرات.',
      ],
    },
    daily: {
      title: 'السجل الأسبوعي',
      subtitle: 'متابعة وردك اليومي على الهاتف',
      morningGoal: 'ورد الصباح',
      eveningGoal: 'ورد المساء',
      tasbihGoal: 'هدف التسبيح',
      dailyTargetLabel: 'الهدف اليومي للتسبيح',
      todayTasbih: 'تسبيح اليوم',
      streakLabel: 'أيام الاستمرار',
      daysUnit: 'يوم',
      completed: 'مكتمل',
      inProgress: 'قيد الإنجاز',
      notStarted: 'لم يبدأ',
      daysShort: ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
    },
    kids: {
      bannerTitle: 'ركن الأطفال · تعلّم وامرح في دينك',
      bannerSubtitle:
        'كل ما يحتاجه الطفل المسلم في مكان واحد: أساسيات الدين، صور الوضوء، حيوانات القرآن، قصص مصورة، واختبارات مشجعة.',
      lessonsCountLabel: 'الدروس',
      bestQuizLabel: 'أفضل اختبار',
      tabs: {
        learn: 'تعليم الدين',
        wudu: 'صور الوضوء',
        animals: 'صور الحيوانات',
        stories: 'قصص مصورة',
        quiz: 'اختبارات الأطفال',
      },
      listen: 'استماع',
      stop: 'إيقاف',
      startQuiz: 'ابدأ اختبار الأطفال',
      playAgain: 'إعادة الاختبار',
      scoreOutOf100: 'النتيجة',
      markDone: 'أتممت الدرس',
      done: 'تم الإنجاز',
    },
    help: {
      title: 'المساعدة وحل المشكلات الشائعة',
      subtitle:
        'دليل سريع ومفصّل لحل أي مشكلة قد تواجهك في الصوت أو مواقيت الصلاة أو حفظ التقدم أو المصحف والتثبيت.',
      checkUpdateBtn: 'تحديث التطبيق',
      searchPlaceholder:
        'ابحث في المساعدة (مثلاً: الصوت، مواقيت الصلاة، نسخة احتياطية، المصحف، الخطوط)...',
      emptySearch:
        'لم يتم العثور على نتيجة مطابقة لبحثك. جرّب كلمة أخرى أو اسأل المساعد الذكي.',
      askAiBtn: 'اسأل الذكاء الاصطناعي',
      backupTitle: 'أدوات النسخ الاحتياطي السريع:',
      exportBackupBtn: 'تصدير نسخة احتياطية (.json)',
      restoreBackupBtn: 'استعادة نسخة محفوظة',
      backupSuccess: 'تم تنزيل ملف النسخة الاحتياطية بنجاح. احتفظ به في جهازك.',
      backupImportSuccess:
        'تمت استعادة النسخة الاحتياطية بنجاح! يُنصح بإعادة تحميل الصفحة لتطبيق الحساب المستعاد.',
      backupError: 'ملف النسخة الاحتياطية غير صالح أو تعذر قراءته.',
      categories: {
        all: 'الكل',
        audio: 'الصوت والأذان',
        prayers: 'مواقيت الصلاة',
        progress: 'الحفظ والنسخ الاحتياطي',
        quran: 'المصحف',
        install: 'التثبيت والخطوط',
      },
      faqs: [
        {
          id: 'audio-lockscreen-autoplay',
          category: 'audio',
          title:
            'الصوت لا يعمل أو يتوقف عند قفل الشاشة / عدم تشغيل الصوت تلقائياً إلا بالضغط على زر التشغيل',
          summary:
            'تفرض متصفحات الهواتف قيوداً تمنع تشغيل الصوت تلقائياً بدون لمسة مباشرة من المستخدم، كما قد يتوقف صوت المتصفح عند إغلاق الشاشة.',
          steps: [
            'اضغط مباشرة على زر «تشغيل» أو «استماع» داخل الآية أو الدعاء أو الأذان لفتح قناة الصوت في المتصفح.',
            'تأكد من أن خيار «صوت نقرة خفيف» مفعّل في صفحة الإعدادات، وأن زر الصامت الجانبي غير مفعّل.',
            'للاستماع المتواصل لتلاوة القرآن أو الأذان: أبقِ نافذة التطبيق مفتوحة أثناء التشغيل أو ثبّت التطبيق على الشاشة الرئيسية.',
            'إذا تعذر الوصول لخادم التلاوة الخارجي أو كان الجهاز دون إنترنت، سيعمل التنبيه الهادئ البديل.',
          ],
          actionTab: 'settings',
          actionLabel: 'فتح الإعدادات',
        },
        {
          id: 'prayer-times-12h-accuracy',
          category: 'prayers',
          title:
            'عدم ظهور أوقات الصلاة بدقة أو اختلاف التوقيت / نظام الـ 12 ساعة',
          summary:
            'يعتمد التطبيق على حساب أم القرى ويعرض المواقيت بنظام 12 ساعة (ص / م) افتراضياً، مع إمكانية التبديل أو تحديث الموقع الجغرافي.',
          steps: [
            'افتح قسم «الصلاة» واضغط «تحديد موقعي تلقائياً» ومنح المتصفح إذن الموقع الجغرافي.',
            'في حال رفض إذن الموقع، اضغط «اختيار مدينة» واختر مدينتك يدوياً أو اكتب اسم المدينة والدولة.',
            'يمكنك التبديل بين نظام 12 ساعة ونظام 24 ساعة من داخل صفحة مواقيت الصلاة.',
            'لتعديل التاريخ الهجري (±١ أو ±٢ يوم)، انتقل إلى «المزيد» ثم «المناسبات الإسلامية والتقويم».',
          ],
          actionTab: 'prayers',
          actionLabel: 'الذهاب إلى مواقيت الصلاة',
        },
        {
          id: 'progress-saving-backup',
          category: 'progress',
          title:
            'عدم حفظ التقدم (علامة المصحف، عداد السبحة، درجات الاختبارات، أو بيانات الحساب المحلي) أو كيفية عمل نسخة احتياطية',
          summary:
            'تُحفظ جميع بياناتك محلياً على الجهاز دون إرسالها لخوادم خارجية، ويمكنك حفظ نسخة احتياطية في أي وقت.',
          steps: [
            'تجنب فتح التطبيق في «التصفح المتخفي / الخاص» لأن المتصفح يمسح كل البيانات المحفوظة فور إغلاق النافذة.',
            'استخدم قسم «حسابي» لإنشاء حساب محلي لحفظ علامة المصحف والأذكار والتسبيح والمفضلة.',
            'لعمل نسخة احتياطية كاملة، استخدم أزرار التصدير والاستيراد أدناه لتنزيل ملف النسخة الاحتياطية (.json).',
          ],
          actionTab: 'account',
          actionLabel: 'إدارة حسابي المحلي',
          showBackupTools: true,
        },
        {
          id: 'mushaf-swipe-speed-flip-sound',
          category: 'quran',
          title:
            'بطء تقليب صفحات المصحف أو عدم عمل السحب باليد / صوت تقليب الورق',
          summary:
            'عند فتح صفحة للمرة الأولى يتم جلب نص الآيات وتخزينه محلياً لتصبح القراءة فورية ودون إنترنت في المرات التالية.',
          steps: [
            'اسحب أفقياً بإصبعك فوق صفحة المصحف للتنقل بين الصفحات الـ ٦٠٤، أو استخدم أزرار التنقل وشريط السور والأجزاء.',
            'تُحفظ الصفحات المقروءة تلقائياً في ذاكرة الجهاز، لذا ستكون أسرع بكثير عند العودة إليها لاحقاً.',
            'لسماع صوت تقليب الورق، تأكد من تفعيل خيار الصوت في «الإعدادات».',
          ],
          actionTab: 'quran',
          actionLabel: 'فتح المصحف الشريف',
        },
        {
          id: 'pwa-install-update-fonts',
          category: 'install',
          title: 'مشاكل التثبيت أو التحديث أو عرض الخطوط العربية',
          summary:
            'التطبيق مصمم كتطبيق ويب تقدمي (PWA) يثبّت على الشاشة الرئيسية ويحفظ الخطوط العربية في الذاكرة المؤقتة.',
          steps: [
            'على آيفون وآيباد: افتح التطبيق في سفاري ← اضغط زر المشاركة ← اختر «إضافة إلى الشاشة الرئيسية».',
            'على أندرويد: افتح قائمة كروم (⋮) ← اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
            'استخدم قسم «تحديث التطبيق» من القائمة الجانبية لتحديث الملفات بأمان دون فقدان تقدمك.',
          ],
          actionTab: 'update',
          actionLabel: 'الانتقال إلى تحديث التطبيق',
        },
      ],
    },
    update: {
      title: 'تحديث التطبيق',
      subtitle:
        'اضغط «تحديث» للفحص التلقائي الفوري وتحديث ملفات التطبيق والذاكرة المؤقتة مع الحفاظ الكامل على تسبيحك وعلامة المصحف وحسابك.',
      online: 'متصل بالشبكة',
      offline: 'غير متصل',
      updateBtn: 'تحديث',
      updatingBtn: 'جاري التحديث التلقائي...',
      reloadBtn: 'إعادة تحميل الواجهة الآن',
      checkingProgress: 'جاري فحص وتطبيق التحديث...',
      doneProgress: 'اكتملت عملية التحديث',
      successTitle: 'تم تحديث التطبيق بنجاح',
      updatedDetail:
        'تم تنزيل أحدث ملفات التطبيق وتفعيلها دون المساس ببياناتك المحلية.',
      uptodateDetail:
        'تم التحقق من خادم التطبيق وتحديث الذاكرة المؤقتة؛ أنت تستخدم أحدث إصدار متاح الآن.',
      lastChecked: 'آخر فحص:',
      offlineTitle: 'يتطلب التحديث اتصالاً بالإنترنت',
      offlineDetail:
        'لا يوجد اتصال بالإنترنت حالياً. تم حفظ بياناتك المحلية بأمان ويمكنك التحديث فور توفر الشبكة.',
      protectedTitle: 'بياناتك المحفوظة محمية أثناء التحديث',
      tasbihTodayTotal: 'تسبيح اليوم / الكلي',
      quranRibbon: 'علامة المصحف',
      savedQuizzes: 'الاختبارات المحفوظة',
      notSet: 'غير محددة',
      pageLabel: 'صفحة',
      steps: [
        'تأمين وحفظ بيانات التقدم المحلية (السبحة، المصحف، الحساب)',
        'فحص ملفات الخدمة (Service Worker) والتحقق من التحديثات',
        'تحديث الأصول والملفات المخزنة بأمان دون مسح السجل',
      ],
    },
    assistant: {
      title: 'الذكاء الاصطناعي',
      subtitleLocal: 'وضع الإرشاد المحلي الجاهز (يعمل دون إنترنت)',
      subtitleLive: 'متصل بالمساعد الذكي المباشر للإجابة على أسئلتك',
      subtitleDefault: 'مساعد إسلامي وتفاعلي لشرح العبادات وأقسام التطبيق',
      clearChat: 'مسح المحادثة',
      quickQuestionsLabel: 'أسئلة سريعة مقترحة:',
      offlineNotice:
        'أنت في وضع عدم الاتصال أو الخادم غير متاح حالياً — تم الرد من الإرشادات المحلية المحفوظة.',
      serverFallbackNotice:
        'تعذر الاتصال بالذكاء الاصطناعي المباشر، تم عرض إرشاد محلي جاهز.',
      welcomeTitle: 'مرحباً بك في المساعد الذكي لتطبيق صدقة جارية',
      welcomeBody:
        'اكتب سؤالك حول الأذكار والأدعية والوضوء والصلاة أو كيفية استخدام المصحف والسبحة، وسنجيبك بوضوح.',
      localBadge: 'إرشاد محلي جاهز',
      aiBadge: 'المساعد الذكي',
      preparingReply: 'جاري إعداد الإجابة...',
      inputPlaceholder: 'اكتب سؤالك هنا...',
      sendBtn: 'إرسال',
      genericFallback:
        'حالياً يعمل المساعد في وضع الإرشاد المحلي. يمكنك اختيار أحد الأسئلة السريعة أعلاه للحصول على إجابة فورية مفصّلة، أو فتح قسم «المساعدة» من القائمة الجانبية.',
      prayerFallback:
        'لمتابعة مواقيت الصلاة بدقة: افتح قسم «الصلاة» من القائمة الجانبية واضغط «تحديد موقعي تلقائياً» أو اختر مدينتك يدوياً، حيث تُعرض المواقيت بنظام 12 ساعة مع عداد تنازلي وتنبيه قبل الصلاة بـ 5 دقائق.',
      quickPrompts: [
        {
          id: 'morning-adhkar',
          label: 'ما هي أذكار الصباح المختصرة؟',
          answer:
            'من أذكار الصباح المختصرة:\n1. آية الكرسي (مرة).\n2. المعوذات: الإخلاص والفلق والناس (3 مرات).\n3. سيد الاستغفار (مرة).\n4. «بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ...» (3 مرات).\n5. «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» (100 مرة).\n\nيمكنك متابعتها كاملة في قسم «الأذكار».',
        },
        {
          id: 'wudu-steps',
          label: 'ما هي خطوات الوضوء الصحيحة بالترتيب؟',
          answer:
            'خطوات الوضوء بالترتيب:\n1. النية والتسمية.\n2. غسل الكفين 3 مرات.\n3. المضمضة والاستنشاق 3 مرات.\n4. غسل الوجه 3 مرات.\n5. غسل اليدين إلى المرفقين 3 مرات (اليمنى ثم اليسرى).\n6. مسح الرأس والأذنين مرة.\n7. غسل الرجلين إلى الكعبين 3 مرات.\n8. الدعاء بعد الوضوء بالشهادتين.',
        },
        {
          id: 'dua-tranquility',
          label: 'أريد دعاءً للسكينة والرزق وتيسير الأمور',
          answer:
            'من الأدعية الجامعة:\n• «اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا».\n• «اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ».\n• «يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ».',
        },
        {
          id: 'app-mushaf-tasbih',
          label: 'كيف أستخدم المصحف والسبحة وعلامة القراءة؟',
          answer:
            '• المصحف: افتح «القرآن» واسحب أفقياً لتقليب الصفحات الـ 604، واضغط أي آية لسماع التلاوة أو حفظ علامة القراءة.\n• السبحة: افتح «المسبحة» واختر الذكر ثم المس الدائرة للعد.\n• حسابي: أنشئ حساباً محلياً لحفظ تقدمك على الجهاز.',
        },
      ],
    },
    account: {
      privacyNote:
        'حماية الخصوصية: تُحفظ بيانات الحساب وكلمات السر (مشفّرة محلياً) وسجل العبادات على هذا الجهاز فقط ولا تُرسل إلى أي خادم خارجي.',
      activePrefix: 'الحساب النشط:',
      lastSynced: 'آخر حفظ:',
      saveNow: 'حفظ التقدم الآن',
      signOut: 'تسجيل الخروج',
      todayTasbih: 'تسبيح اليوم',
      lifetimeTasbih: 'المجموع الكلي للتسبيح',
      quranRibbon: 'شريط علامة القرآن',
      savedBookmarks: 'المفضلة المحفوظة',
      itemsUnit: 'دعاء وحديث',
      notSet: 'غير محدد',
      signInTab: 'تسجيل الدخول',
      createTab: 'إنشاء حساب جديد',
      nameLabel: 'الاسم',
      passwordLabel: 'كلمة السر',
      namePlaceholder: 'أدخل اسمك الشخصي...',
      passwordPlaceholder: '٤ أحرف أو أرقام على الأقل...',
      carryProgress: 'الاحتفاظ بتقدمي الحالي على الجهاز وربطه بالحساب الجديد',
      createBtn: 'إنشاء الحساب وحفظ التقدم',
      signInBtn: 'دخول واستعادة التقدم',
      savedAccountsHint: 'حسابات محفوظة على هذا الجهاز (اضغط لتعبئة الاسم):',
    },
    settings: {
      title: 'التفضيلات وتثبيت التطبيق',
      appearance: 'المظهر واللغة',
      language: 'لغة الواجهة',
      languageDesc: 'اختر لغة التطبيق (تُحفظ تلقائياً وتعمل دون إنترنت)',
      theme: 'السمة',
      themeLight: 'نهاري',
      themeDark: 'ليلي',
      fontSize: 'حجم الخط العربي',
      fontSmall: 'صغير',
      fontMedium: 'متوسط',
      fontLarge: 'كبير',
      feedback: 'التفاعل واللمس',
      haptics: 'اهتزاز عند التسبيح',
      sound: 'صوت نقرة خفيف',
      pwaTitle: 'تثبيت التطبيق على الهاتف (PWA)',
      pwaReadyDesc:
        'يعمل تطبيق صدقة جارية دون إنترنت وبوضع ملء الشاشة المستقل على أندرويد وآيفون.',
      pwaInstalled: 'التطبيق مثبّت ويعمل بوضع التطبيق المستقل',
      installNow: 'تثبيت على الشاشة الرئيسية',
      iosGuideTitle: 'التثبيت على آيفون وآيباد',
      iosStep1: 'اضغط على زر المشاركة (Share) في شريط متصفح سفاري.',
      iosStep2: 'اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).',
      androidFallback:
        'في متصفح أندرويد افتح قائمة المتصفح (⋮) واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
      capacitorNote:
        'هيكل التطبيق مبني بـ React + Vite + Tailwind وقابل للتصدير مباشرة إلى Capacitor لبناء حزمة APK.',
      resetAllData: 'مسح السجل المحلي',
      resetConfirm: 'تأكيد المسح',
      cancel: 'إلغاء',
    },
    offline: 'وضع عدم الاتصال — جميع الأذكار والمسبحة تعمل محليًا',
    installBtn: 'تثبيت التطبيق',
    close: 'إغلاق',
  },
  en: {
    appName: 'Sadaqah Jariyah',
    appSubtitle: ATTRIBUTION_EXACT,
    tabs: {
      home: 'Home',
      prayers: 'Prayers',
      quran: 'Quran',
      adhkar: 'Adhkar',
      tasbih: 'Tasbih',
      qibla: 'Qibla',
      kids: 'Kids Hub',
      more: 'More',
      daily: 'Daily',
      fatwa: 'Fatwa',
      assistant: 'AI Assistant',
      help: 'Help',
      update: 'App Update',
      settings: 'Settings',
      account: 'Account',
    },
    common: {
      back: 'Back',
      openMenu: 'Open menu',
      copy: 'Copy',
      copied: 'Copied',
      mainNav: 'Main Navigation',
      supportNav: 'Assistant & Support',
      chooseLanguage: 'Language',
    },
    home: {
      heroTitle: 'Supplication for the App Creator, Parents & Offspring',
      heroSubtitle: 'An ongoing charity dedicated sincerely for the sake of Allah',
      listen: 'Listen',
      stop: 'Stop',
      copyDua: 'Copy Dua',
      copiedDua: 'Copied',
      ameen: 'Ameen',
      exploreTitle: 'Explore Sections',
      shortcuts: {
        prayers: '12-hour prayer times & Adhan',
        quran: '604-page Mushaf with swipe',
        adhkar: 'Morning, evening & prayer Adhkar',
        tasbih: 'Interactive beads & Dhikr sequences',
        qibla: 'Accurate Qibla bearing & compass',
        kids: 'Lessons, Wudu poster, animals & stories',
        more: 'Duas, Hijri calendar, Fiqh & stories',
        daily: 'Track daily remembrance progress',
      },
    },
    prayers: {
      title: 'Prayer Times',
      methodNote: 'Umm Al-Qura University, Makkah',
      nextPrayer: 'Next Prayer',
      remainingPrefix: 'In',
      useGps: 'Use Current GPS',
      locating: 'Locating...',
      changeCity: 'Select City',
      chooseCityTitle: 'Pick a preset city or enter any city & country',
      customCityPlaceholder: 'City (e.g. Cairo)',
      customCountryPlaceholder: 'Country (e.g. Egypt)',
      applyCity: 'Apply',
      locationDeniedMsg:
        'Location access was denied or unavailable. Choose your city manually below.',
      fetchErrorMsg:
        'Could not load prayer times right now. Check your connection and retry.',
      retry: 'Retry',
      loadingTimes: 'Loading prayer times...',
      prePrayerAlertTitle: '5 minutes until',
      prePrayerAlertSubtitle: 'Prepare for Wudu and prayer',
      adhanNowTitle: 'Time for prayer:',
      testAlertTitle: 'Test Alert: 5 minutes before prayer',
      testAlertSubtitle:
        'A calm chime and reminder will play 5 minutes before each prayer',
      names: {
        Fajr: 'Fajr',
        Sunrise: 'Sunrise',
        Dhuhr: 'Dhuhr',
        Asr: 'Asr',
        Maghrib: 'Maghrib',
        Isha: 'Isha',
      },
    },
    quran: {
      title: 'The Holy Quran',
      searchPlaceholder: 'Search by Surah name or number...',
      loadingList: 'Loading 114 Surahs...',
      loadingSurah: 'Loading Surah verses...',
      listError: 'Could not load the Surah index. Check your internet connection.',
      surahError: 'Could not load this Surah. Check your connection and retry.',
      retry: 'Retry',
      backToList: 'All Surahs',
      ayahsLabel: 'Ayahs',
      meccan: 'Meccan',
      medinan: 'Medinan',
      savedOffline: 'Saved offline',
      continueReading: 'Continue Reading',
      prevSurah: 'Previous',
      nextSurah: 'Next',
      noResults: 'No Surah matched your search.',
    },
    qibla: {
      title: 'Qibla Direction',
      subtitle: 'Bearing toward the Holy Kaaba',
      bearingLabel: 'Qibla Angle',
      distanceLabel: 'Distance to Makkah',
      kmUnit: 'km',
      enableCompass: 'Enable Live Compass',
      compassActive: 'Live compass active — hold device flat',
      compassAligned: 'You are facing the Qibla',
      compassUnavailable:
        'Compass sensor is unavailable on this browser. Use the exact bearing relative to True North.',
      compassDenied:
        'Compass permission was declined. Enable motion sensors in browser settings or use True North.',
      northLabel: 'N',
      eastLabel: 'E',
      southLabel: 'S',
      westLabel: 'W',
      headingLabel: 'Device Heading',
      turnRight: 'Turn right',
      turnLeft: 'Turn left',
      updateLocation: 'Refresh GPS',
    },
    adhkar: {
      completedOf: 'Completed',
      resetCategory: 'Reset Section',
      showTranslation: 'Meaning',
      hideTranslation: 'Hide Meaning',
      tapToCount: 'Tap to count',
      doneLabel: 'Completed',
      remaining: 'Left',
      repeatLabel: 'times',
      allCompletedTitle: 'All Adhkar in this section completed',
      allCompletedBody: 'May Allah accept your remembrance and bless your day.',
    },
    tasbih: {
      tapSurfaceHint: 'Tap anywhere inside the ring to count',
      cycleTarget: 'Target',
      unlimited: 'Open',
      cycles: 'Cycles',
      totalLifetime: 'Lifetime Count',
      resetCurrent: 'Reset Counter',
      customPhrasePlaceholder: 'Add custom dhikr...',
      addCustom: 'Add',
      styleBeads: 'Beads',
      styleClassic: 'Classic',
      styleMinimal: 'Minimal',
      styleSequence: 'Sequence 33×3',
      beadEmerald: 'Emerald',
      beadOud: 'Oud Wood',
      beadAmber: 'Amber',
      encouragingDuas: [
        'MashaAllah! May Allah accept your Tasbih, help us remember and thank Him, and bless your time.',
        'Well done! May Allah keep our tongues moist with His remembrance, fill our hearts with peace, and forgive us.',
        'May Allah accept your devotion and make this Dhikr a light in your heart and elevation in rank.',
        'May Allah grant you steadfastness, forgive us and our parents, and count us among those who remember Him often.',
      ],
    },
    daily: {
      title: 'Weekly Record',
      subtitle: 'Daily remembrance progress saved offline',
      morningGoal: 'Morning Adhkar',
      eveningGoal: 'Evening Adhkar',
      tasbihGoal: 'Tasbih Goal',
      dailyTargetLabel: 'Daily Tasbih Target',
      todayTasbih: 'Today’s Tasbih',
      streakLabel: 'Active Streak',
      daysUnit: 'days',
      completed: 'Completed',
      inProgress: 'In Progress',
      notStarted: 'Not Started',
      daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    },
    kids: {
      bannerTitle: 'Kids Corner · Learn & Play',
      bannerSubtitle:
        'All kids Islamic lessons, illustrated Wudu steps, Quranic animals, stories, and quizzes in one cheerful place.',
      lessonsCountLabel: 'Lessons',
      bestQuizLabel: 'Best Quiz',
      tabs: {
        learn: 'Islamic Lessons',
        wudu: 'Wudu Pictures',
        animals: 'Animals',
        stories: 'Stories',
        quiz: 'Kids Quiz',
      },
      listen: 'Listen',
      stop: 'Stop',
      startQuiz: 'Start Kids Quiz',
      playAgain: 'Play Again',
      scoreOutOf100: 'Score',
      markDone: 'Mark Complete',
      done: 'Completed',
    },
    help: {
      title: 'Help & Troubleshooting Guide',
      subtitle:
        'Clear solutions for audio playback, prayer time accuracy, saving progress, Mushaf gestures, and installation.',
      checkUpdateBtn: 'Check App Update',
      searchPlaceholder:
        'Search help topics (audio, prayer times, backup, Quran, fonts)...',
      emptySearch:
        'No matching help topic found. Try another keyword or ask the AI Assistant.',
      askAiBtn: 'Ask AI Assistant',
      backupTitle: 'Quick Backup Tools:',
      exportBackupBtn: 'Export Backup (.json)',
      restoreBackupBtn: 'Restore Backup',
      backupSuccess: 'Backup file downloaded successfully.',
      backupImportSuccess:
        'Backup restored successfully! Reloading ensures all account data refreshes.',
      backupError: 'Invalid or unreadable backup file.',
      categories: {
        all: 'All',
        audio: 'Audio',
        prayers: 'Prayers',
        progress: 'Saving & Backup',
        quran: 'Quran',
        install: 'Install & Fonts',
      },
      faqs: [
        {
          id: 'audio-lockscreen-autoplay',
          category: 'audio',
          title:
            'Audio does not play, stops on screen lock, or does not autoplay without tapping Play',
          summary:
            'Mobile browsers block automatic audio playback until you tap a button, and background playback may pause when the screen locks.',
          steps: [
            'Tap the Play or Listen button directly inside the Surah, Dua, or Adhan card to unlock browser audio.',
            'Make sure sound feedback is enabled in Settings and your device mute switch is off.',
            'Keep the app open during continuous recitation or install it as a home-screen PWA.',
            'If external recitation servers are unreachable or offline, the app falls back to the calm reminder chime.',
          ],
          actionTab: 'settings',
          actionLabel: 'Open Settings',
        },
        {
          id: 'prayer-times-12h-accuracy',
          category: 'prayers',
          title:
            'Prayer times seem inaccurate, time zone differs, or 12-hour clock format issues',
          summary:
            'The app uses Umm Al-Qura calculations and displays 12-hour times (AM/PM) by default, using your GPS or chosen city.',
          steps: [
            'Open Prayers and tap "Use Current GPS" to refresh your exact coordinates.',
            'If GPS is blocked, tap "Select City" to pick a preset city or enter your city and country manually.',
            'Use the 12h / 24h toggle inside Prayers to switch clock display formats anytime.',
            'To adjust the Hijri date by ±1 or ±2 days, open More -> Occasions & Calendar.',
          ],
          actionTab: 'prayers',
          actionLabel: 'Go to Prayer Times',
        },
        {
          id: 'progress-saving-backup',
          category: 'progress',
          title:
            'Progress not saving (Quran ribbon, Tasbih counter, quiz scores, local account) or how to back up data',
          summary:
            'All progress and local accounts are stored privately in your browser Local Storage. Private browsing can reset it unless backed up.',
          steps: [
            'Avoid Private/Incognito tabs, which erase Local Storage as soon as the session ends.',
            'Use "Account" to create a local profile that snapshots your Quran bookmark, Tasbih, Adhkar, and quiz scores.',
            'Use the Backup Export & Restore buttons below to save a portable JSON copy of all your local progress.',
          ],
          actionTab: 'account',
          actionLabel: 'Open My Account',
          showBackupTools: true,
        },
        {
          id: 'mushaf-swipe-speed-flip-sound',
          category: 'quran',
          title:
            'Slow Mushaf page turns, touch swipe not responding, or page flip sound issues',
          summary:
            'First-time page loads fetch and cache the verses locally so subsequent visits are instant and offline-ready.',
          steps: [
            'Swipe horizontally across the Mushaf page, or use the Previous/Next buttons and Surah/Juz quick jump controls.',
            'Previously opened pages are cached locally on your device and open instantaneously even offline.',
            'Make sure the sound option is enabled in Settings so the subtle paper flip sound plays.',
          ],
          actionTab: 'quran',
          actionLabel: 'Open Holy Quran',
        },
        {
          id: 'pwa-install-update-fonts',
          category: 'install',
          title:
            'App installation, update issues, or Arabic font rendering problems',
          summary:
            'The app is an installable PWA that caches Arabic calligraphy fonts (Amiri & IBM Plex Sans Arabic) for crisp offline reading.',
          steps: [
            'On iPhone/iPad: open in Safari -> tap Share -> choose "Add to Home Screen".',
            'On Android Chrome: open the browser menu (⋮) -> choose "Install app" or "Add to Home screen".',
            'Use "App Update" in the side drawer to fetch the latest app files safely without erasing your local progress.',
          ],
          actionTab: 'update',
          actionLabel: 'Go to App Update',
        },
      ],
    },
    update: {
      title: 'App Update',
      subtitle:
        'Tap Update to immediately check and apply app updates while keeping all your local progress safe.',
      online: 'Online',
      offline: 'Offline',
      updateBtn: 'Update Now',
      updatingBtn: 'Updating...',
      reloadBtn: 'Reload App Now',
      checkingProgress: 'Checking & applying update...',
      doneProgress: 'Update check finished',
      successTitle: 'App updated successfully',
      updatedDetail:
        'A newer version was downloaded and activated without touching your saved progress.',
      uptodateDetail:
        'Verified with the server and refreshed cache; you are running the latest version.',
      lastChecked: 'Last checked:',
      offlineTitle: 'Internet connection required to update',
      offlineDetail:
        'You are currently offline. Your local progress is safely preserved; reconnect to check for updates.',
      protectedTitle: 'Your Local Progress Is Protected',
      tasbihTodayTotal: 'Tasbih (Today / Total)',
      quranRibbon: 'Quran Ribbon',
      savedQuizzes: 'Saved Quiz Scores',
      notSet: 'Not set',
      pageLabel: 'p.',
      steps: [
        'Protecting local progress (Tasbih, Mushaf ribbon, Account)',
        'Checking Service Worker & manifest for updates',
        'Refreshing cached app assets without erasing user records',
      ],
    },
    assistant: {
      title: 'AI Assistant',
      subtitleLocal: 'Local Guidance Mode (works offline)',
      subtitleLive: 'Connected to live AI assistant',
      subtitleDefault: 'Interactive Islamic & app guide assistant',
      clearChat: 'Clear Chat',
      quickQuestionsLabel: 'Quick questions:',
      offlineNotice:
        'Offline or server unreachable — answered using local built-in guidance.',
      serverFallbackNotice:
        'Live AI unavailable; showing local guidance instead.',
      welcomeTitle: 'Welcome to the Sadaqah Jariyah AI Assistant',
      welcomeBody:
        'Ask any question about Adhkar, Duas, Wudu, prayer, or using features inside this app.',
      localBadge: 'Local Guidance',
      aiBadge: 'AI Assistant',
      preparingReply: 'Preparing response...',
      inputPlaceholder: 'Type your question here...',
      sendBtn: 'Send',
      genericFallback:
        'The assistant is currently in Local Guidance Mode. You can pick any quick question above for an instant structured answer, or open the Help section in the side drawer.',
      prayerFallback:
        'To view accurate prayer times: open "Prayers" from the side drawer, use GPS or select your city manually. Times are shown in 12-hour format with a live countdown and 5-minute pre-prayer reminders.',
      quickPrompts: [
        {
          id: 'morning-adhkar',
          label: 'What are brief Morning Adhkar?',
          answer:
            'Key Morning Adhkar include:\n1. Ayat al-Kursi (once).\n2. Surahs Al-Ikhlas, Al-Falaq, and An-Nas (3 times each).\n3. Sayyid al-Istighfar (once).\n4. "Bismillahil-ladhi la yadurru ma\'as-mihi shay\'un..." (3 times).\n5. "SubhanAllahi wa bihamdihi" (100 times).\n\nYou can count them all in the Adhkar section.',
        },
        {
          id: 'wudu-steps',
          label: 'What are the proper steps of Wudu in order?',
          answer:
            'Steps of Wudu in order:\n1. Intention and saying "Bismillah".\n2. Wash hands 3 times.\n3. Rinse mouth and nose 3 times.\n4. Wash face 3 times.\n5. Wash arms up to elbows 3 times (right first).\n6. Wipe head and ears once.\n7. Wash feet up to ankles 3 times.\n8. Say the Shahadah after finishing.',
        },
        {
          id: 'dua-tranquility',
          label: 'Share a Dua for peace, provision, and ease',
          answer:
            'Authentic supplications:\n- "Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan tayyiban, wa \'amalan mutaqabbalan."\n- "Allahummak-fini bihalalika \'an haramika, wa aghnini bifadlika \'amman siwak."\n- "Ya Hayyu ya Qayyum birahmatika astaghith, aslih li sha\'ni kullahu."',
        },
        {
          id: 'app-mushaf-tasbih',
          label: 'How do I use the Mushaf, Tasbih, and bookmark?',
          answer:
            '- Mushaf: Open "Quran", swipe horizontally across 604 pages, and tap any ayah to listen or set your reading bookmark.\n- Tasbih: Open "Tasbih", choose a dhikr or add your own, and tap anywhere inside the ring.\n- Account: Create a local profile in "Account" to back up your progress.',
        },
      ],
    },
    account: {
      privacyNote:
        'Privacy Note: Accounts, locally hashed passwords, and saved progress are stored exclusively on this device.',
      activePrefix: 'Active account:',
      lastSynced: 'Last synced:',
      saveNow: 'Save Progress Now',
      signOut: 'Sign Out',
      todayTasbih: "Today's Tasbih",
      lifetimeTasbih: 'Lifetime Tasbih',
      quranRibbon: 'Quran Ribbon',
      savedBookmarks: 'Saved Bookmarks',
      itemsUnit: 'items',
      notSet: 'Not set',
      signInTab: 'Sign In',
      createTab: 'Create Account',
      nameLabel: 'Name',
      passwordLabel: 'Password',
      namePlaceholder: 'Enter your name...',
      passwordPlaceholder: 'At least 4 characters...',
      carryProgress:
        'Carry over my current local progress into this new account',
      createBtn: 'Create Account & Save',
      signInBtn: 'Sign In & Restore Progress',
      savedAccountsHint: 'Accounts on this device (tap to fill name):',
    },
    settings: {
      title: 'Preferences & Mobile Install',
      appearance: 'Display & Language',
      language: 'Language',
      languageDesc: 'Choose app language (saved locally and works offline)',
      theme: 'Theme',
      themeLight: 'Light',
      themeDark: 'Dark',
      fontSize: 'Arabic Script Size',
      fontSmall: 'Compact',
      fontMedium: 'Comfortable',
      fontLarge: 'Large',
      feedback: 'Touch Feedback',
      haptics: 'Haptic Vibration',
      sound: 'Gentle Click Tone',
      pwaTitle: 'Install on Mobile Home Screen (PWA)',
      pwaReadyDesc:
        'Sadaqah Jariyah runs completely offline in standalone full-screen mode on Android and iOS.',
      pwaInstalled: 'Running in installed standalone mode',
      installNow: 'Install to Home Screen',
      iosGuideTitle: 'Install on iPhone & iPad',
      iosStep1: 'Tap the Share button in the Safari browser bar.',
      iosStep2: 'Scroll down and tap “Add to Home Screen”.',
      androidFallback:
        'In Android Chrome, open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.',
      capacitorNote:
        'Built with standard React + Vite + Tailwind CSS for direct Capacitor Android APK packaging.',
      resetAllData: 'Clear Local Progress',
      resetConfirm: 'Confirm Clear',
      cancel: 'Cancel',
    },
    offline: 'Offline Mode — All Adhkar & Tasbih work locally',
    installBtn: 'Install App',
    close: 'Close',
  },
};

export const UI_COPY: Record<AppLanguage, UiCopyShape> = {
  ...CORE_UI_COPY,
  ...EXTRA_UI_COPY,
};

export function getUiCopy(lang: AppLanguage): UiCopyShape {
  return UI_COPY[lang] ?? UI_COPY.ar;
}
