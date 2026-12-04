import React, { useEffect, useState } from 'react';
import { MascotId, MascotMood } from '../types/game';
import { sound } from '../utils/sound';

interface MascotCharacterProps {
  mascotId: MascotId;
  mood?: MascotMood;
  speechText?: string;
  size?: 'sm' | 'md' | 'lg';
  onTap?: () => void;
  showSpeech?: boolean;
  equippedAccessories?: {
    hat?: string;
    glasses?: string;
    necklace?: string;
  };
}

const MASCOT_INFO: Record<MascotId, { name: string; title: string; color: string }> = {
  kiko: {
    name: 'Kiko',
    title: 'Kucing Cerdas',
    color: 'amber',
  },
  robi: {
    name: 'Robi',
    title: 'Robot Hitung',
    color: 'sky',
  },
  bubu: {
    name: 'Bubu',
    title: 'Beruang Ceria',
    color: 'orange',
  },
  draco: {
    name: 'Draco',
    title: 'Naga Bintang Eksklusif',
    color: 'purple',
  },
  luna: {
    name: 'Luna',
    title: 'Rubah Bulan Eksklusif',
    color: 'cyan',
  },
  leo: {
    name: 'Leo',
    title: 'Singa Emas Kaisar',
    color: 'amber',
  },
  astra: {
    name: 'Astra',
    title: 'Unicorn Galaksi',
    color: 'fuchsia',
  },
};

export const MascotCharacter: React.FC<MascotCharacterProps> = ({
  mascotId,
  mood = 'idle',
  speechText,
  size = 'md',
  onTap,
  showSpeech = true,
  equippedAccessories,
}) => {
  const [internalMood, setInternalMood] = useState<MascotMood>(mood);
  const [isWiggling, setIsWiggling] = useState(false);
  const [activeSpeech, setActiveSpeech] = useState<string>('');

  useEffect(() => {
    setInternalMood(mood);
  }, [mood]);

  useEffect(() => {
    if (speechText) {
      setActiveSpeech(speechText);
    } else {
      // Default speech based on mood
      const defaultLines: Record<MascotMood, string[]> = {
        idle: [
          'Ayo kawan, kita berhitung bersama!',
          'Matematika itu seru dan menyenangkan lho!',
          'Pilih kuis dan raih bintang emasmu!',
        ],
        thinking: [
          'Hmm, kira-kira berapa ya hasilnya?',
          'Coba hitung pelan-pelan ya...',
          'Aku yakin kamu tahu jawabannya!',
        ],
        happy: [
          'Hebat sekali! Jawabanmu tepat!',
          'Wah, kamu pintar sekali!',
          'Luar biasa! Lanjutkan ya sahabat!',
        ],
        celebrating: [
          'Horeee! Kombo yang fantastis!',
          'Kamu juara matematika sejati!',
          'Bintang emas meluncur untukmu!',
        ],
        encouraging: [
          'Tidak apa-apa, ayo coba lagi ya!',
          'Kesalahan membuat kita semakin pintar!',
          'Pasti bisa! Jangan menyerah sahabat!',
        ],
      };
      const list = defaultLines[mood] || defaultLines.idle;
      const chosen = list[Math.floor(Math.random() * list.length)];
      setActiveSpeech(chosen);
    }
  }, [speechText, mood]);

  const handleMascotClick = () => {
    sound.playPop();
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 800);

    const funQuirks: Record<MascotId, string[]> = {
      kiko: ['Meong! Aku bangga padamu!', 'Matematika semanis ikan tuna!', 'Semangat berhitung!'],
      robi: ['Bip-bop! Kalkulator di otakku berbunyi gembira!', 'Logikamu 100% tepat!', 'Siap hitung lagi!'],
      bubu: ['Horeee! Beruang manis mendukungmu!', 'Pelukan hangat untuk juara cilik!', 'Ayo taklukkan angka!'],
      draco: [
        'Aum bintang! Matematika adalah kekuatan kosmik kita!',
        'Sayap nagaku membara penuh energi angka!',
        '100 Bintang Emas membangkitkan keajaiban sejati!',
      ],
      luna: [
        'Yip! Cahaya rembulan menuntun ketelitian pikiranmu!',
        'Tiga ekor bintangku bergoyang gembira melihat kepintaranmu!',
        '100 Bintang Emas membangkitkan pesona kosmik ajaib!',
      ],
      leo: [
        'Auman surya emas! Kita adalah kaisar matematika sejati!',
        'Mahkota suryaku berpijar melihat kecepatan hitungmu!',
        '150 Bintang Emas membuktikan keagungan raja angka!',
      ],
      astra: [
        'Neiiiigh! Keajaiban galaksi tak terbatas ada dalam pikiranmu!',
        'Tanduk pelangi kosmikku memancarkan rumus ajaib!',
        '200 Bintang Emas mengantarkanmu ke puncak semesta matematika!',
      ],
    };
    const list = funQuirks[mascotId];
    setActiveSpeech(list[Math.floor(Math.random() * list.length)]);

    if (onTap) {
      onTap();
    }
  };

  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-36 h-36 md:w-44 md:h-44',
    lg: 'w-48 h-48 md:w-56 md:h-56',
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Dynamic Speech Bubble */}
      {showSpeech && activeSpeech && (
        <div className="relative mb-3 max-w-xs md:max-w-sm px-4 py-2.5 bg-white border-2 border-amber-300 rounded-2xl shadow-md transition-all duration-300 transform animate-bounce-gentle">
          <p className="text-xs md:text-sm font-semibold text-slate-800 text-center leading-snug">
            {activeSpeech}
          </p>
          {/* Bubble Tail */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-amber-300 rotate-45" />
        </div>
      )}

      {/* Mascot SVG Visual Container */}
      <div className="relative">
        <div
          onClick={handleMascotClick}
          role="button"
          tabIndex={0}
          aria-label={`Maskot ${MASCOT_INFO[mascotId].name}`}
          className={`cursor-pointer transition-transform duration-300 active:scale-95 ${sizeClasses[size]} relative ${
            isWiggling ? 'animate-wiggle' : internalMood === 'happy' || internalMood === 'celebrating' ? 'animate-bounce' : 'animate-float-slow'
          }`}
        >
          {mascotId === 'kiko' && <KikoCatSvg mood={internalMood} />}
          {mascotId === 'robi' && <RobiRobotSvg mood={internalMood} />}
          {mascotId === 'bubu' && <BubuBearSvg mood={internalMood} />}
          {mascotId === 'draco' && <DracoDragonSvg mood={internalMood} />}
          {mascotId === 'luna' && <LunaFoxSvg mood={internalMood} />}
          {mascotId === 'leo' && <LeoLionSvg mood={internalMood} />}
          {mascotId === 'astra' && <AstraUnicornSvg mood={internalMood} />}

          {/* Dynamic Vector SVG Accessories Layer (1-to-1 matching 200x200 canvas) */}
          <MascotAccessoriesSvg equipped={equippedAccessories} mascotId={mascotId} />
        </div>
      </div>

      {/* Mascot Badge / Nameplate */}
      <div className="mt-1 flex items-center gap-1.5 px-3 py-1 bg-white/90 border border-slate-200/80 rounded-full shadow-sm text-xs font-bold text-slate-700">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
        <span>{MASCOT_INFO[mascotId].name}</span>
        <span className="text-slate-400 font-normal">({MASCOT_INFO[mascotId].title})</span>
      </div>
    </div>
  );
};

// ==========================================
// 1. KIKO THE SMART ORANGE CAT SVG
// ==========================================
function KikoCatSvg({ mood }: { mood: MascotMood }) {
  const isHappy = mood === 'happy' || mood === 'celebrating';
  const isEncouraging = mood === 'encouraging';
  const isThinking = mood === 'thinking';

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body Glow / Shadow */}
      <ellipse cx="100" cy="188" rx="55" ry="8" fill="#E2E8F0" />

      {/* Tail */}
      <path
        d="M145 150 C175 140 185 110 170 95 C160 85 150 95 155 105 C160 115 150 135 135 145"
        stroke="#EA580C"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
        className={isHappy ? 'animate-wiggle origin-bottom-left' : ''}
      />

      {/* Cat Body */}
      <ellipse cx="100" cy="145" rx="50" ry="42" fill="#FB923C" />
      {/* Tummy */}
      <ellipse cx="100" cy="150" rx="34" ry="30" fill="#FEF08A" />

      {/* Ears */}
      {/* Left Ear */}
      <path d="M55 75 L70 30 L95 65 Z" fill="#EA580C" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
      <path d="M62 70 L73 40 L88 65 Z" fill="#FCA5A5" />

      {/* Right Ear */}
      <path d="M145 75 L130 30 L105 65 Z" fill="#EA580C" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
      <path d="M138 70 L127 40 L112 65 Z" fill="#FCA5A5" />

      {/* Head */}
      <circle cx="100" cy="95" r="50" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />

      {/* Cheeks blush */}
      <ellipse cx="68" cy="108" rx="8" ry="5" fill="#FDA4AF" opacity="0.8" />
      <ellipse cx="132" cy="108" rx="8" ry="5" fill="#FDA4AF" opacity="0.8" />

      {/* Whiskers */}
      <line x1="40" y1="102" x2="65" y2="104" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
      <line x1="38" y1="112" x2="64" y2="110" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
      <line x1="160" y1="102" x2="135" y2="104" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
      <line x1="162" y1="112" x2="136" y2="110" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />

      {/* Eyes based on Mood */}
      {isHappy ? (
        <>
          {/* Joyful arched eyes ^^ */}
          <path d="M68 94 Q75 84 82 94" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M118 94 Q125 84 132 94" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      ) : isEncouraging ? (
        <>
          {/* Winking eye */}
          <path d="M68 93 Q75 85 82 93" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="125" cy="92" r="6" fill="#0F172A" />
          <circle cx="123" cy="89" r="2.5" fill="#FFFFFF" />
        </>
      ) : isThinking ? (
        <>
          {/* Eyes looking up thinking */}
          <circle cx="77" cy="88" r="6" fill="#0F172A" />
          <circle cx="79" cy="86" r="2" fill="#FFFFFF" />
          <circle cx="127" cy="88" r="6" fill="#0F172A" />
          <circle cx="129" cy="86" r="2" fill="#FFFFFF" />
        </>
      ) : (
        <>
          {/* Friendly standard eyes */}
          <circle cx="75" cy="92" r="6" fill="#0F172A" />
          <circle cx="73" cy="90" r="2.5" fill="#FFFFFF" />
          <circle cx="125" cy="92" r="6" fill="#0F172A" />
          <circle cx="123" cy="90" r="2.5" fill="#FFFFFF" />
        </>
      )}

      {/* Cat Nose & Mouth */}
      <polygon points="100,102 96,98 104,98" fill="#F43F5E" />
      <path d="M94 105 Q100 112 100 107 Q100 112 106 105" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Paws */}
      {isHappy ? (
        <>
          {/* Paws up cheering */}
          <ellipse cx="60" cy="125" rx="10" ry="14" fill="#FED7AA" stroke="#C2410C" strokeWidth="2.5" transform="rotate(-30 60 125)" />
          <ellipse cx="140" cy="125" rx="10" ry="14" fill="#FED7AA" stroke="#C2410C" strokeWidth="2.5" transform="rotate(30 140 125)" />
        </>
      ) : (
        <>
          <ellipse cx="78" cy="155" rx="11" ry="8" fill="#FED7AA" stroke="#C2410C" strokeWidth="2.5" />
          <ellipse cx="122" cy="155" rx="11" ry="8" fill="#FED7AA" stroke="#C2410C" strokeWidth="2.5" />
        </>
      )}

      {/* Floating Sparkles when Celebrating */}
      {isHappy && (
        <g className="animate-pulse">
          <path d="M30 60 L34 72 L46 76 L34 80 L30 92 L26 80 L14 76 L26 72 Z" fill="#FBBF24" />
          <path d="M165 45 L168 53 L176 56 L168 59 L165 67 L162 59 L154 56 L162 53 Z" fill="#38BDF8" />
        </g>
      )}
    </svg>
  );
}

