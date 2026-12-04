import React, { useState } from 'react';
import { Minus, Plus, SlidersHorizontal, Sparkles } from 'lucide-react';
import type { InteractiveDemoKind } from '../types/game';
import { sound } from '../utils/sound';

export type ExtraDemoKind = Extract<
  InteractiveDemoKind,
  | 'unit_converter'
  | 'kpk_fpb'
  | 'coordinate_map'
  | 'data_chart_builder'
  | 'stats_3m'
  | 'jkw_speed'
  | 'shape_explorer'
  | 'missing_box'
  | 'kabataku_order'
>;

interface LessonInteractiveDemoExtraProps {
  kind: ExtraDemoKind;
}

const SHAPE_INFO = [
  {
    id: 'segitiga',
    label: 'Segitiga',
    kind: 'Bangun Datar',
    sides: '3 sisi',
    corners: '3 titik sudut',
    property: 'Jumlah besar ketiga sudutnya selalu 180°. Ada sama sisi, sama kaki, dan siku-siku.',
    examples: 'Atap rumah, rambu jalan, potongan pizza',
  },
  {
    id: 'persegi',
    label: 'Persegi',
    kind: 'Bangun Datar',
    sides: '4 sisi sama panjang',
    corners: '4 sudut siku-siku (90°)',
    property: 'Keempat sisinya sama panjang dan keempat sudutnya tegak lurus 90°.',
    examples: 'Ubin keramik, papan catur, sapu tangan',
  },
  {
    id: 'persegi_panjang',
    label: 'Persegi Panjang',
    kind: 'Bangun Datar',
    sides: '4 sisi (2 pasang sejajar)',
    corners: '4 sudut siku-siku (90°)',
    property: 'Sisi yang berhadapan sama panjang dan sejajar.',
    examples: 'Papan tulis, pintu, buku tulis',
  },
  {
    id: 'jajar_genjang',
    label: 'Jajar Genjang',
    kind: 'Bangun Datar',
    sides: '4 sisi (2 pasang sejajar)',
    corners: '4 titik sudut miring',
    property: 'Memiliki 2 pasang sisi berhadapan sejajar dan sama panjang, sudutnya miring.',
    examples: 'Atap miring samping, motif batik, kue wajik',
  },
  {
    id: 'trapesium',
    label: 'Trapesium',
    kind: 'Bangun Datar',
    sides: '4 sisi (1 pasang sejajar)',
    corners: '4 titik sudut',
    property: 'Hanya memiliki TEPAT SATU pasang sisi sejajar (atas dan alas).',
    examples: 'Perahu kertas, atap limasan, meja miring',
  },
  {
    id: 'lingkaran',
    label: 'Lingkaran',
    kind: 'Bangun Datar',
    sides: '1 sisi melengkung',
    corners: '0 titik sudut',
    property: 'Tidak memiliki sudut tajam, jarak tepi ke titik pusat selalu sama.',
    examples: 'Uang koin, roda sepeda, jam dinding bulat',
  },
  {
    id: 'kubus',
    label: 'Kubus',
    kind: 'Bangun Ruang',
    sides: '6 sisi persegi · 12 rusuk',
    corners: '8 titik sudut',
    property: 'Semua rusuknya sama panjang, keenam sisinya berbentuk persegi identik.',
    examples: 'Dadu, rubik, kotak kado persegi',
  },
  {
    id: 'balok',
    label: 'Balok',
    kind: 'Bangun Ruang',
    sides: '6 sisi · 12 rusuk',
    corners: '8 titik sudut',
    property: 'Memiliki 3 pasang sisi berhadapan yang sama besar (p × l × t).',
    examples: 'Kotak sepatu, lemari, penghapus kotak, batu bata',
  },
  {
    id: 'tabung',
    label: 'Tabung',
    kind: 'Bangun Ruang',
    sides: '3 sisi (2 lingkaran + selimut)',
    corners: '0 titik sudut · 2 rusuk lengkung',
    property: 'Alas dan tutupnya berbentuk lingkaran yang sama besar sejajar.',
    examples: 'Kaleng susu, gelas, celengan silinder, drum',
  },
  {
    id: 'bola',
    label: 'Bola',
    kind: 'Bangun Ruang',
    sides: '1 sisi lengkung penuh',
    corners: '0 titik sudut · 0 rusuk',
    property: 'Bulat sempurna ke segala arah sehingga mudah menggelinding.',
    examples: 'Kelereng, buah jeruk, bola sepak',
  },
] as const;

