export interface KidsWuduVisualStep {
  stepNumber: number;
  illustrationKey:
    | 'wudu-niyyah'
    | 'wudu-hands'
    | 'wudu-mouth'
    | 'wudu-nose'
    | 'wudu-face'
    | 'wudu-arms'
    | 'wudu-head'
    | 'wudu-ears'
    | 'wudu-feet'
    | 'wudu-order'
    | 'wudu-dua';
  titleAr: string;
  titleEn: string;
  repeatAr: string;
  descAr: string;
  tipAr: string;
}

export const KIDS_WUDU_STEPS: KidsWuduVisualStep[] = [
  {
    stepNumber: 1,
    illustrationKey: 'wudu-niyyah',
    titleAr: 'النية وقول بسم الله',
    titleEn: 'Intention & Bismillah',
    repeatAr: 'في البداية',
    descAr: 'أنوي بقلبي الوضوء للصلاة، وأقول: «بسم الله» مع فتح الصنبور بلطف دون إسراف.',
    tipAr: 'النية محلها القلب ولا نُسرف في الماء.',
  },
  {
    stepNumber: 2,
    illustrationKey: 'wudu-hands',
    titleAr: 'غسل الكفين',
    titleEn: 'Wash Hands',
    repeatAr: '٣ مرات',
    descAr: 'أغسل كفيّ الاثنتين جيداً بالماء وأُخلّل بين الأصابع بلطف.',
    tipAr: 'نبدأ باليد اليمنى ثم اليسرى.',
  },
  {
    stepNumber: 3,
    illustrationKey: 'wudu-mouth',
    titleAr: 'المضمضة',
    titleEn: 'Rinse Mouth',
    repeatAr: '٣ مرات',
    descAr: 'آخذ قليلاً من الماء بيدي اليمنى فأُديره في فمي جيداً ثم أمجه.',
    tipAr: 'المضمضة تنظف الفم قبل مناجاة الله في الصلاة.',
  },
  {
    stepNumber: 4,
    illustrationKey: 'wudu-nose',
    titleAr: 'الاستنشاق والاستنثار',
    titleEn: 'Rinse Nose',
    repeatAr: '٣ مرات',
    descAr: 'أجذب الماء برفق إلى أنفي بيدي اليمنى، ثم أخرجه (أستنثر) بيدي اليسرى.',
    tipAr: 'نستنشق بلطف دون إيذاء الأنف.',
  },
  {
    stepNumber: 5,
    illustrationKey: 'wudu-face',
    titleAr: 'غسل الوجه كاملاً',
    titleEn: 'Wash Face',
    repeatAr: '٣ مرات',
    descAr: 'أغسل وجهي كاملاً من منبت الشعر إلى أسفل الذقن ومن الأذن إلى الأذن.',
    tipAr: 'نتأكد أن الماء وصل لكل أجزاء الوجه.',
  },
  {
    stepNumber: 6,
    illustrationKey: 'wudu-arms',
    titleAr: 'غسل اليدين إلى المرفقين',
    titleEn: 'Wash Arms to Elbows',
    repeatAr: '٣ مرات لكل يد',
    descAr: 'أغسل يدي اليمنى من أطراف الأصابع إلى المرفق، ثم يدي اليسرى كذلك.',
    tipAr: 'لا ننسى غسل المرفقين جيداً.',
  },
  {
    stepNumber: 7,
    illustrationKey: 'wudu-head',
    titleAr: 'مسح الرأس',
    titleEn: 'Wipe Head',
    repeatAr: 'مرة واحدة',
    descAr: 'أبلّل يديّ بالماء ثم أمسح بهما رأسي من الأمام إلى الخلف ثم أعود للأمام.',
    tipAr: 'مسح لطيف مرة واحدة يكفي.',
  },
  {
    stepNumber: 8,
    illustrationKey: 'wudu-ears',
    titleAr: 'مسح الأذنين',
    titleEn: 'Wipe Ears',
    repeatAr: 'مرة واحدة',
    descAr: 'أمسح داخل أذنيّ بإصبعي السبابة وخلفهما بالإبهام بنفس بلل الرأس.',
    tipAr: 'ننظف الأذنين برفق ونظام.',
  },
  {
    stepNumber: 9,
    illustrationKey: 'wudu-feet',
    titleAr: 'غسل الرجلين إلى الكعبين',
    titleEn: 'Wash Feet to Ankles',
    repeatAr: '٣ مرات لكل قدم',
    descAr: 'أغسل قدمي اليمنى مع الكعبين وبين الأصابع، ثم قدمي اليسرى مثلها.',
    tipAr: 'نُخلل بين أصابع القدم بالماء.',
  },
  {
    stepNumber: 10,
    illustrationKey: 'wudu-order',
    titleAr: 'الترتيب والموالاة',
    titleEn: 'Proper Sequence',
    repeatAr: 'دون انقطاع',
    descAr: 'أؤدي خطوات الوضوء بهذا الترتيب الصحيح متتابعة دون فاصل طويل.',
    tipAr: 'الترتيب من شروط صحة الوضوء.',
  },
  {
    stepNumber: 11,
    illustrationKey: 'wudu-dua',
    titleAr: 'الدعاء بعد الوضوء',
    titleEn: 'Dua After Wudu',
    repeatAr: 'مرة واحدة',
    descAr: 'أقول بعد الفراغ: «أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله، اللهم اجعلني من التوابين واجعلني من المتطهرين».',
    tipAr: 'بعده تُفتح لنا أبواب الجنة الثمانية ونستعد للصلاة!',
  },
];

