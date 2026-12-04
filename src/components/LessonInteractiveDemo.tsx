import React, { useState } from 'react';
import { Minus, Plus, SlidersHorizontal, Sparkles } from 'lucide-react';
import type { InteractiveDemoKind } from '../types/game';
import { sound } from '../utils/sound';
import { LessonInteractiveDemoExtra, ExtraDemoKind } from './LessonInteractiveDemoExtra';

interface LessonInteractiveDemoProps {
  kind: InteractiveDemoKind;
}

const EXTRA_KINDS: ReadonlySet<string> = new Set<ExtraDemoKind>([
  'unit_converter',
  'kpk_fpb',
  'coordinate_map',
  'data_chart_builder',
  'stats_3m',
  'jkw_speed',
  'shape_explorer',
  'missing_box',
  'kabataku_order',
]);

export const LessonInteractiveDemo: React.FC<LessonInteractiveDemoProps> = ({ kind }) => {
  if (EXTRA_KINDS.has(kind)) {
    return <LessonInteractiveDemoExtra kind={kind as ExtraDemoKind} />;
  }
  return <LessonInteractiveDemoCore kind={kind} />;
};

const INDO_UNITS = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];

function readTwoDigitIndonesian(tens: number, ones: number): string {
  const value = tens * 10 + ones;
  if (value === 0) return 'nol';
  if (value < 10) return INDO_UNITS[value];
  if (value === 10) return 'sepuluh';
  if (value === 11) return 'sebelas';
  if (value < 20) return `${INDO_UNITS[ones]} belas`;
  return ones === 0 ? `${INDO_UNITS[tens]} puluh` : `${INDO_UNITS[tens]} puluh ${INDO_UNITS[ones]}`;
}

function readClockHourIndonesian(hour12: number, minute: number): string {
  const words = [
    '', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam',
    'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas', 'dua belas',
  ];
  const hWord = words[hour12] || 'dua belas';
  if (minute === 0) return `Pukul ${hWord} tepat`;
  if (minute === 30) return `Pukul ${hWord} lewat tiga puluh menit (setengah ${words[(hour12 % 12) + 1]})`;
  return `Pukul ${hWord} lewat ${minute} menit`;
}

