import {playCalmReminderChime} from '../utils/sound';

export type MuezzinCountry = 'saudi' | 'egypt';

export interface MuezzinVoice {
  id: string;
  country: MuezzinCountry;
  nameAr: string;
  nameEn: string;
  mosqueAr: string;
  mosqueEn: string;
  audioUrl: string;
}

export const MUEZZIN_VOICES: MuezzinVoice[] = [
  // Saudi Muezzins
  {
    id: 'makkah-ali-mulla',
    country: 'saudi',
    nameAr: 'الشيخ علي أحمد ملا',
    nameEn: 'Sheikh Ali Ahmed Mulla',
    mosqueAr: 'أذان الحرم المكي',
    mosqueEn: 'Al-Haram Al-Makki',
    audioUrl: 'https://www.islamcan.com/audio/adhan/azan1.mp3',
  },
  {
    id: 'makkah-issam-bukhari',
    country: 'saudi',
    nameAr: 'الشيخ عصام بخاري',
    nameEn: 'Sheikh Issam Bukhari',
    mosqueAr: 'أذان الحرم المكي',
    mosqueEn: 'Al-Haram Al-Makki',
    audioUrl:
      'https://archive.org/download/adhan.notifications/Nasser_al_Qatami_Adhan.mp3',
  },
  {
    id: 'madinah-nabawi',
    country: 'saudi',
    nameAr: 'أذان المسجد النبوي',
    nameEn: 'Al-Masjid an-Nabawi',
    mosqueAr: 'المدينة المنورة',
    mosqueEn: 'Madinah Al-Munawwarah',
    audioUrl: 'https://www.islamcan.com/audio/adhan/azan2.mp3',
  },

  // Egyptian Muezzins
  {
    id: 'egypt-refaat',
    country: 'egypt',
    nameAr: 'الشيخ محمد رفعت',
    nameEn: 'Sheikh Muhammad Refaat',
    mosqueAr: 'أذان مصر التراثي',
    mosqueEn: 'Classic Egyptian Adhan',
    audioUrl: 'https://www.islamcan.com/audio/adhan/azan3.mp3',
  },
  {
    id: 'egypt-abdulbasit',
    country: 'egypt',
    nameAr: 'الشيخ عبد الباسط عبد الصمد',
    nameEn: 'Sheikh Abdul Basit Abdul Samad',
    mosqueAr: 'إذاعة القرآن الكريم · مصر',
    mosqueEn: 'Egyptian Radio Style',
    audioUrl: 'https://www.islamcan.com/audio/adhan/azan4.mp3',
  },
  {
    id: 'egypt-naqshabandi',
    country: 'egypt',
    nameAr: 'الشيخ سيد النقشبندي',
    nameEn: 'Sheikh Sayed Al-Naqshabandi',
    mosqueAr: 'المدرسة المصرية الأصيلة',
    mosqueEn: 'Authentic Egyptian School',
    audioUrl: 'https://www.islamcan.com/audio/adhan/azan5.mp3',
  },
];

let activeAdhanAudio: HTMLAudioElement | null = null;

export function stopAdhanAudio() {
  if (activeAdhanAudio) {
    activeAdhanAudio.pause();
    activeAdhanAudio.removeAttribute('src');
    activeAdhanAudio = null;
  }
}

export function playMuezzinAdhan(
  muezzinId: string,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onFallbackUsed?: () => void;
  }
) {
  stopAdhanAudio();
  const voice =
    MUEZZIN_VOICES.find((v) => v.id === muezzinId) ?? MUEZZIN_VOICES[0];

  try {
    const audio = new Audio(voice.audioUrl);
    activeAdhanAudio = audio;
    audio.onplay = () => callbacks?.onStart?.();
    audio.onended = () => {
      activeAdhanAudio = null;
      callbacks?.onEnd?.();
    };
    audio.onerror = () => {
      activeAdhanAudio = null;
      playCalmReminderChime();
      callbacks?.onFallbackUsed?.();
      callbacks?.onEnd?.();
    };

    callbacks?.onStart?.();
    audio.play().catch(() => {
      activeAdhanAudio = null;
      playCalmReminderChime();
      callbacks?.onFallbackUsed?.();
      callbacks?.onEnd?.();
    });
  } catch {
    playCalmReminderChime();
    callbacks?.onFallbackUsed?.();
    callbacks?.onEnd?.();
  }
}
