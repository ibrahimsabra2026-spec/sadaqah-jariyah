export interface HijriDateParts {
  day: number;
  month: number; // 1..12
  year: number;
  monthNameAr: string;
  monthNameEn: string;
  weekdayAr: string;
  weekdayEn: string;
}

export interface IslamicOccasion {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  hijriMonth: number;
  hijriDay: number;
  daysRemaining: number;
  targetGregorianDate: Date;
  hijriLabelAr: string;
  hijriLabelEn: string;
}

export const HIJRI_MONTHS_AR = [
  'محرم',
  'صفر',
  'ربيع الأول',
  'ربيع الآخر',
  'جمادى الأولى',
  'جمادى الآخرة',
  'رجب',
  'شعبان',
  'رمضان',
  'شوال',
  'ذو القعدة',
  'ذو الحجة',
];

export const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  'Shaban',
  'Ramadan',
  'Shawwal',
  'Dhul-Qadah',
  'Dhul-Hijjah',
];

const WEEKDAYS_AR = [
  'الأحد',
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
];

const WEEKDAYS_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function algorithmicHijriFromGregorian(date: Date): {
  day: number;
  month: number;
  year: number;
} {
  let d = date.getDate();
  let m = date.getMonth() + 1;
  let y = date.getFullYear();

  if (m < 3) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    d +
    b -
    1524;

  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
    Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 =
    l2 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;

  const month = Math.floor((24 * l3) / 709);
  const day = l3 - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return {day, month, year};
}

let cachedFormatter: Intl.DateTimeFormat | null | undefined = undefined;

function getUmAlQuraFormatter(): Intl.DateTimeFormat | null {
  if (cachedFormatter !== undefined) return cachedFormatter;
  try {
    const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
    const resolved = fmt.resolvedOptions().calendar;
    if (resolved && resolved.includes('islamic')) {
      cachedFormatter = fmt;
      return fmt;
    }
  } catch {
    // Fallback below
  }
  try {
    const fmtCivil = new Intl.DateTimeFormat('en-u-ca-islamic-civil', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
    const resolved = fmtCivil.resolvedOptions().calendar;
    if (resolved && resolved.includes('islamic')) {
      cachedFormatter = fmtCivil;
      return fmtCivil;
    }
  } catch {
    // Fallback below
  }
  cachedFormatter = null;
  return null;
}

export function getHijriDateParts(
  baseDate: Date,
  dayOffset = 0
): HijriDateParts {
  // Apply sighting offset to the Hijri lookup date while keeping weekday of actual baseDate
  const adjusted = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate() + dayOffset,
    12,
    0,
    0
  );

  let day = 1;
  let month = 1;
  let year = 1448;

  const fmt = getUmAlQuraFormatter();
  if (fmt) {
    const parts = fmt.formatToParts(adjusted);
    const dayStr = parts.find((p) => p.type === 'day')?.value;
    const monthStr = parts.find((p) => p.type === 'month')?.value;
    const yearStr = parts.find((p) => p.type === 'year')?.value;
    const parsedDay = Number(dayStr);
    const parsedMonth = Number(monthStr);
    const parsedYear = Number(yearStr);
    if (parsedDay && parsedMonth && parsedYear) {
      day = parsedDay;
      month = parsedMonth;
      year = parsedYear;
    } else {
      const alg = algorithmicHijriFromGregorian(adjusted);
      day = alg.day;
      month = alg.month;
      year = alg.year;
    }
  } else {
    const alg = algorithmicHijriFromGregorian(adjusted);
    day = alg.day;
    month = alg.month;
    year = alg.year;
  }

  const weekdayIdx = baseDate.getDay();

  return {
    day,
    month,
    year,
    monthNameAr: HIJRI_MONTHS_AR[month - 1] ?? '',
    monthNameEn: HIJRI_MONTHS_EN[month - 1] ?? '',
    weekdayAr: WEEKDAYS_AR[weekdayIdx],
    weekdayEn: WEEKDAYS_EN[weekdayIdx],
  };
}

