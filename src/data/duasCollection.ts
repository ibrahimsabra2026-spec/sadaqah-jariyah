export type DuaCategoryId =
  | 'sleep-wake'
  | 'distress-worry'
  | 'joy-rizq'
  | 'grief-healing'
  | 'daily-situations';

export interface DuaCategoryMeta {
  id: DuaCategoryId;
  titleAr: string;
  titleEn: string;
}

export interface DuaEntry {
  id: string;
  category: DuaCategoryId;
  titleAr: string;
  titleEn: string;
  arabic: string;
  translationEn: string;
  sourceAr: string;
  sourceEn: string;
}

export const DUA_CATEGORIES: DuaCategoryMeta[] = [
  {
    id: 'sleep-wake',
    titleAr: 'النوم والاستيقاظ',
    titleEn: 'Sleep & Waking Up',
  },
  {
    id: 'distress-worry',
    titleAr: 'الضيق والهم والكرب',
    titleEn: 'Distress & Worry',
  },
  {
    id: 'joy-rizq',
    titleAr: 'الفرح والشكر والرزق',
    titleEn: 'Joy, Gratitude & Provision',
  },
  {
    id: 'grief-healing',
    titleAr: 'الحزن والمصيبة والشفاء',
    titleEn: 'Grief, Calamity & Healing',
  },
  {
    id: 'daily-situations',
    titleAr: 'المنزل والمسجد والسفر والهداية',
    titleEn: 'Home, Mosque, Travel & Guidance',
  },
];

