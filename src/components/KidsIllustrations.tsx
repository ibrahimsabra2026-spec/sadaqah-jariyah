import React from 'react';
import {KidsLesson} from '../../data/islamicModules';
import {
  KidsAnimalCard,
  KidsIllustratedStory,
  KidsWuduVisualStep,
} from '../../data/kidsHubData';

export type KidsIllustrationType =
  | KidsLesson['illustrationKey']
  | KidsWuduVisualStep['illustrationKey']
  | KidsAnimalCard['illustrationKey']
  | KidsIllustratedStory['illustrationKey'];

interface KidsIllustrationProps {
  type: KidsIllustrationType;
  className?: string;
}

export const KidsIllustration: React.FC<KidsIllustrationProps> = ({
  type,
  className = 'h-28 w-full',
}) => {
  if (type === 'islam-pillars') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#E8F5EF" />
        <path
          d="M42 26C33 26 26 33 26 42C26 51 33 58 42 58C45.5 58 48.7 56.9 51.3 55C46.8 55.6 42.2 53.6 39.7 49.7C36.6 44.8 38 38.3 42.8 35.1C45.4 33.4 48.5 32.9 51.3 33.6C48.7 28.9 45.5 26 42 26Z"
          fill="#E5A93B"
        />
        <circle cx="195" cy="28" r="4" fill="#E5A93B" />
        <circle cx="212" cy="44" r="3" fill="#1B5E4B" opacity="0.45" />
        {[58, 84, 110, 136, 162].map((x, idx) => (
          <g key={x}>
            <rect
              x={x}
              y={idx === 2 ? 42 : 52}
              width="18"
              height={idx === 2 ? 56 : 46}
              rx="4"
              fill={idx === 2 ? '#1B5E4B' : '#3E9A7E'}
            />
            <rect
              x={x - 2}
              y={idx === 2 ? 38 : 48}
              width="22"
              height="6"
              rx="3"
              fill="#E5A93B"
            />
          </g>
        ))}
        <rect x="34" y="96" width="172" height="8" rx="4" fill="#CBE5D9" />
      </svg>
    );
  }

  if (type === 'iman-pillars') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#EEF4FA" />
        <circle cx="120" cy="60" r="38" fill="#DCEAF7" />
        <path
          d="M120 84C120 84 90 67 90 48C90 38.5 97.5 32 106 32C112 32 117.2 35.4 120 40.5C122.8 35.4 128 32 134 32C142.5 32 150 38.5 150 48C150 67 120 84 120 84Z"
          fill="#2B7A9B"
        />
        <circle cx="52" cy="36" r="6" fill="#E5A93B" />
        <circle cx="188" cy="36" r="6" fill="#E5A93B" />
        <circle cx="42" cy="76" r="4.5" fill="#4BA3C7" />
        <circle cx="198" cy="76" r="4.5" fill="#4BA3C7" />
        <circle cx="74" cy="96" r="4" fill="#E5A93B" />
        <circle cx="166" cy="96" r="4" fill="#E5A93B" />
        <path
          d="M120 47L122.5 52.5L128.5 53.2L124 57.3L125.2 63.2L120 60.2L114.8 63.2L116 57.3L111.5 53.2L117.5 52.5L120 47Z"
          fill="#F9E5A7"
        />
      </svg>
    );
  }

  if (type === 'daily-manners') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#FDF5E6" />
        <circle cx="52" cy="36" r="14" fill="#F2B84B" />
        <path
          d="M100 94V66C100 50 112 38 128 38C144 38 156 50 156 66V94H100Z"
          fill="#1B5E4B"
        />
        <rect x="92" y="92" width="72" height="10" rx="5" fill="#D99B38" />
        <path
          d="M120 94V74C120 69.5 123.5 66 128 66C132.5 66 136 69.5 136 74V94H120Z"
          fill="#F7E5C0"
        />
        <circle cx="186" cy="68" r="16" fill="#59A87D" />
        <rect x="183" y="80" width="6" height="18" rx="3" fill="#8C6239" />
      </svg>
    );
  }

  if (type === 'kids-adhkar') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#EEF6F2" />
        <line x1="120" y1="0" x2="120" y2="24" stroke="#1B5E4B" strokeWidth="3" />
        <path d="M106 32L120 20L134 32H106Z" fill="#D99B38" />
        <rect x="104" y="32" width="32" height="32" rx="6" fill="#1B5E4B" />
        <circle cx="120" cy="48" r="8" fill="#F9E5A7" />
        <path
          d="M66 94C66 84 82 78 120 82C158 78 174 84 174 94V102C156 97 136 96 120 100C104 96 84 97 66 102V94Z"
          fill="#FFFFFF"
          stroke="#1B5E4B"
          strokeWidth="2.5"
        />
        <circle cx="64" cy="36" r="4" fill="#D99B38" />
        <circle cx="176" cy="42" r="5" fill="#D99B38" />
      </svg>
    );
  }

  // Wudu Poster Illustrations (Child performing each step)
  if (type.startsWith('wudu-')) {
    return (
      <svg viewBox="0 0 240 132" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="132" rx="16" fill="#E8F4F8" />
        {/* Soft tile backdrop */}
        <path d="M0 102H240V132H0Z" fill="#D4ECF4" />
        {/* Sparkling water droplets */}
        <path d="M32 24C32 24 25 33 25 38C25 41.9 28.1 45 32 45C35.9 45 39 41.9 39 38C39 33 32 24 32 24Z" fill="#3B9AB8" opacity="0.65" />
        <path d="M208 26C208 26 202 33 202 37C202 40.3 204.7 43 208 43C211.3 43 214 40.3 214 37C214 33 208 26 208 26Z" fill="#3B9AB8" opacity="0.5" />

        {type === 'wudu-niyyah' && (
          <>
            {/* Child smiling with kufi & heart intention */}
            <path d="M88 118C88 94 102 82 120 82C138 82 152 94 152 118Z" fill="#1B5E4B" />
            <circle cx="120" cy="54" r="24" fill="#F5CFA8" />
            <path d="M97 48C98 33 108 26 120 26C132 26 142 33 143 48Z" fill="#1B5E4B" />
            <rect x="97" y="45" width="46" height="5" rx="2.5" fill="#E5A93B" />
            <circle cx="111" cy="56" r="2.6" fill="#262928" />
            <circle cx="129" cy="56" r="2.6" fill="#262928" />
            <path d="M113 66Q120 71 127 66" stroke="#8C593B" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M174 52C174 52 156 42 156 31C156 26 160 22 165 22C169 22 172 24.5 174 27.5C176 24.5 179 22 183 22C188 22 192 26 192 31C192 42 174 52 174 52Z" fill="#E5A93B" />
          </>
        )}

        {type === 'wudu-hands' && (
          <>
            {/* Faucet + child's two hands under stream */}
            <path d="M108 16H134C138 16 142 20 142 24V34H132V26H108Z" fill="#7D8E95" />
            <path d="M134 36L130 62M137 36L137 64M140 36L144 62" stroke="#4DB3D3" strokeWidth="2.8" strokeLinecap="round" />
            <rect x="82" y="64" width="44" height="20" rx="10" transform="rotate(-12 82 64)" fill="#F5CFA8" />
            <rect x="116" y="56" width="44" height="20" rx="10" transform="rotate(12 116 56)" fill="#F5CFA8" />
            <circle cx="114" cy="92" r="4.5" fill="#4DB3D3" />
            <circle cx="128" cy="96" r="3.5" fill="#4DB3D3" />
          </>
        )}

        {type === 'wudu-mouth' && (
          <>
            {/* Child rinsing mouth with cupped hand */}
            <path d="M88 120C88 96 102 84 120 84C138 84 152 96 152 120Z" fill="#2B7A9B" />
            <circle cx="120" cy="54" r="24" fill="#F5CFA8" />
            <path d="M97 47C98 33 108 26 120 26C132 26 142 33 143 47Z" fill="#1B5E4B" />
            <circle cx="111" cy="55" r="2.6" fill="#262928" />
            <circle cx="129" cy="55" r="2.6" fill="#262928" />
            <ellipse cx="120" cy="67" rx="8" ry="4.5" fill="#5BC0DE" />
            <path d="M132 76C140 70 152 72 154 80C156 88 144 92 134 86Z" fill="#F5CFA8" />
            <circle cx="144" cy="74" r="4" fill="#4DB3D3" />
          </>
        )}

        {type === 'wudu-nose' && (
          <>
            {/* Child gently sniffing water to nose */}
            <path d="M88 120C88 96 102 84 120 84C138 84 152 96 152 120Z" fill="#3E9A7E" />
            <circle cx="120" cy="54" r="24" fill="#F5CFA8" />
            <path d="M97 47C98 33 108 26 120 26C132 26 142 33 143 47Z" fill="#1B5E4B" />
            <circle cx="111" cy="52" r="2.6" fill="#262928" />
            <circle cx="129" cy="52" r="2.6" fill="#262928" />
            <path d="M120 55V62" stroke="#D1956A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M114 69Q120 73 126 69" stroke="#8C593B" strokeWidth="2" strokeLinecap="round" />
            {/* Cupped hand at nose with water drop */}
            <ellipse cx="120" cy="70" rx="14" ry="8" fill="#E8B98D" />
            <path d="M120 58C120 58 115 64 115 67C115 69.8 117.2 72 120 72C122.8 72 125 69.8 125 67C125 64 120 58 120 58Z" fill="#4DB3D3" />
          </>
        )}

        {type === 'wudu-face' && (
          <>
            {/* Child splashing water over full face */}
            <path d="M88 120C88 96 102 84 120 84C138 84 152 96 152 120Z" fill="#1B5E4B" />
            <circle cx="120" cy="55" r="25" fill="#F5CFA8" />
            <path d="M96 44C98 31 108 26 120 26C132 26 142 31 144 44Z" fill="#2B2F2D" />
            <circle cx="111" cy="54" r="2.6" fill="#262928" />
            <circle cx="129" cy="54" r="2.6" fill="#262928" />
            <path d="M113 66Q120 72 127 66" stroke="#8C593B" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="93" cy="64" rx="7" ry="13" fill="#E8B98D" />
            <ellipse cx="147" cy="64" rx="7" ry="13" fill="#E8B98D" />
            <path d="M85 48C82 58 84 72 90 78M155 48C158 58 156 72 150 78" stroke="#4DB3D3" strokeWidth="3.2" strokeLinecap="round" />
          </>
        )}

        {type === 'wudu-arms' && (
          <>
            {/* Child arm from hand to elbow with water streams */}
            <path d="M56 64H158C166 64 172 70 172 78C172 86 166 92 158 92H56C48 92 42 86 42 78C42 70 48 64 56 64Z" fill="#F5CFA8" />
            <rect x="148" y="60" width="38" height="36" rx="8" fill="#1B5E4B" />
            <path d="M74 36C74 36 68 44 68 48C68 51.3 70.7 54 74 54C77.3 54 80 51.3 80 48C80 44 74 36 74 36Z" fill="#4DB3D3" />
            <path d="M108 30C108 30 102 38 102 42C102 45.3 104.7 48 108 48C111.3 48 114 45.3 114 42C114 38 108 30 108 30Z" fill="#4DB3D3" />
            <path d="M138 36C138 36 132 44 132 48C132 51.3 134.7 54 138 54C141.3 54 144 51.3 144 48C144 44 138 36 138 36Z" fill="#4DB3D3" />
          </>
        )}

        {type === 'wudu-head' && (
          <>
            {/* Child wiping wet hands over head front-to-back */}
            <path d="M88 120C88 96 102 84 120 84C138 84 152 96 152 120Z" fill="#2B7A9B" />
            <circle cx="120" cy="62" r="24" fill="#F5CFA8" />
            <path d="M96 58C96 42 106 34 120 34C134 34 144 42 144 58Z" fill="#323735" />
            <ellipse cx="104" cy="36" rx="12" ry="6" transform="rotate(-18 104 36)" fill="#F5CFA8" />
            <ellipse cx="136" cy="36" rx="12" ry="6" transform="rotate(18 136 36)" fill="#F5CFA8" />
            <path d="M92 26Q120 14 148 26" stroke="#4DB3D3" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="6 5" />
            <circle cx="111" cy="64" r="2.5" fill="#262928" />
            <circle cx="129" cy="64" r="2.5" fill="#262928" />
            <path d="M114 74Q120 78 126 74" stroke="#8C593B" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {type === 'wudu-ears' && (
          <>
            {/* Child wiping inner & outer ears */}
            <path d="M88 120C88 96 102 84 120 84C138 84 152 96 152 120Z" fill="#3E9A7E" />
            <circle cx="120" cy="56" r="24" fill="#F5CFA8" />
            <path d="M97 48C98 34 108 28 120 28C132 28 142 34 143 48Z" fill="#1B5E4B" />
            <circle cx="92" cy="58" r="7.5" fill="#E8B98D" stroke="#4DB3D3" strokeWidth="2.5" />
            <circle cx="148" cy="58" r="7.5" fill="#E8B98D" stroke="#4DB3D3" strokeWidth="2.5" />
            <rect x="74" y="56" width="14" height="7" rx="3.5" fill="#F5CFA8" />
            <rect x="152" y="56" width="14" height="7" rx="3.5" fill="#F5CFA8" />
            <circle cx="111" cy="56" r="2.5" fill="#262928" />
            <circle cx="129" cy="56" r="2.5" fill="#262928" />
            <path d="M114 67Q120 71 126 67" stroke="#8C593B" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {type === 'wudu-feet' && (
          <>
            {/* Foot washed up to ankle with water drops */}
            <rect x="86" y="34" width="24" height="46" rx="10" fill="#F5CFA8" />
            <path d="M84 74C84 68 92 64 108 64H156C165 64 170 71 170 79C170 86 164 90 156 90H92C86 90 84 84 84 74Z" fill="#F5CFA8" />
            <circle cx="98" cy="68" r="4.5" fill="#E5A93B" opacity="0.7" />
            <circle cx="136" cy="52" r="5" fill="#4DB3D3" />
            <circle cx="152" cy="48" r="4" fill="#4DB3D3" />
            <circle cx="118" cy="44" r="4.5" fill="#4DB3D3" />
            <rect x="64" y="94" width="112" height="8" rx="4" fill="#82CDE3" />
          </>
        )}

        {type === 'wudu-order' && (
          <>
            {/* Numbered sequential steps 1 -> 2 -> 3 */}
            <rect x="44" y="42" width="38" height="38" rx="12" fill="#1B5E4B" />
            <rect x="101" y="42" width="38" height="38" rx="12" fill="#2B7A9B" />
            <rect x="158" y="42" width="38" height="38" rx="12" fill="#E5A93B" />
            <path d="M86 61H97M143 61H154" stroke="#1B5E4B" strokeWidth="3.5" strokeLinecap="round" />
            <text x="63" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold">1</text>
            <text x="120" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold">2</text>
            <text x="177" y="67" textAnchor="middle" fill="#1F2421" fontSize="18" fontWeight="bold">3</text>
          </>
        )}

        {type === 'wudu-dua' && (
          <>
            {/* Happy clean child raising hands for post-wudu Dua */}
            <path d="M88 120C88 96 102 84 120 84C138 84 152 96 152 120Z" fill="#1B5E4B" />
            <circle cx="120" cy="50" r="22" fill="#F5CFA8" />
            <path d="M99 44C100 31 109 25 120 25C131 25 140 31 141 44Z" fill="#1B5E4B" />
            <circle cx="112" cy="50" r="2.4" fill="#262928" />
            <circle cx="128" cy="50" r="2.4" fill="#262928" />
            <path d="M114 60Q120 65 126 60" stroke="#8C593B" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M94 84C94 74 104 68 114 74V90C104 92 94 89 94 84Z" fill="#F5CFA8" />
            <path d="M146 84C146 74 136 68 126 74V90C136 92 146 89 146 84Z" fill="#F5CFA8" />
            <path d="M174 26L176 32L182 33L177.5 37L178.5 43L174 40L169.5 43L170.5 37L166 33L172 32L174 26Z" fill="#E5A93B" />
          </>
        )}
      </svg>
    );
  }

  // Animals Illustrations
  if (type === 'animal-hoopoe') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#FDF3E3" />
        {/* Crown crest feathers */}
        <path d="M108 38L96 20M114 36L110 16M120 36L124 18M126 38L136 22" stroke="#D9822B" strokeWidth="4" strokeLinecap="round" />
        {/* Body */}
        <ellipse cx="122" cy="68" rx="34" ry="22" fill="#E69D45" />
        {/* Wing stripes */}
        <path d="M96 66H134M100 74H132" stroke="#262928" strokeWidth="4" strokeLinecap="round" />
        {/* Head & Beak */}
        <circle cx="146" cy="50" r="14" fill="#E69D45" />
        <path d="M158 50L184 54L158 56Z" fill="#3D3630" />
        <circle cx="150" cy="48" r="2.5" fill="#1F1D1B" />
        {/* Tail */}
        <path d="M88 70L60 84L66 72Z" fill="#262928" />
        <line x1="118" y1="88" x2="114" y2="104" stroke="#8C6239" strokeWidth="3" />
        <line x1="130" y1="88" x2="132" y2="104" stroke="#8C6239" strokeWidth="3" />
      </svg>
    );
  }

  if (type === 'animal-bee') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#FFF8DC" />
        {/* Wings */}
        <ellipse cx="110" cy="40" rx="18" ry="12" transform="rotate(-15 110 40)" fill="#DFF3FA" stroke="#7BB7CC" strokeWidth="2" />
        <ellipse cx="132" cy="40" rx="18" ry="12" transform="rotate(15 132 40)" fill="#DFF3FA" stroke="#7BB7CC" strokeWidth="2" />
        {/* Body */}
        <ellipse cx="120" cy="64" rx="30" ry="20" fill="#F2B824" />
        <path d="M106 46V82M120 44V84M134 46V82" stroke="#2C251C" strokeWidth="5" />
        <circle cx="146" cy="60" r="11" fill="#2C251C" />
        <circle cx="149" cy="57" r="2.5" fill="#FFFFFF" />
        {/* Flower */}
        <circle cx="56" cy="88" r="10" fill="#E87A90" />
        <circle cx="56" cy="88" r="4" fill="#F9D553" />
      </svg>
    );
  }

  if (type === 'animal-ant') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#F2ECE2" />
        <rect x="28" y="90" width="184" height="8" rx="4" fill="#D4C2AA" />
        <ellipse cx="86" cy="70" rx="18" ry="14" fill="#6E3B25" />
        <circle cx="116" cy="68" r="11" fill="#6E3B25" />
        <circle cx="142" cy="62" r="12" fill="#7E452C" />
        <circle cx="146" cy="59" r="2.5" fill="#FFFFFF" />
        <path d="M146 50Q154 36 164 38M140 50Q142 36 150 34" stroke="#532B1A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M106 76L98 92M116 78L116 92M126 76L134 92" stroke="#532B1A" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'animal-camel') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#FAEED8" />
        <circle cx="192" cy="30" r="12" fill="#F2B84B" />
        <path d="M0 98Q120 84 240 98V120H0Z" fill="#E6C994" />
        <path d="M84 68C84 52 98 34 114 34C130 34 140 50 144 64C152 64 156 54 158 42C160 34 166 32 174 34C180 36 182 42 176 46H168C166 58 162 74 148 76H84Z" fill="#C48F52" />
        <line x1="92" y1="76" x2="88" y2="100" stroke="#9B6E3B" strokeWidth="5" strokeLinecap="round" />
        <line x1="108" y1="76" x2="108" y2="100" stroke="#9B6E3B" strokeWidth="5" strokeLinecap="round" />
        <line x1="132" y1="76" x2="132" y2="100" stroke="#9B6E3B" strokeWidth="5" strokeLinecap="round" />
        <line x1="146" y1="76" x2="150" y2="100" stroke="#9B6E3B" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'animal-whale' || type === 'story-yunus') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#E3F2FA" />
        <path d="M72 68C72 44 100 32 130 36C156 40 174 58 176 76H76C72 74 72 70 72 68Z" fill="#2A759E" />
        <path d="M174 72L198 54L192 72L202 86L174 76Z" fill="#2A759E" />
        <circle cx="94" cy="58" r="3" fill="#FFFFFF" />
        <path d="M114 34Q110 18 100 20M118 34Q122 18 132 20" stroke="#5BC0DE" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 84Q40 74 80 84T160 84T240 84V120H0Z" fill="#82C9E5" />
      </svg>
    );
  }

  if (type === 'animal-elephant' || type === 'story-elephant') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#EFEAE2" />
        {/* Stylized Elephant */}
        <ellipse cx="114" cy="64" rx="38" ry="26" fill="#8D999E" />
        <circle cx="148" cy="54" r="20" fill="#8D999E" />
        <ellipse cx="136" cy="52" rx="11" ry="16" fill="#778287" />
        <path d="M166 56C178 58 182 72 174 80C170 84 164 80 166 74" stroke="#8D999E" strokeWidth="9" strokeLinecap="round" />
        <circle cx="154" cy="48" r="2.8" fill="#1F2426" />
        <rect x="86" y="84" width="12" height="20" rx="4" fill="#778287" />
        <rect x="106" y="84" width="12" height="20" rx="4" fill="#778287" />
        <rect x="130" y="84" width="12" height="20" rx="4" fill="#778287" />
        {/* Tiny birds above if story-elephant */}
        {type === 'story-elephant' && (
          <>
            <path d="M56 28Q62 22 68 28Q74 22 80 28" stroke="#1B5E4B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M174 24Q180 18 186 24Q192 18 198 24" stroke="#1B5E4B" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
      </svg>
    );
  }

  if (type === 'story-shepherd') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect width="240" height="120" rx="16" fill="#E8F3EB" />
        <path d="M0 88Q120 72 240 88V120H0Z" fill="#77B689" />
        <circle cx="188" cy="30" r="12" fill="#F2B84B" />
        {/* Cute Sheep */}
        <circle cx="88" cy="76" r="14" fill="#FFFFFF" />
        <circle cx="100" cy="74" r="12" fill="#FFFFFF" />
        <circle cx="110" cy="76" r="8" fill="#3D3630" />
        <circle cx="148" cy="80" r="11" fill="#FFFFFF" />
        <circle cx="158" cy="80" r="6.5" fill="#3D3630" />
      </svg>
    );
  }

  // story-hoopoe fallback
  return (
    <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
      <rect width="240" height="120" rx="16" fill="#FDF3E3" />
      <circle cx="120" cy="60" r="34" fill="#F4DEB4" />
      <ellipse cx="120" cy="66" rx="22" ry="15" fill="#E69D45" />
      <path d="M138 60L160 63L138 66Z" fill="#3D3630" />
      <path d="M112 44L104 28M118 42L116 24M124 44L128 28" stroke="#D9822B" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
};
