import type {AppLanguage} from './i18n';

export type FatwaTopicId =
  | 'purification'
  | 'prayer'
  | 'fasting'
  | 'zakat'
  | 'adhkar'
  | 'muamalat';

export interface FatwaStructuredAnswer {
  ruling: string;
  evidenceSummary: string;
  hadithArabic?: string;
  hadithSource?: string;
  citationType: 'verified_hadith' | 'general_guidance';
  disclaimer: string;
}

export interface FatwaKnowledgeEntry {
  id: string;
  topicId: FatwaTopicId;
  keywords: string[];
  questionAr: string;
  questionEn: string;
  answerAr: Omit<FatwaStructuredAnswer, 'disclaimer'>;
  answerEn: Omit<FatwaStructuredAnswer, 'disclaimer'>;
}

export interface FatwaUiCopy {
  title: string;
  subtitleLive: string;
  subtitleLocal: string;
  subtitleChecking: string;
  topicsLabel: string;
  allTopics: string;
  topics: Record<FatwaTopicId, string>;
  starterQuestionsLabel: string;
  welcomeTitle: string;
  welcomeBody: string;
  inputPlaceholder: string;
  sendBtn: string;
  clearChat: string;
  preparingReply: string;
  rulingHeading: string;
  evidenceHeading: string;
  disclaimerHeading: string;
  defaultDisclaimer: string;
  verifiedCitationBadge: string;
  generalGuidanceBadge: string;
  liveAiBadge: string;
  offlineLibraryBadge: string;
  followUpBtn: string;
  followUpPrefix: string;
  sourceLabel: string;
  offlineNotice: string;
  serverFallbackNotice: string;
}

export const FATWA_TOPIC_IDS: FatwaTopicId[] = [
  'purification',
  'prayer',
  'fasting',
  'zakat',
  'adhkar',
  'muamalat',
];