const OCCASION_DEFS = [
  {
    id: 'ramadan',
    titleAr: 'رمضان المبارك',
    titleEn: 'Ramadan Begins',
    subtitleAr: 'بداية شهر الصيام والقرآن',
    subtitleEn: 'First day of the blessed month of fasting',
    hijriMonth: 9,
    hijriDay: 1,
  },
  {
    id: 'eid-fitr',
    titleAr: 'عيد الفطر المبارك',
    titleEn: 'Eid al-Fitr',
    subtitleAr: 'أول أيام عيد الفطر السعيد',
    subtitleEn: 'Celebration marking the completion of Ramadan',
    hijriMonth: 10,
    hijriDay: 1,
  },
  {
    id: 'arafah',
    titleAr: 'يوم عرفة',
    titleEn: 'Day of Arafah',
    subtitleAr: 'الوقوف بعرفة وصيام التطوع لغير الحاج',
    subtitleEn: '9th of Dhul-Hijjah — pinnacle day of Hajj',
    hijriMonth: 12,
    hijriDay: 9,
  },
  {
    id: 'eid-adha',
    titleAr: 'عيد الأضحى المبارك',
    titleEn: 'Eid al-Adha',
    subtitleAr: 'يوم النحر وأول أيام عيد الأضحى',
    subtitleEn: '10th of Dhul-Hijjah — Festival of Sacrifice',
    hijriMonth: 12,
    hijriDay: 10,
  },
  {
    id: 'hijri-new-year',
    titleAr: 'رأس السنة الهجرية',
    titleEn: 'Islamic New Year',
    subtitleAr: 'غرة شهر الله المحرم وبداية عام هجري جديد',
    subtitleEn: '1st of Muharram — start of the Hijri year',
    hijriMonth: 1,
    hijriDay: 1,
  },
  {
    id: 'ashura',
    titleAr: 'يوم عاشوراء',
    titleEn: 'Day of Ashura',
    subtitleAr: 'العاشر من محرم — يوم نجاة موسى عليه السلام',
    subtitleEn: '10th of Muharram — recommended day of fasting',
    hijriMonth: 1,
    hijriDay: 10,
  },
  {
    id: 'mawlid',
    titleAr: 'المولد النبوي الشريف',
    titleEn: 'Prophetic Milestone (12 Rabi al-Awwal)',
    subtitleAr: 'ذكرى تاريخية في السيرة النبوية (١٢ ربيع الأول)',
    subtitleEn: 'Historical milestone in Prophetic biography',
    hijriMonth: 3,
    hijriDay: 12,
  },
] as const;

export function getUpcomingIslamicOccasions(
  today: Date,
  dayOffset = 0
): IslamicOccasion[] {
  const start = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
    12,
    0,
    0
  );

  // Build map for quick lookup over the next 370 days
  const results: IslamicOccasion[] = OCCASION_DEFS.map((def) => {
    let foundDays = 360;
    let foundDate = new Date(start);
    let foundYear = getHijriDateParts(start, dayOffset).year;

    for (let d = 0; d <= 370; d++) {
      const candidate = new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate() + d,
        12,
        0,
        0
      );
      const parts = getHijriDateParts(candidate, dayOffset);
      if (parts.month === def.hijriMonth && parts.day === def.hijriDay) {
        foundDays = d;
        foundDate = candidate;
        foundYear = parts.year;
        break;
      }
    }

    return {
      id: def.id,
      titleAr: def.titleAr,
      titleEn: def.titleEn,
      subtitleAr: def.subtitleAr,
      subtitleEn: def.subtitleEn,
      hijriMonth: def.hijriMonth,
      hijriDay: def.hijriDay,
      daysRemaining: foundDays,
      targetGregorianDate: foundDate,
      hijriLabelAr: `${def.hijriDay} ${HIJRI_MONTHS_AR[def.hijriMonth - 1]} ${foundYear} هـ`,
      hijriLabelEn: `${def.hijriDay} ${HIJRI_MONTHS_EN[def.hijriMonth - 1]} ${foundYear} AH`,
    };
  });

  return results.sort((a, b) => a.daysRemaining - b.daysRemaining);
}

