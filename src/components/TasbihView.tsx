import React, {useEffect, useRef, useState} from 'react';
import {
  ArrowRightLeft,
  Check,
  CircleDot,
  HeartHandshake,
  Layers,
  ListChecks,
  Plus,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {TASBIH_PRESETS, TasbihPreset} from '../data/adhkar';
import {AppLanguage, getUiCopy, isRtlLanguage} from '../data/i18n';
import {useLocalStorage} from '../hooks/useLocalStorage';
import {
  playSoftClick,
  speakArabicText,
  stopArabicSpeech,
  triggerHaptic,
} from '../utils/sound';

export type TasbihStyleMode = 'beads' | 'classic' | 'minimal' | 'sequence';

interface TasbihViewProps {
  lang: AppLanguage;
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  count: number;
  target: number; // 0 means unlimited
  cycles: number;
  lifetimeCount: number;
  selectedPresetId: string;
  customPhrases: TasbihPreset[];
  onIncrement: (
    completedCycle: boolean,
    autoAdvanceTo?: {preset: TasbihPreset; target: number}
  ) => void;
  onResetCounter: () => void;
  onSelectPreset: (preset: TasbihPreset, overrideTarget?: number) => void;
  onChangeTarget: (nextTarget: number) => void;
  onAddCustomPhrase: (arabicText: string) => void;
}

const TARGET_OPTIONS = [33, 99, 100, 0] as const;

type BeadThemeId = 'emerald' | 'oud' | 'amber';

const BEAD_THEMES: {
  id: BeadThemeId;
  labelAr: string;
  labelEn: string;
  highlight: string;
  mid: string;
  shadow: string;
}[] = [
  {
    id: 'emerald',
    labelAr: 'زمردي',
    labelEn: 'Emerald',
    highlight: '#7DD4B8',
    mid: '#1B5E4B',
    shadow: '#0E352A',
  },
  {
    id: 'oud',
    labelAr: 'خشب عود',
    labelEn: 'Oud Wood',
    highlight: '#B98E68',
    mid: '#6E472B',
    shadow: '#3A2212',
  },
  {
    id: 'amber',
    labelAr: 'كهرمان',
    labelEn: 'Amber',
    highlight: '#F0D084',
    mid: '#B8893A',
    shadow: '#6E4C17',
  },
];

const SEQUENCE_STEPS: {presetId: string; target: number}[] = [
  {presetId: 'subhanallah', target: 33},
  {presetId: 'alhamdulillah', target: 33},
  {presetId: 'allahuakbar', target: 33},
  {presetId: 'la-ilaha', target: 1},
];

const STYLE_MODES: {
  id: TasbihStyleMode;
  labelAr: string;
  labelEn: string;
  icon: typeof CircleDot;
}[] = [
  {id: 'beads', labelAr: 'السبحة الخرزية', labelEn: 'Beads', icon: CircleDot},
  {
    id: 'classic',
    labelAr: 'الإلكترونية الكلاسيكية',
    labelEn: 'Classic',
    icon: Layers,
  },
  {id: 'minimal', labelAr: 'العداد الهادئ', labelEn: 'Minimal', icon: Sparkles},
  {
    id: 'sequence',
    labelAr: 'الأوراد المتتابعة ٣٣×٣',
    labelEn: 'Sequence 33×3',
    icon: ListChecks,
  },
];

const TASBIH_ENCOURAGING_DUAS: {
  arabic: string;
  english: string;
}[] = [
  {
    arabic:
      'ما شاء الله! تقبّل الله تسبيحك، اللهم أعنّا على ذكرك وشكرك وحسن عبادتك، وبارك لنا في أوقاتنا.',
    english:
      'MashaAllah! May Allah accept your Tasbih, help us remember and thank Him, and bless your time.',
  },
  {
    arabic:
      'أحسنت وبارك الله فيك! اللهم اجعل ألسنتنا رطبة بذكرك، وقلوبنا مطمئنة بحبك، واغفر لنا ذنوبنا.',
    english:
      'Well done! May Allah keep our tongues moist with His remembrance, fill our hearts with peace, and forgive us.',
  },
  {
    arabic:
      'تقبّل الله طاعتك! اللهم اجعل هذا التسبيح نوراً في القلب، وسعةً في الرزق، ورفعةً في الدرجات.',
    english:
      'May Allah accept your devotion and make this Dhikr a light in your heart and elevation in rank.',
  },
  {
    arabic:
      'زادك الله ثباتاً ونوراً! اللهم اغفر لنا ولوالدينا واجعلنا من الذاكرين الله كثيراً والذاكرات.',
    english:
      'May Allah grant you steadfastness, forgive us and our parents, and count us among those who remember Him often.',
  },
];

export const TasbihView: React.FC<TasbihViewProps> = ({
  lang,
  hapticsEnabled,
  soundEnabled,
  count,
  target,
  cycles,
  lifetimeCount,
  selectedPresetId,
  customPhrases,
  onIncrement,
  onResetCounter,
  onSelectPreset,
  onChangeTarget,
  onAddCustomPhrase,
}) => {
  const [customInput, setCustomInput] = useState('');
  const [customTargetInput, setCustomTargetInput] = useState('');
  const [showCustomTarget, setShowCustomTarget] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [transitionNotice, setTransitionNotice] = useState<string | null>(null);
  const [encouragingDua, setEncouragingDua] = useState<{
    idx: number;
    arabic: string;
    english: string;
    completedPhrase: string;
    completedCount: number;
  } | null>(null);
  const [isDuaSpeaking, setIsDuaSpeaking] = useState(false);

  const [beadThemeId, setBeadThemeId] = useLocalStorage<BeadThemeId>(
    'sakina_tasbih_bead_theme',
    'emerald'
  );
  const [tasbihStyle, setTasbihStyle] = useLocalStorage<TasbihStyleMode>(
    'sakina_tasbih_style',
    'beads'
  );
  const [autoAdvanceEnabled, setAutoAdvanceEnabled] = useLocalStorage<boolean>(
    'sakina_tasbih_auto_advance',
    true
  );

  const pointerStartRef = useRef<{x: number; y: number} | null>(null);
  const swipeHandledRef = useRef(false);
  const duaIndexRef = useRef(0);

  const t = getUiCopy(lang);
  const isRtl = isRtlLanguage(lang);

  const allPresets = [...TASBIH_PRESETS, ...customPhrases];
  const activePreset =
    allPresets.find((p) => p.id === selectedPresetId) ?? allPresets[0];

  const activeBeadTheme =
    BEAD_THEMES.find((b) => b.id === beadThemeId) ?? BEAD_THEMES[0];

  useEffect(() => {
    return () => {
      stopArabicSpeech();
    };
  }, []);

  useEffect(() => {
    if (!transitionNotice) return undefined;
    const timer = window.setTimeout(() => setTransitionNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [transitionNotice]);

  const progressRatio =
    target > 0 ? Math.min((count % target) / target, 1) : 0;
  const displayRingRatio =
    target > 0 && count > 0 && count % target === 0 ? 1 : progressRatio;

  const ringRadius = 78;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const dashOffset = ringCircumference * (1 - displayRingRatio);

  const resolveNextAutoAdvance = (): {
    preset: TasbihPreset;
    target: number;
  } | null => {
    const shouldAdvance = autoAdvanceEnabled || tasbihStyle === 'sequence';
    if (!shouldAdvance || target <= 0) return null;

    if (tasbihStyle === 'sequence') {
      const seqIdx = SEQUENCE_STEPS.findIndex(
        (s) => s.presetId === activePreset.id
      );
      const nextStep =
        seqIdx === -1
          ? SEQUENCE_STEPS[0]
          : SEQUENCE_STEPS[(seqIdx + 1) % SEQUENCE_STEPS.length];
      const nextPreset =
        allPresets.find((p) => p.id === nextStep.presetId) ?? allPresets[0];
      return {preset: nextPreset, target: nextStep.target};
    }

    // Standard auto-advance after 33 / target through Tasbih sequence
    const coreSequenceIds = [
      'subhanallah',
      'alhamdulillah',
      'allahuakbar',
      'la-ilaha',
    ];
    const coreIdx = coreSequenceIds.indexOf(activePreset.id);
    if (coreIdx !== -1) {
      const nextId = coreSequenceIds[(coreIdx + 1) % coreSequenceIds.length];
      const nextPreset =
        allPresets.find((p) => p.id === nextId) ?? allPresets[0];
      const nextTarget =
        nextId === 'la-ilaha' && target === 33 ? 33 : nextPreset.defaultTarget;
      return {preset: nextPreset, target: nextTarget};
    }

    const idx = allPresets.findIndex((p) => p.id === activePreset.id);
    const nextPreset = allPresets[(idx + 1) % allPresets.length] ?? allPresets[0];
    return {preset: nextPreset, target: nextPreset.defaultTarget};
  };

  const speakEncouragingDua = (text: string) => {
    speakArabicText(text, {
      onStart: () => setIsDuaSpeaking(true),
      onEnd: () => setIsDuaSpeaking(false),
      onFallback: () => setIsDuaSpeaking(false),
    });
  };

  const performIncrement = () => {
    const next = count + 1;
    const completedCycle = target > 0 && next >= target;
    if (hapticsEnabled) triggerHaptic(completedCycle);
    if (soundEnabled) playSoftClick(completedCycle);

    if (completedCycle) {
      const idx = duaIndexRef.current % TASBIH_ENCOURAGING_DUAS.length;
      const selectedDua = TASBIH_ENCOURAGING_DUAS[idx];
      duaIndexRef.current += 1;

      setEncouragingDua({
        idx,
        arabic: selectedDua.arabic,
        english: selectedDua.english,
        completedPhrase:
          lang === 'ar' ? activePreset.arabic : activePreset.transliteration,
        completedCount: target,
      });

      if (soundEnabled) {
        speakEncouragingDua(selectedDua.arabic);
      }

      const nextAdvance = resolveNextAutoAdvance();
      if (nextAdvance) {
        setTransitionNotice(
          lang === 'ar'
            ? `أتممت ${target} من «${activePreset.arabic}» — الانتقال إلى «${nextAdvance.preset.arabic}»`
            : `Completed ${target} of ${activePreset.transliteration} — Switched to ${nextAdvance.preset.transliteration}`
        );
        onIncrement(true, nextAdvance);
        return;
      }
    }

    onIncrement(completedCycle);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsPressed(true);
    swipeHandledRef.current = false;
    pointerStartRef.current = {x: e.clientX, y: e.clientY};
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsPressed(false);
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    const dist = Math.hypot(dx, dy);
    pointerStartRef.current = null;
    if (dist >= 16) {
      swipeHandledRef.current = true;
      performIncrement();
    }
  };

  const handleClick = () => {
    if (swipeHandledRef.current) {
      swipeHandledRef.current = false;
      return;
    }
    performIncrement();
  };

  const handleSelectStyleMode = (mode: TasbihStyleMode) => {
    setTasbihStyle(mode);
    if (mode === 'sequence') {
      const firstPreset =
        allPresets.find((p) => p.id === 'subhanallah') ?? allPresets[0];
      onSelectPreset(firstPreset, 33);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    onAddCustomPhrase(trimmed);
    setCustomInput('');
  };

  const handleApplyCustomTarget = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(customTargetInput.trim(), 10);
    if (!Number.isNaN(parsed) && parsed > 0 && parsed <= 100000) {
      onChangeTarget(parsed);
      setShowCustomTarget(false);
      setCustomTargetInput('');
    }
  };

  // Build physical sliding beads window around `count`
  const visibleSlots = [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];
  const beadOrbitRadius = 114;

  const getSlotAngle = (slot: number) => {
    if (slot <= 0) {
      return -108 + slot * 18;
    }
    return -72 + (slot - 1) * 18;
  };

  const isPresetTarget = (TARGET_OPTIONS as readonly number[]).includes(target);
  const currentSeqIndex = SEQUENCE_STEPS.findIndex(
    (s) => s.presetId === activePreset.id
  );

  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left/Top Column: Modes, Phrase Selection, Auto-Advance & Stats */}
      <div className="space-y-4 lg:col-span-5">
        {/* Tasbih Style & Mode Selector */}
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
          <p className="mb-2.5 text-xs font-bold text-[#5D6B64] dark:text-[#98A8A0]">
            {lang === 'ar' ? 'شكل ونمط السبحة' : 'Tasbih Style & Mode'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {STYLE_MODES.map((mode) => {
              const Icon = mode.icon;
              const active = tasbihStyle === mode.id;
              const modeLabel =
                mode.id === 'beads'
                  ? t.tasbih.styleBeads
                  : mode.id === 'classic'
                    ? t.tasbih.styleClassic
                    : mode.id === 'minimal'
                      ? t.tasbih.styleMinimal
                      : t.tasbih.styleSequence;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => handleSelectStyleMode(mode.id)}
                  className={`touch-tap-fast flex min-h-[44px] items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#1B5E4B] bg-[#1B5E4B] text-[#F6F5F0] dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                      : 'border-[#DFDBD0] bg-[#F6F5F0] text-[#35403B] hover:bg-[#EAE6DC] dark:border-[#2D3935] dark:bg-[#121615] dark:text-[#C5D1CB]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{modeLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Phrase Selector */}
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-2">
            {allPresets.map((preset) => {
              const active = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectPreset(preset)}
                  className={`touch-tap-fast flex min-h-[44px] shrink-0 items-center rounded-xl px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                      : 'border border-[#DFDBD0] bg-[#F6F5F0] text-[#35403B] hover:bg-[#EDF1EE] dark:border-[#2D3935] dark:bg-[#121615] dark:text-[#C5D1CB] dark:hover:bg-[#192621]'
                  }`}
                >
                  {lang === 'ar' ? preset.arabic : preset.transliteration}
                </button>
              );
            })}
          </div>

          {/* Add Custom Dhikr */}
          <form onSubmit={handleCustomSubmit} className="mt-3 flex gap-2">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder={t.tasbih.customPhrasePlaceholder}
              className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-3.5 text-sm text-[#262928] placeholder:text-[#78857E] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#121615] dark:text-[#E4E2DC]"
            />
            <button
              type="submit"
              className="touch-tap-fast flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-[#E5EAE4] px-4 text-xs font-semibold text-[#1B5E4B] whitespace-nowrap transition-colors hover:bg-[#DFEAE4] dark:bg-[#222E2A] dark:text-[#4DB696]"
            >
              <Plus className="h-4 w-4" />
              <span>{t.tasbih.addCustom}</span>
            </button>
          </form>
        </div>

        {/* Target, Auto-Advance after 33 & Bead Style */}
        <div className="rounded-2xl border border-[#DFDBD0] bg-[#EFECE4] p-4 dark:border-[#27312E] dark:bg-[#1B2220]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#5D6B64] dark:text-[#98A8A0]">
              {t.tasbih.cycleTarget}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {TARGET_OPTIONS.map((opt) => {
                const active = target === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      onChangeTarget(opt);
                      setShowCustomTarget(false);
                    }}
                    className={`touch-tap-fast flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl px-3 font-tabular text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                        : 'bg-[#E7E3D9] text-[#424E48] hover:bg-[#E7ECE9] dark:bg-[#121615] dark:text-[#C5D1CB]'
                    }`}
                  >
                    {opt === 0 ? t.tasbih.unlimited : opt}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setShowCustomTarget((prev) => !prev)}
                className={`touch-tap-fast flex min-h-[44px] items-center justify-center rounded-xl px-3 font-tabular text-xs font-semibold transition-colors ${
                  !isPresetTarget || showCustomTarget
                    ? 'bg-[#1B5E4B] text-white dark:bg-[#4DB696] dark:text-[#121615]'
                    : 'bg-[#E7E3D9] text-[#424E48] hover:bg-[#E7ECE9] dark:bg-[#121615] dark:text-[#C5D1CB]'
                }`}
              >
                {!isPresetTarget
                  ? target
                  : lang === 'ar'
                    ? 'مخصص'
                    : 'Custom'}
              </button>
            </div>
          </div>

          {showCustomTarget && (
            <form onSubmit={handleApplyCustomTarget} className="mt-3 flex gap-2">
              <input
                type="number"
                min={1}
                max={100000}
                value={customTargetInput}
                onChange={(e) => setCustomTargetInput(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'أدخل العدد المطلوب (مثال: 70 أو 500)'
                    : 'Enter custom target (e.g. 70)'
                }
                className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-3 text-sm text-[#262928] focus:border-[#1B5E4B] focus:outline-none dark:border-[#2D3935] dark:bg-[#121615] dark:text-[#E4E2DC]"
              />
              <button
                type="submit"
                className="touch-tap-fast flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl bg-[#1B5E4B] px-4 text-xs font-semibold text-white dark:bg-[#4DB696] dark:text-[#121615]"
              >
                <Check className="h-4 w-4" />
                <span>{lang === 'ar' ? 'حفظ' : 'Set'}</span>
              </button>
            </form>
          )}

          {/* Auto-Advance Toggle (after 33 / target) */}
          <button
            type="button"
            role="switch"
            aria-checked={autoAdvanceEnabled || tasbihStyle === 'sequence'}
            onClick={() => setAutoAdvanceEnabled((prev) => !prev)}
            className="touch-tap-fast mt-3.5 flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border border-[#DFDBD0] bg-[#F6F5F0] px-3.5 py-2 text-start dark:border-[#2D3935] dark:bg-[#161C1A]"
          >
            <div className="flex items-center gap-2.5">
              <ArrowRightLeft className="h-4 w-4 shrink-0 text-[#1B5E4B] dark:text-[#4DB696]" />
              <div>
                <p className="text-xs font-bold text-[#262928] dark:text-[#E4E2DC]">
                  {lang === 'ar'
                    ? 'الانتقال التلقائي للذكر التالي بعد إتمام العدد'
                    : 'Auto-advance to next Dhikr at target'}
                </p>
                <p className="text-[11px] text-[#5D6B64] dark:text-[#98A8A0]">
                  {lang === 'ar'
                    ? 'ينتقل تلقائياً بعد ٣٣ تسبيحة (سبحان الله ← الحمد لله ← الله أكبر)'
                    : 'Moves automatically after 33 (SubhanAllah → Alhamdulillah → Allahu Akbar)'}
                </p>
              </div>
            </div>
            <span
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                autoAdvanceEnabled || tasbihStyle === 'sequence'
                  ? 'bg-[#1B5E4B] dark:bg-[#4DB696]'
                  : 'bg-[#D0CBC0] dark:bg-[#2D3935]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-[#F6F5F0] transition-transform ${
                  autoAdvanceEnabled || tasbihStyle === 'sequence'
                    ? isRtl
                      ? '-translate-x-6'
                      : 'translate-x-6'
                    : isRtl
                      ? '-translate-x-1'
                      : 'translate-x-1'
                }`}
              />
            </span>
          </button>

          {/* Bead Material Selector (visible in beads mode) */}
          {tasbihStyle === 'beads' && (
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E2DED4] pt-3.5 dark:border-[#27312E]">
              <span className="text-xs font-medium text-[#5D6B64] dark:text-[#98A8A0]">
                {t.tasbih.styleBeads}
              </span>
              <div className="flex items-center gap-1.5">
                {BEAD_THEMES.map((bt) => {
                  const active = bt.id === beadThemeId;
                  const beadLabel =
                    bt.id === 'emerald'
                      ? t.tasbih.beadEmerald
                      : bt.id === 'oud'
                        ? t.tasbih.beadOud
                        : t.tasbih.beadAmber;
                  return (
                    <button
                      key={bt.id}
                      type="button"
                      onClick={() => setBeadThemeId(bt.id)}
                      className={`touch-tap-fast flex min-h-[40px] items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#1B5E4B] bg-[#E5EAE4] text-[#1B5E4B] dark:border-[#4DB696] dark:bg-[#222E2A] dark:text-[#4DB696]'
                          : 'border-[#DFDBD0] bg-[#F6F5F0] text-[#5D6B64] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#98A8A0]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full"
                        style={{
                          background: `radial-gradient(circle at 35% 30%, ${bt.highlight}, ${bt.mid} 65%, ${bt.shadow})`,
                        }}
                      />
                      <span>{beadLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-4 grid grid-cols-2 divide-x divide-[#E9EEEC] border-t border-[#E9EEEC] pt-4 rtl:divide-x-reverse dark:divide-[#27312E] dark:border-[#27312E]">
            <div className="px-2 text-center">
              <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                {t.tasbih.cycles}
              </p>
              <p className="font-tabular mt-1 text-xl font-bold text-[#262928] dark:text-[#E4E2DC]">
                {cycles}
              </p>
            </div>
            <div className="px-2 text-center">
              <p className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
                {t.tasbih.totalLifetime}
              </p>
              <p className="font-tabular mt-1 text-xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
                {lifetimeCount.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right/Thumb-Zone Column: Interactive Tasbih Canvas */}
      <div className="flex flex-col items-center justify-between rounded-3xl border border-[#DFDBD0] bg-[#EFECE4] p-6 sm:p-8 lg:col-span-7 dark:border-[#27312E] dark:bg-[#1B2220]">
        {/* Sequence Progress Stepper (in sequence mode) */}
        {tasbihStyle === 'sequence' && (
          <div className="mb-4 grid w-full grid-cols-4 gap-1.5">
            {SEQUENCE_STEPS.map((step, i) => {
              const stepPreset =
                allPresets.find((p) => p.id === step.presetId) ?? allPresets[0];
              const isCurrent = step.presetId === activePreset.id;
              const isPassed = currentSeqIndex !== -1 && i < currentSeqIndex;
              return (
                <button
                  key={step.presetId}
                  type="button"
                  onClick={() => onSelectPreset(stepPreset, step.target)}
                  className={`touch-tap-fast flex min-h-[48px] flex-col items-center justify-center rounded-xl border px-1.5 py-1.5 text-center transition-colors ${
                    isCurrent
                      ? 'border-[#1B5E4B] bg-[#1B5E4B] text-[#F6F5F0] dark:border-[#4DB696] dark:bg-[#4DB696] dark:text-[#121615]'
                      : isPassed
                        ? 'border-[#1B5E4B]/40 bg-[#E4ECE7] text-[#1B5E4B] dark:bg-[#192622] dark:text-[#4DB696]'
                        : 'border-[#D4CFC2] bg-[#F6F5F0] text-[#5D6B64] dark:border-[#2D3935] dark:bg-[#161C1A] dark:text-[#98A8A0]'
                  }`}
                >
                  <span className="truncate text-[11px] font-bold">
                    {lang === 'ar'
                      ? stepPreset.arabic
                      : stepPreset.transliteration}
                  </span>
                  <span className="font-tabular text-[10px] opacity-85">
                    {isPassed ? '✓' : step.target}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Automatic Post-Tasbih Encouraging Dua Card */}
        {encouragingDua && (
          <div
            role="status"
            className="mb-3.5 w-full rounded-2xl border border-[#B8924A]/55 bg-[#FAF6EB] p-4 shadow-xs dark:border-[#B8924A]/35 dark:bg-[#222019]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#1B5E4B] dark:text-[#4DB696]">
                <HeartHandshake className="h-4 w-4 shrink-0 text-[#B8924A]" />
                <span>
                  {lang === 'ar'
                    ? `تقبّل الله! أتممت ${encouragingDua.completedCount} من «${encouragingDua.completedPhrase}»`
                    : `Accepted! Completed ${encouragingDua.completedCount} of ${encouragingDua.completedPhrase}`}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  stopArabicSpeech();
                  setIsDuaSpeaking(false);
                  setEncouragingDua(null);
                }}
                aria-label={lang === 'ar' ? 'إغلاق الدعاء' : 'Dismiss Dua'}
                className="touch-tap-fast flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#5D6B64] hover:bg-black/5 dark:text-[#98A8A0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p
              dir="rtl"
              className="font-arabic-script mt-2 text-base font-bold leading-relaxed text-[#262928] dark:text-[#E4E2DC]"
            >
              {encouragingDua.arabic}
            </p>
            {lang !== 'ar' && (
              <p className="mt-1 text-xs leading-relaxed text-[#5D6B64] dark:text-[#A0AAA6]">
                {t.tasbih.encouragingDuas[encouragingDua.idx] ??
                  encouragingDua.english}
              </p>
            )}

            <div className="mt-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isDuaSpeaking) {
                    stopArabicSpeech();
                    setIsDuaSpeaking(false);
                  } else {
                    speakEncouragingDua(encouragingDua.arabic);
                  }
                }}
                className={`touch-tap-fast flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold transition-colors ${
                  isDuaSpeaking
                    ? 'bg-[#A43B3B] text-white'
                    : 'bg-[#1B5E4B] text-[#F6F5F0] dark:bg-[#4DB696] dark:text-[#121615]'
                }`}
              >
                {isDuaSpeaking ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" />
                    <span>{lang === 'ar' ? 'إيقاف الصوت' : 'Stop Audio'}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>{lang === 'ar' ? 'إعادة سماع الدعاء' : 'Replay Dua'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Transition Notice Banner */}
        {transitionNotice && (
          <div
            role="status"
            className="mb-3 w-full rounded-xl border border-[#1B5E4B]/35 bg-[#E4ECE7] px-3.5 py-2 text-center text-xs font-semibold text-[#1B5E4B] dark:border-[#4DB696]/35 dark:bg-[#192622] dark:text-[#4DB696]"
          >
            {transitionNotice}
          </div>
        )}

        {/* Active Dhikr Phrase */}
        <div className="w-full text-center">
          <p
            dir="rtl"
            className="font-arabic-script text-2xl font-bold leading-relaxed text-[#262928] sm:text-3xl dark:text-[#E4E2DC]"
          >
            {activePreset.arabic}
          </p>
          {lang !== 'ar' && (
            <p className="mt-1 text-xs text-[#5D6B64] dark:text-[#98A8A0]">
              {activePreset.transliteration} · {activePreset.translation}
            </p>
          )}
        </div>

        {/* Mode 1: Interactive Sliding Bead String (Beads & Sequence modes) */}
        {(tasbihStyle === 'beads' || tasbihStyle === 'sequence') && (
          <button
            type="button"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => setIsPressed(false)}
            onPointerLeave={() => setIsPressed(false)}
            onClick={handleClick}
            aria-label={
              lang === 'ar'
                ? 'اسحب أو اضغط لتحريك حبة السبحة والتسبيح'
                : 'Tap or swipe to slide Tasbih beads and count'
            }
            className={`touch-tap-fast relative my-4 flex h-[310px] w-[280px] select-none items-center justify-center rounded-3xl transition-transform duration-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E4B] sm:h-[335px] sm:w-[300px] ${
              isPressed ? 'scale-[0.985]' : 'scale-100'
            }`}
          >
            <svg
              viewBox="0 0 280 315"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="tasbihBeadGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor={activeBeadTheme.highlight} />
                  <stop offset="55%" stopColor={activeBeadTheme.mid} />
                  <stop offset="100%" stopColor={activeBeadTheme.shadow} />
                </radialGradient>
                <radialGradient id="imamBeadGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#F2D78B" />
                  <stop offset="60%" stopColor="#B8924A" />
                  <stop offset="100%" stopColor="#6D5120" />
                </radialGradient>
                <filter
                  id="beadShadow"
                  x="-30%"
                  y="-30%"
                  width="160%"
                  height="160%"
                >
                  <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="2"
                    floodColor="#000000"
                    floodOpacity="0.22"
                  />
                </filter>
              </defs>

              <circle
                cx="140"
                cy="138"
                r={beadOrbitRadius}
                fill="none"
                stroke="#B8924A"
                strokeWidth="3.2"
                strokeOpacity="0.65"
              />

              <g>
                <line
                  x1="140"
                  y1="262"
                  x2="131"
                  y2="305"
                  stroke="#B8924A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <line
                  x1="140"
                  y1="262"
                  x2="140"
                  y2="309"
                  stroke="#B8924A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <line
                  x1="140"
                  y1="262"
                  x2="149"
                  y2="305"
                  stroke="#B8924A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="140"
                  cy="255"
                  rx="9.5"
                  ry="13"
                  fill="url(#imamBeadGrad)"
                  filter="url(#beadShadow)"
                />
                <circle
                  cx="140"
                  cy="270"
                  r="4.5"
                  fill={activeBeadTheme.mid}
                  stroke="#B8924A"
                  strokeWidth="1.2"
                />
              </g>

              {visibleSlots.map((slot) => {
                const absIndex = count + slot;
                const angleDeg = getSlotAngle(slot);
                const isEdge = Math.abs(slot) === 7;
                const isJustPulled = slot === 0 && count > 0;
                return (
                  <g
                    key={absIndex}
                    style={{
                      transform: `rotate(${angleDeg}deg)`,
                      transformOrigin: '140px 138px',
                      transition:
                        'transform 210ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
                      opacity: isEdge ? 0 : 1,
                    }}
                  >
                    <circle
                      cx={140 + beadOrbitRadius}
                      cy={138}
                      r={isJustPulled ? 13 : 11.2}
                      fill="url(#tasbihBeadGrad)"
                      filter="url(#beadShadow)"
                    />
                    <circle
                      cx={140 + beadOrbitRadius - 3.5}
                      cy={138 - 3.5}
                      r="2.4"
                      fill="#FFFFFF"
                      fillOpacity="0.4"
                    />
                  </g>
                );
              })}

              <g transform="translate(140, 138) rotate(-90)">
                <circle
                  cx="0"
                  cy="0"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-[#E0DDD2] dark:text-[#25302C]"
                />
                {target > 0 && (
                  <circle
                    cx="0"
                    cy="0"
                    r={ringRadius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={dashOffset}
                    className="text-[#1B5E4B] transition-[stroke-dashoffset] duration-150 dark:text-[#4DB696]"
                  />
                )}
              </g>
            </svg>

            <div className="pointer-events-none absolute top-[62px] flex h-[142px] w-[142px] flex-col items-center justify-center rounded-full border border-[#DFDBD0] bg-[#F8F6F0]/95 shadow-inner dark:border-[#2D3935] dark:bg-[#161C1A]/95">
              <span className="font-tabular text-4xl font-bold tracking-tight text-[#262928] sm:text-5xl dark:text-[#E4E2DC]">
                {count}
              </span>
              {target > 0 && (
                <span className="font-tabular mt-1 text-xs font-semibold text-[#1B5E4B] dark:text-[#4DB696]">
                  {count % target === 0 && count > 0 ? target : count % target}{' '}
                  / {target}
                </span>
              )}
            </div>
          </button>
        )}

        {/* Mode 2: Classic Electronic Finger Tally Device */}
        {tasbihStyle === 'classic' && (
          <div className="my-5 flex flex-col items-center">
            <div className="flex w-[238px] flex-col items-center rounded-[56px] border-4 border-[#B8924A]/55 bg-gradient-to-b from-[#1B5E4B] to-[#134436] p-6 shadow-xl dark:from-[#21332D] dark:to-[#15221E]">
              {/* Recessed Digital LCD Display */}
              <div className="w-full rounded-2xl border-2 border-[#0E3228] bg-[#DCE4D5] px-4 py-3 text-end shadow-inner dark:bg-[#C6D2BF]">
                <span className="block text-start font-sans text-[10px] font-bold text-[#31423A]">
                  {target > 0 ? `${count} / ${target}` : '∞'}
                </span>
                <span className="font-tabular block text-4xl font-extrabold tracking-widest text-[#1B2621]">
                  {String(count).padStart(4, '0')}
                </span>
              </div>

              {/* Small Reset Dimple & Mode Label */}
              <div className="mt-3 flex w-full items-center justify-between px-3">
                <button
                  type="button"
                  onClick={onResetCounter}
                  aria-label={t.tasbih.resetCurrent}
                  className="touch-tap-fast flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#123B2F] text-[10px] font-bold text-[#EAE6DC] shadow-sm active:scale-95"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <span className="text-[10px] font-semibold text-[#E5C47E]">
                  {lang === 'ar' ? 'صدقة جارية' : 'TALLY'}
                </span>
              </div>

              {/* Large Ergonomic Thumb Press Button */}
              <button
                type="button"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => setIsPressed(false)}
                onClick={handleClick}
                aria-label={lang === 'ar' ? 'زر التسبيح' : 'Count button'}
                className={`touch-tap-fast mt-5 flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#B8924A]/70 bg-gradient-to-b from-[#FAF6EB] to-[#DFD7C2] shadow-lg transition-transform active:scale-95 dark:from-[#E4E2DC] dark:to-[#B8B4A6] ${
                  isPressed ? 'scale-95' : 'scale-100'
                }`}
              >
                <span className="h-14 w-14 rounded-full border border-[#B8924A]/45 bg-[#EFECE4]/60 shadow-inner" />
              </button>
            </div>
          </div>
        )}

        {/* Mode 3: Minimal Calm Digital Counter */}
        {tasbihStyle === 'minimal' && (
          <button
            type="button"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => setIsPressed(false)}
            onClick={handleClick}
            className={`touch-tap-fast my-5 flex h-64 w-64 flex-col items-center justify-center rounded-full border-8 border-[#1B5E4B]/20 bg-[#F6F5F0] shadow-sm transition-transform dark:border-[#4DB696]/25 dark:bg-[#151B19] ${
              isPressed ? 'scale-95 bg-[#E4ECE7] dark:bg-[#192622]' : 'scale-100'
            }`}
          >
            <span className="font-tabular text-6xl font-bold text-[#1B5E4B] dark:text-[#4DB696]">
              {count}
            </span>
            {target > 0 && (
              <span className="font-tabular mt-2 text-sm font-semibold text-[#5D6B64] dark:text-[#98A8A0]">
                {lang === 'ar'
                  ? `من ${target}`
                  : `of ${target}`}
              </span>
            )}
            <span className="mt-3 text-xs font-medium text-[#B8924A]">
              {lang === 'ar' ? 'اضغط للتسبيح' : 'Tap to count'}
            </span>
          </button>
        )}

        {/* Bottom Helper & Reset */}
        <div className="flex w-full items-center justify-between gap-4 border-t border-[#E2DED4] pt-4 dark:border-[#1D2B26]">
          <span className="text-xs text-[#5D6B64] dark:text-[#98A8A0]">
            {t.tasbih.tapSurfaceHint}
          </span>
          <button
            type="button"
            onClick={onResetCounter}
            className="touch-tap-fast flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#DFDBD0] px-4 py-2 text-xs font-medium text-[#424E48] whitespace-nowrap transition-colors hover:bg-[#F4F6F5] dark:border-[#2D3935] dark:text-[#C5D1CB] dark:hover:bg-[#1B2924]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.tasbih.resetCurrent}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