export const FATWA_UI_COPY: Record<AppLanguage, FatwaUiCopy> = {
  ar: {
    title: 'الفتوى والإرشاد الشرعي',
    subtitleLive:
      'متصل بالمساعد الشرعي الذكي وبمكتبة الأحاديث والآثار المعتمدة',
    subtitleLocal:
      'يعمل بالمكتبة الفقهية والحديثية المحلية الجاهزة دون اتصال بالإنترنت',
    subtitleChecking: 'جاري التحقق من جاهزية البحث الشرعي المباشر...',
    topicsLabel: 'الموضوعات الشائعة',
    allTopics: 'الكل',
    topics: {
      purification: 'الطهارة والوضوء',
      prayer: 'الصلاة',
      fasting: 'الصيام',
      zakat: 'الزكاة',
      adhkar: 'الأذكار والدعاء',
      muamalat: 'المعاملات والآداب العامة',
    },
    starterQuestionsLabel: 'أسئلة شائعة في هذا الباب',
    welcomeTitle: 'مرحباً بك في قسم الفتوى والإرشاد الشرعي',
    welcomeBody:
      'اختر أحد الموضوعات أو اكتب سؤالك بوضوح، وسيعرض لك القسم ملخص الحكم الشرعي والأدلة من الأحاديث والآثار المعتمدة مع تنبيه التثبت عند المسائل الخاصة.',
    inputPlaceholder: 'اكتب سؤالك الشرعي هنا (مثلاً: حكم الشك في عدد الركعات)...',
    sendBtn: 'استفتاء',
    clearChat: 'مسح السجل',
    preparingReply: 'جاري إعداد البيان الشرعي والأدلة...',
    rulingHeading: 'الحكم / الفتوى:',
    evidenceHeading: 'الأدلة من الأحاديث والآثار / الفتاوى المعتمدة:',
    disclaimerHeading: 'تنبيه مهم:',
    defaultDisclaimer:
      'هذه الإجابة إرشاد شرعي تعريفي عام لبيان الأحكام المعروفة؛ أما المسائل الخاصة أو المركبة والنوازل فيُرجى فيها مراجعة أهل العلم الموثوقين أو دور الإفتاء الرسمية في بلدكم.',
    verifiedCitationBadge: 'دليل حديثي موثق',
    generalGuidanceBadge: 'إرشاد فقهي عام',
    liveAiBadge: 'توجيه ذكي متصل',
    offlineLibraryBadge: 'المكتبة الشرعية المحلية',
    followUpBtn: 'سؤال متابعة',
    followUpPrefix: 'سؤال متابعة بخصوص: ',
    sourceLabel: 'المصدر:',
    offlineNotice:
      'أنت الآن غير متصل بالإنترنت؛ تم عرض الإجابة من المكتبة الفقهية المحلية.',
    serverFallbackNotice:
      'تعذر الاتصال بالخادم حالياً؛ تم عرض الإجابة من المكتبة الفقهية المحلية.',
  },
  en: {
    title: 'Fatwa & Shar’i Guidance',
    subtitleLive:
      'Connected to AI-assisted Shar’i guidance and verified Hadith library',
    subtitleLocal:
      'Working offline using the curated local Fiqh & Hadith library',
    subtitleChecking: 'Checking live Shar’i guidance availability...',
    topicsLabel: 'Common Topics',
    allTopics: 'All Topics',
    topics: {
      purification: 'Purification & Wudu',
      prayer: 'Prayer (Salah)',
      fasting: 'Fasting (Sawm)',
      zakat: 'Zakat',
      adhkar: 'Adhkar & Supplication',
      muamalat: 'Transactions & Ethics',
    },
    starterQuestionsLabel: 'Common Questions in This Topic',
    welcomeTitle: 'Welcome to Fatwa & Shar’i Guidance',
    welcomeBody:
      'Select a topic above or type your question clearly to view a balanced ruling summary, authentic Hadith/scholarly evidence, and scholarly referral guidance.',
    inputPlaceholder:
      'Ask your Islamic question here (e.g., forgetting a rak‘ah in prayer)...',
    sendBtn: 'Ask',
    clearChat: 'Clear History',
    preparingReply: 'Preparing ruling summary and evidence...',
    rulingHeading: 'Ruling / Fatwa:',
    evidenceHeading: 'Evidence from Hadith & Trusted Scholarship:',
    disclaimerHeading: 'Important Note:',
    defaultDisclaimer:
      'This response provides general educational Islamic guidance only. For personal, complex, or specific legal cases, please consult trusted qualified scholars or an official Fatwa council (Dar Al-Ifta).',
    verifiedCitationBadge: 'Verified Hadith Reference',
    generalGuidanceBadge: 'General Fiqh Guidance',
    liveAiBadge: 'Live Guidance',
    offlineLibraryBadge: 'Local Fiqh Library',
    followUpBtn: 'Follow-up Question',
    followUpPrefix: 'Follow-up regarding: ',
    sourceLabel: 'Source:',
    offlineNotice:
      'You are currently offline; showing guidance from the curated local Fiqh library.',
    serverFallbackNotice:
      'Live server is temporarily unavailable; showing guidance from the local Fiqh library.',
  },
  ur: {
    title: 'فتویٰ اور شرعی رہنمائی',
    subtitleLive: 'اسمارٹ شرعی رہنمائی اور مستند احادیث لائبریری سے منسلک',
    subtitleLocal: 'انٹرنیٹ کے بغیر مقامی فقہی و حدیثی لائبریری سے کام کر رہا ہے',
    subtitleChecking: 'لائیو شرعی رہنمائی کی دستیابی چیک کی جا رہی ہے...',
    topicsLabel: 'عام موضوعات',
    allTopics: 'تمام موضوعات',
    topics: {
      purification: 'طہارت اور وضو',
      prayer: 'نماز',
      fasting: 'روزہ',
      zakat: 'زکوٰۃ',
      adhkar: 'اذکار اور دعا',
      muamalat: 'معاملات اور آداب',
    },
    starterQuestionsLabel: 'اس موضوع کے عام سوالات',
    welcomeTitle: 'فتویٰ اور شرعی رہنمائی میں خوش آمدید',
    welcomeBody:
      'کوئی موضوع منتخب کریں یا اپنا سوال لکھیں تاکہ آپ کو شرعی حکم کا خلاصہ، مستند احادیث و آثار کے دلائل اور علمی احتیاط کی رہنمائی مل سکے۔',
    inputPlaceholder: 'اپنا شرعی سوال یہاں لکھیں...',
    sendBtn: 'پوچھیں',
    clearChat: 'ریکارڈ صاف کریں',
    preparingReply: 'شرعی رہنمائی اور دلائل تیار کیے جا رہے ہیں...',
    rulingHeading: 'حکم / فتویٰ:',
    evidenceHeading: 'احادیث، آثار اور مستند فتاویٰ سے دلائل:',
    disclaimerHeading: 'اہم تنبیہ:',
    defaultDisclaimer:
      'یہ جواب صرف عمومی شرعی معلومات کے لیے ہے۔ نجی، پیچیدہ یا مخصوص مسائل کے لیے مستند علمائے کرام یا سرکاری دارالافتاء سے رجوع فرمائیں۔',
    verifiedCitationBadge: 'مستند حدیثی حوالہ',
    generalGuidanceBadge: 'عمومی فقہی رہنمائی',
    liveAiBadge: 'آن لائن رہنمائی',
    offlineLibraryBadge: 'مقامی فقہی لائبریری',
    followUpBtn: 'مزید سوال',
    followUpPrefix: 'اس موضوع پر مزید سوال: ',
    sourceLabel: 'حوالہ:',
    offlineNotice:
      'اس وقت انٹرنیٹ منقطع ہے؛ مقامی فقہی لائبریری سے جواب دکھایا جا رہا ہے۔',
    serverFallbackNotice:
      'سرور فی الحال دستیاب نہیں؛ مقامی فقہی لائبریری سے جواب دکھایا جا رہا ہے۔',
  },
  fa: {
    title: 'فتوا و راهنمایی شرعی',
    subtitleLive: 'متصل به راهنمای شرعی هوشمند و کتابخانه معتبر احادیث',
    subtitleLocal: 'در حال اجرا به صورت آفلاین با کتابخانه فقهی و حدیثی محلی',
    subtitleChecking: 'در حال بررسی دسترسی به راهنمای زنده...',
    topicsLabel: 'موضوعات رایج',
    allTopics: 'همه موضوعات',
    topics: {
      purification: 'طهارت و وضو',
      prayer: 'نماز',
      fasting: 'روزه',
      zakat: 'زکات',
      adhkar: 'اذکار و دعا',
      muamalat: 'معاملات و آداب عمومی',
    },
    starterQuestionsLabel: 'پرسش‌های متداول این بخش',
    welcomeTitle: 'به بخش فتوا و راهنمایی شرعی خوش آمدید',
    welcomeBody:
      'موضوعی را انتخاب کنید یا پرسش خود را بنویسید تا خلاصه حکم شرعی، مستندات حدیثی و علمی همراه با تذکر احتیاط نمایش داده شود.',
    inputPlaceholder: 'پرسش شرعی خود را اینجا بنویسید...',
    sendBtn: 'ارسال پرسش',
    clearChat: 'پاک کردن تاریخچه',
    preparingReply: 'در حال آماده‌سازی پاسخ و مستندات...',
    rulingHeading: 'حکم / فتوا:',
    evidenceHeading: 'دلایل از احادیث، آثار و فتاوای معتبر:',
    disclaimerHeading: 'نکته مهم:',
    defaultDisclaimer:
      'این پاسخ صرفاً راهنمایی آموزشی عمومی است. برای مسائل شخصی، پیچیده یا موارد خاص به علمای مورد اعتماد یا مراکز رسمی استفتا مراجعه فرمایید.',
    verifiedCitationBadge: 'حدیث معتبر با منبع',
    generalGuidanceBadge: 'راهنمایی فقهی عمومی',
    liveAiBadge: 'پاسخ آنلاین',
    offlineLibraryBadge: 'کتابخانه محلی',
    followUpBtn: 'پرسش تکمیلی',
    followUpPrefix: 'پرسش تکمیلی درباره: ',
    sourceLabel: 'منبع:',
    offlineNotice:
      'در حال حاضر آفلاین هستید؛ پاسخ از کتابخانه فقهی محلی نمایش داده شد.',
    serverFallbackNotice:
      'اتصال به سرور ممکن نیست؛ پاسخ از کتابخانه فقهی محلی نمایش داده شد.',
  },
  hi: {
    title: 'फ़तवा और शरीअत मार्गदर्शन',
    subtitleLive: 'स्मार्ट इस्लामी मार्गदर्शन और प्रामाणिक हदीस संग्रह से जुड़ा है',
    subtitleLocal: 'ऑफ़लाइन स्थानीय फ़िक़्ह और हदीस पुस्तकालय से काम कर रहा है',
    subtitleChecking: 'लाइव शरीअत मार्गदर्शन की उपलब्धता जांची जा रही है...',
    topicsLabel: 'सामान्य विषय',
    allTopics: 'सभी विषय',
    topics: {
      purification: 'तहारत और वुज़ू',
      prayer: 'नमाज़',
      fasting: 'रोज़ा',
      zakat: 'ज़कात',
      adhkar: 'अज़कार और दुआ',
      muamalat: 'लेन-देन और शिष्टाचार',
    },
    starterQuestionsLabel: 'इस विषय के सामान्य प्रश्न',
    welcomeTitle: 'फ़तवा और शरीअत मार्गदर्शन में आपका स्वागत है',
    welcomeBody:
      'कोई विषय चुनें या अपना प्रश्न लिखें ताकि आपको स्पष्ट शरई हुक्म, प्रामाणिक हदीस के प्रमाण और विद्वानों से परामर्श की सलाह मिल सके।',
    inputPlaceholder: 'अपना इस्लामी प्रश्न यहाँ लिखें...',
    sendBtn: 'पूछें',
    clearChat: 'इतिहास साफ़ करें',
    preparingReply: 'शरई उत्तर और प्रमाण तैयार किए जा रहे हैं...',
    rulingHeading: 'हुक्म / फ़तवा:',
    evidenceHeading: 'हदीस और विश्वसनीय विद्वानों के प्रमाण:',
    disclaimerHeading: 'महत्वपूर्ण सूचना:',
    defaultDisclaimer:
      'यह उत्तर केवल सामान्य शैक्षिक मार्गदर्शन के लिए है। व्यक्तिगत या जटिल मामलों के लिए कृपया विश्वसनीय आलिमों या आधिकारिक दारुल इफ़्ता से संपर्क करें।',
    verifiedCitationBadge: 'प्रमाणित हदीस संदर्भ',
    generalGuidanceBadge: 'सामान्य फ़िक़्ह मार्गदर्शन',
    liveAiBadge: 'लाइव मार्गदर्शन',
    offlineLibraryBadge: 'स्थानीय फ़िक़्ह पुस्तकालय',
    followUpBtn: 'अनुवर्ती प्रश्न',
    followUpPrefix: 'इस विषय पर अगला प्रश्न: ',
    sourceLabel: 'स्रोत:',
    offlineNotice:
      'आप अभी ऑफ़लाइन हैं; स्थानीय फ़िक़्ह पुस्तकालय से उत्तर दिखाया गया है।',
    serverFallbackNotice:
      'लाइव सर्वर अभी उपलब्ध नहीं है; स्थानीय पुस्तकालय से उत्तर दिखाया गया है।',
  },
  bn: {
    title: 'ফতোয়া ও শরয়ী নির্দেশনা',
    subtitleLive: 'স্মার্ট শরয়ী নির্দেশনা ও সহীহ হাদীস সংগ্রহের সাথে যুক্ত',
    subtitleLocal: 'অফলাইনে স্থানীয় ফিকহ ও হাদীস লাইব্রেরি থেকে চলছে',
    subtitleChecking: 'লাইভ শরয়ী নির্দেশনার অবস্থা যাচাই করা হচ্ছে...',
    topicsLabel: 'সাধারণ বিষয়সমূহ',
    allTopics: 'সকল বিষয়',
    topics: {
      purification: 'পবিত্রতা ও ওযু',
      prayer: 'নামাজ',
      fasting: 'রোজা',
      zakat: 'যাকাত',
      adhkar: 'আযকার ও দোয়া',
      muamalat: 'লেনদেন ও শিষ্টাচার',
    },
    starterQuestionsLabel: 'এই বিষয়ের সাধারণ প্রশ্ন',
    welcomeTitle: 'ফতোয়া ও শরয়ী নির্দেশনায় স্বাগতম',
    welcomeBody:
      'উপরের কোনো বিষয় বেছে নিন অথবা আপনার প্রশ্ন লিখুন—হুকুমের সারসংক্ষেপ, হাদীসের দলিল এবং সতর্কতামূলক পরামর্শ পাবেন।',
    inputPlaceholder: 'আপনার শরয়ী প্রশ্ন এখানে লিখুন...',
    sendBtn: 'জিজ্ঞাসা করুন',
    clearChat: 'ইতিহাস মুছুন',
    preparingReply: 'শরয়ী উত্তর ও দলিল প্রস্তুত হচ্ছে...',
    rulingHeading: 'হুকুম / ফতোয়া:',
    evidenceHeading: 'হাদীস, আসার ও নির্ভরযোগ্য ফতোয়ার দলিল:',
    disclaimerHeading: 'গুরুত্বপূর্ণ সতর্কতা:',
    defaultDisclaimer:
      'এই উত্তরটি কেবল সাধারণ ধর্মীয় শিক্ষামূলক নির্দেশনার জন্য। ব্যক্তিগত বা জটিল বিষয়ে নির্ভরযোগ্য আলেম বা সরকারি দারুল ইফতার পরামর্শ নিন।',
    verifiedCitationBadge: 'যাচাইকৃত হাদীস সূত্র',
    generalGuidanceBadge: 'সাধারণ ফিকহ নির্দেশনা',
    liveAiBadge: 'অনলাইন নির্দেশনা',
    offlineLibraryBadge: 'স্থানীয় ফিকহ লাইব্রেরি',
    followUpBtn: 'পরবর্তী প্রশ্ন',
    followUpPrefix: 'এই বিষয়ে পরবর্তী প্রশ্ন: ',
    sourceLabel: 'সূত্র:',
    offlineNotice:
      'আপনি বর্তমানে অফলাইনে আছেন; স্থানীয় ফিকহ লাইব্রেরি থেকে উত্তর দেখানো হয়েছে।',
    serverFallbackNotice:
      'সার্ভারে সংযোগ করা যায়নি; স্থানীয় ফিকহ লাইব্রেরি থেকে উত্তর দেখানো হয়েছে।',
  },
  id: {
    title: 'Fatwa & Panduan Syar’i',
    subtitleLive:
      'Terhubung dengan panduan syar’i cerdas & pustaka hadis terpercaya',
    subtitleLocal:
      'Berjalan offline menggunakan pustaka fikih & hadis lokal',
    subtitleChecking: 'Memeriksa ketersediaan layanan panduan langsung...',
    topicsLabel: 'Topik Populer',
    allTopics: 'Semua Topik',
    topics: {
      purification: 'Thaharah & Wudhu',
      prayer: 'Shalat',
      fasting: 'Puasa',
      zakat: 'Zakat',
      adhkar: 'Dzikir & Doa',
      muamalat: 'Muamalah & Adab Umum',
    },
    starterQuestionsLabel: 'Pertanyaan Umum pada Topik Ini',
    welcomeTitle: 'Selamat Datang di Bagian Fatwa & Panduan Syar’i',
    welcomeBody:
      'Pilih topik di atas atau tulis pertanyaan Anda untuk melihat ringkasan hukum, dalil hadis sahih, serta catatan kehati-hatian.',
    inputPlaceholder: 'Tulis pertanyaan syar’i Anda di sini...',
    sendBtn: 'Tanya',
    clearChat: 'Hapus Riwayat',
    preparingReply: 'Menyiapkan penjelasan hukum dan dalil...',
    rulingHeading: 'Hukum / Fatwa:',
    evidenceHeading: 'Dalil Hadis, Atsar & Rujukan Fikih:',
    disclaimerHeading: 'Catatan Penting:',
    defaultDisclaimer:
      'Jawaban ini bersifat panduan edukasi umum. Untuk persoalan pribadi, khusus, atau kasus yang rumit, silakan merujuk kepada ulama terpercaya atau lembaga fatwa resmi.',
    verifiedCitationBadge: 'Rujukan Hadis Terverifikasi',
    generalGuidanceBadge: 'Panduan Fikih Umum',
    liveAiBadge: 'Panduan Langsung',
    offlineLibraryBadge: 'Pustaka Lokal',
    followUpBtn: 'Pertanyaan Lanjutan',
    followUpPrefix: 'Pertanyaan lanjutan mengenai: ',
    sourceLabel: 'Sumber:',
    offlineNotice:
      'Anda sedang offline; jawaban ditampilkan dari pustaka fikih lokal.',
    serverFallbackNotice:
      'Server langsung sedang tidak tersedia; jawaban diambil dari pustaka lokal.',
  },
  ms: {
    title: 'Fatwa & Panduan Syarak',
    subtitleLive: 'Bersambung dengan panduan syarak pintar & pustaka hadis sahih',
    subtitleLocal: 'Berfungsi luar talian menggunakan pustaka fikah tempatan',
    subtitleChecking: 'Menyemak kesediaan panduan langsung...',
    topicsLabel: 'Topik Lazim',
    allTopics: 'Semua Topik',
    topics: {
      purification: 'Taharah & Wuduk',
      prayer: 'Solat',
      fasting: 'Puasa',
      zakat: 'Zakat',
      adhkar: 'Zikir & Doa',
      muamalat: 'Muamalat & Adab Umum',
    },
    starterQuestionsLabel: 'Soalan Lazim dalam Topik Ini',
    welcomeTitle: 'Selamat Datang ke Bahagian Fatwa & Panduan Syarak',
    welcomeBody:
      'Pilih topik di atas atau tulis soalan anda untuk melihat ringkasan hukum, dalil hadis serta nasihat rujukan ulama.',
    inputPlaceholder: 'Tulis soalan syarak anda di sini...',
    sendBtn: 'Tanya',
    clearChat: 'Padam Sejarah',
    preparingReply: 'Menyediakan jawapan dan dalil...',
    rulingHeading: 'Hukum / Fatwa:',
    evidenceHeading: 'Dalil Hadis, Athar & Fatwa Muktabar:',
    disclaimerHeading: 'Peringatan Penting:',
    defaultDisclaimer:
      'Jawapan ini ialah panduan pendidikan umum sahaja. Bagi isu peribadi atau kes khusus, sila rujuk para ulama bertauliah atau Jabatan Mufti / Dar al-Ifta rasmi.',
    verifiedCitationBadge: 'Rujukan Hadis Disahkan',
    generalGuidanceBadge: 'Panduan Fikah Umum',
    liveAiBadge: 'Panduan Langsung',
    offlineLibraryBadge: 'Pustaka Tempatan',
    followUpBtn: 'Soalan Susulan',
    followUpPrefix: 'Soalan susulan mengenai: ',
    sourceLabel: 'Sumber:',
    offlineNotice:
      'Anda sedang di luar talian; jawapan dipaparkan daripada pustaka tempatan.',
    serverFallbackNotice:
      'Pelayan langsung tidak tersedia buat masa ini; jawapan dipaparkan daripada pustaka tempatan.',
  },
  tl: {
    title: 'Fatwa at Gabay sa Shari’ah',
    subtitleLive: 'Konektado sa matalinong gabay at aklatan ng mapagkakatiwalaang Hadith',
    subtitleLocal: 'Gumagana offline gamit ang lokal na aklatan ng Fiqh at Hadith',
    subtitleChecking: 'Sinusuri ang availability ng live na gabay...',
    topicsLabel: 'Mga Karaniwang Paksa',
    allTopics: 'Lahat ng Paksa',
    topics: {
      purification: 'Pagdadalisay at Wudu',
      prayer: 'Pagdarasal (Salah)',
      fasting: 'Pag-aayuno',
      zakat: 'Zakat',
      adhkar: 'Adhkar at Panalangin',
      muamalat: 'Pakikitungo at Magandang Asal',
    },
    starterQuestionsLabel: 'Mga Karaniwang Tanong sa Paksang Ito',
    welcomeTitle: 'Maligayang Pagdating sa Fatwa at Gabay sa Shari’ah',
    welcomeBody:
      'Pumili ng paksa o magsulat ng tanong upang makita ang malinaw na buod ng hatol, ebidensya mula sa Hadith, at paalalang kumonsulta sa mga iskolar.',
    inputPlaceholder: 'Isulat ang iyong tanong dito...',
    sendBtn: 'Magtanong',
    clearChat: 'I-clear ang Kasaysayan',
    preparingReply: 'Inihahanda ang sagot at mga patunay...',
    rulingHeading: 'Hatol / Fatwa:',
    evidenceHeading: 'Patunay mula sa Hadith at Iskolar:',
    disclaimerHeading: 'Mahalagang Paalala:',
    defaultDisclaimer:
      'Ang sagot na ito ay pangkalahatang gabay pang-edukasyon lamang. Para sa personal o maselang usapin, mangyaring kumonsulta sa mga pinagkakatiwalaang iskolar o opisyal na konseho ng Fatwa.',
    verifiedCitationBadge: 'Napatunayang Sanggunian ng Hadith',
    generalGuidanceBadge: 'Pangkalahatang Gabay sa Fiqh',
    liveAiBadge: 'Live na Gabay',
    offlineLibraryBadge: 'Lokal na Aklatan',
    followUpBtn: 'Kasunod na Tanong',
    followUpPrefix: 'Kasunod na tanong tungkol sa: ',
    sourceLabel: 'Sanggunian:',
    offlineNotice:
      'Ikaw ay offline ngayon; ipinapakita ang sagot mula sa lokal na aklatan.',
    serverFallbackNotice:
      'Hindi makakonekta sa live server; ipinapakita ang sagot mula sa lokal na aklatan.',
  },
  tr: {
    title: 'Fetva ve Fıkhi Rehberlik',
    subtitleLive: 'Akıllı fıkhi rehberlik ve sahih hadis kütüphanesine bağlı',
    subtitleLocal: 'Çevrimdışı yerel fıkıh ve hadis kütüphanesi ile çalışıyor',
    subtitleChecking: 'Canlı rehberlik durumu kontrol ediliyor...',
    topicsLabel: 'Yaygın Konular',
    allTopics: 'Tüm Konular',
    topics: {
      purification: 'Taharet ve Abdest',
      prayer: 'Namaz',
      fasting: 'Oruç',
      zakat: 'Zekât',
      adhkar: 'Zikir ve Dua',
      muamalat: 'Muamelat ve Genel Âdâb',
    },
    starterQuestionsLabel: 'Bu Konudaki Sık Sorular',
    welcomeTitle: 'Fetva ve Fıkhi Rehberlik Bölümüne Hoş Geldiniz',
    welcomeBody:
      'Bir konu seçin veya sorunuzu yazın; fıkhi hükmün özetini, sahih hadislerden delilleri ve ehil âlimlere danışma uyarısını görün.',
    inputPlaceholder: 'Sorunuzu buraya yazın...',
    sendBtn: 'Sor',
    clearChat: 'Geçmişi Temizle',
    preparingReply: 'Fıkhi açıklama ve deliller hazırlanıyor...',
    rulingHeading: 'Hüküm / Fetva:',
    evidenceHeading: 'Hadis, Eser ve Muteber Fetva Delilleri:',
    disclaimerHeading: 'Önemli Uyarı:',
    defaultDisclaimer:
      'Bu yanıt yalnızca genel bilgilendirme amaçlıdır. Özel, karmaşık veya şahsi durumlar için güvenilir ilim ehline veya resmi fetva makamlarına danışınız.',
    verifiedCitationBadge: 'Doğrulanmış Hadis Kaynağı',
    generalGuidanceBadge: 'Genel Fıkıh Rehberliği',
    liveAiBadge: 'Canlı Rehberlik',
    offlineLibraryBadge: 'Yerel Kütüphane',
    followUpBtn: 'Takip Sorusu',
    followUpPrefix: 'Şununla ilgili devam sorusu: ',
    sourceLabel: 'Kaynak:',
    offlineNotice:
      'Şu anda çevrimdışısınız; yanıt yerel fıkıh kütüphanesinden gösterildi.',
    serverFallbackNotice:
      'Canlı sunucuya erişilemedi; yanıt yerel kütüphaneden gösterildi.',
  },
  fr: {
    title: 'Fatwa & Conseils Religieux',
    subtitleLive: 'Connecté aux conseils intelligents et aux hadiths authentiques',
    subtitleLocal: 'Fonctionne hors ligne avec la bibliothèque locale de Fiqh',
    subtitleChecking: 'Vérification de la disponibilité du service en ligne...',
    topicsLabel: 'Sujets fréquents',
    allTopics: 'Tous les sujets',
    topics: {
      purification: 'Purification & Ablutions',
      prayer: 'Prière (Salat)',
      fasting: 'Jeûne (Siyam)',
      zakat: 'Zakat',
      adhkar: 'Adhkar & Invocations',
      muamalat: 'Transactions & Éthique',
    },
    starterQuestionsLabel: 'Questions fréquentes sur ce sujet',
    welcomeTitle: 'Bienvenue dans la section Fatwa & Conseils',
    welcomeBody:
      'Choisissez un thème ou posez votre question pour obtenir un résumé clair, des références de hadiths authentiques et un rappel de prudence.',
    inputPlaceholder: 'Écrivez votre question ici...',
    sendBtn: 'Demander',
    clearChat: 'Effacer',
    preparingReply: 'Préparation de l’avis et des preuves...',
    rulingHeading: 'Avis / Fatwa :',
    evidenceHeading: 'Preuves des Hadiths & Savants :',
    disclaimerHeading: 'Note importante :',
    defaultDisclaimer:
      'Cette réponse est fournie à titre éducatif général uniquement. Pour des cas personnels ou complexes, veuillez consulter des savants qualifiés ou un conseil officiel de fatwa.',
    verifiedCitationBadge: 'Référence Hadith vérifiée',
    generalGuidanceBadge: 'Conseil général de Fiqh',
    liveAiBadge: 'Assistance en ligne',
    offlineLibraryBadge: 'Bibliothèque locale',
    followUpBtn: 'Question complémentaire',
    followUpPrefix: 'Suite concernant : ',
    sourceLabel: 'Source :',
    offlineNotice:
      'Vous êtes hors ligne ; réponse affichée depuis la bibliothèque locale.',
    serverFallbackNotice:
      'Serveur indisponible ; réponse affichée depuis la bibliothèque locale.',
  },
  zh: {
    title: '教法判例与教义指导',
    subtitleLive: '已连接智能教义助手与圣训资料库',
    subtitleLocal: '当前处于离线模式，使用本地教法与圣训资料库',
    subtitleChecking: '正在检查在线指导服务状态...',
    topicsLabel: '常见主题',
    allTopics: '全部主题',
    topics: {
      purification: '洁净与小净',
      prayer: '礼拜',
      fasting: '斋戒',
      zakat: '天课',
      adhkar: '赞念与祈祷',
      muamalat: '交往与一般礼仪',
    },
    starterQuestionsLabel: '本主题常见问题',
    welcomeTitle: '欢迎来到教法判例与教义指导',
    welcomeBody:
      '请选择上方主题或输入您的问题，系统将清晰呈现教法要点、可靠圣训依据及向权威学者咨询的温馨提示。',
    inputPlaceholder: '请在此输入您的问题...',
    sendBtn: '咨询',
    clearChat: '清空记录',
    preparingReply: '正在整理教法解答与依据...',
    rulingHeading: '判例 / 指导：',
    evidenceHeading: '圣训与权威教法依据：',
    disclaimerHeading: '重要提示：',
    defaultDisclaimer:
      '本解答仅作一般宗教知识普及之用。如涉及个人特殊或复杂情况，请向当地可信赖的学者或官方教法机构咨询。',
    verifiedCitationBadge: '已核实圣训出处',
    generalGuidanceBadge: '一般教法原则指导',
    liveAiBadge: '在线智能指导',
    offlineLibraryBadge: '本地教法资料库',
    followUpBtn: '继续追问',
    followUpPrefix: '关于以下问题的追问：',
    sourceLabel: '出处：',
    offlineNotice: '您当前处于离线状态；已从本地教法资料库为您提供解答。',
    serverFallbackNotice: '暂时无法连接在线服务；已切换至本地教法资料库解答。',
  },
};