export const SACRED_HIJRI_MONTHS = [1, 7, 11, 12] as const;

export interface SacredMonthMeta {
  monthNumber: number;
  nameAr: string;
  nameEn: string;
  noteAr: string;
  noteEn: string;
}

export const SACRED_MONTHS_LIST: SacredMonthMeta[] = [
  {
    monthNumber: 11,
    nameAr: 'ذو القعدة',
    nameEn: 'Dhul-Qadah',
    noteAr: 'أول الأشهر الحرم المتتالية، سُمي بذلك لقعود الناس فيه عن القتال.',
    noteEn: 'First of the three consecutive sacred months; fighting was halted.',
  },
  {
    monthNumber: 12,
    nameAr: 'ذو الحجة',
    nameEn: 'Dhul-Hijjah',
    noteAr: 'شهر الحج الأكبر وفيه أفضل أيام الدنيا: العشر الأوائل ويوم عرفة.',
    noteEn: 'Month of Hajj containing the best 10 days of the year and Arafah.',
  },
  {
    monthNumber: 1,
    nameAr: 'محرم',
    nameEn: 'Muharram',
    noteAr: 'شهر الله المحرم وأفضل الصيام بعد رمضان، وفيه يوم عاشوراء.',
    noteEn: 'The Sacred Month of Allah; best fasting after Ramadan and Ashura.',
  },
  {
    monthNumber: 7,
    nameAr: 'رجب',
    nameEn: 'Rajab',
    noteAr: 'الشهر الحرام الفرد الذي يسبق شعبان ورمضان، يُعظّم فيه العمل الصالح.',
    noteEn: 'The solitary sacred month preceding Shaban and Ramadan.',
  },
];

export function isSacredHijriMonth(hijriMonth: number): boolean {
  return (SACRED_HIJRI_MONTHS as readonly number[]).includes(hijriMonth);
}

export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export interface SeasonMeta {
  id: SeasonId;
  nameAr: string;
  nameEn: string;
  rangeAr: string;
  rangeEn: string;
  reflectionAr: string;
  reflectionEn: string;
}

export const ALL_SEASONS: SeasonMeta[] = [
  {
    id: 'spring',
    nameAr: 'الربيع',
    nameEn: 'Spring',
    rangeAr: '٢١ مارس – ٢٠ يونيو',
    rangeEn: 'Mar 21 – Jun 20',
    reflectionAr:
      'تتجدد فيه الأرض بالنبات والأزهار؛ آية من آيات الله الدالة على البعث والحياة.',
    reflectionEn:
      'Renewal of earth and blossoms—a Quranic sign reflecting resurrection and mercy.',
  },
  {
    id: 'summer',
    nameAr: 'الصيف',
    nameEn: 'Summer',
    rangeAr: '٢١ يونيو – ٢٢ سبتمبر',
    rangeEn: 'Jun 21 – Sep 22',
    reflectionAr:
      'أيامه طويلة حارة؛ وفي الصدقة وسقيا الماء والصيام فيها أجر مضاعف.',
    reflectionEn:
      'Long warm days—giving cool water, charity, and fasting carry great reward.',
  },
  {
    id: 'autumn',
    nameAr: 'الخريف',
    nameEn: 'Autumn',
    rangeAr: '٢٣ سبتمبر – ٢٠ ديسمبر',
    rangeEn: 'Sep 23 – Dec 20',
    reflectionAr:
      'يعتدل فيه الهواء وتتساقط الأوراق تذكيراً بتعاقب الأيام واغتنام الأعمار.',
    reflectionEn:
      'Gentle winds and falling leaves remind believers of passing time and reflection.',
  },
  {
    id: 'winter',
    nameAr: 'الشتاء',
    nameEn: 'Winter',
    rangeAr: '٢١ ديسمبر – ٢٠ مارس',
    rangeEn: 'Dec 21 – Mar 20',
    reflectionAr:
      '«الشتاء ربيع المؤمن: قصر نهاره فصامه، وطال ليله فقامه» — غنيمة العابدين.',
    reflectionEn:
      'Winter is the believer’s spring: short days for fasting and long nights for prayer.',
  },
];

