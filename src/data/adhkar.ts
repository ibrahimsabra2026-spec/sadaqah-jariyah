
export type AdhkarCategoryId = 'morning' | 'evening' | 'prayer' | 'sleep';

export interface DhikrItem {
  id: string;
  category: AdhkarCategoryId;
  arabic: string;
  transliteration: string;
  translation: string;
  benefitAr: string;
  benefitEn: string;
  sourceAr: string;
  sourceEn: string;
  targetCount: number;
}

export interface AdhkarCategory {
  id: AdhkarCategoryId;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
}

export interface TasbihPreset {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  defaultTarget: number;
}

export const ADHKAR_CATEGORIES: AdhkarCategory[] = [
  {
    id: 'morning',
    titleAr: 'أذكار الصباح',
    titleEn: 'Morning Adhkar',
    subtitleAr: 'من الفجر حتى الشروق',
    subtitleEn: 'From Fajr until sunrise',
  },
  {
    id: 'evening',
    titleAr: 'أذكار المساء',
    titleEn: 'Evening Adhkar',
    subtitleAr: 'من العصر حتى الغروب',
    subtitleEn: 'From Asr until sunset',
  },
  {
    id: 'prayer',
    titleAr: 'أذكار بعد الصلاة',
    titleEn: 'Post-Prayer',
    subtitleAr: 'عقب الصلوات المفروضة',
    subtitleEn: 'After obligatory prayers',
  },
  {
    id: 'sleep',
    titleAr: 'أذكار النوم',
    titleEn: 'Before Sleep',
    subtitleAr: 'سكينة وحفظ قبل المنام',
    subtitleEn: 'Peace & protection at night',
  },
];