// ==========================================
// 2. ROBI THE HELPFUL ROBOT SVG
// ==========================================
function RobiRobotSvg({ mood }: { mood: MascotMood }) {
  const isHappy = mood === 'happy' || mood === 'celebrating';
  const isThinking = mood === 'thinking';

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ground Shadow */}
      <ellipse cx="100" cy="186" rx="50" ry="7" fill="#CBD5E1" />

      {/* Antenna */}
      <line x1="100" y1="50" x2="100" y2="25" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="20" r="9" fill={isHappy ? '#F59E0B' : '#38BDF8'} stroke="#0284C7" strokeWidth="2" className={isHappy ? 'animate-ping' : ''} />
      <circle cx="100" cy="20" r="9" fill={isHappy ? '#F59E0B' : '#38BDF8'} />

      {/* Robot Ears / Bolts */}
      <rect x="36" y="75" width="12" height="22" rx="4" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
      <rect x="152" y="75" width="12" height="22" rx="4" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />

      {/* Head Box */}
      <rect x="44" y="48" width="112" height="78" rx="20" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
      <rect x="54" y="58" width="92" height="58" rx="14" fill="#0F172A" />

      {/* LED Screen Eyes */}
      {isHappy ? (
        <>
          {/* Cyan Joyful Arch Eyes ^^ */}
          <path d="M68 85 Q78 74 88 85" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M112 85 Q122 74 132 85" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="100" cy="98" r="4" fill="#F43F5E" />
        </>
      ) : isThinking ? (
        <>
          {/* Question / Curious LED */}
          <circle cx="78" cy="80" r="6" fill="#38BDF8" />
          <rect x="114" y="80" width="16" height="4" rx="2" fill="#38BDF8" />
        </>
      ) : (
        <>
          {/* Friendly glowing cyan eyes */}
          <circle cx="78" cy="82" r="7" fill="#38BDF8" />
          <circle cx="76" cy="80" r="3" fill="#FFFFFF" />
          <circle cx="122" cy="82" r="7" fill="#38BDF8" />
          <circle cx="120" cy="80" r="3" fill="#FFFFFF" />
          {/* Digital Smile */}
          <path d="M92 98 Q100 104 108 98" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Body */}
      <rect x="58" y="128" width="84" height="46" rx="14" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
      {/* Heart / Battery Meter on chest */}
      <rect x="74" y="136" width="52" height="26" rx="6" fill="#0F172A" />
      <path d="M100 144 C96 139 88 141 88 147 C88 153 100 159 100 159 C100 159 112 153 112 147 C112 141 104 139 100 144 Z" fill="#EF4444" className={isHappy ? 'animate-pulse' : ''} />

      {/* Arms */}
      {isHappy ? (
        <>
          {/* Waving / Joyful Arms */}
          <path d="M58 135 C38 120 28 100 35 90" stroke="#0284C7" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M142 135 C162 120 172 100 165 90" stroke="#0284C7" strokeWidth="10" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <path d="M58 142 C44 150 40 165 48 172" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M142 142 C156 150 160 165 152 172" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Feet */}
      <rect x="72" y="172" width="18" height="12" rx="4" fill="#334155" />
      <rect x="110" y="172" width="18" height="12" rx="4" fill="#334155" />
    </svg>
  );
}

// ==========================================
// 3. BUBU THE CHEERFUL HONEY BEAR SVG
// ==========================================
function BubuBearSvg({ mood }: { mood: MascotMood }) {
  const isHappy = mood === 'happy' || mood === 'celebrating';
  const isThinking = mood === 'thinking';

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ground Shadow */}
      <ellipse cx="100" cy="186" rx="54" ry="8" fill="#E2E8F0" />

      {/* Bear Ears */}
      <circle cx="58" cy="52" r="22" fill="#B45309" stroke="#78350F" strokeWidth="3" />
      <circle cx="58" cy="52" r="12" fill="#FDE68A" />

      <circle cx="142" cy="52" r="22" fill="#B45309" stroke="#78350F" strokeWidth="3" />
      <circle cx="142" cy="52" r="12" fill="#FDE68A" />

      {/* Bear Body */}
      <ellipse cx="100" cy="144" rx="54" ry="42" fill="#D97706" stroke="#92400E" strokeWidth="3" />
      {/* Apron / Tummy */}
      <ellipse cx="100" cy="148" rx="36" ry="32" fill="#FEF3C7" />

      {/* Bear Head */}
      <circle cx="100" cy="94" r="50" fill="#D97706" stroke="#92400E" strokeWidth="3" />

      {/* Muzzle */}
      <ellipse cx="100" cy="106" rx="24" ry="18" fill="#FEF3C7" />
      <ellipse cx="100" cy="98" rx="8" ry="6" fill="#451A03" />

      {/* Cheeks */}
      <ellipse cx="68" cy="104" rx="7" ry="5" fill="#FCA5A5" opacity="0.8" />
      <ellipse cx="132" cy="104" rx="7" ry="5" fill="#FCA5A5" opacity="0.8" />

      {/* Eyes */}
      {isHappy ? (
        <>
          <path d="M72 88 Q80 78 88 88" stroke="#451A03" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M112 88 Q120 78 128 88" stroke="#451A03" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      ) : isThinking ? (
        <>
          <circle cx="82" cy="84" r="6" fill="#451A03" />
          <circle cx="84" cy="82" r="2" fill="#FFFFFF" />
          <circle cx="122" cy="84" r="6" fill="#451A03" />
          <circle cx="124" cy="82" r="2" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <circle cx="80" cy="86" r="6" fill="#451A03" />
          <circle cx="78" cy="84" r="2.5" fill="#FFFFFF" />
          <circle cx="120" cy="86" r="6" fill="#451A03" />
          <circle cx="118" cy="84" r="2.5" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth */}
      <path d="M94 110 Q100 118 106 110" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Paws */}
      {isHappy ? (
        <>
          <ellipse cx="60" cy="120" rx="12" ry="15" fill="#B45309" stroke="#78350F" strokeWidth="2.5" transform="rotate(-35 60 120)" />
          <ellipse cx="140" cy="120" rx="12" ry="15" fill="#B45309" stroke="#78350F" strokeWidth="2.5" transform="rotate(35 140 120)" />
        </>
      ) : (
        <>
          <ellipse cx="76" cy="154" rx="12" ry="9" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="124" cy="154" rx="12" ry="9" fill="#B45309" stroke="#78350F" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

// ==========================================
// 4. DRACO THE EXCLUSIVE STAR DRAGON SVG
// ==========================================
function DracoDragonSvg({ mood }: { mood: MascotMood }) {
  const isHappy = mood === 'happy' || mood === 'celebrating';
  const isThinking = mood === 'thinking';
  const isEncouraging = mood === 'encouraging';

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Celestial Ground Glow */}
      <ellipse cx="100" cy="188" rx="56" ry="8" fill="#DDD6FE" opacity="0.9" />

      {/* Dragon Wings (Behind Body) */}
      {/* Left Wing */}
      <g className={isHappy ? 'animate-bounce origin-bottom-right' : 'animate-pulse'}>
        <path
          d="M60 120 C10 80, 20 40, 48 45 C42 65, 50 90, 68 115 Z"
          fill="#7C3AED"
          stroke="#5B21B6"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Wing Ribs & Gold Glow */}
        <path d="M48 45 C45 68, 55 92, 65 110" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="48" cy="45" r="3" fill="#FBBF24" />
      </g>

      {/* Right Wing */}
      <g className={isHappy ? 'animate-bounce origin-bottom-left' : 'animate-pulse'}>
        <path
          d="M140 120 C190 80, 180 40, 152 45 C158 65, 150 90, 132 115 Z"
          fill="#7C3AED"
          stroke="#5B21B6"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M152 45 C155 68, 145 92, 135 110" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="152" cy="45" r="3" fill="#FBBF24" />
      </g>

      {/* Curved Dragon Tail with Golden Star Tip */}
      <path
        d="M136 150 C165 152 184 135 178 115 C174 100 160 102 163 112 C166 122 152 138 130 144"
        fill="#6366F1"
        stroke="#4338CA"
        strokeWidth="3"
        strokeLinecap="round"
        className={isHappy ? 'animate-wiggle origin-bottom-left' : ''}
      />
      {/* Tail Star */}
      <polygon
        points="176,96 179,104 187,105 181,111 183,119 176,115 169,119 171,111 165,105 173,104"
        fill="#F59E0B"
        stroke="#D97706"
        strokeWidth="1.5"
      />

      {/* Dragon Body */}
      <ellipse cx="100" cy="142" rx="46" ry="40" fill="#6366F1" stroke="#4338CA" strokeWidth="3" />

      {/* Golden Segmented Belly Plate */}
      <ellipse cx="100" cy="146" rx="30" ry="28" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2" />
      <path d="M78 134 Q100 138 122 134" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M74 146 Q100 151 126 146" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M78 158 Q100 162 122 158" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Golden Dragon Horns on Head */}
      {/* Left Horn */}
      <path
        d="M72 65 C60 40 45 28 36 28 C45 42 55 58 64 74 Z"
        fill="#F59E0B"
        stroke="#D97706"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M42 34 C50 44 56 56 64 68" stroke="#FEF08A" strokeWidth="1.5" fill="none" />

      {/* Right Horn */}
      <path
        d="M128 65 C140 40 155 28 164 28 C155 42 145 58 136 74 Z"
        fill="#F59E0B"
        stroke="#D97706"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M158 34 C150 44 144 56 136 68" stroke="#FEF08A" strokeWidth="1.5" fill="none" />

      {/* Cute Dragon Spines / Head Crest */}
      <polygon points="100,32 106,44 94,44" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
      <polygon points="90,38 95,48 85,48" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
      <polygon points="110,38 115,48 105,48" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />

      {/* Dragon Head */}
      <circle cx="100" cy="90" r="48" fill="#6366F1" stroke="#4338CA" strokeWidth="3" />

      {/* Cute Dragon Ears */}
      <ellipse cx="50" cy="90" rx="8" ry="14" fill="#818CF8" stroke="#4338CA" strokeWidth="2" transform="rotate(-15 50 90)" />
      <ellipse cx="150" cy="90" rx="8" ry="14" fill="#818CF8" stroke="#4338CA" strokeWidth="2" transform="rotate(15 150 90)" />

      {/* Celestial Forehead Diamond Star */}
      <polygon points="100,56 104,64 112,68 104,72 100,80 96,72 88,68 96,64" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
      <circle cx="100" cy="68" r="2" fill="#FFFFFF" />

      {/* Cheeks Blush */}
      <ellipse cx="68" cy="102" rx="9" ry="5.5" fill="#F472B6" opacity="0.75" />
      <ellipse cx="132" cy="102" rx="9" ry="5.5" fill="#F472B6" opacity="0.75" />

      {/* Expressive Dragon Eyes */}
      {isHappy ? (
        <>
          {/* Joyful Star Arches ^^ */}
          <path d="M68 88 Q77 76 86 88" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M114 88 Q123 76 132 88" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <polygon points="77,80 79,83 83,83 80,85 81,89 77,86 73,89 74,85 71,83 75,83" fill="#F59E0B" />
          <polygon points="123,80 125,83 129,83 126,85 127,89 123,86 119,89 120,85 117,83 121,83" fill="#F59E0B" />
        </>
      ) : isThinking ? (
        <>
          <circle cx="78" cy="85" r="7" fill="#1E1B4B" />
          <circle cx="81" cy="82" r="3" fill="#FDE047" />
          <circle cx="82" cy="80" r="1.5" fill="#FFFFFF" />
          <circle cx="126" cy="85" r="7" fill="#1E1B4B" />
          <circle cx="129" cy="82" r="3" fill="#FDE047" />
          <circle cx="130" cy="80" r="1.5" fill="#FFFFFF" />
        </>
      ) : isEncouraging ? (
        <>
          <path d="M68 87 Q77 78 86 87" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="125" cy="88" r="7" fill="#1E1B4B" />
          <circle cx="123" cy="86" r="3" fill="#FDE047" />
          <circle cx="122" cy="84" r="1.5" fill="#FFFFFF" />
        </>
      ) : (
        <>
          {/* Starlight Dragon Eyes */}
          <circle cx="76" cy="88" r="8" fill="#1E1B4B" stroke="#4338CA" strokeWidth="1.5" />
          <circle cx="74" cy="86" r="4" fill="#F59E0B" />
          <circle cx="73" cy="84" r="2" fill="#FFFFFF" />
          <circle cx="124" cy="88" r="8" fill="#1E1B4B" stroke="#4338CA" strokeWidth="1.5" />
          <circle cx="122" cy="86" r="4" fill="#F59E0B" />
          <circle cx="121" cy="84" r="2" fill="#FFFFFF" />
        </>
      )}

      {/* Dragon Snout & Friendly Smile */}
      <ellipse cx="100" cy="100" rx="16" ry="9" fill="#818CF8" stroke="#4338CA" strokeWidth="1.5" />
      <circle cx="95" cy="98" r="1.8" fill="#312E81" />
      <circle cx="105" cy="98" r="1.8" fill="#312E81" />
      <path d="M93 103 Q100 110 107 103" stroke="#312E81" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Cute Dragon Paws */}
      {isHappy ? (
        <>
          <ellipse cx="58" cy="120" rx="10" ry="14" fill="#818CF8" stroke="#4338CA" strokeWidth="2" transform="rotate(-30 58 120)" />
          <ellipse cx="142" cy="120" rx="10" ry="14" fill="#818CF8" stroke="#4338CA" strokeWidth="2" transform="rotate(30 142 120)" />
        </>
      ) : (
        <>
          <ellipse cx="76" cy="155" rx="11" ry="8" fill="#818CF8" stroke="#4338CA" strokeWidth="2" />
          <ellipse cx="124" cy="155" rx="11" ry="8" fill="#818CF8" stroke="#4338CA" strokeWidth="2" />
        </>
      )}

      {/* Cosmic Starlight Particles */}
      <g className="animate-pulse">
        <polygon points="26,60 29,66 35,67 30,71 31,77 26,73 21,77 22,71 17,67 23,66" fill="#FBBF24" />
        <polygon points="174,68 176,73 181,74 177,78 178,83 174,80 170,83 171,78 167,74 172,73" fill="#A855F7" />
        <polygon points="100,16 102,21 107,22 103,26 104,31 100,28 96,31 97,26 93,22 98,21" fill="#F59E0B" />
      </g>
    </svg>
  );
}