export const LessonInteractiveDemoExtra: React.FC<LessonInteractiveDemoExtraProps> = ({ kind }) => {
  // 1. unit_converter
  const [unitTab, setUnitTab] = useState<'panjang' | 'berat' | 'volume' | 'waktu'>('panjang');
  const [unitVal, setUnitVal] = useState(3);

  // 2. kpk_fpb
  const [pairIdx, setPairIdx] = useState(0);

  // 3. coordinate_map
  const [coordCell, setCoordCell] = useState<{ col: number; row: number }>({ col: 2, row: 4 });

  // 4. data_chart_builder
  const [chartView, setChartView] = useState<'pictogram' | 'turus' | 'bar'>('pictogram');
  const [fruitCounts, setFruitCounts] = useState<number[]>([6, 4, 7, 3]);

  // 5. stats_3m
  const [scores, setScores] = useState<number[]>([70, 80, 80, 90, 80]);

  // 6. jkw_speed
  const [speedK, setSpeedK] = useState(50);
  const [timeW, setTimeW] = useState(3);

  // 7. shape_explorer
  const [shapeIdx, setShapeIdx] = useState(0);

  // 8. missing_box
  const [boxMode, setBoxMode] = useState<'add' | 'sub' | 'mul'>('add');
  const [boxA, setBoxA] = useState(12);
  const [boxUnknown, setBoxUnknown] = useState(8);

  // 9. kabataku_order
  const [kabaIdx, setKabaIdx] = useState(0);
  const [kabaStep, setKabaStep] = useState(0);

  // =========================================================================
  // 1. UNIT CONVERTER
  // =========================================================================
  if (kind === 'unit_converter') {
    const cfg = {
      panjang: { from: 'm', to: 'cm', factor: 100, label: 'Panjang' },
      berat: { from: 'kg', to: 'g', factor: 1000, label: 'Berat' },
      volume: { from: 'liter', to: 'ml', factor: 1000, label: 'Volume Cair' },
      waktu: { from: 'jam', to: 'menit', factor: 60, label: 'Waktu' },
    }[unitTab];
    const converted = unitVal * cfg.factor;

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-sky-50/90 via-white to-teal-50/70 border-2 border-sky-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Kalkulator Konversi Satuan
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
            1 {cfg.from} = {cfg.factor.toLocaleString('id-ID')} {cfg.to}
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(['panjang', 'berat', 'volume', 'waktu'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  sound.playPop();
                  setUnitTab(t);
                }}
                className={`px-3 py-1.5 rounded-xl font-fun font-black text-xs border-2 cursor-pointer capitalize ${
                  unitTab === t
                    ? 'bg-[#1CB0F6] border-[#0284C7] text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 py-2">
            <div className="px-4 py-2.5 rounded-2xl bg-sky-50 border-2 border-sky-200 font-fun text-lg font-black text-sky-900">
              {unitVal} {cfg.from}
            </div>
            <span className="font-fun text-sm font-black text-slate-400">
              × {cfg.factor.toLocaleString('id-ID')} →
            </span>
            <div className="px-4 py-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 font-fun text-lg font-black text-emerald-900">
              {converted.toLocaleString('id-ID')} {cfg.to}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-fun font-black text-slate-600 mb-1">
              <span>Geser jumlah {cfg.from}: {unitVal}</span>
              <span>12 {cfg.from}</span>
            </div>
            <input
              type="range"
              min={1}
              max={12}
              value={unitVal}
              onChange={(e) => setUnitVal(Number(e.target.value))}
              className="w-full accent-[#1CB0F6] cursor-pointer"
            />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. KPK & FPB FINDER
  // =========================================================================
  if (kind === 'kpk_fpb') {
    const pairs: [number, number][] = [
      [4, 6],
      [6, 8],
      [8, 12],
      [12, 18],
    ];
    const [a, b] = pairs[pairIdx];
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    const fpb = gcd(a, b);
    const kpk = (a * b) / fpb;

    const multA = Array.from({ length: 6 }, (_, i) => a * (i + 1));
    const multB = Array.from({ length: 6 }, (_, i) => b * (i + 1));
    const facA = Array.from({ length: a }, (_, i) => i + 1).filter((n) => a % n === 0);
    const facB = Array.from({ length: b }, (_, i) => i + 1).filter((n) => b % n === 0);

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/70 border-2 border-emerald-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Pencari KPK &amp; FPB
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
            KPK = {kpk} · FPB = {fpb}
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {pairs.map(([x, y], idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  sound.playPop();
                  setPairIdx(idx);
                }}
                className={`px-3 py-1.5 rounded-xl font-fun font-black text-xs border-2 cursor-pointer ${
                  pairIdx === idx
                    ? 'bg-[#58CC02] border-[#46A302] text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                Bilangan {x} &amp; {y}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-sky-50/80 border border-sky-200 space-y-1.5">
              <p className="font-fun font-black text-sky-900">Kelipatan → KPK = {kpk}</p>
              <div className="flex flex-wrap items-center gap-1">
                <span className="font-bold text-slate-600 w-7">{a}:</span>
                {multA.map((m) => (
                  <span
                    key={m}
                    className={`px-2 py-0.5 rounded-lg font-fun font-black ${
                      m === kpk ? 'bg-[#1CB0F6] text-white' : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    {m}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <span className="font-bold text-slate-600 w-7">{b}:</span>
                {multB.map((m) => (
                  <span
                    key={m}
                    className={`px-2 py-0.5 rounded-lg font-fun font-black ${
                      m === kpk ? 'bg-[#1CB0F6] text-white' : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1.5">
              <p className="font-fun font-black text-amber-900">Faktor Pembagi → FPB = {fpb}</p>
              <div className="flex flex-wrap items-center gap-1">
                <span className="font-bold text-slate-600 w-7">{a}:</span>
                {facA.map((f) => (
                  <span
                    key={f}
                    className={`px-2 py-0.5 rounded-lg font-fun font-black ${
                      f === fpb ? 'bg-amber-500 text-white' : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    {f}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <span className="font-bold text-slate-600 w-7">{b}:</span>
                {facB.map((f) => (
                  <span
                    key={f}
                    className={`px-2 py-0.5 rounded-lg font-fun font-black ${
                      f === fpb ? 'bg-amber-500 text-white' : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. CLICKABLE COORDINATE MAP 5x5
  // =========================================================================
  if (kind === 'coordinate_map') {
    const cols = ['A', 'B', 'C', 'D', 'E'];
    const rows = [5, 4, 3, 2, 1];
    const colDiff = coordCell.col - 2;
    const rowDiff = coordCell.row - 3;
    const hintParts: string[] = [];
    if (colDiff > 0) hintParts.push(`${colDiff} kotak ke kanan`);
    if (colDiff < 0) hintParts.push(`${Math.abs(colDiff)} kotak ke kiri`);
    if (rowDiff > 0) hintParts.push(`${rowDiff} kotak ke atas`);
    if (rowDiff < 0) hintParts.push(`${Math.abs(rowDiff)} kotak ke bawah`);
    const fromCenter = hintParts.length === 0 ? 'Tepat di pusat peta (C, 3)' : `Dari tengah (C, 3): geser ${hintParts.join(' & ')}`;

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-violet-50/90 via-white to-sky-50/70 border-2 border-violet-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Klik Petak Koordinat!
            </span>
          </div>
          <span className="text-xs font-fun font-black px-3 py-1 rounded-full bg-violet-600 text-white">
            Koordinat: ({cols[coordCell.col]}, {coordCell.row})
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-col items-center gap-2">
          <div className="space-y-1">
            {rows.map((r) => (
              <div key={r} className="flex items-center gap-1">
                <span className="w-6 text-right pr-1 font-fun text-xs font-black text-slate-500">{r}</span>
                {cols.map((c, cIdx) => {
                  const isActive = coordCell.col === cIdx && coordCell.row === r;
                  return (
                    <button
                      key={`${c}-${r}`}
                      type="button"
                      aria-label={`Pilih koordinat ${c} ${r}`}
                      onClick={() => {
                        sound.playPop();
                        setCoordCell({ col: cIdx, row: r });
                      }}
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border-2 font-fun text-xs font-black flex items-center justify-center transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1CB0F6] border-[#0284C7] text-white scale-105'
                          : 'bg-slate-50 hover:bg-sky-50 border-slate-200 text-slate-400'
                      }`}
                    >
                      {isActive ? '★' : `${c}${r}`}
                    </button>
                  );
                })}
              </div>
            ))}
            <div className="flex items-center gap-1 pl-7 pt-0.5">
              {cols.map((c) => (
                <span key={c} className="w-10 sm:w-11 text-center font-fun text-xs font-black text-slate-500">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs font-bold text-slate-600 text-center pt-1">
            {fromCenter}
          </p>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. DATA CHART BUILDER (Piktogram / Turus / Batang)
  // =========================================================================
  if (kind === 'data_chart_builder') {
    const labels = [
      { name: 'Apel', color: '#F43F5E' },
      { name: 'Jeruk', color: '#F59E0B' },
      { name: 'Mangga', color: '#58CC02' },
      { name: 'Pisang', color: '#1CB0F6' },
    ];
    const total = fruitCounts.reduce((acc, v) => acc + v, 0);
    const maxVal = Math.max(...fruitCounts);
    const minVal = Math.min(...fruitCounts);
    const maxIdx = fruitCounts.indexOf(maxVal);
    const minIdx = fruitCounts.indexOf(minVal);

    const renderTurusText = (val: number) => {
      if (val === 0) return '0 (kosong)';
      const bundles = Math.floor(val / 5);
      const rem = val % 5;
      return [...Array.from({ length: bundles }, () => '||||/'), ...(rem > 0 ? ['|'.repeat(rem)] : [])].join('  ');
    };

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-emerald-50/90 via-white to-amber-50/70 border-2 border-emerald-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Ubah Data → Lihat Grafik Otomatis!
            </span>
          </div>
          <div className="flex gap-1">
            {(
              [
                { id: 'pictogram', label: 'Piktogram' },
                { id: 'turus', label: 'Turus' },
                { id: 'bar', label: 'Batang' },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  sound.playPop();
                  setChartView(v.id);
                }}
                className={`px-2.5 py-1 rounded-lg font-fun font-black text-[11px] border cursor-pointer ${
                  chartView === v.id
                    ? 'bg-emerald-600 border-emerald-700 text-white'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          {labels.map((item, idx) => {
            const val = fruitCounts[idx];
            return (
              <div key={item.name} className="flex items-center gap-2.5">
                <span className="w-16 font-fun text-xs font-black text-slate-700 shrink-0">{item.name}</span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={`Kurangi ${item.name}`}
                    onClick={() => {
                      sound.playPop();
                      setFruitCounts((prev) => prev.map((v, i) => (i === idx ? Math.max(0, v - 1) : v)));
                    }}
                    className="w-6 h-6 rounded-md bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-700 cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-5 text-center font-fun text-xs font-black tabular-nums">{val}</span>
                  <button
                    type="button"
                    aria-label={`Tambah ${item.name}`}
                    onClick={() => {
                      sound.playPop();
                      setFruitCounts((prev) => prev.map((v, i) => (i === idx ? Math.min(10, v + 1) : v)));
                    }}
                    className="w-6 h-6 rounded-md bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-700 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex-1 min-w-0">
                  {chartView === 'pictogram' && (
                    <div className="flex flex-wrap gap-1">
                      {Array.from({ length: val }).map((_, k) => (
                        <span
                          key={k}
                          className="w-4 h-4 rounded-full inline-block"
                          style={{ backgroundColor: item.color }}
                        />
                      ))}
                    </div>
                  )}
                  {chartView === 'turus' && (
                    <span className="font-mono text-xs font-black text-slate-800">{renderTurusText(val)}</span>
                  )}
                  {chartView === 'bar' && (
                    <div className="h-5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-200"
                        style={{ width: `${(val / 10) * 100}%`, backgroundColor: item.color }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <div className="pt-2 border-t border-slate-100 flex flex-wrap justify-between gap-2 text-xs font-bold text-slate-700">
            <span>Total Data: <strong>{total}</strong></span>
            <span>Terbanyak: <strong>{labels[maxIdx].name} ({maxVal})</strong></span>
            <span>Selisih Max–Min: <strong>{maxVal - minVal}</strong> ({labels[minIdx].name} {minVal})</span>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 5. STATS 3M (MEAN, MEDIAN, MODUS)
  // =========================================================================
  if (kind === 'stats_3m') {
    const sorted = [...scores].sort((a, b) => a - b);
    const sum = scores.reduce((a, b) => a + b, 0);
    const mean = (sum / scores.length).toFixed(1).replace(/\.0$/, '').replace('.', ',');
    const median = sorted[2];
    const freqMap = new Map<number, number>();
    scores.forEach((s) => freqMap.set(s, (freqMap.get(s) || 0) + 1));
    let topFreq = 0;
    freqMap.forEach((c) => {
      if (c > topFreq) topFreq = c;
    });
    const modeVals = Array.from(freqMap.entries())
      .filter(([, c]) => c === topFreq)
      .map(([v]) => v);
    const modusText = topFreq === 1 ? 'Semua muncul 1×' : modeVals.join(', ');

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-violet-50/90 via-white to-rose-50/70 border-2 border-violet-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Hitung Mean, Median &amp; Modus
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800">
            5 Data Nilai
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {scores.map((val, idx) => (
              <div key={idx} className="p-2 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center gap-1">
                <button
                  type="button"
                  aria-label={`Tambah nilai ke-${idx + 1}`}
                  onClick={() => {
                    sound.playPop();
                    setScores((prev) => prev.map((v, i) => (i === idx ? Math.min(100, v + 5) : v)));
                  }}
                  className="w-full py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-xs font-black cursor-pointer"
                >
                  +
                </button>
                <span className="font-fun text-sm sm:text-base font-black text-slate-800 tabular-nums">{val}</span>
                <button
                  type="button"
                  aria-label={`Kurangi nilai ke-${idx + 1}`}
                  onClick={() => {
                    sound.playPop();
                    setScores((prev) => prev.map((v, i) => (i === idx ? Math.max(60, v - 5) : v)));
                  }}
                  className="w-full py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-xs font-black cursor-pointer"
                >
                  −
                </button>
              </div>
            ))}
          </div>

          <div className="text-center text-xs font-bold text-slate-600">
            Urutan data:{' '}
            {sorted.map((v, i) => (
              <span
                key={i}
                className={`inline-block mx-0.5 px-2 py-0.5 rounded-lg font-fun font-black ${
                  i === 2 ? 'bg-amber-400 text-amber-950' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {v}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200">
              <p className="text-[11px] font-bold text-sky-700">Mean (Rata-rata)</p>
              <p className="font-fun text-sm font-black text-sky-900">{sum} ÷ 5 = {mean}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
              <p className="text-[11px] font-bold text-amber-700">Median (Nilai Tengah)</p>
              <p className="font-fun text-sm font-black text-amber-900">{median}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-violet-50 border border-violet-200">
              <p className="text-[11px] font-bold text-violet-700">Modus (Terbanyak)</p>
              <p className="font-fun text-sm font-black text-violet-900">{modusText}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 6. JKW SPEED & DISTANCE TRACKER
  // =========================================================================
  if (kind === 'jkw_speed') {
    const distanceJ = speedK * timeW;
    return (
      <div className="my-3 p-4 bg-gradient-to-br from-sky-50/90 via-white to-orange-50/70 border-2 border-sky-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Simulator Jarak, Kecepatan &amp; Waktu (JKW)
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800">
            J = {distanceJ} km
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-fun font-black text-slate-700 mb-1">
                Kecepatan (K): {speedK} km/jam
              </label>
              <input
                type="range"
                min={20}
                max={100}
                step={10}
                value={speedK}
                onChange={(e) => setSpeedK(Number(e.target.value))}
                className="w-full accent-[#1CB0F6] cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs font-fun font-black text-slate-700 mb-1">
                Waktu Tempuh (W): {timeW} jam
              </label>
              <input
                type="range"
                min={1}
                max={6}
                value={timeW}
                onChange={(e) => setTimeW(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>Kota A (0 km)</span>
              <span>Kota B ({distanceJ} km)</span>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: timeW }).map((_, hIdx) => (
                <div
                  key={hIdx}
                  className="flex-1 py-1.5 rounded-lg bg-[#1CB0F6] text-white text-center font-fun text-[11px] font-black"
                >
                  Jam {hIdx + 1}: +{speedK} km
                </div>
              ))}
            </div>
            <p className="text-center font-fun text-sm font-black text-slate-800 pt-1">
              Jarak = Kecepatan × Waktu = {speedK} × {timeW} = <span className="text-emerald-600">{distanceJ} km</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 7. SHAPE EXPLORER (2D & 3D)
  // =========================================================================
  if (kind === 'shape_explorer') {
    const item = SHAPE_INFO[shapeIdx];

    const renderPreviewSvg = () => {
      switch (item.id) {
        case 'segitiga':
          return <polygon points="60,16 18,98 102,98" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3.5" strokeLinejoin="round" />;
        case 'persegi':
          return <rect x="22" y="20" width="76" height="76" rx="4" fill="#34D399" stroke="#047857" strokeWidth="3.5" />;
        case 'persegi_panjang':
          return <rect x="14" y="30" width="92" height="56" rx="4" fill="#A78BFA" stroke="#6D28D9" strokeWidth="3.5" />;
        case 'jajar_genjang':
          return <polygon points="34,26 106,26 86,90 14,90" fill="#FBBF24" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />;
        case 'trapesium':
          return <polygon points="38,26 82,26 104,90 16,90" fill="#FB7185" stroke="#BE123C" strokeWidth="3.5" strokeLinejoin="round" />;
        case 'lingkaran':
          return <circle cx="60" cy="58" r="38" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" />;
        case 'kubus':
          return (
            <g>
              <polygon points="24,38 46,20 96,20 74,38" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
              <polygon points="74,38 96,20 96,70 74,88" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
              <rect x="24" y="38" width="50" height="50" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
            </g>
          );
        case 'balok':
          return (
            <g>
              <polygon points="16,42 36,26 104,26 84,42" fill="#DDD6FE" stroke="#5B21B6" strokeWidth="2.5" />
              <polygon points="84,42 104,26 104,70 84,86" fill="#7C3AED" stroke="#5B21B6" strokeWidth="2.5" />
              <rect x="16" y="42" width="68" height="44" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2.5" />
            </g>
          );
        case 'tabung':
          return (
            <g>
              <path d="M 32 32 L 32 82 A 28 10 0 0 0 88 82 L 88 32 Z" fill="#34D399" stroke="#047857" strokeWidth="2.5" />
              <ellipse cx="60" cy="32" rx="28" ry="10" fill="#A7F3D0" stroke="#047857" strokeWidth="2.5" />
            </g>
          );
        case 'bola':
          return (
            <g>
              <circle cx="60" cy="58" r="36" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
              <ellipse cx="60" cy="58" rx="36" ry="11" fill="none" stroke="#FED7AA" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="48" cy="44" r="9" fill="#FFFFFF" opacity="0.45" />
            </g>
          );
      }
    };

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-violet-50/90 via-white to-emerald-50/70 border-2 border-violet-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Eksplorasi Ciri Bangun Datar &amp; Ruang
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800">
            {item.kind}
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {SHAPE_INFO.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  sound.playPop();
                  setShapeIdx(idx);
                }}
                className={`px-2.5 py-1 rounded-xl font-fun font-black text-[11px] border cursor-pointer ${
                  shapeIdx === idx
                    ? 'bg-violet-600 border-violet-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-violet-50'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
            <svg viewBox="0 0 120 116" className="w-28 h-28 shrink-0 bg-slate-50 rounded-2xl border border-slate-200">
              {renderPreviewSvg()}
            </svg>
            <div className="flex-1 space-y-1.5 text-center sm:text-left">
              <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[11px] font-fun font-black">
                  {item.sides}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-fun font-black">
                  {item.corners}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-700">{item.property}</p>
              <p className="text-xs font-semibold text-slate-500">
                <strong>Contoh benda:</strong> {item.examples}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 8. MISSING BOX & BALANCE SCALE
  // =========================================================================
  if (kind === 'missing_box') {
    const mulB = Math.max(2, Math.min(9, boxA % 7 + 2));
    const equation =
      boxMode === 'add'
        ? {
            left: `${boxA} + □`,
            right: `${boxA + boxUnknown}`,
            solve: `□ = ${boxA + boxUnknown} − ${boxA} = ${boxUnknown}`,
            rule: 'Kebalikan (+) adalah (−)',
          }
        : boxMode === 'sub'
        ? {
            left: `□ − ${boxA}`,
            right: `${boxUnknown}`,
            solve: `□ = ${boxUnknown} + ${boxA} = ${boxUnknown + boxA}`,
            rule: 'Kebalikan (−) adalah (+)',
          }
        : {
            left: `${mulB} × x`,
            right: `${mulB * boxUnknown}`,
            solve: `x = ${mulB * boxUnknown} ÷ ${mulB} = ${boxUnknown}`,
            rule: 'Kebalikan (×) adalah (÷)',
          };

    return (
      <div className="my-3 p-4 bg-gradient-to-br from-indigo-50/90 via-white to-amber-50/70 border-2 border-indigo-200 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              Coba Sendiri: Neraca Kalimat Matematika □ / x
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
            {equation.rule}
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'add', label: 'a + □ = b' },
                { id: 'sub', label: '□ − a = b' },
                { id: 'mul', label: 'a × x = b' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  sound.playPop();
                  setBoxMode(m.id);
                }}
                className={`px-3 py-1 rounded-xl font-fun font-black text-xs border cursor-pointer ${
                  boxMode === m.id
                    ? 'bg-indigo-600 border-indigo-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 py-2">
            <div className="px-4 py-2.5 rounded-2xl bg-sky-50 border-2 border-sky-200 font-fun text-lg font-black text-sky-900">
              {equation.left}
            </div>
            <span className="font-fun text-2xl font-black text-slate-400">=</span>
            <div className="px-4 py-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 font-fun text-lg font-black text-emerald-900">
              {equation.right}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-center font-fun text-sm font-black text-amber-950">
            Cara Cepat: {equation.solve}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-fun font-black text-slate-600 mb-1">
                Ubah angka awal: {boxMode === 'mul' ? mulB : boxA}
              </label>
              <input
                type="range"
                min={3}
                max={25}
                value={boxA}
                onChange={(e) => setBoxA(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs font-fun font-black text-slate-600 mb-1">
                Ubah nilai rahasia: {boxUnknown}
              </label>
              <input
                type="range"
                min={2}
                max={15}
                value={boxUnknown}
                onChange={(e) => setBoxUnknown(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 9. KABATAKU ORDER STEPPER
  // =========================================================================
  const expressions = [
    {
      expr: '10 + 4 × 3',
      first: 'Dahulukan KALI: 4 × 3 = 12',
      second: 'Baru TAMBAH: 10 + 12 = 22',
      result: '22',
      wrong: '14 × 3 = 42 ❌ (Salah karena menjumlahkan dulu!)',
    },
    {
      expr: '(10 + 4) × 3',
      first: 'Dahulukan DALAM KURUNG: (10 + 4) = 14',
      second: 'Baru KALI: 14 × 3 = 42',
      result: '42',
      wrong: '10 + 12 = 22 ❌ (Salah karena mengabaikan tanda kurung!)',
    },
    {
      expr: '30 − 12 ÷ 3 + 2',
      first: 'Dahulukan BAGI: 12 ÷ 3 = 4 → menjadi 30 − 4 + 2',
      second: 'Kerjakan dari KIRI: 30 − 4 = 26, lalu 26 + 2 = 28',
      result: '28',
      wrong: '18 ÷ 5 ❌ (Salah karena mengurangi dulu dari depan!)',
    },
  ];
  const currentExp = expressions[kabaIdx];

  return (
    <div className="my-3 p-4 bg-gradient-to-br from-rose-50/90 via-white to-amber-50/70 border-2 border-rose-200 rounded-2xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </span>
          <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
            Coba Sendiri: Simulasi Urutan KABATAKU
          </span>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
          ( ) → × ÷ → + −
        </span>
      </div>

      <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {expressions.map((e, idx) => (
            <button
              key={e.expr}
              type="button"
              onClick={() => {
                sound.playPop();
                setKabaIdx(idx);
                setKabaStep(0);
              }}
              className={`px-3 py-1.5 rounded-xl font-fun font-black text-xs border cursor-pointer ${
                kabaIdx === idx
                  ? 'bg-rose-600 border-rose-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              {e.expr}
            </button>
          ))}
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
          <p className="font-fun text-xl font-black text-slate-800">{currentExp.expr}</p>
          <div className="space-y-1.5 text-left text-xs sm:text-sm font-bold">
            <p className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
              1️⃣ {currentExp.first}
            </p>
            {kabaStep >= 1 && (
              <p className="p-2 rounded-lg bg-sky-50 border border-sky-200 text-sky-900">
                2️⃣ {currentExp.second}
              </p>
            )}
            {kabaStep >= 2 && (
              <p className="p-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-900">
                ⚠️ Jebakan umum: {currentExp.wrong}
              </p>
            )}
          </div>
          {kabaStep < 2 && (
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setKabaStep((s) => s + 1);
              }}
              className="px-4 py-1.5 rounded-xl bg-[#1CB0F6] text-white font-fun text-xs font-black cursor-pointer"
            >
              {kabaStep === 0 ? 'Lanjut ke Langkah 2 →' : 'Lihat Jebakan Umum →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