const LessonInteractiveDemoCore: React.FC<LessonInteractiveDemoProps> = ({ kind }) => {
  // 1. place_value state
  const [tens, setTens] = useState(2);
  const [ones, setOnes] = useState(4);

  // 2. fraction state
  const [denominator, setDenominator] = useState(4);
  const [numerator, setNumerator] = useState(1);

  // 3. clock state
  const [clockHour, setClockHour] = useState(7);
  const [clockMinute, setClockMinute] = useState(15);

  // 4. angle state
  const [degrees, setDegrees] = useState(60);

  // 5. rectangle_area state
  const [rectP, setRectP] = useState(5);
  const [rectL, setRectL] = useState(3);

  // 6. cuboid_volume state
  const [boxP, setBoxP] = useState(4);
  const [boxL, setBoxL] = useState(3);
  const [boxT, setBoxT] = useState(2);

  // 7. number_pattern state
  const [patternRule, setPatternRule] = useState<'+2' | '+3' | '+5' | '-2' | '×2'>('+2');
  const [patternStart, setPatternStart] = useState(2);

  // 8. ratio_mix state
  const [ratioScale, setRatioScale] = useState(1);

  // 9. probability_bag state
  const [redCount, setRedCount] = useState(3);
  const [blueCount, setBlueCount] = useState(2);

  // =========================================================================
  // 1. LAB NILAI TEMPAT (Puluhan & Satuan)
  // =========================================================================
  if (kind === 'place_value') {
    const total = tens * 10 + ones;
    return (
      <div className="my-3 p-4 bg-gradient-to-br from-sky-50/90 via-white to-amber-50/70 border-2 border-sky-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Balok Puluhan &amp; Satuan
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
            Interaktif
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            {/* Puluhan */}
            <div className="p-3 rounded-2xl bg-sky-50/70 border border-sky-200 flex flex-col items-center gap-2">
              <div className="flex items-center justify-between w-full">
                <span className="font-fun text-xs font-black text-sky-800">Puluhan ({tens * 10})</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Kurangi puluhan"
                    onClick={() => {
                      sound.playPop();
                      setTens((t) => Math.max(0, t - 1));
                    }}
                    className="w-8 h-8 rounded-xl bg-white border-2 border-sky-200 flex items-center justify-center text-sky-700 hover:bg-sky-100 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-fun font-black text-base w-5 text-center text-sky-900">{tens}</span>
                  <button
                    type="button"
                    aria-label="Tambah puluhan"
                    onClick={() => {
                      sound.playPop();
                      setTens((t) => Math.min(9, t + 1));
                    }}
                    className="w-8 h-8 rounded-xl bg-white border-2 border-sky-200 flex items-center justify-center text-sky-700 hover:bg-sky-100 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="min-h-[76px] flex items-end justify-center gap-1.5 flex-wrap py-1">
                {tens === 0 ? (
                  <span className="text-xs font-semibold text-slate-400">0 batang puluhan</span>
                ) : (
                  Array.from({ length: tens }).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-5 h-16 rounded-md bg-[#1CB0F6] border border-[#0284C7] flex flex-col justify-between p-0.5"
                    >
                      {Array.from({ length: 8 }).map((__, b) => (
                        <span key={b} className="w-full h-1 rounded-xs bg-white/45" />
                      ))}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Satuan */}
            <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-col items-center gap-2">
              <div className="flex items-center justify-between w-full">
                <span className="font-fun text-xs font-black text-amber-800">Satuan ({ones})</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Kurangi satuan"
                    onClick={() => {
                      sound.playPop();
                      setOnes((o) => Math.max(0, o - 1));
                    }}
                    className="w-8 h-8 rounded-xl bg-white border-2 border-amber-200 flex items-center justify-center text-amber-700 hover:bg-amber-100 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-fun font-black text-base w-5 text-center text-amber-900">{ones}</span>
                  <button
                    type="button"
                    aria-label="Tambah satuan"
                    onClick={() => {
                      sound.playPop();
                      setOnes((o) => Math.min(9, o + 1));
                    }}
                    className="w-8 h-8 rounded-xl bg-white border-2 border-amber-200 flex items-center justify-center text-amber-700 hover:bg-amber-100 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="min-h-[76px] flex items-center justify-center gap-1.5 flex-wrap py-1">
                {ones === 0 ? (
                  <span className="text-xs font-semibold text-slate-400">0 kubus satuan</span>
                ) : (
                  Array.from({ length: ones }).map((_, idx) => (
                    <span
                      key={idx}
                      className="w-5 h-5 rounded-md bg-amber-400 border-2 border-amber-500"
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <p className="font-fun text-lg sm:text-xl font-black text-slate-800 tabular-nums">
              <span className="text-sky-600">{tens * 10}</span> +{' '}
              <span className="text-amber-600">{ones}</span> ={' '}
              <span className="text-emerald-600">{total}</span>
            </p>
            <p className="text-xs font-bold text-slate-500 mt-0.5 capitalize">
              Dibaca: &ldquo;{readTwoDigitIndonesian(tens, ones)}&rdquo;
            </p>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. LAB PECAHAN, DESIMAL & PERSEN
  // =========================================================================
  if (kind === 'fraction') {
    const denOptions = [2, 3, 4, 5, 6, 8, 10];
    const safeNum = Math.min(numerator, denominator);
    const decimalVal = (safeNum / denominator).toFixed(2).replace(/\.?0+$/, '').replace('.', ',');
    const percentVal = Math.round((safeNum / denominator) * 100);

    const cx = 64;
    const cy = 64;
    const r = 52;

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border-2 border-amber-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Potongan Pizza Pecahan
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
            Interaktif
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-col sm:flex-row items-center gap-5">
          <div className="flex flex-col items-center gap-2 shrink-0">
            <svg viewBox="0 0 128 128" className="w-32 h-32">
              {Array.from({ length: denominator }).map((_, i) => {
                const startA = (i * 2 * Math.PI) / denominator - Math.PI / 2;
                const endA = ((i + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
                const x1 = cx + r * Math.cos(startA);
                const y1 = cy + r * Math.sin(startA);
                const x2 = cx + r * Math.cos(endA);
                const y2 = cy + r * Math.sin(endA);
                const largeArc = (2 * Math.PI) / denominator > Math.PI ? 1 : 0;
                const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
                return (
                  <path
                    key={i}
                    d={d}
                    fill={i < safeNum ? '#F59E0B' : '#F1F5F9'}
                    stroke="#334155"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                );
              })}
            </svg>
            <div className="px-3 py-1 rounded-xl bg-amber-50 border border-amber-200 font-fun text-sm font-black text-amber-900">
              {safeNum}/{denominator} = {decimalVal} = {percentVal}%
            </div>
          </div>

          <div className="flex-1 w-full space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs font-fun font-black text-slate-700 mb-1">
                <span>Pembilang (diambil): {safeNum}</span>
                <span>Maks {denominator}</span>
              </div>
              <input
                type="range"
                min={1}
                max={denominator}
                value={safeNum}
                onChange={(e) => {
                  sound.playPop();
                  setNumerator(Number(e.target.value));
                }}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <p className="text-xs font-fun font-black text-slate-700 mb-1.5">
                Penyebut (jumlah potongan sama besar):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {denOptions.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setDenominator(d);
                      if (numerator > d) setNumerator(d);
                    }}
                    className={`min-w-[36px] h-9 px-2.5 rounded-xl font-fun font-black text-xs border-2 cursor-pointer transition-all ${
                      denominator === d
                        ? 'bg-amber-500 border-amber-600 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-amber-50'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. LAB JAM ANALOG & DIGITAL
  // =========================================================================
  if (kind === 'clock') {
    const hourAngle = ((clockHour % 12) + clockMinute / 60) * 30;
    const minuteAngle = clockMinute * 6;
    const adjustMinutes = (delta: number) => {
      sound.playPop();
      let total = clockHour * 60 + clockMinute + delta;
      while (total < 0) total += 12 * 60;
      total = total % (12 * 60);
      const h = Math.floor(total / 60);
      setClockHour(h === 0 ? 12 : h);
      setClockMinute(total % 60);
    };

    const hh = String(clockHour).padStart(2, '0');
    const mm = String(clockMinute).padStart(2, '0');

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-sky-50/90 via-white to-indigo-50/70 border-2 border-sky-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Putar Jarum Jam Analog &amp; Digital
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
            Interaktif
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-col sm:flex-row items-center gap-5">
          <svg viewBox="0 0 160 160" className="w-36 h-36 shrink-0">
            <circle cx="80" cy="80" r="72" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
            {Array.from({ length: 12 }).map((_, i) => {
              const num = i + 1;
              const ang = (num * 30 * Math.PI) / 180;
              return (
                <text
                  key={num}
                  x={80 + 52 * Math.sin(ang)}
                  y={80 - 52 * Math.cos(ang)}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-fun font-black fill-slate-800 text-[12px]"
                >
                  {num}
                </text>
              );
            })}
            <g transform={`rotate(${hourAngle} 80 80)`}>
              <line x1="80" y1="86" x2="80" y2="46" stroke="#4F46E5" strokeWidth="5" strokeLinecap="round" />
            </g>
            <g transform={`rotate(${minuteAngle} 80 80)`}>
              <line x1="80" y1="88" x2="80" y2="30" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
            </g>
            <circle cx="80" cy="80" r="4.5" fill="#1E293B" />
          </svg>

          <div className="flex-1 w-full space-y-3 text-center sm:text-left">
            <div className="inline-block px-4 py-2 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-2xl font-black tracking-widest">
              {hh}:{mm}
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-700">
              {readClockHourIndonesian(clockHour, clockMinute)}
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              {[
                { label: '−1 Jam', delta: -60 },
                { label: '+1 Jam', delta: 60 },
                { label: '−15 Menit', delta: -15 },
                { label: '+15 Menit', delta: 15 },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => adjustMinutes(btn.delta)}
                  className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 border-2 border-sky-200 font-fun text-xs font-black text-sky-800 cursor-pointer"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. LAB BUSUR DERAJAT & KLASIFIKASI SUDUT
  // =========================================================================
  if (kind === 'angle') {
    const cx = 140;
    const cy = 128;
    const r = 88;
    const rad = (degrees * Math.PI) / 180;
    const x2 = cx + r * Math.cos(rad);
    const y2 = cy - r * Math.sin(rad);
    const arcR = 32;
    const ax = cx + arcR * Math.cos(rad);
    const ay = cy - arcR * Math.sin(rad);

    const category =
      degrees < 90
        ? { label: 'Sudut Lancip (< 90°)', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' }
        : degrees === 90
        ? { label: 'Sudut Siku-Siku (= 90°)', cls: 'bg-sky-100 text-sky-800 border-sky-200' }
        : { label: 'Sudut Tumpul (> 90°)', cls: 'bg-amber-100 text-amber-800 border-amber-200' };

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-rose-50/85 via-white to-amber-50/70 border-2 border-rose-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Geser Sudut &amp; Busur Derajat
            </span>
          </div>
          <span className={`text-[11px] font-black px-2.5 py-0.5 rounded-full border ${category.cls}`}>
            {category.label}
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <svg viewBox="0 0 280 150" className="w-full max-w-[300px] mx-auto h-auto">
            <path
              d={`M ${cx - 102} ${cy} A 102 102 0 0 1 ${cx + 102} ${cy} Z`}
              fill="#FEF3C7"
              fillOpacity="0.65"
              stroke="#F59E0B"
              strokeWidth="2"
            />
            {[0, 30, 60, 90, 120, 150, 180].map((d) => {
              const a = (d * Math.PI) / 180;
              return (
                <text
                  key={d}
                  x={cx + 88 * Math.cos(a)}
                  y={cy - 88 * Math.sin(a) + 3}
                  textAnchor="middle"
                  className="font-fun font-bold fill-amber-900 text-[9px]"
                >
                  {d}°
                </text>
              );
            })}
            {degrees === 90 ? (
              <rect x={cx} y={cy - 20} width="20" height="20" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
            ) : (
              <path
                d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax} ${ay}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
              />
            )}
            <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx={cx} cy={cy} r="5" fill="#1E293B" />
          </svg>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-fun font-black text-slate-700">
              <span>Besar Sudut: {degrees}°</span>
              <div className="flex gap-1.5">
                {[45, 90, 135].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setDegrees(preset);
                    }}
                    className="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-700 text-[11px] font-black cursor-pointer"
                  >
                    {preset}°
                  </button>
                ))}
              </div>
            </div>
            <input
              type="range"
              min={15}
              max={165}
              step={5}
              value={degrees}
              onChange={(e) => setDegrees(Number(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 5. LAB LUAS & KELILING PERSEGI PANJANG (Petak Satuan)
  // =========================================================================
  if (kind === 'rectangle_area') {
    const area = rectP * rectL;
    const perimeter = 2 * (rectP + rectL);
    return (
      <div className="my-3 p-4 bg-gradient-to-br from-emerald-50/85 via-white to-sky-50/70 border-2 border-emerald-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Petak Luas &amp; Keliling Bangun
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
            Interaktif
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-4">
          <div className="flex justify-center overflow-x-auto py-1">
            <div
              className="inline-grid gap-1 p-1.5 rounded-xl bg-emerald-100 border-2 border-emerald-500"
              style={{ gridTemplateColumns: `repeat(${rectP}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: area }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-emerald-400 border border-emerald-600/40"
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-fun font-black text-slate-700 mb-1">
                Panjang (p): {rectP} cm
              </label>
              <input
                type="range"
                min={2}
                max={8}
                value={rectP}
                onChange={(e) => setRectP(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs font-fun font-black text-slate-700 mb-1">
                Lebar (l): {rectL} cm
              </label>
              <input
                type="range"
                min={2}
                max={6}
                value={rectL}
                onChange={(e) => setRectL(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <p className="text-[11px] font-bold text-emerald-700">Luas (banyak petak dalam)</p>
              <p className="font-fun text-sm font-black text-emerald-900">
                {rectP} × {rectL} = {area} cm²
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200">
              <p className="text-[11px] font-bold text-sky-700">Keliling (panjang sisi luar)</p>
              <p className="font-fun text-sm font-black text-sky-900">
                2 × ({rectP} + {rectL}) = {perimeter} cm
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 6. LAB VOLUME & LUAS PERMUKAAN KUBUS / BALOK
  // =========================================================================
  if (kind === 'cuboid_volume') {
    const isCube = boxP === boxL && boxL === boxT;
    const volume = boxP * boxL * boxT;
    const surface = 2 * (boxP * boxL + boxP * boxT + boxL * boxT);
    const scale = 14;
    const w = boxP * scale;
    const h = boxT * scale;
    const dx = boxL * 7;
    const dy = boxL * 5.5;
    const x0 = 52;
    const y0 = 148 - h;

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-violet-50/85 via-white to-sky-50/70 border-2 border-violet-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Simulator Volume &amp; Luas Permukaan
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800">
            {isCube ? 'Kubus!' : 'Balok'}
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-col sm:flex-row items-center gap-4">
          <svg viewBox="0 0 220 175" className="w-48 h-40 shrink-0">
            <rect x="4" y="4" width="212" height="167" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
            <polygon
              points={`${x0},${y0} ${x0 + dx},${y0 - dy} ${x0 + w + dx},${y0 - dy} ${x0 + w},${y0}`}
              fill="#C4B5FD"
              stroke="#5B21B6"
              strokeWidth="2"
            />
            <polygon
              points={`${x0 + w},${y0} ${x0 + w + dx},${y0 - dy} ${x0 + w + dx},${y0 + h - dy} ${x0 + w},${y0 + h}`}
              fill="#7C3AED"
              stroke="#5B21B6"
              strokeWidth="2"
            />
            <rect
              x={x0}
              y={y0}
              width={w}
              height={h}
              fill="#A78BFA"
              stroke="#5B21B6"
              strokeWidth="2"
            />
            <text x={x0 + w / 2} y={y0 + h + 15} textAnchor="middle" className="font-fun font-black fill-slate-700 text-[11px]">
              p={boxP}
            </text>
            <text x={x0 + w + dx + 8} y={y0 + h / 2} textAnchor="start" className="font-fun font-black fill-slate-700 text-[11px]">
              t={boxT}
            </text>
            <text x={x0 + w + dx / 2 + 8} y={y0 - dy / 2 - 4} textAnchor="start" className="font-fun font-black fill-slate-700 text-[11px]">
              l={boxL}
            </text>
          </svg>

          <div className="flex-1 w-full space-y-2.5">
            <div>
              <label className="block text-xs font-fun font-black text-slate-700">Panjang (p): {boxP} cm</label>
              <input type="range" min={2} max={8} value={boxP} onChange={(e) => setBoxP(Number(e.target.value))} className="w-full accent-violet-600 cursor-pointer" />
            </div>
            <div>
              <label className="block text-xs font-fun font-black text-slate-700">Lebar (l): {boxL} cm</label>
              <input type="range" min={2} max={6} value={boxL} onChange={(e) => setBoxL(Number(e.target.value))} className="w-full accent-violet-600 cursor-pointer" />
            </div>
            <div>
              <label className="block text-xs font-fun font-black text-slate-700">Tinggi (t): {boxT} cm</label>
              <input type="range" min={2} max={6} value={boxT} onChange={(e) => setBoxT(Number(e.target.value))} className="w-full accent-violet-600 cursor-pointer" />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-center">
              <div className="p-2 rounded-xl bg-violet-50 border border-violet-200">
                <p className="text-[10px] font-bold text-violet-700">Volume (p×l×t)</p>
                <p className="font-fun text-sm font-black text-violet-900">{volume} cm³</p>
              </div>
              <div className="p-2 rounded-xl bg-sky-50 border border-sky-200">
                <p className="text-[10px] font-bold text-sky-700">Luas Permukaan</p>
                <p className="font-fun text-sm font-black text-sky-900">{surface} cm²</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 7. LAB POLA BILANGAN
  // =========================================================================
  if (kind === 'number_pattern') {
    const terms: number[] = [];
    let current = patternRule === '-2' && patternStart < 12 ? 20 : patternStart;
    for (let i = 0; i < 6; i++) {
      terms.push(current);
      if (patternRule === '+2') current += 2;
      else if (patternRule === '+3') current += 3;
      else if (patternRule === '+5') current += 5;
      else if (patternRule === '-2') current -= 2;
      else current *= 2;
    }

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-indigo-50/85 via-white to-sky-50/70 border-2 border-indigo-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Ubah Aturan Pola Bilangan
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
            Aturan: {patternRule}
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {terms.map((val, idx) => (
              <React.Fragment key={idx}>
                <div className="min-w-[44px] h-11 px-2.5 rounded-xl bg-indigo-500 border-b-3 border-indigo-700 text-white font-fun font-black text-base flex items-center justify-center tabular-nums">
                  {val}
                </div>
                {idx < terms.length - 1 && (
                  <span className="text-[11px] font-fun font-black text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-md">
                    {patternRule}
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {(['+2', '+3', '+5', '-2', '×2'] as const).map((rule) => (
                <button
                  key={rule}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setPatternRule(rule);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-fun font-black text-xs border-2 cursor-pointer ${
                    patternRule === rule
                      ? 'bg-indigo-600 border-indigo-700 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-50'
                  }`}
                >
                  Aturan {rule}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500">Mulai:</span>
              {[1, 2, 5, 20].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setPatternStart(st);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-fun font-black text-xs border cursor-pointer ${
                    patternStart === st
                      ? 'bg-sky-500 border-sky-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 8. LAB RASIO & PROPORSI SENILAI
  // =========================================================================
  if (kind === 'ratio_mix') {
    const syrup = 2 * ratioScale;
    const water = 3 * ratioScale;
    return (
      <div className="my-3 p-4 bg-gradient-to-br from-rose-50/85 via-white to-sky-50/70 border-2 border-rose-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Proporsi Sirup &amp; Air (2 : 3)
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
            Rasio Tetap 2 : 3
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-24 text-xs font-fun font-black text-rose-700 shrink-0">
                Sirup ({syrup}):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: syrup }).map((_, i) => (
                  <span key={i} className="w-6 h-6 rounded-lg bg-rose-500 border-b-2 border-rose-700" />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-24 text-xs font-fun font-black text-sky-700 shrink-0">
                Air ({water}):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: water }).map((_, i) => (
                  <span key={i} className="w-6 h-6 rounded-lg bg-[#1CB0F6] border-b-2 border-[#0284C7]" />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setRatioScale(s);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-fun font-black text-xs border-2 cursor-pointer ${
                    ratioScale === s
                      ? 'bg-rose-500 border-rose-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  Resep ×{s}
                </button>
              ))}
            </div>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-700">
              {syrup} : {water} = 2 : 3 (Total {syrup + water} gelas)
            </span>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 9. LAB KANTONG PELUANG
  // =========================================================================
  const totalMarbles = Math.max(1, redCount + blueCount);
  const verdict =
    blueCount === 0
      ? { label: 'PASTI terambil Merah!', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' }
      : redCount === 0
      ? { label: 'TIDAK MUNGKIN terambil Merah!', cls: 'bg-rose-100 text-rose-800 border-rose-200' }
      : redCount > blueCount
      ? { label: `MUNGKIN (Peluang Merah Lebih Besar: ${redCount}/${totalMarbles})`, cls: 'bg-amber-100 text-amber-800 border-amber-200' }
      : redCount === blueCount
      ? { label: `MUNGKIN (Peluang Sama Besar: ${redCount}/${totalMarbles})`, cls: 'bg-sky-100 text-sky-800 border-sky-200' }
      : { label: `MUNGKIN (Peluang Merah Lebih Kecil: ${redCount}/${totalMarbles})`, cls: 'bg-indigo-100 text-indigo-800 border-indigo-200' };

  return (
    <div className="my-3 p-4 bg-gradient-to-br from-amber-50/85 via-white to-sky-50/70 border-2 border-amber-200 rounded-2xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </span>
          <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
            Coba Sendiri: Atur Isi Kantong Peluang
          </span>
        </div>
        <span className={`text-[11px] font-black px-2.5 py-0.5 rounded-full border ${verdict.cls}`}>
          {verdict.label}
        </span>
      </div>

      <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2 min-h-[48px]">
          {Array.from({ length: redCount }).map((_, i) => (
            <span key={`r-${i}`} className="w-8 h-8 rounded-full bg-rose-500 border-2 border-white shadow-sm relative">
              <span className="absolute top-1.5 left-2 w-2 h-2 rounded-full bg-white/45" />
            </span>
          ))}
          {Array.from({ length: blueCount }).map((_, i) => (
            <span key={`b-${i}`} className="w-8 h-8 rounded-full bg-[#1CB0F6] border-2 border-white shadow-sm relative">
              <span className="absolute top-1.5 left-2 w-2 h-2 rounded-full bg-white/45" />
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-rose-50 border border-rose-200">
            <span className="font-fun text-xs font-black text-rose-800">Kelereng Merah: {redCount}</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Kurangi kelereng merah"
                onClick={() => {
                  sound.playPop();
                  if (redCount > 0 && redCount + blueCount > 1) setRedCount((r) => r - 1);
                }}
                className="w-7 h-7 rounded-lg bg-white border border-rose-300 flex items-center justify-center text-rose-700 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Tambah kelereng merah"
                onClick={() => {
                  sound.playPop();
                  setRedCount((r) => Math.min(6, r + 1));
                }}
                className="w-7 h-7 rounded-lg bg-white border border-rose-300 flex items-center justify-center text-rose-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-sky-50 border border-sky-200">
            <span className="font-fun text-xs font-black text-sky-800">Kelereng Biru: {blueCount}</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Kurangi kelereng biru"
                onClick={() => {
                  sound.playPop();
                  if (blueCount > 0 && redCount + blueCount > 1) setBlueCount((b) => b - 1);
                }}
                className="w-7 h-7 rounded-lg bg-white border border-sky-300 flex items-center justify-center text-sky-700 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Tambah kelereng biru"
                onClick={() => {
                  sound.playPop();
                  setBlueCount((b) => Math.min(6, b + 1));
                }}
                className="w-7 h-7 rounded-lg bg-white border border-sky-300 flex items-center justify-center text-sky-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