// ==========================================
// 5. LUNA THE EXCLUSIVE CELESTIAL MOON FOX SVG
// ==========================================
function LunaFoxSvg({ mood }: { mood: MascotMood }) {
  const isHappy = mood === 'happy' || mood === 'celebrating';
  const isThinking = mood === 'thinking';
  const isEncouraging = mood === 'encouraging';

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Celestial Moon Mist Shadow */}
      <ellipse cx="100" cy="188" rx="55" ry="8" fill="#CFFAFE" opacity="0.9" />

      {/* 3 Mystical Fluffy Star-tipped Tails (Behind Body) */}
      {/* Left Tail */}
      <g className={isHappy ? 'animate-wiggle origin-bottom-right' : 'animate-float-slow'}>
        <path
          d="M65 140 C20 135 10 95 30 75 C45 60 60 85 62 105 Z"
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Tail Star Tip */}
        <polygon points="30,68 33,74 39,75 35,79 36,85 30,82 24,85 25,79 21,75 27,74" fill="#FBBF24" />
      </g>

      {/* Right Tail */}
      <g className={isHappy ? 'animate-wiggle origin-bottom-left' : 'animate-float-slow'}>
        <path
          d="M135 140 C180 135 190 95 170 75 C155 60 140 85 138 105 Z"
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Tail Star Tip */}
        <polygon points="170,68 173,74 179,75 175,79 176,85 170,82 164,85 165,79 161,75 167,74" fill="#FBBF24" />
      </g>

      {/* Center Main Fluffy Fox Tail */}
      <g className={isHappy ? 'animate-bounce origin-bottom' : ''}>
        <path
          d="M100 145 C135 135 155 85 125 55 C108 40 92 75 96 115 Z"
          fill="#F0F9FF"
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Celestial Crescent on Center Tail */}
        <path d="M128 56 A 6 6 0 0 0 134 66 A 8 8 0 0 1 128 56 Z" fill="#38BDF8" />
      </g>

      {/* Fox Body */}
      <ellipse cx="100" cy="144" rx="44" ry="38" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
      {/* Silvery Sky Belly */}
      <ellipse cx="100" cy="148" rx="28" ry="26" fill="#E0F2FE" />

      {/* Pointed Fox Ears */}
      {/* Left Fox Ear */}
      <path d="M52 75 L62 25 L92 65 Z" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M58 70 L65 35 L86 64 Z" fill="#BAE6FD" />
      {/* Ear Bell Charm */}
      <circle cx="52" cy="74" r="3.5" fill="#F59E0B" />

      {/* Right Fox Ear */}
      <path d="M148 75 L138 25 L108 65 Z" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M142 70 L135 35 L114 64 Z" fill="#BAE6FD" />
      {/* Ear Bell Charm */}
      <circle cx="148" cy="74" r="3.5" fill="#F59E0B" />

      {/* Fox Head */}
      <circle cx="100" cy="92" r="46" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />

      {/* Side Cheek Fluff */}
      <polygon points="56,98 42,106 58,110" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="144,98 158,106 142,110" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />

      {/* Glowing Crescent Moon Mark on Forehead */}
      <path
        d="M96 58 A 7 7 0 0 0 104 70 A 9 9 0 0 1 96 58 Z"
        fill="#38BDF8"
        stroke="#0284C7"
        strokeWidth="1.5"
        className="animate-pulse"
      />
      <circle cx="107" cy="62" r="1.5" fill="#F59E0B" />

      {/* Cheeks Blush */}
      <ellipse cx="68" cy="103" rx="8" ry="5" fill="#F472B6" opacity="0.8" />
      <ellipse cx="132" cy="103" rx="8" ry="5" fill="#F472B6" opacity="0.8" />

      {/* Soulful Anime Fox Eyes */}
      {isHappy ? (
        <>
          {/* Joyful Arches ^^ */}
          <path d="M68 89 Q77 78 86 89" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M114 89 Q123 78 132 89" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="77" cy="78" r="2" fill="#38BDF8" />
          <circle cx="123" cy="78" r="2" fill="#38BDF8" />
        </>
      ) : isThinking ? (
        <>
          <circle cx="78" cy="86" r="7" fill="#0C4A6E" />
          <circle cx="80" cy="83" r="3" fill="#38BDF8" />
          <circle cx="81" cy="81" r="1.5" fill="#FFFFFF" />
          <circle cx="126" cy="86" r="7" fill="#0C4A6E" />
          <circle cx="128" cy="83" r="3" fill="#38BDF8" />
          <circle cx="129" cy="81" r="1.5" fill="#FFFFFF" />
        </>
      ) : isEncouraging ? (
        <>
          <path d="M68 88 Q77 79 86 88" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="125" cy="89" r="7" fill="#0C4A6E" />
          <circle cx="123" cy="87" r="3" fill="#38BDF8" />
          <circle cx="122" cy="85" r="1.5" fill="#FFFFFF" />
        </>
      ) : (
        <>
          {/* Celestial Fox Eyes */}
          <circle cx="76" cy="89" r="8" fill="#0C4A6E" stroke="#0284C7" strokeWidth="1" />
          <circle cx="74" cy="87" r="4" fill="#38BDF8" />
          <circle cx="73" cy="85" r="2" fill="#FFFFFF" />
          <circle cx="76" cy="90" r="1" fill="#FDE047" />

          <circle cx="124" cy="89" r="8" fill="#0C4A6E" stroke="#0284C7" strokeWidth="1" />
          <circle cx="122" cy="87" r="4" fill="#38BDF8" />
          <circle cx="121" cy="85" r="2" fill="#FFFFFF" />
          <circle cx="124" cy="90" r="1" fill="#FDE047" />
        </>
      )}

      {/* Fox Snout & Smile */}
      <ellipse cx="100" cy="101" rx="13" ry="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
      <polygon points="100,99 97,96 103,96" fill="#0C4A6E" />
      <path d="M96 103 Q100 107 104 103" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Dainty Paws */}
      {isHappy ? (
        <>
          <ellipse cx="62" cy="122" rx="9" ry="13" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" transform="rotate(-30 62 122)" />
          <ellipse cx="138" cy="122" rx="9" ry="13" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" transform="rotate(30 138 122)" />
        </>
      ) : (
        <>
          <ellipse cx="78" cy="156" rx="10" ry="7" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <ellipse cx="122" cy="156" rx="10" ry="7" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
        </>
      )}

      {/* Floating Moon Stars & Embers */}
      <g className="animate-pulse">
        <path d="M25 65 A 4 4 0 0 0 31 72 A 6 6 0 0 1 25 65 Z" fill="#38BDF8" />
        <polygon points="176,58 178,63 183,64 179,68 180,73 176,70 172,73 173,68 169,64 174,63" fill="#FBBF24" />
        <circle cx="100" cy="20" r="2.5" fill="#38BDF8" />
      </g>
    </svg>
  );
}

