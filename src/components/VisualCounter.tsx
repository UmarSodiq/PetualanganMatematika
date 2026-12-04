import React, { useState } from 'react';
import { Star, Sparkles, Circle, Heart, X } from 'lucide-react';
import { sound } from '../utils/sound';

interface VisualCounterProps {
  num1: number;
  num2: number;
  operator: '+' | '-' | '×' | '÷';
  type?: 'apples' | 'stars' | 'balloons' | 'candies';
}

export const VisualCounter: React.FC<VisualCounterProps> = ({
  num1,
  num2,
  operator,
  type = 'apples',
}) => {
  const [tappedIndices, setTappedIndices] = useState<Set<string>>(new Set());

  // Limit visual rendering to max 25 items so it stays tidy and clean
  if (num1 > 15 || num2 > 15) return null;

  const handleTap = (key: string) => {
    sound.playPop();
    setTappedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const renderIconItem = () => {
    switch (type) {
      case 'stars':
        return <Star className="w-5 h-5 fill-amber-400 text-amber-500 drop-shadow-2xs" />;
      case 'balloons':
        return <Circle className="w-5 h-5 fill-sky-400 text-sky-500 drop-shadow-2xs" />;
      case 'candies':
        return <Sparkles className="w-5 h-5 fill-purple-400 text-purple-500 drop-shadow-2xs" />;
      case 'apples':
      default:
        return <Heart className="w-5 h-5 fill-rose-500 text-rose-500 drop-shadow-2xs" />;
    }
  };

  const renderIcon = (index: number, group: 'group1' | 'group2', isSubtractCross = false) => {
    const key = `${group}_${index}`;
    const isTapped = tappedIndices.has(key);

    return (
      <button
        key={key}
        type="button"
        onClick={() => handleTap(key)}
        className={`relative w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-xl transition-all duration-200 transform ${
          isTapped ? 'scale-120 bg-amber-100 shadow-xs ring-2 ring-amber-400' : 'hover:scale-105 active:scale-95'
        }`}
        title={`Sentuh untuk menghitung: ${index + 1}`}
      >
        <span className={isSubtractCross ? 'opacity-30 grayscale' : ''}>{renderIconItem()}</span>
        {isSubtractCross && (
          <span className="absolute inset-0 flex items-center justify-center text-rose-600">
            <X className="w-4 h-4 stroke-[3]" />
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="w-full my-3 p-3 bg-amber-50/60 border border-amber-200 rounded-2xl">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>Bantuan Visual Menghitung (Sentuh untuk Menghitung)</span>
        </span>
        <span className="text-[11px] text-amber-800 font-semibold tabular-nums">
          Dihitung: {tappedIndices.size}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {/* Group 1 */}
        <div className="flex flex-col items-center">
          <div className="flex flex-wrap justify-center gap-1.5 max-w-[170px] p-2 bg-white rounded-xl border border-amber-200 shadow-2xs">
            {Array.from({ length: num1 }).map((_, i) => renderIcon(i, 'group1'))}
          </div>
          <span className="text-xs font-bold text-slate-600 mt-1">{num1} benda</span>
        </div>

        {/* Operator Badge */}
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-200 text-amber-900 font-black text-base shadow-2xs">
          {operator}
        </div>

        {/* Group 2 */}
        <div className="flex flex-col items-center">
          <div className="flex flex-wrap justify-center gap-1.5 max-w-[170px] p-2 bg-white rounded-xl border border-amber-200 shadow-2xs">
            {Array.from({ length: num2 }).map((_, i) =>
              renderIcon(i, 'group2', operator === '-')
            )}
          </div>
          <span className="text-xs font-bold text-slate-600 mt-1">
            {operator === '-' ? `Ambil ${num2}` : `${num2} benda`}
          </span>
        </div>
      </div>
    </div>
  );
};