export const FATWA_KNOWLEDGE_BASE: FatwaKnowledgeEntry[] = [
  // 1. الطهارة والوضوء
  {
    id: 'wudu-pillars',
    topicId: 'purification',
    keywords: [
      'وضوء',
      'فروض الوضوء',
      'صفة الوضوء',
      'طهارة',
      'wudu',
      'ablution',
      'wudhu',
      'abdest',
    ],
    questionAr: 'ما صفة الوضوء الصحيح وما فروضه الأساسية؟',
    questionEn: 'What are the essential pillars and proper manner of Wudu?',
    answerAr: {
      ruling:
        'الوضوء شرط لصحة الصلاة عند الحدث، وفروضه الأساسية التي لا يصح إلا بها ستة عند جمهور العلماء: النية، وغسل الوجه (ومنه المضمضة والاستنشاق عند الحنابلة)، وغسل اليدين إلى المرفقين، ومسح الرأس (ومنه الأذنان)، وغسل الرجلين إلى الكعبين، والترتيب والموالاة، مع استحباب التسمية والبدء بالميامن وإسباغ الوضوء.',
      evidenceSummary:
        'ثبت وجوب هذه الأركان بآية الوضوء في سورة المائدة (الآية 6)، وبما أخرجه الشيخان من حديث أبي هريرة رضي الله عنه في اشتراط الطهارة للصلاة، إضافة إلى أحاديث صفة وضوء النبي ﷺ التامة.',
      hadithArabic:
        'قَالَ رَسُولُ اللَّهِ ﷺ: «لَا تُقْبَلُ صَلَاةُ أَحَدِكُمْ إِذَا أَحْدَثَ حَتَّى يَتَوَضَّأَ»',
      hadithSource:
        'صحيح البخاري (كتاب الوضوء، حديث 135) وصحيح مسلم (كتاب الطهارة، حديث 225)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Wudu is required before prayer after breaking purity. Its essential pillars include sincere intention, washing the entire face, washing both arms up to and including the elbows, wiping the head, washing both feet up to the ankles, and maintaining sequence without long interruption.',
      evidenceSummary:
        'Established in Surah Al-Ma’idah (5:6) and in the authentic Hadith narrated by Abu Hurayrah (may Allah be pleased with him) stating that prayer is not accepted without Wudu.',
      hadithArabic:
        'قَالَ رَسُولُ اللَّهِ ﷺ: «لَا تُقْبَلُ صَلَاةُ أَحَدِكُمْ إِذَا أَحْدَثَ حَتَّى يَتَوَضَّأَ»',
      hadithSource:
        'Sahih al-Bukhari (135) & Sahih Muslim (225)',
      citationType: 'verified_hadith',
    },
  },
  {
    id: 'wudu-doubt',
    topicId: 'purification',
    keywords: ['شك', 'نقض الوضوء', 'ريح', 'وسواس', 'doubt', 'break wudu'],
    questionAr: 'ما حكم الشك في نقض الوضوء بعد تيقن الطهارة؟',
    questionEn:
      'What is the ruling if someone doubts whether they broke their Wudu?',
    answerAr: {
      ruling:
        'من تيقّن أنه على وضوء ثم شك هل انتقض وضوؤه أم لا، فإن وضوءه صحيح ويبقى على طهارته؛ لأن القاعدة الفقهية الكبرى تقرر أن «اليقين لا يزول بالشك»، ولا يلزمه إعادة الوضوء حتى يتيقن الحدث يقيناً.',
      evidenceSummary:
        'دل على ذلك الحديث الصحيح المتفق عليه فيمن يجد الشيء في صلاته، حيث أرشد النبي ﷺ إلى عدم الالتفات إلى الشكوك والوساوس.',
      hadithArabic:
        '«لَا يَنْفَتِلْ - أَوْ لَا يَنْصَرِفْ - حَتَّى يَسْمَعَ صَوْتًا أَوْ يَجِدَ رِيحًا»',
      hadithSource:
        'صحيح البخاري (كتاب الوضوء، حديث 137) وصحيح مسلم (كتاب الحيض، حديث 361)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'If a person is certain they performed Wudu and later merely doubts whether it was broken, their Wudu remains valid. Under the Islamic legal maxim, certainty is not overruled by doubt.',
      evidenceSummary:
        'The Prophet (peace and blessings be upon him) explicitly instructed not to leave prayer over mere suspicion unless there is clear certainty.',
      hadithArabic:
        '«لَا يَنْفَتِلْ - أَوْ لَا يَنْصَرِفْ - حَتَّى يَسْمَعَ صَوْتًا أَوْ يَجِدَ رِيحًا»',
      hadithSource: 'Sahih al-Bukhari (137) & Sahih Muslim (361)',
      citationType: 'verified_hadith',
    },
  },
  {
    id: 'masah-socks',
    topicId: 'purification',
    keywords: ['مسح', 'خفين', 'جورب', 'شراب', 'socks', 'khuff', 'wipe'],
    questionAr: 'ما حكم المسح على الخفين أو الجوربين وما مدته؟',
    questionEn: 'What is the ruling and duration for wiping over socks?',
    answerAr: {
      ruling:
        'يجوز المسح على الخفين أو الجوربين الساترين لمحل الفرض بشرط لبسهما على طهارة كاملة (بعد وضوء تام). وتكون المدة يوماً وليلة (24 ساعة) للمقيم، وثلاثة أيام بلياليهن (72 ساعة) للمسافر، وتبدأ المدة من أول مسحة بعد الحدث على الراجح عند جمهور الفقهاء.',
      evidenceSummary:
        'ثبتت المدة الزمنية للمقيم والمسافر في حديث علي بن أبي طالب رضي الله عنه في صحيح مسلم، وهي من رخص الشريعة وتيسيرها.',
      hadithArabic:
        '«جَعَلَ رَسُولُ اللَّهِ ﷺ ثَلَاثَةَ أَيَّامٍ وَلَيَالِيَهُنَّ لِلْمُسَافِرِ، وَيَوْمًا وَلَيْلَةً لِلْمُقِيمِ»',
      hadithSource: 'صحيح مسلم (كتاب الطهارة، حديث 276)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Wiping over valid socks/leather footwear is permissible if put on while in a state of complete Wudu. The duration is one day and night (24 hours) for a resident and three days and nights (72 hours) for a traveler, starting from the first wipe after breaking Wudu.',
      evidenceSummary:
        'Reported on the authority of Ali ibn Abi Talib (may Allah be pleased with him) in Sahih Muslim.',
      hadithArabic:
        '«جَعَلَ رَسُولُ اللَّهِ ﷺ ثَلَاثَةَ أَيَّامٍ وَلَيَالِيَهُنَّ لِلْمُسَافِرِ، وَيَوْمًا وَلَيْلَةً لِلْمُقِيمِ»',
      hadithSource: 'Sahih Muslim (276)',
      citationType: 'verified_hadith',
    },
  },

  // 2. الصلاة
  {
    id: 'sujud-sahw-doubt',
    topicId: 'prayer',
    keywords: [
      'سجود السهو',
      'ركعات',
      'نسي',
      'شك في الصلاة',
      'sahw',
      'rakah',
      'forget',
      'prayer',
    ],
    questionAr: 'ما حكم من شك في عدد الركعات أثناء الصلاة؟',
    questionEn:
      'What should one do if unsure about the number of rak‘ahs prayed?',
    answerAr: {
      ruling:
        'إذا شك المصلي في عدد الركعات فلم يدرِ أصلى ثلاثاً أم أربعاً مثلاً: إن غلب على ظنه عددٌ بنى عليه وسجد للسهو بعد السلام أو قبله، وإن لم يرجّح شيئاً طرح الشك وبنى على اليقين (وهو العدد الأقل)، ثم أتم صلاته وسجد سجدتين للسهو قبل أن يُسلّم.',
      evidenceSummary:
        'أرشد النبي ﷺ في حديث أبي سعيد الخدري رضي الله عنه إلى البناء على اليقين وإكمال ما بقي ثم سجود السهو.',
      hadithArabic:
        '«إِذَا شَكَّ أَحَدُكُمْ فِي صَلَاتِهِ فَلَمْ يَدْرِ كَمْ صَلَّى ثَلَاثًا أَمْ أَرْبَعًا، فَلْيَطْرَحِ الشَّكَّ وَلْيَبْنِ عَلَى مَا اسْتَيْقَنَ، ثُمَّ يَسْجُدُ سَجْدَتَيْنِ قَبْلَ أَنْ يُسَلِّمَ»',
      hadithSource: 'صحيح مسلم (كتاب المساجد ومواضع الصلاة، حديث 571)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'If a praying person is completely unsure whether they prayed three or four rak‘ahs, they should discard doubt, build upon the lesser certain number (three), complete the remaining prayer, and perform two prostrations of forgetfulness (Sujud al-Sahw) before finishing with Salam.',
      evidenceSummary:
        'Directly instructed in the Hadith of Abu Sa‘id al-Khudri in Sahih Muslim.',
      hadithArabic:
        '«إِذَا شَكَّ أَحَدُكُمْ فِي صَلَاتِهِ فَلَمْ يَدْرِ كَمْ صَلَّى ثَلَاثًا أَمْ أَرْبَعًا، فَلْيَطْرَحِ الشَّكَّ وَلْيَبْنِ عَلَى مَا اسْتَيْقَنَ، ثُمَّ يَسْجُدُ سَجْدَتَيْنِ قَبْلَ أَنْ يُسَلِّمَ»',
      hadithSource: 'Sahih Muslim (571)',
      citationType: 'verified_hadith',
    },
  },
  {
    id: 'missed-prayer-sleep',
    topicId: 'prayer',
    keywords: [
      'قضاء الصلاة',
      'فاتته',
      'نام عن الصلاة',
      'نسي صلاة',
      'missed prayer',
      'overslept',
      'qada',
    ],
    questionAr: 'ما حكم من نام عن صلاة مكتوبة أو نسيها حتى خرج وقتها؟',
    questionEn:
      'What is the ruling for someone who oversleeps or forgets an obligatory prayer?',
    answerAr: {
      ruling:
        'من غلبه النوم أو نسي صلاة مفروضة دون تفريطٍ متعمّد وجب عليه قضاؤها فوراً متى استيقظ أو تذكرها، ولا إثم عليه ما دام معذوراً بالنوم أو النسيان، ويُحافظ على ترتيب الفوائت والحاضرة قدر الإمكان.',
      evidenceSummary:
        'بيّن النبي ﷺ في الحديث المتفق عليه أن كفارة النسيان أو النوم هي أداء الصلاة وقت تذكّرها مباشرة.',
      hadithArabic:
        '«مَنْ نَسِيَ صَلَاةً فَلْيُصَلِّهَا إِذَا ذَكَرَهَا، لَا كَفَّارَةَ لَهَا إِلَّا ذَلِكَ»',
      hadithSource:
        'صحيح البخاري (كتاب مواقيت الصلاة، حديث 597) وصحيح مسلم (كتاب المساجد، حديث 684)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Whoever genuinely oversleeps or forgets an obligatory prayer must perform it immediately upon waking or remembering. There is no sin when unintentional, and no extra expiation is required beyond praying it promptly.',
      evidenceSummary:
        'Narrated by Anas ibn Malik in Sahih al-Bukhari and Sahih Muslim.',
      hadithArabic:
        '«مَنْ نَسِيَ صَلَاةً فَلْيُصَلِّهَا إِذَا ذَكَرَهَا، لَا كَفَّارَةَ لَهَا إِلَّا ذَلِكَ»',
      hadithSource: 'Sahih al-Bukhari (597) & Sahih Muslim (684)',
      citationType: 'verified_hadith',
    },
  },
  {
    id: 'congregational-prayer',
    topicId: 'prayer',
    keywords: ['جماعة', 'مسجد', 'فضل الجماعة', 'congregation', 'jamaah', 'khushu'],
    questionAr: 'ما فضل صلاة الجماعة وما أثر الطمأنينة في الصلاة؟',
    questionEn:
      'What is the virtue of congregational prayer and tranquility (Tuma’ninah)?',
    answerAr: {
      ruling:
        'صلاة الجماعة في المسجد عظيمة الأجر وتفضُل صلاة المنفرد بسبع وعشرين درجة، أما الطمأنينة في الركوع والسجود والقيام والجلوس فهي ركن لا تصح الصلاة بدونه؛ فلا ينبغي الإسراع المخلّ بأركان الصلاة.',
      evidenceSummary:
        'ثبت تفضيل صلاة الجماعة بحديث ابن عمر رضي الله عنهما في الصحيحين، كما ثبت وجوب الطمأنينة في حديث المسيء صلاته في الصحيحين.',
      hadithArabic:
        '«صَلَاةُ الْجَمَاعَةِ تَفْضُلُ صَلَاةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً»',
      hadithSource:
        'صحيح البخاري (كتاب الأذان، حديث 645) وصحيح مسلم (كتاب المساجد، حديث 650)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Prayer in congregation carries immense reward—twenty-seven times greater than praying alone. Meanwhile, calmness and stillness (Tuma’ninah) in each posture is an essential pillar without which prayer is invalid.',
      evidenceSummary:
        'Reported by Abdullah ibn Umar (may Allah be pleased with them) in Sahih al-Bukhari and Sahih Muslim.',
      hadithArabic:
        '«صَلَاةُ الْجَمَاعَةِ تَفْضُلُ صَلَاةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً»',
      hadithSource: 'Sahih al-Bukhari (645) & Sahih Muslim (650)',
      citationType: 'verified_hadith',
    },
  },

  // 3. الصيام
  {
    id: 'fasting-forgetful-eating',
    topicId: 'fasting',
    keywords: [
      'أكل ناسياً',
      'شرب ناسيا',
      'نسي الصيام',
      'رمضان',
      'صيام',
      'fasting',
      'forgot',
      'ate',
      'ramadan',
    ],
    questionAr: 'ما حكم من أكل أو شرب ناسياً في نهار رمضان أو صيام التطوع؟',
    questionEn:
      'What is the ruling if a fasting person eats or drinks out of forgetfulness?',
    answerAr: {
      ruling:
        'من أكل أو شرب ناسياً وهو صائم فصومه صحيح تام، سواء في صيام الفرض (رمضان) أو التطوع، ولا قضاء عليه ولا كفارة، ولكن يجب عليه أن يتوقف عن الأكل أو الشرب فور تذكّره ويُخرج ما في فمه.',
      evidenceSummary:
        'نصّ الحديث الصحيح المتفق عليه عن أبي هريرة رضي الله عنه على إتمام الصوم لأن الله هو الذي أطعمه وسقاه.',
      hadithArabic:
        '«مَنْ نَسِيَ وَهُوَ صَائِمٌ فَأَكَلَ أَوْ شَرِبَ فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ»',
      hadithSource:
        'صحيح البخاري (كتاب الصوم، حديث 1933) وصحيح مسلم (كتاب الصيام، حديث 1155)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'If someone eats or drinks purely out of forgetfulness while fasting (whether obligatory Ramadan fast or voluntary), their fast remains completely valid with no make-up required. However, they must stop immediately once they remember.',
      evidenceSummary:
        'Narrated by Abu Hurayrah in Sahih al-Bukhari and Sahih Muslim.',
      hadithArabic:
        '«مَنْ نَسِيَ وَهُوَ صَائِمٌ فَأَكَلَ أَوْ شَرِبَ فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ»',
      hadithSource: 'Sahih al-Bukhari (1933) & Sahih Muslim (1155)',
      citationType: 'verified_hadith',
    },
  },
  {
    id: 'fasting-suhur-iftar',
    topicId: 'fasting',
    keywords: ['سحور', 'إفطار', 'تعجيل الفطر', 'suhur', 'suhoor', 'iftar'],
    questionAr: 'ما حكم السحور وتأخيره، وما سنة تعجيل الفطر؟',
    questionEn: 'What are the Sunnah etiquettes of Suhoor and hastening Iftar?',
    answerAr: {
      ruling:
        'السحور سنة مؤكدة وفيه بركة عظيمة بدنية وروحية، ويُستحب تأخيره إلى قبيل الفجر، كما يُستحب تعجيل الفطر فور تحقق غروب الشمس.',
      evidenceSummary:
        'وردت أحاديث صحيحة صريحة في الحث على السحور وتحصيل بركته، وكذلك في الحث على تعجيل الفطر.',
      hadithArabic:
        '«تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً» — وَ«لَا يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ»',
      hadithSource:
        'صحيح البخاري (حديث 1923 و 1957) وصحيح مسلم (حديث 1095 و 1098)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Eating Suhoor (the pre-dawn meal) is a strongly emphasized Sunnah filled with blessing, and delaying it close to Fajr is recommended. Likewise, breaking the fast promptly once sunset is confirmed is from the Sunnah.',
      evidenceSummary:
        'Both practices are established in Sahih al-Bukhari and Sahih Muslim.',
      hadithArabic:
        '«تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً» — وَ«لَا يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ»',
      hadithSource:
        'Sahih al-Bukhari (1923, 1957) & Sahih Muslim (1095, 1098)',
      citationType: 'verified_hadith',
    },
  },
  {
    id: 'fasting-intention',
    topicId: 'fasting',
    keywords: ['نية الصيام', 'مريض', 'مسافر', 'فطر', 'intention', 'niyyah', 'sick'],
    questionAr: 'ما حكم تبييت النية للصيام وما الأعذار المبيحة للفطر؟',
    questionEn: 'What is the ruling on fasting intention and valid excuses?',
    answerAr: {
      ruling:
        'النية شرط لصحة الصيام لكونه عبادة، ويُشرع تبييت نية صوم الفرض من الليل، ومن قام للسحور ناوياً الصيام فقد نوى. أما المرض المضر بالصحة أو السفر المبيح للقصر فيرخص فيهما الفطر والقضاء عند زوال العذر لقوله تعالى: ﴿فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ عَلَى سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ﴾.',
      evidenceSummary:
        'القاعدة النبوية الجامعة أن مدار الأعمال على النيات، مع مراعاة رخص التيسير الشرعية للمريض والمسافر في سورة البقرة (الآية 184).',
      hadithArabic:
        '«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»',
      hadithSource:
        'صحيح البخاري (كتاب بدء الوحي، حديث 1) وصحيح مسلم (كتاب الإمارة، حديث 1907)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Sincere intention is required for fasting; waking for Suhoor with the intent to fast fulfills it. Illness harmed by fasting and qualifying travel are valid excuses to break the fast and make up the missed days later (Qur’an 2:184).',
      evidenceSummary:
        'Founded on the universal Hadith on intentions in Sahih al-Bukhari and Sahih Muslim along with Qur’anic concessions.',
      hadithArabic:
        '«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»',
      hadithSource: 'Sahih al-Bukhari (1) & Sahih Muslim (1907)',
      citationType: 'verified_hadith',
    },
  },

  // 4. الزكاة
  {
    id: 'zakat-nisab-conditions',
    topicId: 'zakat',
    keywords: [
      'زكاة المال',
      'نصاب',
      'حول',
      'ربع العشر',
      'zakat',
      'nisab',
      'wealth',
      '2.5',
    ],
    questionAr: 'ما شروط وجوب زكاة المال ونصابها ومقدارها؟',
    questionEn: 'What are the conditions, Nisab, and rate of Zakat on wealth?',
    answerAr: {
      ruling:
        'تجب زكاة المال إذا تحققت الشروط الآتية: بلوغ المال النصاب (ما يعادل قيمة 85 غراماً من الذهب الخالص أو 595 غراماً من الفضة على اختلاف المذاهب)، وتمام الملك، ومضيّ حول هجري كامل (سنة قمرية) عليه، والمقدار الواجب إخراجه هو ربع العشر (2.5%).',
      evidenceSummary:
        'دلت السنة الصحيحة على اشتراط النصاب وحولان الحول، وتقرير أن الزكاة فريضة تؤخذ من الأغنياء وتُرد على الفقراء.',
      hadithArabic:
        '«فَأَعْلِمْهُمْ أَنَّ اللَّهَ افْتَرَضَ عَلَيْهِمْ صَدَقَةً فِي أَمْوَالِهِمْ تُؤْخَذُ مِنْ أَغْنِيَائِهِمْ وَتُرَدُّ عَلَى فُقَرَائِهِمْ»',
      hadithSource:
        'صحيح البخاري (كتاب الزكاة، حديث 1395) وصحيح مسلم (كتاب الإيمان، حديث 19)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Zakat is obligatory when savings reach the minimum threshold (Nisab—commonly pegged to 85g of gold or 595g of silver) and remain owned for one full lunar year (Hawl). The due rate is 2.5% (one-fortieth).',
      evidenceSummary:
        'Based on the Prophet’s instruction to Mu‘adh ibn Jabal (may Allah be pleased with him) when sending him to Yemen.',
      hadithArabic:
        '«فَأَعْلِمْهُمْ أَنَّ اللَّهَ افْتَرَضَ عَلَيْهِمْ صَدَقَةً فِي أَمْوَالِهِمْ تُؤْخَذُ مِنْ أَغْنِيَائِهِمْ وَتُرَدُّ عَلَى فُقَرَائِهِمْ»',
      hadithSource: 'Sahih al-Bukhari (1395) & Sahih Muslim (19)',
      citationType: 'verified_hadith',
    },
  },
  {
    id: 'zakat-recipients-relatives',
    topicId: 'zakat',
    keywords: ['مصارف الزكاة', 'أقارب', 'فقراء', 'مساكين', 'relatives', 'poor'],
    questionAr: 'من هم مستحقو الزكاة وهل يجوز إعطاؤها للأقارب المحتاجين؟',
    questionEn:
      'Who are eligible to receive Zakat, and can it be given to needy relatives?',
    answerAr: {
      ruling:
        'حدّد القرآن الكريم مصارف الزكاة الثمانية في سورة التوبة (الآية 60): الفقراء، والمساكين، والعاملون عليها، والمؤلفة قلوبهم، وفي الرقاب، والغارمون، وفي سبيل الله، وابن السبيل. ويجوز دفع الزكاة للأقارب المستحقين ممن لا تلزمك نفقتهم (كالأخ والأخت والعم والخال الفقراء)، بل هو أعظم أجراً لأنها صدقة وصلة رحم، ولا تُعطى للأصول (الوالدين) ولا الفروع (الأبناء) الذين تجب نفقتهم.',
      evidenceSummary:
        'أقر القرآن المصارف الثمانية في الآية 60 من سورة التوبة، وبيّن الحديث الحسن الصحيح مضاعفة أجر الصدقة على ذوي الرحم.',
      hadithArabic:
        '«الصَّدَقَةُ عَلَى الْمِسْكِينِ صَدَقَةٌ، وَهِيَ عَلَى ذِي الرَّحِمِ ثِنْتَانِ: صَدَقَةٌ وَصِلَةٌ»',
      hadithSource:
        'سنن الترمذي (كتاب الزكاة، حديث 658) وسنن النسائي (حديث 2582) وسنن ابن ماجه (حديث 1844)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Zakat goes to the eight Qur’anic categories (Surah At-Tawbah 9:60). Giving Zakat to eligible needy relatives whom you are not legally obliged to support (such as siblings, aunts, uncles) is valid and carries double reward—charity and maintaining family ties. It cannot go to parents or children.',
      evidenceSummary:
        'Supported by Surah At-Tawbah (9:60) and the Hadith reported by Salman ibn Amir.',
      hadithArabic:
        '«الصَّدَقَةُ عَلَى الْمِسْكِينِ صَدَقَةٌ، وَهِيَ عَلَى ذِي الرَّحِمِ ثِنْتَانِ: صَدَقَةٌ وَصِلَةٌ»',
      hadithSource:
        'Sunan al-Tirmidhi (658), Sunan al-Nasa’i (2582), Sunan Ibn Majah (1844)',
      citationType: 'verified_hadith',
    },
  },

  // 5. الأذكار والدعاء
  {
    id: 'adhkar-virtue',
    topicId: 'adhkar',
    keywords: [
      'أذكار',
      'تسبيح',
      'الصباح والمساء',
      'فضل الذكر',
      'adhkar',
      'dhikr',
      'tasbih',
      'zikr',
    ],
    questionAr: 'ما فضل المداومة على الأذكار والتسبيح، وهل يجوز الذكر باليد أو المسبحة؟',
    questionEn:
      'What is the virtue of daily Adhkar and counting Dhikr on fingers or beads?',
    answerAr: {
      ruling:
        'المداومة على أذكار الصباح والمساء وأدبار الصلوات من أعظم أسباب حفظ المسلم وانشراح صدره ومغفرة ذنوبه. والأفضل العدّ بالأنامل (أصابع اليد) اتباعاً للسنة، ويجوز استخدام السبحة أو العداد الإلكتروني لضبط العدد عند الحاجة دون اعتقاد فضيلة خاصة للآلة ذاتها.',
      evidenceSummary:
        'وردت أحاديث كثيرة في فضل الذكر والتسبيح، منها حديث أبي هريرة رضي الله عنه في فضل «سبحان الله وبحمده» مائة مرة.',
      hadithArabic:
        '«مَنْ قَالَ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ»',
      hadithSource:
        'صحيح البخاري (كتاب الدعوات، حديث 6405) وصحيح مسلم (كتاب الذكر والدعاء، حديث 2691)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Consistency in morning, evening, and post-prayer Adhkar brings peace of heart, divine protection, and forgiveness. Counting on the fingers of the hand follows the Sunnah, while using prayer beads or a digital counter to keep track is permissible as a mere tool.',
      evidenceSummary:
        'Established in Sahih al-Bukhari and Sahih Muslim regarding the immense reward of daily remembrance.',
      hadithArabic:
        '«مَنْ قَالَ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ»',
      hadithSource: 'Sahih al-Bukhari (6405) & Sahih Muslim (2691)',
      citationType: 'verified_hadith',
    },
  },
  {
    id: 'dua-etiquette',
    topicId: 'adhkar',
    keywords: ['دعاء', 'استجابة', 'آداب الدعاء', 'dua', 'supplication', 'etiquette'],
    questionAr: 'ما آداب الدعاء وأسباب استجابته في السنة النبوية؟',
    questionEn: 'What are the Sunnah etiquettes and causes for answered Dua?',
    answerAr: {
      ruling:
        'من أعظم آداب الدعاء: الإخلاص وحضور القلب، والبدء بحمد الله والثناء عليه ثم الصلاة على النبي ﷺ، وتحرّي أوقات الإجابة (كالثلث الأخير من الليل وبين الأذان والإقامة وفي السجود)، وأكل الحلال، وعدم استعجال الإجابة أو اليأس.',
      evidenceSummary:
        'حذّر النبي ﷺ في الصحيحين من الاستعجال في الدعاء، لأن الدعاء إما أن يُستجاب عاجلاً أو يُدّخر لصاحبه أو يُصرف عنه من السوء.',
      hadithArabic:
        '«يُسْتَجَابُ لِأَحَدِكُمْ مَا لَمْ يَعْجَلْ، يَقُولُ: دَعَوْتُ فَلَمْ يُسْتَجَبْ لِي»',
      hadithSource:
        'صحيح البخاري (كتاب الدعوات، حديث 6340) وصحيح مسلم (كتاب الذكر والدعاء، حديث 2735)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Core etiquettes of Dua include sincerity, beginning with praise of Allah and blessings upon the Prophet (peace be upon him), seeking blessed times (last third of the night, during sujud, between Adhan and Iqamah), lawful livelihood, and avoiding impatience.',
      evidenceSummary:
        'Reported in Sahih al-Bukhari and Sahih Muslim warning against giving up when an answer is delayed.',
      hadithArabic:
        '«يُسْتَجَابُ لِأَحَدِكُمْ مَا لَمْ يَعْجَلْ، يَقُولُ: دَعَوْتُ فَلَمْ يُسْتَجَبْ لِي»',
      hadithSource: 'Sahih al-Bukhari (6340) & Sahih Muslim (2735)',
      citationType: 'verified_hadith',
    },
  },

  // 6. المعاملات والآداب العامة
  {
    id: 'muamalat-honest-trade',
    topicId: 'muamalat',
    keywords: [
      'بيع',
      'شراء',
      'تجارة',
      'معاملات',
      'غش',
      'بركة',
      'trade',
      'business',
      'selling',
      'honesty',
    ],
    questionAr: 'ما ضوابط البيع والشراء وفضل الصدق والبيان في المعاملات؟',
    questionEn:
      'What are the Islamic principles for honest buying, selling, and trade?',
    answerAr: {
      ruling:
        'الأصل في المعاملات المالية الإباحة ما لم تشتمل على محرّم كالربا أو الغرر الفاحش أو الغش والكتمان. ويُوجب الإسلام على البائع والمشتري الصدق وبيان العيوب وعدم التدليس، وبذلك تحلّ البركة في الرزق.',
      evidenceSummary:
        'أكد النبي ﷺ في الحديث المتفق عليه أن الصدق والبيان سبب لبركة البيع، وأن الكتمان والكذب يمحقان البركة.',
      hadithArabic:
        '«الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا»',
      hadithSource:
        'صحيح البخاري (كتاب البيوع، حديث 2079) وصحيح مسلم (كتاب البيوع، حديث 1532)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Financial transactions are generally permissible unless they involve prohibited elements like interest (Riba), excessive ambiguity, fraud, or concealing defects. Honesty and transparency bring divine blessing (Barakah) to one’s livelihood.',
      evidenceSummary:
        'Narrated by Hakim ibn Hizam in Sahih al-Bukhari and Sahih Muslim.',
      hadithArabic:
        '«الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا»',
      hadithSource: 'Sahih al-Bukhari (2079) & Sahih Muslim (1532)',
      citationType: 'verified_hadith',
    },
  },
  {
    id: 'muamalat-amanah-kinship',
    topicId: 'muamalat',
    keywords: [
      'أمانة',
      'بر الوالدين',
      'صلة الرحم',
      'آداب',
      'حقوق',
      'trust',
      'parents',
      'kinship',
      'ethics',
    ],
    questionAr: 'ما أهمية حفظ الأمانة وصلة الرحم في الآداب والمعاملات اليومية؟',
    questionEn:
      'What is the importance of upholding trusts (Amanah) and family ties?',
    answerAr: {
      ruling:
        'أداء الأمانات وحفظ حقوق الناس وصلة الرحم من أوجب الواجبات الأخلاقية والشرعية في الإسلام؛ فلا يجوز خيانة الأمانة ولا مقابلة الإساءة بالخيانة، كما أن صلة الرحم سبب لبسط الرزق والبركة في العمر.',
      evidenceSummary:
        'جاء الأمر النبوي بأداء الأمانة في السنن، كما ثبت الترغيب في صلة الرحم في الصحيحين.',
      hadithArabic:
        '«مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ»',
      hadithSource:
        'صحيح البخاري (كتاب الأدب، حديث 5986) وصحيح مسلم (كتاب البر والصلة، حديث 2557)',
      citationType: 'verified_hadith',
    },
    answerEn: {
      ruling:
        'Fulfilling trusts, honoring rights, and maintaining family ties are core obligations in Islamic ethics. Upholding kinship brings blessings in sustenance and life.',
      evidenceSummary:
        'Narrated by Anas ibn Malik in Sahih al-Bukhari and Sahih Muslim.',
      hadithArabic:
        '«مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ»',
      hadithSource: 'Sahih al-Bukhari (5986) & Sahih Muslim (2557)',
      citationType: 'verified_hadith',
    },
  },
];