export const ADHKAR_ITEMS: DhikrItem[] = [
  // Morning Adhkar
  {
    id: 'morning-kursi',
    category: 'morning',
    arabic:
      'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.',
    transliteration:
      'Allahu la ilaha illa Huwal-Hayyul-Qayyum...',
    translation:
      'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep...',
    benefitAr: 'من قالها حين يصبح أجير من الجن حتى يمسي.',
    benefitEn: 'Whoever recites it in the morning is protected until evening.',
    sourceAr: 'سورة البقرة ٢٥٥',
    sourceEn: 'Al-Baqarah 2:255',
    targetCount: 1,
  },
  {
    id: 'morning-sayyid',
    category: 'morning',
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    transliteration:
      'Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana abduka...',
    translation:
      'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant, and I abide to Your covenant as best I can...',
    benefitAr: 'سيد الاستغفار، من قالها موقنًا بها فمات من يومه دخل الجنة.',
    benefitEn: 'The master supplication for forgiveness, promising Paradise when said with conviction.',
    sourceAr: 'رواه البخاري',
    sourceEn: 'Sahih al-Bukhari',
    targetCount: 1,
  },
  {
    id: 'morning-asbahna',
    category: 'morning',
    arabic:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ.',
    transliteration:
      'Asbahna wa asbahal-mulku lillah, walhamdu lillah...',
    translation:
      'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone.',
    benefitAr: 'افتتاح اليوم بالتوكل وطلب خير اليوم وبركته.',
    benefitEn: 'Beginning the day with reliance upon Allah and seeking its good.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    targetCount: 1,
  },
  {
    id: 'morning-bismillah',
    category: 'morning',
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    transliteration:
      'Bismillahil-ladhi la yadurru ma’as-mihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami’ul-‘Alim.',
    translation:
      'In the Name of Allah, with Whose Name nothing can cause harm in the earth nor in the heavens, and He is the All-Hearing, the All-Knowing.',
    benefitAr: 'من قالها ثلاثًا لم يضره شيء في يومه.',
    benefitEn: 'Recited three times, nothing will harm the servant throughout the day.',
    sourceAr: 'رواه أبو داود والترمذي',
    sourceEn: 'Abu Dawud & At-Tirmidhi',
    targetCount: 3,
  },
  {
    id: 'morning-raditu',
    category: 'morning',
    arabic:
      'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.',
    transliteration:
      'Raditu billahi Rabban, wa bil-Islami dinan, wa bi-Muhammadin nabiyya.',
    translation:
      'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (peace be upon him) as my Prophet.',
    benefitAr: 'كان حقًا على الله أن يرضيه يوم القيامة.',
    benefitEn: 'Allah promises to please the one who recites this three times.',
    sourceAr: 'رواه أحمد وأبو داود',
    sourceEn: 'Ahmad & Abu Dawud',
    targetCount: 3,
  },
  {
    id: 'morning-hasbi',
    category: 'morning',
    arabic:
      'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.',
    transliteration:
      'Hasbiyallahu la ilaha illa Huwa, ‘alayhi tawakkaltu wa Huwa Rabbul-‘Arshil-‘Azim.',
    translation:
      'Allah is sufficient for me; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.',
    benefitAr: 'كفاه الله ما أهمه من أمر الدنيا والآخرة.',
    benefitEn: 'Allah suffices whoever recites it seven times from every worldly and spiritual worry.',
    sourceAr: 'سورة التوبة ١٢٩ · أبو داود',
    sourceEn: 'At-Tawbah 9:129 · Abu Dawud',
    targetCount: 7,
  },

  // Evening Adhkar
  {
    id: 'evening-amsayna',
    category: 'evening',
    arabic:
      'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا.',
    transliteration:
      'Amsayna wa amsal-mulku lillah, walhamdu lillah...',
    translation:
      'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah...',
    benefitAr: 'التماس خير الليلة واللجوء إلى الله عند المساء.',
    benefitEn: 'Entering the evening with gratitude and seeking protection for the night.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    targetCount: 1,
  },
  {
    id: 'evening-kalimat',
    category: 'evening',
    arabic:
      'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.',
    transliteration:
      'A’udhu bikalimatillahit-tammati min sharri ma khalaq.',
    translation:
      'I seek refuge in the perfect words of Allah from the evil of that which He has created.',
    benefitAr: 'حصن وحماية من كل أذى في المساء.',
    benefitEn: 'A shield and safeguard against all harm during the night.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    targetCount: 3,
  },
  {
    id: 'evening-ya-hayyu',
    category: 'evening',
    arabic:
      'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.',
    transliteration:
      'Ya Hayyu ya Qayyumu birahmatika astaghith, aslih li sha’ni kullahu...',
    translation:
      'O Ever-Living, O Sustainer, in Your mercy I seek relief; rectify all of my affairs and do not leave me to myself even for the blink of an eye.',
    benefitAr: 'تفويض الأمر كله إلى الله في إصلاح الشأن.',
    benefitEn: 'Entrusting all affairs to Allah with complete humility.',
    sourceAr: 'رواه النسائي والحاكم',
    sourceEn: 'An-Nasa’i & Al-Hakim',
    targetCount: 1,
  },
  {
    id: 'evening-bismillah',
    category: 'evening',
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    transliteration:
      'Bismillahil-ladhi la yadurru ma’as-mihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami’ul-‘Alim.',
    translation:
      'In the Name of Allah, with Whose Name nothing can cause harm in the earth nor in the heavens.',
    benefitAr: 'لم يضره شيء حتى يصبح.',
    benefitEn: 'Recited three times for protection until morning.',
    sourceAr: 'رواه أبو داود والترمذي',
    sourceEn: 'Abu Dawud & At-Tirmidhi',
    targetCount: 3,
  },
  {
    id: 'evening-salawat',
    category: 'evening',
    arabic:
      'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.',
    transliteration: 'Allahumma salli wa sallim ‘ala nabiyyina Muhammad.',
    translation:
      'O Allah, send Your prayers and peace upon our Prophet Muhammad.',
    benefitAr: 'من صلى علي حين يصبح وحين يمسي أدركته شفاعتي يوم القيامة.',
    benefitEn: 'Recited ten times morning and evening to attain intercession.',
    sourceAr: 'رواه الطبراني',
    sourceEn: 'At-Tabarani',
    targetCount: 10,
  },
  
  // Post-Prayer Adhkar
  {
    id: 'prayer-istighfar',
    category: 'prayer',
    arabic:
      'أَسْتَغْفِرُ اللَّهَ (ثلاثًا)، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.',
    transliteration:
      'Astaghfirullah (3x). Allahumma Antas-Salam wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram.',
    translation:
      'I seek the forgiveness of Allah. O Allah, You are Peace and from You comes peace. Blessed are You, O Owner of Majesty and Honor.',
    benefitAr: 'الذكر الوارد مباشرة بعد التسليم من الصلاة المكتوبة.',
    benefitEn: 'The Sunnah remembrance immediately after concluding the prayer.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    targetCount: 3,
  },
  {
    id: 'prayer-tasbih-33',
    category: 'prayer',
    arabic: 'سُبْحَانَ اللَّهِ.',
    transliteration: 'SubhanAllah.',
    translation: 'Glory be to Allah.',
    benefitAr: 'الجزء الأول من تسبيح دبر كل صلاة.',
    benefitEn: 'First third of the post-prayer glorification.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    targetCount: 33,
  },
  {
    id: 'prayer-tahmid-33',
    category: 'prayer',
    arabic: 'الْحَمْدُ لِلَّهِ.',
    transliteration: 'Alhamdulillah.',
    translation: 'All praise belongs to Allah.',
    benefitAr: 'الجزء الثاني من تسبيح دبر كل صلاة.',
    benefitEn: 'Second third of the post-prayer praise.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    targetCount: 33,
  },
  {
    id: 'prayer-takbir-33',
    category: 'prayer',
    arabic: 'اللَّهُ أَكْبَرُ.',
    transliteration: 'Allahu Akbar.',
    translation: 'Allah is the Greatest.',
    benefitAr: 'إتمام المائة بقول لا إله إلا الله وحده لا شريك له.',
    benefitEn: 'Completing 99 followed by Tahlil to reach 100.',
    sourceAr: 'رواه مسلم',
    sourceEn: 'Sahih Muslim',
    targetCount: 33,
  },

  // Before Sleep Adhkar
  {
    id: 'sleep-bismika',
    category: 'sleep',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.',
    transliteration: 'Bismika Allahumma amutu wa ahya.',
    translation: 'In Your Name, O Allah, I die and I live.',
    benefitAr: 'الذكر المختصر عند الاضطجاع للنوم.',
    benefitEn: 'Recited when lying down to rest.',
    sourceAr: 'رواه البخاري',
    sourceEn: 'Sahih al-Bukhari',
    targetCount: 1,
  },
  {
    id: 'sleep-aslamtu',
    category: 'sleep',
    arabic:
      'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ.',
    transliteration:
      'Allahumma aslamtu nafsi ilayk, wa fawwadtu amri ilayk...',
    translation:
      'O Allah, I have submitted my soul to You, entrusted my affairs to You, turned my face to You, and relied upon You in hope and awe.',
    benefitAr: 'فإن مت في ليلتك مت على الفطرة.',
    benefitEn: 'A comprehensive supplication of surrender and serenity before sleep.',
    sourceAr: 'متفق عليه',
    sourceEn: 'Al-Bukhari & Muslim',
    targetCount: 1,
  },
  {
    id: 'sleep-qini',
    category: 'sleep',
    arabic:
      'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.',
    transliteration: 'Allahumma qini ‘adhabaka yawma tab’athu ‘ibadak.',
    translation:
      'O Allah, protect me from Your punishment on the Day You resurrect Your servants.',
    benefitAr: 'كان النبي ﷺ يضع يده اليمنى تحت خده ويقولها ثلاثًا.',
    benefitEn: 'Recited three times while resting the right cheek on the right hand.',
    sourceAr: 'رواه أبو داود والترمذي',
    sourceEn: 'Abu Dawud & At-Tirmidhi',
    targetCount: 3,
  },
];

export const TASBIH_PRESETS: TasbihPreset[] = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    translation: 'Glory be to Allah',
    defaultTarget: 33,
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: 'All praise is due to Allah',
    defaultTarget: 33,
  },
  {
    id: 'allahuakbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: 'Allah is the Greatest',
    defaultTarget: 33,
  },
  {
    id: 'la-ilaha',
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    transliteration: 'La ilaha illAllah',
    translation: 'There is no deity except Allah',
    defaultTarget: 100,
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    translation: 'I seek Allah’s forgiveness',
    defaultTarget: 100,
  },
  {
    id: 'salawat',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
    transliteration: 'Allahumma salli ‘ala Muhammad',
    translation: 'Peace & blessings upon Prophet Muhammad',
    defaultTarget: 10,
  },
];