// ==========================================
// 6. LEO THE IMPERIAL GOLDEN SUN LION SVG (150⭐)
// ==========================================
function LeoLionSvg({ mood }: { mood: MascotMood }) {
  const isHappy = mood === 'happy' || mood === 'celebrating';
  const isThinking = mood === 'thinking';
  const isEncouraging = mood === 'encouraging';

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Solar Ground Shadow */}
      <ellipse cx="100" cy="188" rx="56" ry="8" fill="#FEF08A" opacity="0.8" />

      {/* Solar Flare Rays Aura (Behind Mane) */}
      <g className={isHappy ? 'animate-spin-slow origin-center' : 'animate-pulse'}>
        <circle cx="100" cy="92" r="62" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="6 8" opacity="0.8" />
        <polygon points="100,20 104,28 96,28" fill="#F59E0B" />
        <polygon points="100,164 104,156 96,156" fill="#F59E0B" />
        <polygon points="28,92 36,96 36,88" fill="#F59E0B" />
        <polygon points="172,92 164,96 164,88" fill="#F59E0B" />
        <polygon points="48,42 56,48 50,54" fill="#FBBF24" />
        <polygon points="152,42 144,48 150,54" fill="#FBBF24" />
        <polygon points="48,142 56,136 50,130" fill="#FBBF24" />
        <polygon points="152,142 144,136 150,130" fill="#FBBF24" />
      </g>

      {/* Wagging Lion Tail with Golden Fluffy Tuft */}
      <path
        d="M136 148 C165 145 180 120 168 95 C162 85 150 92 154 102 C158 112 146 132 130 142"
        stroke="#D97706"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        className={isHappy ? 'animate-wiggle origin-bottom-left' : ''}
      />
      {/* Golden Tail Tuft */}
      <ellipse cx="168" cy="92" rx="10" ry="14" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" transform="rotate(25 168 92)" />

      {/* Fluffy Golden Sun Lion Mane (Behind Head) */}
      <circle cx="100" cy="92" r="54" fill="#F59E0B" stroke="#D97706" strokeWidth="3" />
      <g fill="#D97706">
        <circle cx="56" cy="62" r="14" />
        <circle cx="78" cy="46" r="14" />
        <circle cx="100" cy="42" r="14" />
        <circle cx="122" cy="46" r="14" />
        <circle cx="144" cy="62" r="14" />
        <circle cx="152" cy="84" r="14" />
        <circle cx="150" cy="108" r="14" />
        <circle cx="138" cy="128" r="14" />
        <circle cx="118" cy="138" r="14" />
        <circle cx="100" cy="140" r="14" />
        <circle cx="82" cy="138" r="14" />
        <circle cx="62" cy="128" r="14" />
        <circle cx="50" cy="108" r="14" />
        <circle cx="48" cy="84" r="14" />
      </g>
      <circle cx="100" cy="92" r="48" fill="#FBBF24" />

      {/* Lion Body */}
      <ellipse cx="100" cy="144" rx="42" ry="36" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
      {/* Imperial Sun Belly */}
      <ellipse cx="100" cy="148" rx="26" ry="24" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1.5" />
      {/* Sun Crest on Chest */}
      <circle cx="100" cy="142" r="7" fill="#F59E0B" />
      <circle cx="100" cy="142" r="4" fill="#FEF08A" />

      {/* Cute Rounded Lion Ears */}
      <circle cx="62" cy="56" r="13" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
      <circle cx="62" cy="56" r="8" fill="#FDE68A" />
      <circle cx="138" cy="56" r="13" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
      <circle cx="138" cy="56" r="8" fill="#FDE68A" />

      {/* Lion Cub Head */}
      <circle cx="100" cy="92" r="40" fill="#FCD34D" stroke="#D97706" strokeWidth="2.5" />

      {/* Royal Sun Crown */}
      <g transform="translate(74, 34)">
        <polygon points="0,22 8,6 26,14 44,6 52,22" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
        <rect x="0" y="20" width="52" height="6" rx="2" fill="#D97706" />
        <circle cx="26" cy="10" r="3.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />
        <circle cx="12" cy="16" r="2.5" fill="#10B981" />
        <circle cx="40" cy="16" r="2.5" fill="#10B981" />
      </g>

      {/* Cheeks Blush */}
      <ellipse cx="72" cy="102" rx="7" ry="4.5" fill="#FCA5A5" opacity="0.8" />
      <ellipse cx="128" cy="102" rx="7" ry="4.5" fill="#FCA5A5" opacity="0.8" />

      {/* Expressive Lion Eyes */}
      {isHappy ? (
        <>
          <path d="M72 88 Q80 78 88 88" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M112 88 Q120 78 128 88" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="80" cy="78" r="2" fill="#F59E0B" />
          <circle cx="120" cy="78" r="2" fill="#F59E0B" />
        </>
      ) : isThinking ? (
        <>
          <circle cx="80" cy="86" r="6.5" fill="#451A03" />
          <circle cx="82" cy="83" r="2.5" fill="#FEF08A" />
          <circle cx="120" cy="86" r="6.5" fill="#451A03" />
          <circle cx="122" cy="83" r="2.5" fill="#FEF08A" />
        </>
      ) : isEncouraging ? (
        <>
          <path d="M72 87 Q80 79 88 87" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="120" cy="87" r="6.5" fill="#451A03" />
          <circle cx="118" cy="85" r="2.5" fill="#FEF08A" />
        </>
      ) : (
        <>
          {/* Majestic Amber Eyes */}
          <circle cx="78" cy="88" r="7.5" fill="#451A03" stroke="#D97706" strokeWidth="1" />
          <circle cx="76" cy="86" r="4" fill="#F59E0B" />
          <circle cx="75" cy="84" r="1.8" fill="#FFFFFF" />
          <circle cx="122" cy="88" r="7.5" fill="#451A03" stroke="#D97706" strokeWidth="1" />
          <circle cx="120" cy="86" r="4" fill="#F59E0B" />
          <circle cx="119" cy="84" r="1.8" fill="#FFFFFF" />
        </>
      )}

      {/* Lion Snout, Nose & Cute Whiskers */}
      <ellipse cx="100" cy="100" rx="14" ry="9" fill="#FEF08A" stroke="#D97706" strokeWidth="1.5" />
      <polygon points="100,98 96,94 104,94" fill="#78350F" />
      <path d="M96 102 Q100 106 104 102" stroke="#78350F" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="91" cy="99" r="1" fill="#78350F" />
      <circle cx="89" cy="101" r="1" fill="#78350F" />
      <circle cx="109" cy="99" r="1" fill="#78350F" />
      <circle cx="111" cy="101" r="1" fill="#78350F" />

      {/* Paws */}
      {isHappy ? (
        <>
          <ellipse cx="64" cy="122" rx="10" ry="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2" transform="rotate(-30 64 122)" />
          <ellipse cx="136" cy="122" rx="10" ry="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2" transform="rotate(30 136 122)" />
        </>
      ) : (
        <>
          <ellipse cx="78" cy="156" rx="11" ry="8" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <ellipse cx="122" cy="156" rx="11" ry="8" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
        </>
      )}

      {/* Solar Sparks */}
      <g className="animate-pulse">
        <polygon points="26,50 29,56 35,57 30,61 31,67 26,63 21,67 22,61 17,57 23,56" fill="#F59E0B" />
        <polygon points="174,45 176,50 181,51 177,55 178,60 174,57 170,60 171,55 167,51 172,50" fill="#FBBF24" />
      </g>
    </svg>
  );
}

