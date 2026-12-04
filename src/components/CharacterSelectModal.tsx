import React from 'react';
import { Check, Sparkles, Lock, Crown } from 'lucide-react';
import { MascotId } from '../types/game';
import { sound } from '../utils/sound';
import { MascotCharacter } from './MascotCharacter';

interface CharacterSelectProps {
  selectedMascot: MascotId;
  onSelectMascot: (mascot: MascotId) => void;
  equippedAccessories?: {
    hat?: string;
    glasses?: string;
    necklace?: string;
  };
  ownedMascotIds?: MascotId[];
  onGoToShop?: () => void;
}

export const CharacterSelect: React.FC<CharacterSelectProps> = ({
  selectedMascot,
  onSelectMascot,
  equippedAccessories,
  ownedMascotIds = ['kiko', 'robi', 'bubu'],
  onGoToShop,
}) => {
  const ownedSet = new Set(ownedMascotIds);

  const mascots: {
    id: MascotId;
    name: string;
    tagline: string;
    personality: string;
    specialty: string;
    bgAccent: string;
    borderAccent: string;
    isExclusive?: boolean;
    costStars?: number;
  }[] = [
    {
      id: 'kiko',
      name: 'Kiko si Kucing Cerdas',
      tagline: 'Kucing berilmu dengan kacamata pintar!',
      personality: 'Teliti, sabar, dan suka memecahkan teka-teki.',
      specialty: 'Ahli Penjumlahan & Pengurangan',
      bgAccent: 'from-amber-100 to-orange-50',
      borderAccent: 'border-amber-300',
    },
    {
      id: 'robi',
      name: 'Robi si Robot Hitung',
      tagline: 'Robot modern berhati ceria dan ramah!',
      personality: 'Super cepat menghitung dan selalu ceria bersemangat.',
      specialty: 'Jagoan Perkalian & Pembagian Kilat',
      bgAccent: 'from-sky-100 to-blue-50',
      borderAccent: 'border-sky-300',
    },
    {
      id: 'bubu',
      name: 'Bubu si Beruang Ceria',
      tagline: 'Beruang manis yang suka memberi motivasi!',
      personality: 'Penuh kehangatan, pantang menyerah, dan menyenangkan.',
      specialty: 'Juara Soal Cerita & Logika Angka',
      bgAccent: 'from-yellow-100 to-amber-50',
      borderAccent: 'border-amber-300',
    },
    {
      id: 'draco',
      name: 'Draco si Naga Bintang',
      tagline: 'Naga kosmik legendaris pembawa berkah bintang!',
      personality: 'Pemberani, penuh aura magis, dan bijaksana.',
      specialty: 'Penakluk Semua Rumus & Boss Battle',
      bgAccent: 'from-purple-100 via-indigo-50 to-amber-50',
      borderAccent: 'border-purple-400',
      isExclusive: true,
      costStars: 100,
    },
    {
      id: 'luna',
      name: 'Luna si Rubah Bulan',
      tagline: 'Rubah rembulan anggun ahli trik hitung cepat!',
      personality: 'Cerdik, tenang, dan memiliki insting angka tajam.',
      specialty: 'Jagoan Trik Cepat & Memori Angka Ajaib',
      bgAccent: 'from-sky-100 via-cyan-50 to-indigo-50',
      borderAccent: 'border-cyan-400',
      isExclusive: true,
      costStars: 100,
    },
    {
      id: 'leo',
      name: 'Leo si Singa Surya',
      tagline: 'Singa kaisar surya penakluk segala angka!',
      personality: 'Wibawa, perkasa, dan pantang takut pada soal sulit.',
      specialty: 'Maha Kaisar Operasi Hitung Campur',
      bgAccent: 'from-amber-100 via-orange-50 to-yellow-50',
      borderAccent: 'border-yellow-400',
      isExclusive: true,
      costStars: 150,
    },
    {
      id: 'astra',
      name: 'Astra si Unicorn Galaksi',
      tagline: 'Unicorn pelangi kosmik dari semesta tertinggi!',
      personality: 'Maha bijak, penuh keajaiban, dan inspiratif.',
      specialty: 'Mahadewa Logika & Penalaran Tertinggi',
      bgAccent: 'from-purple-100 via-fuchsia-50 to-cyan-50',
      borderAccent: 'border-fuchsia-400',
      isExclusive: true,
      costStars: 200,
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto my-4 p-4 md:p-6 bg-white/95 rounded-3xl border-3 border-amber-200 shadow-md">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Sahabat Belajar Pilihanmu</span>
        </div>
        <h2 className="font-fun text-2xl md:text-3xl font-extrabold text-slate-800">
          Pilih Maskot Sahabat Belajarmu
        </h2>
        <p className="text-xs md:text-sm text-slate-500 max-w-lg mx-auto mt-1">
          Karakter yang kamu pilih akan setia menemani, menyemangati, dan merayakan setiap jawaban benarmu!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4">
        {mascots.map((m) => {
          const isOwned = ownedSet.has(m.id);
          const isSelected = selectedMascot === m.id;
          const handleActivate = () => {
            if (isOwned) {
              sound.playPop();
              onSelectMascot(m.id);
            } else if (onGoToShop) {
              sound.playPop();
              onGoToShop();
            }
          };

          return (
            <div
              key={m.id}
              onClick={handleActivate}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleActivate();
                }
              }}
              role="button"
              tabIndex={0}
              className={`relative cursor-pointer rounded-3xl p-4 sm:p-5 border-3 transition-all duration-200 flex flex-col items-center text-center justify-between ${
                isSelected
                  ? `bg-gradient-to-b ${m.bgAccent} ${m.borderAccent} ring-3 ring-amber-400/60 shadow-lg scale-102`
                  : isOwned
                  ? 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                  : 'bg-slate-50/80 border-slate-300/80 hover:border-purple-400 opacity-90'
              }`}
            >
              {/* Exclusive Badge */}
              {m.isExclusive && (
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-purple-600 text-white text-[9px] font-black uppercase flex items-center gap-1 shadow-2xs">
                  <Crown className="w-3 h-3" />
                  <span>Eksklusif</span>
                </div>
              )}

              {/* Selected Badge or Lock Badge */}
              {isSelected ? (
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
              ) : !isOwned ? (
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-xs" title="Terkunci: Buka di Toko">
                  <Lock className="w-3.5 h-3.5" />
                </div>
              ) : null}

              {/* Character Illustration */}
              <div className="my-2 pointer-events-none">
                <MascotCharacter
                  mascotId={m.id}
                  mood={isSelected ? 'happy' : 'idle'}
                  size="sm"
                  showSpeech={false}
                  equippedAccessories={isSelected ? equippedAccessories : undefined}
                />
              </div>

              {/* Info */}
              <div className="w-full">
                <h3 className="font-fun text-base sm:text-lg font-extrabold text-slate-800 mt-1">
                  {m.name}
                </h3>
                <p className="text-xs font-semibold text-amber-800/80 mt-0.5">
                  {m.tagline}
                </p>
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                  {m.personality}
                </p>

                <div className="w-full mt-2.5 pt-2 border-t border-slate-200/80">
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 bg-white/80 px-2 py-1 rounded-lg border border-slate-200 shadow-2xs block truncate">
                    {m.specialty}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className={`w-full mt-3 min-h-[44px] py-2 px-3 rounded-xl font-bold text-xs transition-colors flex items-center justify-center active:scale-98 ${
                  isSelected
                    ? 'bg-amber-500 text-white shadow-xs'
                    : isOwned
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    : 'bg-gradient-to-r from-purple-600 to-amber-600 text-white shadow-xs'
                }`}
              >
                {isSelected ? (
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    <span>Sahabat Terpilih</span>
                  </span>
                ) : isOwned ? (
                  'Pilih Karakter'
                ) : (
                  `Buka di Toko (${m.costStars || 100} Bintang)`
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
