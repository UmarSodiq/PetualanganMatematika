import React from 'react';
import { Check, Lock, Crown, Star } from 'lucide-react';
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
    shortDesc: string;
    activeBg: string;
    isExclusive?: boolean;
    costStars?: number;
  }[] = [
    {
      id: 'kiko',
      name: 'Kiko',
      shortDesc: 'Kucing cerdas penakluk tambah & kurang',
      activeBg: 'bg-amber-50/70 border-amber-400 border-b-amber-500',
    },
    {
      id: 'robi',
      name: 'Robi',
      shortDesc: 'Robot cepat jagoan kali & bagi',
      activeBg: 'bg-sky-50/70 border-[#1CB0F6] border-b-[#0284C7]',
    },
    {
      id: 'bubu',
      name: 'Bubu',
      shortDesc: 'Beruang ceria sahabat soal cerita',
      activeBg: 'bg-emerald-50/70 border-[#58CC02] border-b-[#46A302]',
    },
    {
      id: 'draco',
      name: 'Draco',
      shortDesc: 'Naga bintang penakluk Boss Battle',
      activeBg: 'bg-violet-50/70 border-violet-400 border-b-violet-600',
      isExclusive: true,
      costStars: 100,
    },
    {
      id: 'luna',
      name: 'Luna',
      shortDesc: 'Rubah bulan ahli trik hitung cepat',
      activeBg: 'bg-cyan-50/70 border-cyan-400 border-b-cyan-600',
      isExclusive: true,
      costStars: 100,
    },
    {
      id: 'leo',
      name: 'Leo',
      shortDesc: 'Singa surya jagoan hitung campur',
      activeBg: 'bg-amber-50/70 border-amber-400 border-b-amber-600',
      isExclusive: true,
      costStars: 150,
    },
    {
      id: 'astra',
      name: 'Astra',
      shortDesc: 'Unicorn galaksi master logika angka',
      activeBg: 'bg-fuchsia-50/70 border-fuchsia-400 border-b-fuchsia-600',
      isExclusive: true,
      costStars: 200,
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto my-2 p-4 sm:p-6 bg-white rounded-3xl border-2 border-slate-200 border-b-4">
      <div className="text-center mb-5">
        <h2 className="font-fun text-xl sm:text-2xl font-black text-slate-800">
          Pilih Maskot Sahabatmu
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
          Pilih teman belajar yang menemanimu saat bermain kuis.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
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
              className={`relative cursor-pointer rounded-3xl p-4 border-2 border-b-4 transition-all active:translate-y-0.5 active:border-b-2 flex flex-col items-center text-center justify-between ${
                isSelected
                  ? m.activeBg
                  : isOwned
                  ? 'bg-white border-slate-200 border-b-slate-300 hover:bg-slate-50'
                  : 'bg-slate-50/80 border-slate-200 border-b-slate-300 hover:border-violet-300'
              }`}
            >
              {m.isExclusive && (
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 border border-violet-200 text-[10px] font-fun font-black flex items-center gap-1">
                  <Crown className="w-3 h-3" />
                  <span>Eksklusif</span>
                </div>
              )}

              {isSelected ? (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#58CC02] text-white flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" strokeWidth={3.5} />
                </div>
              ) : !isOwned ? (
                <div
                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center"
                  title="Buka di Toko"
                >
                  <Lock className="w-3.5 h-3.5" />
                </div>
              ) : null}

              <div className="my-2 pointer-events-none">
                <MascotCharacter
                  mascotId={m.id}
                  mood={isSelected ? 'happy' : 'idle'}
                  size="sm"
                  showSpeech={false}
                  equippedAccessories={isSelected ? equippedAccessories : undefined}
                />
              </div>

              <div className="w-full">
                <h3 className="font-fun text-base sm:text-lg font-black text-slate-800">
                  {m.name}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500 font-semibold mt-0.5 leading-snug">
                  {m.shortDesc}
                </p>
              </div>

              <button
                type="button"
                className={`w-full mt-3 min-h-[42px] py-2 px-3 rounded-2xl font-fun font-black text-xs transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  isSelected
                    ? 'bg-[#58CC02] text-white border-b-4 border-[#46A302]'
                    : isOwned
                    ? 'bg-sky-50 hover:bg-sky-100 text-[#1CB0F6] border-2 border-sky-200'
                    : 'bg-amber-400 hover:bg-amber-500 text-amber-950 border-b-4 border-amber-600'
                }`}
              >
                {isSelected ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    <span>DIPAKAI</span>
                  </>
                ) : isOwned ? (
                  'PILIH'
                ) : (
                  <>
                    <Star className="w-3.5 h-3.5 fill-amber-950 text-amber-950" />
                    <span>{m.costStars ?? 100} di Toko</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