const TOPIC_GENERAL_FALLBACKS: Record<
  FatwaTopicId,
  {ar: Omit<FatwaStructuredAnswer, 'disclaimer'>; en: Omit<FatwaStructuredAnswer, 'disclaimer'>}
> = {
  purification: {
    ar: {
      ruling:
        'الأصل في باب الطهارة التيسير ورفع الحرج، ولا يُحكم بنقض الطهارة أو نجاسة الشيء إلا بيقين، كما أن اليقين لا يزول بالشك. وللحصول على فتوى دقيقة لحالتك الخاصة يُستحب مراجعة أهل العلم.',
      evidenceSummary:
        'تنبني أحكام الطهارة على قواعد فقهية معتمدة أهمها: «الأصل في الأشياء الطهارة»، و«اليقين لا يزول بالشك»، و«المشقة تجلب التيسير».',
      citationType: 'general_guidance',
    },
    en: {
      ruling:
        'In Islamic jurisprudence on purification, things are presumed pure unless proven otherwise, and certainty of purity is not overridden by mere doubt. For specific personal circumstances, consult a qualified scholar.',
      evidenceSummary:
        'Grounded in established Fiqh maxims: “Original state of things is purity” and “Certainty is not removed by doubt.”',
      citationType: 'general_guidance',
    },
  },
  prayer: {
    ar: {
      ruling:
        'تُعد الصلاة عمود الدين وتُؤدى في أوقاتها بخشوع وطمأنينة، ومن نسي ركناً أو شك في عدد الركعات فله أحكام سجود السهو الميسّرة. وللمسائل التفصيلية الخاصة بصلاتك تواصل مع جهة إفتاء موثوقة.',
      evidenceSummary:
        'تقوم فتاوى الصلاة المعتمدة على تعظيم أركانها وواجباتها مع الأخذ بأحكام التخفيف عند النسيان أو السهو أو العذر الشرعي.',
      citationType: 'general_guidance',
    },
    en: {
      ruling:
        'Prayer is performed within its prescribed times with calmness and devotion; Islam provides clear remedies like Sujud al-Sahw for unintentional forgetfulness. For detailed individual rulings, consult a trusted scholar.',
      evidenceSummary:
        'Guided by established principles balancing the pillars of Salah with lawful ease in cases of forgetfulness or valid excuse.',
      citationType: 'general_guidance',
    },
  },
  fasting: {
    ar: {
      ruling:
        'يقوم الصيام على الإمساك عن المفطرات من الفجر إلى غروب الشمس بنية خالصة، ويرتبط الإفساد بوقوع المفطر عمداً مع العلم والذكر، أما الخطأ والنسيان والعذر الشرعي ففيها التيسير.',
      evidenceSummary:
        'من القواعد المقررة عند الفقهاء في الصيام رفع الحرج عن الناسي والمكره والمريض والمسافر، مع مراعاة قضاء الأيام عند زوال العذر.',
      citationType: 'general_guidance',
    },
    en: {
      ruling:
        'Fasting requires refraining from invalidators from dawn until sunset with sincere intention; deliberate acts break the fast, whereas genuine forgetfulness or valid medical/travel excuses carry concessions.',
      evidenceSummary:
        'Based on well-known Fiqh principles lifting hardship for the forgetful, ill, or traveling person.',
      citationType: 'general_guidance',
    },
  },
  zakat: {
    ar: {
      ruling:
        'تجب الزكاة في الأموال النامية متى بلغت النصاب الشرعي وحال عليها الحول الهجري بنسبة 2.5%، وتُصرف في مصارفها الثمانية المشروعة. وفي حسابات الأسهم والديون والأوقاف الخاصة يُرجع لأهل الاختصاص الفقهي.',
      evidenceSummary:
        'تستند أحكام الزكاة إلى حفظ حق الفقراء وتزكية المال، مع اختلاف التقديرات التفصيلية في الأموال المستحدثة مما يستدعي استفتاء الهيئات المعتمدة.',
      citationType: 'general_guidance',
    },
    en: {
      ruling:
        'Zakat becomes due on qualifying wealth meeting the Nisab threshold and held for one lunar year at 2.5%, distributed to the eight Qur’anic categories. Complex assets (stocks, debts, businesses) should be reviewed with a qualified scholar.',
      evidenceSummary:
        'Rooted in established Fiqh rules protecting the rights of the needy while accounting carefully for modern financial assets.',
      citationType: 'general_guidance',
    },
  },
  adhkar: {
    ar: {
      ruling:
        'الأصل في الأذكار والدعاء التزام المأثور من القرآن الكريم والسنة النبوية، مع جواز الدعاء بما فتح الله على العبد من خيري الدنيا والآخرة بشرط خلوّه من الإثم والاعتداء.',
      evidenceSummary:
        'الجمع بين المداومة على الأذكار النبوية الثابتة والدعاء الصادق بخشوع وحضور قلب هو هدي السلف الصالح وأهل العلم.',
      citationType: 'general_guidance',
    },
    en: {
      ruling:
        'It is best to adhere to authentic Adhkar and prophetic supplications from the Qur’an and Sunnah, while personal prayers for lawful good in one’s own words are also warmly encouraged.',
      evidenceSummary:
        'Scholarly guidance emphasizes sincerity, presence of heart, and prioritizing established prophetic remembrances.',
      citationType: 'general_guidance',
    },
  },
  muamalat: {
    ar: {
      ruling:
        'الأصل في العقود والمعاملات المالية الحلّ ما لم تخالف نصاً شرعياً أو تتضمن رباً أو غرراً أو ظلماً أو غشاً. ونظراً لتنوع العقود المعاصرة يُنصح بعرض تفاصيل العقد أو الواقعة على دار إفتاء أو لجنة شرعية معتمدة.',
      evidenceSummary:
        'من أصول الفقه في المعاملات: «الأصل في المعاملات الإباحة»، و«لا ضرر ولا ضرار»، والصدق والأمانة وحفظ الحقوق.',
      citationType: 'general_guidance',
    },
    en: {
      ruling:
        'Contracts and everyday transactions are generally permissible provided they avoid interest (Riba), deception, major uncertainty, and injustice. Because modern contracts vary widely, review specific contracts with a qualified scholar or fatwa board.',
      evidenceSummary:
        'Grounded in the legal maxims “Permissibility is the default in transactions” and “No harm shall be inflicted or reciprocated.”',
      citationType: 'general_guidance',
    },
  },
};