export function getAstronomicalSeason(date: Date): SeasonMeta {
  const m = date.getMonth() + 1; // 1..12
  const d = date.getDate();
  const mmdd = m * 100 + d;

  if (mmdd >= 321 && mmdd <= 620) return ALL_SEASONS[0]; // Spring
  if (mmdd >= 621 && mmdd <= 922) return ALL_SEASONS[1]; // Summer
  if (mmdd >= 923 && mmdd <= 1220) return ALL_SEASONS[2]; // Autumn
  return ALL_SEASONS[3]; // Winter
}

export interface CalendarDayCell {
  date: Date;
  gregorianDay: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  hijri: HijriDateParts;
  isSacredMonth: boolean;
  occasionTitleAr?: string;
  occasionTitleEn?: string;
}

export function getGregorianMonthCalendar(
  year: number,
  monthIndex: number, // 0..11
  hijriOffset = 0
): {
  cells: CalendarDayCell[];
  hijriSpanAr: string;
  hijriSpanEn: string;
} {
  const today = new Date();
  const firstOfMonth = new Date(year, monthIndex, 1, 12, 0, 0);
  const daysInMonth = new Date(year, monthIndex + 1, 0, 12, 0, 0).getDate();

  // Start week on Saturday (6 -> 0, 0 -> 1, ..., 5 -> 6) so Arabic calendar feels native
  const startOffset = (firstOfMonth.getDay() + 1) % 7;
  const totalSlots = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const occasionMap = new Map<string, {ar: string; en: string}>();
  for (const def of OCCASION_DEFS) {
    occasionMap.set(`${def.hijriMonth}-${def.hijriDay}`, {
      ar: def.titleAr,
      en: def.titleEn,
    });
  }

  const cells: CalendarDayCell[] = [];
  for (let idx = 0; idx < totalSlots; idx++) {
    const dayNum = idx - startOffset + 1;
    const cellDate = new Date(year, monthIndex, dayNum, 12, 0, 0);
    const hijri = getHijriDateParts(cellDate, hijriOffset);
    const occ = occasionMap.get(`${hijri.month}-${hijri.day}`);
    const isSameToday =
      cellDate.getFullYear() === today.getFullYear() &&
      cellDate.getMonth() === today.getMonth() &&
      cellDate.getDate() === today.getDate();

    cells.push({
      date: cellDate,
      gregorianDay: cellDate.getDate(),
      isCurrentMonth: cellDate.getMonth() === monthIndex,
      isToday: isSameToday,
      hijri,
      isSacredMonth: isSacredHijriMonth(hijri.month),
      occasionTitleAr: occ?.ar,
      occasionTitleEn: occ?.en,
    });
  }

  const currentMonthCells = cells.filter((c) => c.isCurrentMonth);
  const firstH = currentMonthCells[0]?.hijri;
  const lastH = currentMonthCells[currentMonthCells.length - 1]?.hijri;

  let hijriSpanAr = '';
  let hijriSpanEn = '';
  if (firstH && lastH) {
    if (firstH.month === lastH.month && firstH.year === lastH.year) {
      hijriSpanAr = `${firstH.monthNameAr} ${firstH.year} هـ`;
      hijriSpanEn = `${firstH.monthNameEn} ${firstH.year} AH`;
    } else if (firstH.year === lastH.year) {
      hijriSpanAr = `${firstH.monthNameAr} – ${lastH.monthNameAr} ${firstH.year} هـ`;
      hijriSpanEn = `${firstH.monthNameEn} – ${lastH.monthNameEn} ${firstH.year} AH`;
    } else {
      hijriSpanAr = `${firstH.monthNameAr} ${firstH.year} – ${lastH.monthNameAr} ${lastH.year} هـ`;
      hijriSpanEn = `${firstH.monthNameEn} ${firstH.year} – ${lastH.monthNameEn} ${lastH.year} AH`;
    }
  }

  return {cells, hijriSpanAr, hijriSpanEn};
}