// ==========================================
// 7. ASTRA THE SUPREME COSMIC GALAXY UNICORN SVG (200⭐)
// ==========================================
function AstraUnicornSvg({ mood }: { mood: MascotMood }) {
  const isHappy = mood === 'happy' || mood === 'celebrating';
  const isThinking = mood === 'thinking';
  const isEncouraging = mood === 'encouraging';

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Iridescent Galaxy Mist Ground Glow */}
      <ellipse cx="100" cy="188" rx="56" ry="8" fill="#F5D0FE" opacity="0.9" />

      {/* Celestial Unicorn Wings (Behind Body) */}
      <g className={isHappy ? 'animate-bounce origin-bottom-right' : 'animate-pulse'}>
        <path
          d="M60 118 C12 85 20 45 46 50 C42 70 50 95 68 112 Z"
          fill="#E9D5FF"
          stroke="#9333EA"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M46 50 C44 72 52 95 64 110" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
      <g className={isHappy ? 'animate-bounce origin-bottom-left' : 'animate-pulse'}>
        <path
          d="M140 118 C188 85 180 45 154 50 C158 70 150 95 132 112 Z"
          fill="#E9D5FF"
          stroke="#9333EA"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M154 50 C156 72 148 95 136 110" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* Flowing Rainbow Galaxy Tail */}
      <path
        d="M136 148 C175 142 188 115 174 90 C166 78 152 86 156 98 C160 110 148 132 130 142"
        fill="#C084FC"
        stroke="#9333EA"
        strokeWidth="2.5"
        className={isHappy ? 'animate-wiggle origin-bottom-left' : ''}
      />
      <path d="M142 144 C170 138 178 118 168 100" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M146 146 C168 140 172 125 165 110" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Silvery Pastel Unicorn Body */}
      <ellipse cx="100" cy="144" rx="44" ry="38" fill="#FAF5FF" stroke="#9333EA" strokeWidth="2.5" />
      {/* Galaxy Belly Plate */}
      <ellipse cx="100" cy="148" rx="28" ry="26" fill="#F3E8FF" />
      <circle cx="100" cy="146" r="4" fill="#F472B6" />

      {/* Flowing Rainbow Galaxy Mane (Behind Ears/Head) */}
      <path d="M68 65 C55 35 62 15 76 25 C64 45 72 65 74 75 Z" fill="#38BDF8" />
      <path d="M132 65 C145 35 138 15 124 25 C136 45 128 65 126 75 Z" fill="#C084FC" />
      <path d="M80 50 C74 30 82 18 90 26 C84 40 88 55 90 62 Z" fill="#F472B6" />
      <path d="M120 50 C126 30 118 18 110 26 C116 40 112 55 110 62 Z" fill="#FDE047" />

      {/* Unicorn Head */}
      <circle cx="100" cy="92" r="44" fill="#FAF5FF" stroke="#9333EA" strokeWidth="2.5" />

      {/* Pointed Cute Unicorn Ears */}
      <path d="M56 72 L62 30 L86 64 Z" fill="#FAF5FF" stroke="#9333EA" strokeWidth="2" strokeLinejoin="round" />
      <path d="M62 66 L66 38 L80 62 Z" fill="#F5D0FE" />
      <path d="M144 72 L138 30 L114 64 Z" fill="#FAF5FF" stroke="#9333EA" strokeWidth="2" strokeLinejoin="round" />
      <path d="M138 66 L134 38 L120 62 Z" fill="#F5D0FE" />

      {/* Spiraling Golden Crystal Star Horn */}
      <g transform="translate(100, 25)">
        <polygon points="0,0 8,36 -8,36" fill="#FBBF24" stroke="#D97706" strokeWidth="2" strokeLinejoin="round" />
        <line x1="-5" y1="28" x2="6" y2="24" stroke="#FDE68A" strokeWidth="2" />
        <line x1="-4" y1="18" x2="4" y2="15" stroke="#FDE68A" strokeWidth="2" />
        <line x1="-2" y1="9" x2="2" y2="7" stroke="#FDE68A" strokeWidth="1.5" />
        {/* Gleaming Star on Horn Tip */}
        <polygon points="0,-8 2,-2 8,0 2,2 0,8 -2,2 -8,0 -2,-2" fill="#FDE047" className="animate-spin-slow origin-center" />
      </g>

      {/* Celestial Forehead Diamond */}
      <polygon points="100,60 103,66 109,69 103,72 100,78 97,72 91,69 97,66" fill="#C084FC" />
      <circle cx="100" cy="69" r="2" fill="#FFFFFF" />

      {/* Cheeks Blush */}
      <ellipse cx="68" cy="103" rx="8" ry="5" fill="#F472B6" opacity="0.8" />
      <ellipse cx="132" cy="103" rx="8" ry="5" fill="#F472B6" opacity="0.8" />

      {/* Starry Cosmic Eyes */}
      {isHappy ? (
        <>
          <path d="M68 89 Q77 78 86 89" stroke="#581C87" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M114 89 Q123 78 132 89" stroke="#581C87" strokeWidth="4" strokeLinecap="round" fill="none" />
          <polygon points="77,78 79,81 83,81 80,83 81,87 77,84 73,87 74,83 71,81 75,81" fill="#FBBF24" />
          <polygon points="123,78 125,81 129,81 126,83 127,87 123,84 119,87 120,83 117,81 121,81" fill="#FBBF24" />
        </>
      ) : isThinking ? (
        <>
          <circle cx="78" cy="86" r="7" fill="#3B0764" />
          <circle cx="80" cy="83" r="3" fill="#C084FC" />
          <circle cx="81" cy="81" r="1.5" fill="#FFFFFF" />
          <circle cx="126" cy="86" r="7" fill="#3B0764" />
          <circle cx="128" cy="83" r="3" fill="#C084FC" />
          <circle cx="129" cy="81" r="1.5" fill="#FFFFFF" />
        </>
      ) : isEncouraging ? (
        <>
          <path d="M68 88 Q77 79 86 88" stroke="#581C87" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="125" cy="89" r="7" fill="#3B0764" />
          <circle cx="123" cy="87" r="3" fill="#C084FC" />
          <circle cx="122" cy="85" r="1.5" fill="#FFFFFF" />
        </>
      ) : (
        <>
          {/* Deep Galaxy Eyes with Starlight Reflections */}
          <circle cx="76" cy="89" r="8" fill="#3B0764" stroke="#9333EA" strokeWidth="1" />
          <circle cx="74" cy="87" r="4" fill="#C084FC" />
          <circle cx="73" cy="85" r="2" fill="#FFFFFF" />
          <circle cx="76" cy="90" r="1" fill="#38BDF8" />

          <circle cx="124" cy="89" r="8" fill="#3B0764" stroke="#9333EA" strokeWidth="1" />
          <circle cx="122" cy="87" r="4" fill="#C084FC" />
          <circle cx="121" cy="85" r="2" fill="#FFFFFF" />
          <circle cx="124" cy="90" r="1" fill="#38BDF8" />
        </>
      )}

      {/* Unicorn Snout & Smile */}
      <ellipse cx="100" cy="102" rx="14" ry="8" fill="#FAF5FF" stroke="#9333EA" strokeWidth="1.5" />
      <circle cx="96" cy="100" r="1.5" fill="#9333EA" />
      <circle cx="104" cy="100" r="1.5" fill="#9333EA" />
      <path d="M96 104 Q100 108 104 104" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Dainty Golden Hooves */}
      {isHappy ? (
        <>
          <ellipse cx="62" cy="122" rx="9" ry="13" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" transform="rotate(-30 62 122)" />
          <ellipse cx="62" cy="130" rx="7" ry="4" fill="#FBBF24" />
          <ellipse cx="138" cy="122" rx="9" ry="13" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" transform="rotate(30 138 122)" />
          <ellipse cx="138" cy="130" rx="7" ry="4" fill="#FBBF24" />
        </>
      ) : (
        <>
          <ellipse cx="78" cy="156" rx="10" ry="7" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" />
          <ellipse cx="78" cy="160" rx="8" ry="3" fill="#FBBF24" />
          <ellipse cx="122" cy="156" rx="10" ry="7" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" />
          <ellipse cx="122" cy="160" rx="8" ry="3" fill="#FBBF24" />
        </>
      )}

      {/* Cosmic Rainbow Galaxy Dust Particles */}
      <g className="animate-pulse">
        <polygon points="26,60 28,65 33,66 29,70 30,75 26,72 22,75 23,70 19,66 24,65" fill="#F472B6" />
        <polygon points="174,55 176,60 181,61 177,65 178,70 174,67 170,70 171,65 167,61 172,60" fill="#38BDF8" />
        <circle cx="36" cy="120" r="3" fill="#FDE047" />
        <circle cx="164" cy="120" r="3" fill="#C084FC" />
      </g>
    </svg>
  );
}