function detectTopicFromText(text: string): FatwaTopicId {
  const q = text.toLowerCase();
  if (
    /وضوء|غسل|نجاس|طهار|خفين|جورب|تيمم|wudu|ablution|tayammum|ghusl|purif/.test(
      q
    )
  ) {
    return 'purification';
  }
  if (
    /صلا|ركع|سجود|جماع|فجر|ظهر|عصر|مغرب|عشاء|قضاء|سهو|مسجد|salah|prayer|rakah|sujud|namaz/.test(
      q
    )
  ) {
    return 'prayer';
  }
  if (/صوم|صيام|رمضان|سحور|إفطار|فطر|مفطر|fast|ramadan|sawm|suhur|iftar/.test(q)) {
    return 'fasting';
  }
  if (/زكا|نصاب|حول|صدقة الفطر|فدية|zakat|nisab|charity/.test(q)) {
    return 'zakat';
  }
  if (/ذكر|أذكار|دعاء|تسبيح|استغفار|adhkar|dhikr|dua|supplicat|tasbih/.test(q)) {
    return 'adhkar';
  }
  if (
    /بيع|شراء|تجار|قرض|ربا|أمانة|عقد|والدين|رحم|عمل|معامل|trade|contract|loan|riba|ethic|parents/.test(
      q
    )
  ) {
    return 'muamalat';
  }
  return 'muamalat';
}

