export const TOTAL_MUSHAF_PAGES = 604;

// Exact starting Madani Mushaf page (1..604) for each Surah (index 0 = Al-Fatihah, index 113 = An-Nas)
export const SURAH_START_PAGES: readonly number[] = [
  1, 2, 50, 77, 106, 128, 151, 177, 187, 208, 221, 235, 249, 255, 262, 267, 282,
  293, 305, 312, 322, 332, 342, 350, 359, 367, 377, 385, 396, 404, 411, 415, 418,
  428, 434, 440, 446, 453, 458, 467, 477, 483, 489, 496, 499, 502, 507, 511, 515,
  518, 520, 523, 526, 528, 531, 534, 537, 542, 545, 549, 551, 553, 554, 556, 558,
  560, 562, 564, 566, 568, 570, 572, 574, 575, 577, 578, 580, 582, 583, 585, 586,
  587, 587, 589, 590, 591, 591, 592, 593, 594, 595, 595, 596, 596, 597, 597, 598,
  598, 599, 599, 600, 600, 601, 601, 601, 602, 602, 602, 603, 603, 603, 604, 604,
  604,
];

// Exact starting Madani Mushaf page (1..604) for each Juz (1..30)
export const JUZ_START_PAGES: readonly number[] = [
  1, 22, 42, 62, 82, 102, 121, 142, 162, 182, 201, 222, 242, 262, 282, 302, 322,
  342, 362, 382, 402, 422, 442, 462, 482, 502, 522, 542, 562, 582,
];

export function getSurahStartPage(surahNumber: number): number {
  const idx = Math.max(0, Math.min(113, surahNumber - 1));
  return SURAH_START_PAGES[idx] ?? 1;
}

export function getJuzStartPage(juzNumber: number): number {
  const idx = Math.max(0, Math.min(29, juzNumber - 1));
  return JUZ_START_PAGES[idx] ?? 1;
}

export const JUZ_NAMES_AR: readonly string[] = [
  'الجزء الأول',
  'الجزء الثاني',
  'الجزء الثالث',
  'الجزء الرابع',
  'الجزء الخامس',
  'الجزء السادس',
  'الجزء السابع',
  'الجزء الثامن',
  'الجزء التاسع',
  'الجزء العاشر',
  'الجزء الحادي عشر',
  'الجزء الثاني عشر',
  'الجزء الثالث عشر',
  'الجزء الرابع عشر',
  'الجزء الخامس عشر',
  'الجزء السادس عشر',
  'الجزء السابع عشر',
  'الجزء الثامن عشر',
  'الجزء التاسع عشر',
  'الجزء العشرون',
  'الجزء الحادي والعشرون',
  'الجزء الثاني والعشرون',
  'الجزء الثالث والعشرون',
  'الجزء الرابع والعشرون',
  'الجزء الخامس والعشرون',
  'الجزء السادس والعشرون',
  'الجزء السابع والعشرون',
  'الجزء الثامن والعشرون',
  'الجزء التاسع والعشرون',
  'الجزء الثلاثون',
];

export interface DuaKhatmSection {
  titleAr: string;
  titleEn: string;
  paragraphsAr: string[];
  paragraphsEn: string[];
  noteAr: string;
  noteEn: string;
}

export const DUA_KHATM_QURAN: DuaKhatmSection = {
  titleAr: 'دعاء ختم القرآن الكريم',
  titleEn: 'Supplication for Completing the Holy Quran',
  paragraphsAr: [
    'اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً، اللَّهُمَّ ذَكِّرْنِي مِنْهُ مَا نُسِّيتُ وَعَلِّمْنِي مِنْهُ مَا جَهِلْتُ، وَارْزُقْنِي تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ، وَاجْعَلْهُ لِي حُجَّةً يَا رَبَّ الْعَالَمِينَ.',
    'اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ.',
    'اللَّهُمَّ اجْعَلْ خَيْرَ عُمْرِي آخِرَهُ وَخَيْرَ عَمَلِي خَوَاتِمَهُ وَخَيْرَ أَيَّامِي يَوْمَ أَلْقَاكَ فِيهِ. اللَّهُمَّ إِنِّي أَسْأَلُكَ عِيشَةً هَنِيَّةً، وَمِيتَةً سَوِيَّةً، وَمَرَدًّا غَيْرَ مُخْزٍ وَلَا فَاضِحٍ.',
    'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَسْأَلَةِ وَخَيْرَ الدُّعَاءِ وَخَيْرَ النَّجَاحِ وَخَيْرَ الْعِلْمِ وَخَيْرَ الْعَمَلِ وَخَيْرَ الثَّوَابِ وَخَيْرَ الْحَيَاةِ وَخَيْرَ الْمَمَاتِ، وَثَبِّتْنِي وَثَقِّلْ مَوَازِينِي وَحَقِّقْ إِيمَانِي وَارْفَعْ دَرَجَتِي وَتَقَبَّلْ صَلَاتِي وَاغْفِرْ خَطِيئَاتِي، وَأَسْأَلُكَ الْعُلَا مِنَ الْجَنَّةِ.',
    'اللَّهُمَّ تَقَبَّلْ مِنَّا خَتْمَ كِتَابِكَ الْعَزِيزِ، وَاجْعَلْهُ شَافِعًا لَنَا وَلِوَالِدِينَا وَلِمَنْ لَهُ حَقٌّ عَلَيْنَا، وَاجْعَلْهُ صَدَقَةً جَارِيَةً يَنْفَعُ اللَّهُ بِهَا، وَصَلِّ اللَّهُمَّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.',
  ],
  paragraphsEn: [
    'O Allah, have mercy on me through the Quran and make it for me a guide, light, guidance, and mercy. O Allah, remind me of what I have forgotten from it, teach me what I am ignorant of, grant me its recitation during the hours of the night and the ends of the day, and make it a proof for me, O Lord of all the worlds.',
    'O Allah, set right for me my religion which is the safeguard of my affairs, set right for me my worldly life wherein is my livelihood, set right for me my Hereafter to which is my return, make life an increase for me in every good, and make death a relief for me from every evil.',
    'O Allah, make the best of my life its end, the best of my deeds their conclusion, and the best of my days the Day I meet You. O Allah, accept from us the completion of Your Noble Book and make it an intercessor for us, our parents, and all Muslims.',
  ],
  noteAr:
    'يُستحب الدعاء عند ختم القرآن الكريم بما تيسر من جوامع الدعاء، ومن ثبت عنه صلى الله عليه وسلم الدعاء الجامع الوارد في الأثر والسنة.',
  noteEn:
    'Supplicating upon completing the recitation of the Holy Quran is a blessed practice of the early generations (Salaf).',
};
