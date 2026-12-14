import React, { useEffect, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

interface DhikrItem {
  id: string;
  text: string;
  target: number;
}

const DHIKR_LIST: DhikrItem[] = [
  { id: 'subhanallah', text: 'سُبْحَانَ اللَّهِ', target: 33 },
  { id: 'alhamdulillah', text: 'الْحَمْدُ لِلَّهِ', target: 33 },
  { id: 'allahuakbar', text: 'اللَّهُ أَكْبَرُ', target: 33 },
  { id: 'istighfar', text: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ', target: 100 },
];

const STORAGE_KEY = 'sadaqah_jariyah_counts_v1';

export default function App() {
  const [selectedId, setSelectedId] = useState<string>(DHIKR_LIST[0].id);
  const [counts, setCounts] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
    } catch {
      // تجاهل أخطاء التخزين إذا لم يكن متاحاً
    }
  }, [counts]);

  const currentDhikr =
    DHIKR_LIST.find((item) => item.id === selectedId) ?? DHIKR_LIST[0];
  const currentCount = counts[currentDhikr.id] ?? 0;

  const handleIncrement = () => {
    setCounts((prev) => ({
      ...prev,
      [currentDhikr.id]: (prev[currentDhikr.id] ?? 0) + 1,
    }));
  };

  const handleReset = () => {
    setCounts((prev) => ({
      ...prev,
      [currentDhikr.id]: 0,
    }));
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #064e3b 0%, #065f46 55%, #047857 100%)',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        gap: '20px',
      }}
    >
      <header style={{ textAlign: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,255,255,0.12)',
            padding: '6px 14px',
            borderRadius: '999px',
            fontSize: '14px',
            marginBottom: '8px',
          }}
        >
          <Sparkles size={16} />
          <span>صدقة جارية</span>
        </div>
        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 700 }}>
          السبحة والأذكار
        </h1>
      </header>

      <section
        aria-label="اختيار الذكر"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px',
          maxWidth: '460px',
        }}
      >
        {DHIKR_LIST.map((item) => {
          const active = item.id === currentDhikr.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              style={{
                padding: '8px 14px',
                borderRadius: '12px',
                border: active
                  ? '1px solid #fde68a'
                  : '1px solid rgba(255,255,255,0.2)',
                background: active
                  ? 'rgba(253, 230, 138, 0.2)'
                  : 'rgba(255,255,255,0.08)',
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: active ? 700 : 500,
                cursor: 'pointer',
              }}
            >
              {item.text}
            </button>
          );
        })}
      </section>

      <section
        style={{
          width: '100%',
          maxWidth: '380px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          borderRadius: '24px',
          padding: '28px 20px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '18px',
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: '24px',
            fontWeight: 700,
            color: '#fde68a',
          }}
        >
          {currentDhikr.text}
        </p>

        <button
          type="button"
          onClick={handleIncrement}
          aria-label="تسبيح"
          style={{
            width: '164px',
            height: '164px',
            borderRadius: '50%',
            border: '4px solid rgba(253, 230, 138, 0.65)',
            background: 'rgba(16, 185, 129, 0.35)',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            cursor: 'pointer',
            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.25)',
          }}
        >
          <span style={{ fontSize: '42px', fontWeight: 800, lineHeight: 1.1 }}>
            {currentCount}
          </span>
          <span style={{ fontSize: '13px', opacity: 0.9 }}>
            الهدف: {currentDhikr.target}
          </span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(255, 255, 255, 0.12)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: '#f8fafc',
            borderRadius: '10px',
            padding: '8px 14px',
            fontSize: '14px',
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={16} />
          <span>تصفير العداد</span>
        </button>
      </section>
    </main>
  );
        }