export function matchOfflineFatwa(
  query: string,
  selectedTopic: FatwaTopicId | null,
  lang: AppLanguage
): FatwaStructuredAnswer {
  const copy = FATWA_UI_COPY[lang] ?? FATWA_UI_COPY.ar;
  const clean = query.trim().toLowerCase();
  const isArabicStyle = lang === 'ar';

  let bestEntry: FatwaKnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of FATWA_KNOWLEDGE_BASE) {
    if (
      clean === entry.questionAr.trim().toLowerCase() ||
      clean === entry.questionEn.trim().toLowerCase()
    ) {
      bestEntry = entry;
      bestScore = 100;
      break;
    }

    let score = 0;
    if (selectedTopic && entry.topicId === selectedTopic) {
      score += 1;
    }
    for (const kw of entry.keywords) {
      if (clean.includes(kw.toLowerCase())) {
        score += 3;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 3) {
    const picked = isArabicStyle ? bestEntry.answerAr : bestEntry.answerEn;
    return {
      ...picked,
      disclaimer: copy.defaultDisclaimer,
    };
  }

  const inferredTopic = selectedTopic ?? detectTopicFromText(clean);
  const topicFallback = TOPIC_GENERAL_FALLBACKS[inferredTopic];
  const pickedFallback = isArabicStyle ? topicFallback.ar : topicFallback.en;

  return {
    ...pickedFallback,
    disclaimer: copy.defaultDisclaimer,
  };
}