export interface KidsAnimalCard {
  id: string;
  illustrationKey:
    | 'animal-hoopoe'
    | 'animal-bee'
    | 'animal-ant'
    | 'animal-camel'
    | 'animal-whale'
    | 'animal-elephant';
  nameAr: string;
  nameEn: string;
  quranRefAr: string;
  factAr: string;
  lessonAr: string;
}

export const KIDS_ANIMALS: KidsAnimalCard[] = [
  {
    id: 'hoopoe',
    illustrationKey: 'animal-hoopoe',
    nameAr: 'الهدهد',
    nameEn: 'The Hoopoe',
    quranRefAr: 'قصة نبي الله سليمان · سورة النمل',
    factAr: 'طائر ذكي ذو تاج جميل من الريش، حمل رسالة التوحيد والدعوة إلى الخير في عهد نبي الله سليمان عليه السلام.',
    lessonAr: 'نتعلم منه الحماس لنشر الخير وعبادة الله وحده.',
  },
  {
    id: 'bee',
    illustrationKey: 'animal-bee',
    nameAr: 'النحلة',
    nameEn: 'The Honeybee',
    quranRefAr: 'سورة النحل',
    factAr: 'أوحى الله إليها أن تصنع العسل الشهي من رحيق الأزهار وفيه شفاء للناس بإذن الله.',
    lessonAr: 'المسلم الصغير كالنحلة: نشيط، نافع، ولا يصنع إلا الطيب والنافع.',
  },
  {
    id: 'ant',
    illustrationKey: 'animal-ant',
    nameAr: 'النملة',
    nameEn: 'The Ant',
    quranRefAr: 'سورة النمل',
    factAr: 'حذرت أخواتها النملات ليحتمين في مساكنهن عند مرور جيش سليمان عليه السلام، فتبسم سليمان من قولها وشكر الله.',
    lessonAr: 'نتعلم منها التعاون، النظام، والحرص على سلامة الآخرين.',
  },
  {
    id: 'camel',
    illustrationKey: 'animal-camel',
    nameAr: 'الجمل (الإبل)',
    nameEn: 'The Camel',
    quranRefAr: 'سورة الغاشية: ١٧',
    factAr: 'دعانا الله للتأمل في خلقه العجيب؛ فهو يصبر على عطش الصحراء ويمشي برفق على الرمال الساخنة.',
    lessonAr: 'نتأمل قدرة الله في خلقه ونشكره على نعمه في الكون.',
  },
  {
    id: 'whale',
    illustrationKey: 'animal-whale',
    nameAr: 'الحوت',
    nameEn: 'The Whale',
    quranRefAr: 'قصة نبي الله يونس عليه السلام',
    factAr: 'التقم نبي الله يونس عليه السلام بأمر الله دون أن يؤذيه، وسمع الله تسبيح يونس في الظلمات فأنجاه.',
    lessonAr: 'عند أي ضيق ندعو الله دائماً: «لا إله إلا أنت سبحانك إني كنت من الظالمين».',
  },
  {
    id: 'elephant',
    illustrationKey: 'animal-elephant',
    nameAr: 'الفيل',
    nameEn: 'The Elephant',
    quranRefAr: 'سورة الفيل',
    factAr: 'برك الفيل في طريق الكعبة ولم يتقدم لهدم بيت الله الحرام، وحمى الله الكعبة المشرفة من كيد أبرهة.',
    lessonAr: 'الله يحفظ بيته الحرام ويحمي المؤمنين بقدرته العظيمة.',
  },
];