// ==========================================
// 8. DYNAMIC VECTOR ACCESSORIES SVG LAYER
// ==========================================
interface MascotAccessoriesSvgProps {
  equipped?: {
    hat?: string;
    glasses?: string;
    necklace?: string;
  };
  mascotId: MascotId;
}

function MascotAccessoriesSvg({ equipped, mascotId }: MascotAccessoriesSvgProps) {
  if (!equipped || (!equipped.hat && !equipped.glasses && !equipped.necklace)) {
    return null;
  }

  // Tailored Y-offsets for each character
  const hatY =
    mascotId === 'robi'
      ? 24
      : mascotId === 'bubu'
      ? 22
      : mascotId === 'draco' || mascotId === 'luna'
      ? 20
      : mascotId === 'leo'
      ? 21
      : mascotId === 'astra'
      ? 18
      : 23;
  const eyeY =
    mascotId === 'robi'
      ? 82
      : mascotId === 'bubu'
      ? 86
      : mascotId === 'draco' || mascotId === 'luna'
      ? 88
      : mascotId === 'leo'
      ? 90
      : mascotId === 'astra'
      ? 86
      : 91;
  const neckY =
    mascotId === 'robi'
      ? 134
      : mascotId === 'bubu'
      ? 138
      : mascotId === 'draco' || mascotId === 'luna'
      ? 140
      : mascotId === 'leo'
      ? 142
      : mascotId === 'astra'
      ? 140
      : 142;

  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-md select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ----------------- HATS ----------------- */}
      {equipped.hat === 'hat_scholar' && (
        <g transform={`translate(68, ${hatY})`}>
          <polygon points="32,0 64,12 32,24 0,12" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="20" y="18" width="24" height="10" rx="3" fill="#334155" />
          <line x1="45" y1="14" x2="56" y2="30" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="56" cy="30" r="3.5" fill="#F59E0B" />
        </g>
      )}

      {equipped.hat === 'hat_crown' && (
        <g transform={`translate(70, ${hatY - 8})`}>
          <polygon points="0,30 5,6 20,18 30,2 40,18 55,6 60,30" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="0" y="27" width="60" height="7" rx="2" fill="#D97706" />
          <circle cx="15" cy="30.5" r="2.5" fill="#EF4444" />
          <circle cx="30" cy="30.5" r="3" fill="#10B981" />
          <circle cx="45" cy="30.5" r="2.5" fill="#EF4444" />
          <circle cx="5" cy="6" r="2.5" fill="#FDE68A" />
          <circle cx="30" cy="2" r="3" fill="#FDE68A" />
          <circle cx="55" cy="6" r="2.5" fill="#FDE68A" />
        </g>
      )}

      {equipped.hat === 'hat_chef' && (
        <g transform={`translate(68, ${hatY - 14})`}>
          <ellipse cx="32" cy="18" rx="28" ry="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="20" cy="14" rx="16" ry="12" fill="#FFFFFF" />
          <ellipse cx="44" cy="14" rx="16" ry="12" fill="#FFFFFF" />
          <ellipse cx="32" cy="10" rx="18" ry="10" fill="#FFFFFF" />
          <rect x="14" y="26" width="36" height="12" rx="2" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <line x1="23" y1="26" x2="23" y2="38" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="32" y1="26" x2="32" y2="38" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="41" y1="26" x2="41" y2="38" stroke="#E2E8F0" strokeWidth="1.5" />
        </g>
      )}

      {equipped.hat === 'hat_pirate' && (
        <g transform={`translate(62, ${hatY - 8})`}>
          <path d="M4 30 C12 12, 38 8, 72 30 C64 4, 12 4, 4 30 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M12 28 C26 14, 50 14, 64 28" stroke="#F59E0B" strokeWidth="2.5" fill="none" />
          <circle cx="38" cy="17" r="4" fill="#FFFFFF" />
          <line x1="33" y1="21" x2="43" y2="23" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="33" y1="23" x2="43" y2="21" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}

      {equipped.hat === 'hat_astro' && (
        <g transform={`translate(60, ${hatY - 6})`}>
          <ellipse cx="40" cy="30" rx="36" ry="26" fill="#F8FAFC" stroke="#0284C7" strokeWidth="3" fillOpacity="0.85" />
          <ellipse cx="40" cy="30" rx="26" ry="16" fill="#F59E0B" stroke="#D97706" strokeWidth="2" fillOpacity="0.8" />
          <path d="M22 25 Q35 20 48 23" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" fill="none" />
          <rect x="0" y="26" width="6" height="8" rx="2" fill="#0284C7" />
          <rect x="74" y="26" width="6" height="8" rx="2" fill="#0284C7" />
        </g>
      )}

      {equipped.hat === 'hat_wizard' && (
        <g transform={`translate(68, ${hatY - 18})`}>
          <path d="M4 38 L32 0 L60 38 Z" fill="#6366F1" stroke="#4338CA" strokeWidth="2.5" />
          <ellipse cx="32" cy="38" rx="34" ry="7" fill="#4F46E5" stroke="#3730A3" strokeWidth="2" />
          <polygon points="32,14 34,18 39,18 35,21 37,25 32,22 27,25 29,21 25,18 30,18" fill="#FDE047" />
          <polygon points="20,28 21,30 24,30 22,32 23,34 20,32 17,34 18,32 16,30 19,30" fill="#FDE047" />
        </g>
      )}

      {equipped.hat === 'hat_knight' && (
        <g transform={`translate(64, ${hatY - 10})`}>
          <rect x="10" y="14" width="52" height="26" rx="8" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <line x1="16" y1="26" x2="56" y2="26" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <path d="M36 14 C36 2, 48 2, 54 8" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )}

      {equipped.hat === 'hat_detective' && (
        <g transform={`translate(64, ${hatY - 6})`}>
          <ellipse cx="36" cy="24" rx="32" ry="14" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          <path d="M12 24 C14 10, 58 10, 60 24 Z" fill="#B45309" />
          <ellipse cx="10" cy="24" rx="8" ry="4" fill="#78350F" />
          <ellipse cx="62" cy="24" rx="8" ry="4" fill="#78350F" />
        </g>
      )}

      {equipped.hat === 'hat_viking' && (
        <g transform={`translate(62, ${hatY - 6})`}>
          <ellipse cx="38" cy="26" rx="30" ry="15" fill="#64748B" stroke="#334155" strokeWidth="2.5" />
          <path d="M12 24 C4 18, 0 8, 2 0 C10 8, 16 16, 16 24 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          <path d="M64 24 C72 18, 76 8, 74 0 C66 8, 60 16, 60 24 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        </g>
      )}

      {equipped.hat === 'hat_ninja' && (
        <g transform={`translate(64, ${hatY + 4})`}>
          <rect x="0" y="8" width="72" height="12" rx="4" fill="#DC2626" stroke="#991B1B" strokeWidth="2" />
          <circle cx="36" cy="14" r="3.5" fill="#FEF08A" />
        </g>
      )}

      {equipped.hat === 'hat_party' && (
        <g transform={`translate(74, ${hatY - 16})`}>
          <polygon points="26,0 48,36 4,36" fill="#EC4899" stroke="#DB2777" strokeWidth="2" />
          <circle cx="26" cy="0" r="4.5" fill="#FBBF24" />
          <line x1="16" y1="18" x2="36" y2="18" stroke="#38BDF8" strokeWidth="3" />
          <line x1="10" y1="28" x2="42" y2="28" stroke="#10B981" strokeWidth="3" />
        </g>
      )}

      {equipped.hat === 'hat_propeller' && (
        <g transform={`translate(66, ${hatY - 6})`}>
          <path d="M6 28 C10 12, 58 12, 62 28 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" />
          <line x1="34" y1="12" x2="34" y2="4" stroke="#64748B" strokeWidth="3" />
          <ellipse cx="34" cy="4" rx="20" ry="3" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
          <circle cx="34" cy="4" r="2.5" fill="#F59E0B" />
        </g>
      )}

      {equipped.hat === 'hat_crystal_crown' && (
        <g transform={`translate(68, ${hatY - 12})`}>
          <polygon points="0,32 6,8 18,20 32,2 46,20 58,8 64,32" fill="#38BDF8" fillOpacity="0.85" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="0" y="28" width="64" height="6" rx="2" fill="#0284C7" />
          <circle cx="32" cy="2" r="3" fill="#FFFFFF" />
          <circle cx="6" cy="8" r="2.5" fill="#E0F2FE" />
          <circle cx="58" cy="8" r="2.5" fill="#E0F2FE" />
          <polygon points="32,10 36,18 32,24 28,18" fill="#FFFFFF" fillOpacity="0.9" />
        </g>
      )}

      {equipped.hat === 'hat_dino' && (
        <g transform={`translate(64, ${hatY - 14})`}>
          <path d="M8 36 C8 12, 64 12, 64 36 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <polygon points="20,16 26,4 32,16" fill="#F59E0B" />
          <polygon points="34,14 40,2 46,14" fill="#F59E0B" />
          <polygon points="48,16 54,6 58,18" fill="#F59E0B" />
          <circle cx="24" cy="26" r="3.5" fill="#FFFFFF" />
          <circle cx="25" cy="26" r="1.8" fill="#0F172A" />
        </g>
      )}

      {equipped.hat === 'hat_bunny' && (
        <g transform={`translate(66, ${hatY - 24})`}>
          <path d="M12 42 C4 20, 10 2, 20 2 C28 2, 26 22, 24 42 Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
          <path d="M14 36 C10 22, 14 8, 20 8 C24 8, 22 22, 20 36 Z" fill="#F472B6" />
          <path d="M44 42 C42 22, 40 2, 48 2 C58 2, 64 20, 56 42 Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
          <path d="M48 36 C46 22, 44 8, 48 8 C54 8, 58 22, 54 36 Z" fill="#F472B6" />
          <rect x="8" y="38" width="52" height="6" rx="3" fill="#EC4899" />
        </g>
      )}

      {equipped.hat === 'hat_samurai' && (
        <g transform={`translate(62, ${hatY - 14})`}>
          <path d="M6 34 C10 14, 66 14, 70 34 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M16 24 Q38 4 60 24 Q38 12 16 24 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="38" cy="18" r="4.5" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
          <rect x="12" y="30" width="52" height="6" rx="2" fill="#B45309" />
        </g>
      )}

      {equipped.hat === 'hat_cowboy' && (
        <g transform={`translate(56, ${hatY - 12})`}>
          <ellipse cx="44" cy="30" rx="42" ry="12" fill="#78350F" stroke="#451A03" strokeWidth="2.5" />
          <path d="M22 28 C24 10, 64 10, 66 28 Z" fill="#92400E" stroke="#451A03" strokeWidth="2" />
          <rect x="22" y="24" width="44" height="4" fill="#B45309" />
          <polygon points="44,20 46,24 50,24 47,26 48,30 44,27 40,30 41,26 38,24 42,24" fill="#FDE047" />
        </g>
      )}

      {equipped.hat === 'hat_unicorn' && (
        <g transform={`translate(74, ${hatY - 26})`}>
          <polygon points="26,0 34,42 18,42" fill="#FDE047" stroke="#EAB308" strokeWidth="2" />
          <line x1="20" y1="34" x2="32" y2="30" stroke="#F43F5E" strokeWidth="2.5" />
          <line x1="21" y1="24" x2="31" y2="20" stroke="#3B82F6" strokeWidth="2.5" />
          <line x1="23" y1="14" x2="29" y2="10" stroke="#10B981" strokeWidth="2.5" />
          <circle cx="26" cy="0" r="3" fill="#FFFFFF" />
        </g>
      )}

      {equipped.hat === 'hat_mushroom' && (
        <g transform={`translate(60, ${hatY - 16})`}>
          <ellipse cx="40" cy="26" rx="38" ry="22" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.5" />
          <ellipse cx="40" cy="34" rx="36" ry="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="24" cy="20" r="5" fill="#FFFFFF" />
          <circle cx="56" cy="20" r="5" fill="#FFFFFF" />
          <circle cx="40" cy="14" r="6" fill="#FFFFFF" />
        </g>
      )}

      {equipped.hat === 'hat_cat_ears' && (
        <g transform={`translate(68, ${hatY - 16})`}>
          <polygon points="8,32 16,6 30,30" fill="#FB923C" stroke="#EA580C" strokeWidth="2" />
          <polygon points="12,28 16,14 24,28" fill="#F472B6" />
          <polygon points="36,30 50,6 58,32" fill="#FB923C" stroke="#EA580C" strokeWidth="2" />
          <polygon points="42,28 50,14 54,28" fill="#F472B6" />
          <rect x="12" y="28" width="42" height="5" rx="2.5" fill="#EA580C" />
        </g>
      )}

      {/* ----------------- GLASSES ----------------- */}
      {equipped.glasses === 'glass_round' && (
        <g transform={`translate(0, ${eyeY - 90})`}>
          <circle cx="75" cy="90" r="14" fill="#FFFFFF" fillOpacity="0.35" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="125" cy="90" r="14" fill="#FFFFFF" fillOpacity="0.35" stroke="#1E293B" strokeWidth="3.5" />
          <line x1="89" y1="90" x2="111" y2="90" stroke="#1E293B" strokeWidth="3.5" />
          <line x1="70" y1="84" x2="74" y2="88" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <line x1="120" y1="84" x2="124" y2="88" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        </g>
      )}

      {equipped.glasses === 'glass_cool' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <path d="M60 82 L90 82 C90 96, 85 102, 65 102 C58 102, 58 92, 60 82 Z" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
          <path d="M110 82 L140 82 C142 92, 142 102, 135 102 C115 102, 110 96, 110 82 Z" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
          <line x1="90" y1="84" x2="110" y2="84" stroke="#0F172A" strokeWidth="4" />
          <line x1="66" y1="86" x2="72" y2="96" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <line x1="116" y1="86" x2="122" y2="96" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        </g>
      )}

      {equipped.glasses === 'glass_star' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <polygon points="75,76 79,85 89,85 81,91 84,101 75,95 66,101 69,91 61,85 71,85" fill="#FBBF24" fillOpacity="0.75" stroke="#D97706" strokeWidth="2.5" />
          <polygon points="125,76 129,85 139,85 131,91 134,101 125,95 116,101 119,91 111,85 121,85" fill="#FBBF24" fillOpacity="0.75" stroke="#D97706" strokeWidth="2.5" />
          <path d="M89 87 Q100 83 111 87" stroke="#D97706" strokeWidth="3" fill="none" />
        </g>
      )}

      {equipped.glasses === 'glass_heart' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <path d="M75 96 C62 82, 60 76, 68 72 C74 69, 78 74, 75 78 C72 74, 76 69, 82 72 C90 76, 88 82, 75 96 Z" fill="#F43F5E" fillOpacity="0.8" stroke="#BE123C" strokeWidth="2" />
          <path d="M125 96 C112 82, 110 76, 118 72 C124 69, 128 74, 125 78 C122 74, 126 69, 132 72 C140 76, 138 82, 125 96 Z" fill="#F43F5E" fillOpacity="0.8" stroke="#BE123C" strokeWidth="2" />
          <line x1="88" y1="80" x2="112" y2="80" stroke="#BE123C" strokeWidth="3" />
        </g>
      )}

      {equipped.glasses === 'glass_swim' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <ellipse cx="75" cy="88" rx="16" ry="12" fill="#06B6D4" fillOpacity="0.75" stroke="#0891B2" strokeWidth="3" />
          <ellipse cx="125" cy="88" rx="16" ry="12" fill="#06B6D4" fillOpacity="0.75" stroke="#0891B2" strokeWidth="3" />
          <line x1="91" y1="88" x2="109" y2="88" stroke="#0891B2" strokeWidth="4" />
          <line x1="59" y1="88" x2="48" y2="88" stroke="#0891B2" strokeWidth="3" />
          <line x1="141" y1="88" x2="152" y2="88" stroke="#0891B2" strokeWidth="3" />
        </g>
      )}

      {equipped.glasses === 'glass_hero' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <path d="M54 78 Q75 70 100 82 Q125 70 146 78 Q140 98 126 96 Q100 90 74 96 Q60 98 54 78 Z" fill="#1E1B4B" stroke="#0F172A" strokeWidth="2" />
          <ellipse cx="76" cy="85" rx="7" ry="5" fill="#FFFFFF" />
          <ellipse cx="124" cy="85" rx="7" ry="5" fill="#FFFFFF" />
        </g>
      )}

      {equipped.glasses === 'glass_monocle' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <circle cx="125" cy="88" r="14" fill="#FEF08A" fillOpacity="0.4" stroke="#D97706" strokeWidth="3.5" />
          <line x1="139" y1="88" x2="148" y2="108" stroke="#D97706" strokeWidth="2" />
        </g>
      )}

      {equipped.glasses === 'glass_vr' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <rect x="58" y="74" width="84" height="26" rx="6" fill="#0F172A" stroke="#06B6D4" strokeWidth="3" />
          <line x1="64" y1="87" x2="136" y2="87" stroke="#22D3EE" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {equipped.glasses === 'glass_pixel' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <rect x="62" y="80" width="32" height="18" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="106" y="80" width="32" height="18" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="94" y="82" width="12" height="6" fill="#0F172A" />
          <rect x="66" y="84" width="4" height="4" fill="#FFFFFF" />
          <rect x="70" y="88" width="4" height="4" fill="#FFFFFF" />
          <rect x="110" y="84" width="4" height="4" fill="#FFFFFF" />
          <rect x="114" y="88" width="4" height="4" fill="#FFFFFF" />
        </g>
      )}

      {equipped.glasses === 'glass_cyber' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <polygon points="56,76 144,76 138,98 62,98" fill="#09090B" stroke="#F43F5E" strokeWidth="2.5" />
          <line x1="64" y1="87" x2="136" y2="87" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          <polygon points="98,82 102,87 98,92" fill="#38BDF8" />
        </g>
      )}

      {equipped.glasses === 'glass_spiral' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <circle cx="75" cy="88" r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <circle cx="125" cy="88" r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <path d="M75 88 A 4 4 0 0 1 79 88 A 7 7 0 0 1 72 90 A 10 10 0 0 1 78 80" stroke="#0F172A" strokeWidth="2.5" fill="none" />
          <path d="M125 88 A 4 4 0 0 1 129 88 A 7 7 0 0 1 122 90 A 10 10 0 0 1 128 80" stroke="#0F172A" strokeWidth="2.5" fill="none" />
          <line x1="90" y1="88" x2="110" y2="88" stroke="#0F172A" strokeWidth="3.5" />
        </g>
      )}

      {equipped.glasses === 'glass_cateye' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <path d="M56 74 Q75 80 92 84 Q75 98 60 92 Z" fill="#DB2777" stroke="#9D174D" strokeWidth="2" />
          <path d="M144 74 Q125 80 108 84 Q125 98 140 92 Z" fill="#DB2777" stroke="#9D174D" strokeWidth="2" />
          <line x1="92" y1="84" x2="108" y2="84" stroke="#9D174D" strokeWidth="3" />
          <ellipse cx="75" cy="86" rx="10" ry="7" fill="#FCE7F3" fillOpacity="0.6" />
          <ellipse cx="125" cy="86" rx="10" ry="7" fill="#FCE7F3" fillOpacity="0.6" />
        </g>
      )}

      {equipped.glasses === 'glass_golden_mask' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <path d="M52 72 Q100 64 148 72 Q144 98 126 96 Q100 90 74 96 Q56 98 52 72 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
          <ellipse cx="75" cy="84" rx="12" ry="7" fill="#0F172A" />
          <ellipse cx="125" cy="84" rx="12" ry="7" fill="#0F172A" />
          <polygon points="100,68 103,74 107,74 104,77 105,82 100,79 95,82 96,77 93,74 97,74" fill="#FEF08A" />
        </g>
      )}

      {equipped.glasses === 'glass_laser' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <circle cx="75" cy="88" r="14" fill="#10B981" fillOpacity="0.3" stroke="#059669" strokeWidth="3.5" />
          <circle cx="125" cy="88" r="14" fill="#10B981" fillOpacity="0.3" stroke="#059669" strokeWidth="3.5" />
          <circle cx="125" cy="88" r="4" fill="#EF4444" />
          <line x1="125" y1="88" x2="148" y2="88" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
          <line x1="89" y1="88" x2="111" y2="88" stroke="#059669" strokeWidth="3.5" />
        </g>
      )}

      {equipped.glasses === 'glass_butterfly' && (
        <g transform={`translate(0, ${eyeY - 88})`}>
          <path d="M58 74 C50 64, 50 96, 75 92 C88 92, 92 84, 92 84 C92 84, 82 70, 58 74 Z" fill="#8B5CF6" fillOpacity="0.75" stroke="#6D28D9" strokeWidth="2" />
          <path d="M142 74 C150 64, 150 96, 125 92 C112 92, 108 84, 108 84 C108 84, 118 70, 142 74 Z" fill="#8B5CF6" fillOpacity="0.75" stroke="#6D28D9" strokeWidth="2" />
          <circle cx="100" cy="84" r="3" fill="#FDE047" />
          <line x1="92" y1="84" x2="108" y2="84" stroke="#6D28D9" strokeWidth="2.5" />
        </g>
      )}

      {/* ----------------- NECKLACE / BOWTIE ----------------- */}
      {equipped.necklace === 'neck_bowtie' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <polygon points="86,133 100,140 86,147" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
          <polygon points="114,133 100,140 114,147" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
          <circle cx="100" cy="140" r="4.5" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
        </g>
      )}

      {equipped.necklace === 'neck_medal' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <polygon points="90,126 100,142 94,142 86,128" fill="#EF4444" />
          <polygon points="110,126 100,142 106,142 114,128" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="100" cy="151" r="11" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <circle cx="100" cy="151" r="8" fill="#FBBF24" />
          <text x="100" y="155" textAnchor="middle" fontSize="11" fontWeight="900" fill="#78350F" fontFamily="sans-serif">1</text>
        </g>
      )}

      {equipped.necklace === 'neck_scarf' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M72 134 C82 144, 118 144, 128 134 C124 146, 76 146, 72 134 Z" fill="#F43F5E" stroke="#E11D48" strokeWidth="2" />
          <path d="M110 138 L116 166 L128 164 L122 138 Z" fill="#0EA5E9" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="112" y1="146" x2="124" y2="144" stroke="#FBBF24" strokeWidth="3" />
          <line x1="114" y1="154" x2="126" y2="152" stroke="#10B981" strokeWidth="3" />
          <line x1="116" y1="166" x2="116" y2="171" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="120" y1="165" x2="120" y2="170" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="124" y1="165" x2="124" y2="170" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="128" y1="164" x2="128" y2="169" stroke="#0284C7" strokeWidth="1.5" />
        </g>
      )}

      {equipped.necklace === 'neck_cape' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M74 136 C60 170, 56 195, 64 200 C80 200, 120 200, 136 200 C144 195, 140 170, 126 136 Z" fill="#DC2626" opacity="0.85" />
          <circle cx="100" cy="140" r="5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
        </g>
      )}

      {equipped.necklace === 'neck_wings' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M76 136 C40 110, 20 130, 35 155 C50 170, 70 150, 80 144 Z" fill="#38BDF8" fillOpacity="0.75" stroke="#0284C7" strokeWidth="2" />
          <path d="M124 136 C160 110, 180 130, 165 155 C150 170, 130 150, 120 144 Z" fill="#38BDF8" fillOpacity="0.75" stroke="#0284C7" strokeWidth="2" />
        </g>
      )}

      {equipped.necklace === 'neck_tie' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <polygon points="94,136 106,136 108,158 100,166 92,158" fill="#1D4ED8" stroke="#1E40AF" strokeWidth="1.5" />
          <polygon points="95,134 105,134 103,138 97,138" fill="#2563EB" />
        </g>
      )}

      {equipped.necklace === 'neck_bell' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <rect x="76" y="136" width="48" height="6" rx="3" fill="#DC2626" />
          <circle cx="100" cy="148" r="7" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="100" cy="151" r="2" fill="#78350F" />
        </g>
      )}

      {equipped.necklace === 'neck_necklace' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <circle cx="78" cy="138" r="3.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="86" cy="143" r="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="95" cy="146" r="4.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="105" cy="146" r="4.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="114" cy="143" r="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="122" cy="138" r="3.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        </g>
      )}

      {equipped.necklace === 'neck_dragon_wings' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M72 136 C30 90, 10 110, 24 150 C36 170, 68 150, 76 142 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M128 136 C170 90, 190 110, 176 150 C164 170, 132 150, 124 142 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M36 116 L44 140 M54 116 L56 142" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <path d="M164 116 L156 140 M146 116 L144 142" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {equipped.necklace === 'neck_golden_cape' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M70 136 C55 175, 50 198, 58 200 C80 200, 120 200, 142 200 C150 198, 145 175, 130 136 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" opacity="0.9" />
          <rect x="74" y="134" width="52" height="7" rx="3.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="100" cy="138" r="5" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
        </g>
      )}

      {equipped.necklace === 'neck_diamond_pendant' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M82 134 Q100 148 118 134" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
          <polygon points="100,146 108,154 100,166 92,154" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
          <polygon points="100,148 104,154 100,162 96,154" fill="#E0F2FE" />
        </g>
      )}

      {equipped.necklace === 'neck_flower_garland' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <circle cx="78" cy="138" r="6" fill="#F43F5E" />
          <circle cx="78" cy="138" r="2.5" fill="#FDE047" />
          <circle cx="90" cy="144" r="6" fill="#F59E0B" />
          <circle cx="90" cy="144" r="2.5" fill="#FDE047" />
          <circle cx="100" cy="147" r="7" fill="#EC4899" />
          <circle cx="100" cy="147" r="3" fill="#FDE047" />
          <circle cx="110" cy="144" r="6" fill="#10B981" />
          <circle cx="110" cy="144" r="2.5" fill="#FDE047" />
          <circle cx="122" cy="138" r="6" fill="#8B5CF6" />
          <circle cx="122" cy="138" r="2.5" fill="#FDE047" />
        </g>
      )}

      {equipped.necklace === 'neck_gold_chain' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M80 134 Q100 152 120 134" stroke="#F59E0B" strokeWidth="3" strokeDasharray="3 2" fill="none" />
          <polygon points="100,148 103,155 110,155 105,159 107,166 100,162 93,166 95,159 90,155 97,155" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
        </g>
      )}

      {equipped.necklace === 'neck_angel_wings' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M74 136 C35 100, 15 120, 25 155 C35 175, 65 155, 78 144 Z" fill="#FFFFFF" fillOpacity="0.9" stroke="#93C5FD" strokeWidth="2" />
          <path d="M126 136 C165 100, 185 120, 175 155 C165 175, 135 155, 122 144 Z" fill="#FFFFFF" fillOpacity="0.9" stroke="#93C5FD" strokeWidth="2" />
        </g>
      )}

      {equipped.necklace === 'neck_shield_badge' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M82 134 Q100 148 118 134" stroke="#94A3B8" strokeWidth="2" fill="none" />
          <path d="M94 146 L106 146 L106 156 Q100 164 94 156 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.5" />
          <polygon points="100,149 101,152 104,152 102,154 103,157 100,155 97,157 98,154 96,152 99,152" fill="#FDE047" />
        </g>
      )}

      {equipped.necklace === 'neck_clover_charm' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M84 134 Q100 148 116 134" stroke="#059669" strokeWidth="2" fill="none" />
          <circle cx="97" cy="151" r="3.5" fill="#22C55E" />
          <circle cx="103" cy="151" r="3.5" fill="#22C55E" />
          <circle cx="97" cy="157" r="3.5" fill="#22C55E" />
          <circle cx="103" cy="157" r="3.5" fill="#22C55E" />
          <path d="M100 157 Q99 164 96 166" stroke="#15803D" strokeWidth="1.5" fill="none" />
        </g>
      )}

      {equipped.necklace === 'neck_phoenix_feather' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M82 134 Q100 148 118 134" stroke="#DC2626" strokeWidth="2" fill="none" />
          <path d="M100 146 C106 152, 108 162, 104 170 C96 164, 94 154, 100 146 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
          <line x1="100" y1="146" x2="101" y2="168" stroke="#FEF08A" strokeWidth="1.5" />
        </g>
      )}

      {equipped.necklace === 'neck_royal_sash' && (
        <g transform={`translate(0, ${neckY - 140})`}>
          <path d="M78 134 L122 176 L114 182 L70 140 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
          <line x1="77" y1="135" x2="121" y2="177" stroke="#F59E0B" strokeWidth="2" />
          <line x1="71" y1="139" x2="115" y2="181" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="118" cy="179" r="6" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}