export const DUAS_COLLECTION: DuaEntry[] = [
  // 1. Sleep & Waking
  {
    id: 'dua-sleep-1',
    category: 'sleep-wake',
    titleAr: 'دعاء قبل النوم',
    titleEn: 'Before Going to Sleep',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.',
    translationEn: 'In Your name, O Allah, I die and I live.',
    sourceAr: 'صحيح البخاري',
    sourceEn: 'Sahih al-Bukhari',
  },
  {
    id: 'dua-sleep-2',
    category: 'sleep-wake',
    titleAr: 'تسليم النفس عند النوم',
    titleEn: 'Entrusting the Soul at Sleep',
    arabic:
      'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.',
    translationEn:
      'In Your name my Lord I lie down, and by You I rise. If You hold my soul, have mercy on it; if You return it, protect it as You protect Your righteous servants.',
    sourceAr: 'متفق عليه',
    sourceEn: 'Bukhari & Muslim',
  },
  {
    id: 'dua-sleep-3',
    category: 'sleep-wake',
    titleAr: 'دعاء الاستيقاظ من النوم',
    titleEn: 'Upon Waking Up',
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.',
    translationEn:
      'All praise is for Allah who gave us life after causing us to die, and to Him is the resurrection.',
    sourceAr: 'صحيح البخاري',
    sourceEn: 'Sahih al-Bukhari',
  },
  {
    id: 'dua-sleep-4',
    category: 'sleep-wake',
    titleAr: 'دعاء الفزع والقلق في النوم',
    titleEn: 'When Experiencing Fear in Sleep',
    arabic:
      'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ، وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ.',
    translationEn:
      'I seek refuge in the perfect words of Allah from His anger, His punishment, the evil of His servants, and the whisperings of devils.',
    sourceAr: 'سنن أبي داود والترمذي',
    sourceEn: 'Abu Dawud & At-Tirmidhi',
  },

  // 2. Distress, Worry & Kurb
  {
    id: 'dua-kurb-1',
    category: 'distress-worry',
    titleAr: 'دعاء الكرب العظيم',
    titleEn: 'Supplication in Severe Distress',
    arabic:
      'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ.',
    translationEn:
      'There is no deity worthy of worship except Allah, the All-Great, the Forbearing, Lord of the Mighty Throne and the heavens and earth.',
    sourceAr: 'متفق عليه',
    sourceEn: 'Bukhari & Muslim',
  },
  {
    id: 'dua-kurb-2',
    category: 'distress-worry',
    titleAr: 'دعاء نبي الله يونس في الضيق',
    titleEn: 'Prayer of Prophet Yunus in Distress',
    arabic: 'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ.',
    translationEn:
      'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    sourceAr: 'سورة الأنبياء: ٨٧',
    sourceEn: 'Quran 21:87',
  },
  {
    id: 'dua-kurb-3',
    category: 'distress-worry',
    titleAr: 'دعاء تفريج الهم والحزن',
    titleEn: 'Relief from Worry & Sadness',
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ.',
    translationEn:
      'O Allah, I seek refuge in You from worry and grief, helplessness and laziness, cowardice and miserliness, overwhelming debt and oppression.',
    sourceAr: 'صحيح البخاري',
    sourceEn: 'Sahih al-Bukhari',
  },
  {
    id: 'dua-kurb-4',
    category: 'distress-worry',
    titleAr: 'دعاء تيسير الأمور الصعبة',
    titleEn: 'Making Difficult Matters Easy',
    arabic:
      'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا.',
    translationEn:
      'O Allah, nothing is easy except what You make easy, and You make sorrow and hardship easy if You will.',
    sourceAr: 'صحيح ابن حبان',
    sourceEn: 'Sahih Ibn Hibban',
  },
  {
    id: 'dua-kurb-5',
    category: 'distress-worry',
    titleAr: 'التوكل وتفويض الأمر لله',
    titleEn: 'Reliance Upon Allah',
    arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ.',
    translationEn: 'Sufficient for us is Allah, and He is the best Disposer of affairs.',
    sourceAr: 'سورة آل عمران: ١٧٣',
    sourceEn: 'Quran 3:173',
  },

  // 3. Joy, Gratitude & Provision
  {
    id: 'dua-joy-1',
    category: 'joy-rizq',
    titleAr: 'الحمد عند الفرح والبشارة',
    titleEn: 'Praise Upon Glad Tidings',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ.',
    translationEn:
      'All praise is for Allah, by whose favor good deeds and blessings are completed.',
    sourceAr: 'سنن ابن ماجه',
    sourceEn: 'Sunan Ibn Majah',
  },
  {
    id: 'dua-joy-2',
    category: 'joy-rizq',
    titleAr: 'دعاء الإعانة على الشكر والعبادة',
    titleEn: 'Seeking Help in Gratitude & Worship',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ.',
    translationEn:
      'O Allah, help me to remember You, give thanks to You, and worship You in the best manner.',
    sourceAr: 'سنن أبي داود والنسائي',
    sourceEn: 'Abu Dawud & An-Nasai',
  },
  {
    id: 'dua-joy-3',
    category: 'joy-rizq',
    titleAr: 'دعاء طلب الرزق الحلال وسداد الدين',
    titleEn: 'Lawful Provision & Debt Relief',
    arabic:
      'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.',
    translationEn:
      'O Allah, suffice me with what You have made lawful away from what You have forbidden, and enrich me by Your bounty from needing anyone besides You.',
    sourceAr: 'سنن الترمذي',
    sourceEn: 'Jami at-Tirmidhi',
  },
  {
    id: 'dua-joy-4',
    category: 'joy-rizq',
    titleAr: 'دعاء طلب الخير والبركة',
    titleEn: 'Comprehensive Good in Both Worlds',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
    translationEn:
      'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    sourceAr: 'سورة البقرة: ٢٠١',
    sourceEn: 'Quran 2:201',
  },

  // 4. Grief, Calamity & Healing
  {
    id: 'dua-grief-1',
    category: 'grief-healing',
    titleAr: 'دعاء الصبر عند المصيبة',
    titleEn: 'At Times of Calamity or Loss',
    arabic:
      'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا.',
    translationEn:
      'To Allah we belong and to Him we return. O Allah, reward me in my affliction and replace it for me with something better.',
    sourceAr: 'صحيح مسلم',
    sourceEn: 'Sahih Muslim',
  },
  {
    id: 'dua-grief-2',
    category: 'grief-healing',
    titleAr: 'دعاء الشفاء للمريض',
    titleEn: 'Prayer for Healing the Sick',
    arabic:
      'أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، وَاشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.',
    translationEn:
      'Remove the harm, O Lord of mankind, and heal; You are the Healer. There is no healing except Your healing—a healing that leaves no illness.',
    sourceAr: 'متفق عليه',
    sourceEn: 'Bukhari & Muslim',
  },
  {
    id: 'dua-grief-3',
    category: 'grief-healing',
    titleAr: 'دعاء من أصابه وجع في جسده',
    titleEn: 'Placing Hand on Painful Spot',
    arabic:
      'بِسْمِ اللَّهِ (ثلاثاً)، أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (سبعاً).',
    translationEn:
      'In the name of Allah (3x). I seek refuge in Allah and His power from the evil of what I feel and fear (7x).',
    sourceAr: 'صحيح مسلم',
    sourceEn: 'Sahih Muslim',
  },
  {
    id: 'dua-grief-4',
    category: 'grief-healing',
    titleAr: 'دعاء للوالدين وأموات المسلمين',
    titleEn: 'Prayer for Parents & Departed Believers',
    arabic:
      'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ، وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا.',
    translationEn:
      'My Lord, forgive me, my parents, and the believers on the Day of Account, and have mercy on them as they raised me when I was small.',
    sourceAr: 'قرآني مأثور (إبراهيم ٤١ / الإسراء ٢٤)',
    sourceEn: 'Quran 14:41 & 17:24',
  },

  // 5. Home, Mosque, Travel, Fear of Allah & Guidance
  {
    id: 'dua-daily-1',
    category: 'daily-situations',
    titleAr: 'دعاء الخروج من المنزل',
    titleEn: 'Leaving Home',
    arabic:
      'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.',
    translationEn:
      'In the name of Allah, I place my trust in Allah; there is no power or strength except through Allah.',
    sourceAr: 'سنن أبي داود والترمذي',
    sourceEn: 'Abu Dawud & At-Tirmidhi',
  },
  {
    id: 'dua-daily-2',
    category: 'daily-situations',
    titleAr: 'دعاء دخول المسجد',
    titleEn: 'Entering the Mosque',
    arabic:
      'بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.',
    translationEn:
      'In the name of Allah, and blessings and peace upon the Messenger of Allah. O Allah, open for me the gates of Your mercy.',
    sourceAr: 'صحيح مسلم',
    sourceEn: 'Sahih Muslim',
  },
  {
    id: 'dua-daily-3',
    category: 'daily-situations',
    titleAr: 'دعاء السفر والركوب',
    titleEn: 'Upon Traveling',
    arabic:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ.',
    translationEn:
      'Glory to Him who subjected this to us, and surely to our Lord we shall return. O Allah, make this journey easy for us and shorten its distance.',
    sourceAr: 'صحيح مسلم',
    sourceEn: 'Sahih Muslim',
  },
  {
    id: 'dua-daily-4',
    category: 'daily-situations',
    titleAr: 'دعاء الهداية والتقوى والعفاف',
    titleEn: 'Seeking Guidance, Piety & Sufficiency',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى.',
    translationEn:
      'O Allah, I ask You for guidance, righteousness, chastity, and contentment.',
    sourceAr: 'صحيح مسلم',
    sourceEn: 'Sahih Muslim',
  },
  {
    id: 'dua-daily-5',
    category: 'daily-situations',
    titleAr: 'دعاء الثبات على الدين والخشية',
    titleEn: 'Steadfastness & Fear of Allah',
    arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ.',
    translationEn:
      'O Turner of hearts, keep my heart firm upon Your religion.',
    sourceAr: 'سنن الترمذي',
    sourceEn: 'Jami at-Tirmidhi',
  },
  {
    id: 'dua-daily-6',
    category: 'daily-situations',
    titleAr: 'سيد الاستغفار',
    titleEn: 'Master Supplication for Forgiveness',
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    translationEn:
      'O Allah, You are my Lord, none has the right to be worshiped but You. You created me and I am Your servant... Forgive me, for none forgives sins except You.',
    sourceAr: 'صحيح البخاري',
    sourceEn: 'Sahih al-Bukhari',
  },
];