export interface KidsIllustratedStory {
  id: string;
  illustrationKey:
    | 'story-elephant'
    | 'story-yunus'
    | 'story-shepherd'
    | 'story-hoopoe';
  titleAr: string;
  badgeAr: string;
  summaryAr: string;
  scenesAr: string[];
  moralAr: string;
}

export const KIDS_STORIES: KidsIllustratedStory[] = [
  {
    id: 'kstory-elephant',
    illustrationKey: 'story-elephant',
    titleAr: 'أصحاب الفيل وحماية الكعبة',
    badgeAr: 'سورة الفيل',
    summaryAr: 'كيف حفظ الله الكعبة المشرفة في العام الذي وُلد فيه نبينا محمد ﷺ.',
    scenesAr: [
      'أراد ملك ظالم اسمه أبرهة أن يهدم الكعبة المشرفة، وجاء بجيش كبير ومعه فيل ضخم.',
      'عندما اقترب الفيل من مكة جلس على الأرض ورفض أن يمشي نحو الكعبة!',
      'فأرسل الله طيوراً صغيرة تحمل حجارة من سجيل، فحفظ الله بيته الحرام ولم يُصَب بسوء.',
    ],
    moralAr: 'بيت الله محمي بقدرة الله، والله ينصر الحق مهما كان المعتدي قوياً.',
  },
  {
    id: 'kstory-yunus',
    illustrationKey: 'story-yunus',
    titleAr: 'نبي الله يونس والحوت في البحر',
    badgeAr: 'أدعية الفرج',
    summaryAr: 'قصة الدعاء الجميل الذي أنجى نبي الله يونس من بطن الحوت.',
    scenesAr: [
      'ركب نبي الله يونس سفينة في البحر، فهاجت الأمواج واقترع الركاب فنزل يونس إلى الماء.',
      'أرسل الله حوتاً كبيراً ابتلع يونس بلطف دون أن يؤذيه، فسبّح يونس الله في ظلمة البحر.',
      'قال: «لا إله إلا أنت سبحانك إني كنت من الظالمين»، فاستجاب الله له وأخرجه سالماً على الشاطئ.',
    ],
    moralAr: 'الذكر والاستغفار يفتحان أبواب الفرج والنجاة في كل وقت.',
  },
  {
    id: 'kstory-shepherd',
    illustrationKey: 'story-shepherd',
    titleAr: 'الراعي الصغير والأمانة',
    badgeAr: 'الأخلاق الحميدة',
    summaryAr: 'قصة شاب صغير راقب الله في عمله فصار قدوة في الأمانة.',
    scenesAr: [
      'مرّ أمير المؤمنين عمر بن الخطاب رضي الله عنه براعٍ صغير يرعى الأغنام في الصحراء.',
      'أراد عمر أن يختبر أمانته فقال له: بعني شاة واحدة وقل لصاحبها أكلها الذئب!',
      'فقال الراعي بثقة وإيمان: وأين الله؟! فأُعجب عمر بأمانته وصدقه وأكرمه.',
    ],
    moralAr: 'الله يرانا في كل مكان؛ لذا نحافظ على الأمانة والصدق في السر والعلن.',
  },
  {
    id: 'kstory-hoopoe',
    illustrationKey: 'story-hoopoe',
    titleAr: 'الهدهد الذكي ورسالة الخير',
    badgeAr: 'قصص القرآن',
    summaryAr: 'رحلة الهدهد الذي حمل خبر قوم لا يعبدون الله إلى نبي الله سليمان.',
    scenesAr: [
      'تفقّد نبي الله سليمان عليه السلام الطيور فلم يجد الهدهد في مكانه.',
      'عاد الهدهد بخبر عظيم عن مملكة سبأ التي تسجد للشمس من دون الله!',
      'أرسل سليمان رسالة حكيمة يدعوهم فيها للإيمان بالله، فأسلمت الملكة وقومها.',
    ],
    moralAr: 'نستعمل ذكاءنا وعلمنا دائماً في الدعوة إلى الخير والهداية.',
  },
];
