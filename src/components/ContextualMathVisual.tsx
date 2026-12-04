import React, { useState } from 'react';
import { Banknote, Tag, ZoomIn, X, Clock, PieChart, ExternalLink, Shapes, Ruler, Scale } from 'lucide-react';
import { ContextualVisualData, RupiahDenom } from '../types/game';
import { KurikulumVisuals } from './KurikulumVisuals';

interface ContextualMathVisualProps {
  visual: ContextualVisualData;
}

const rupiahAsset = (filename: string) => `${import.meta.env.BASE_URL}rupiah/${filename}`;

const RUPIAH_METADATA: Record<
  RupiahDenom,
  {
    label: string;
    hero: string;
    imagePath: string;
    accentBg: string;
    accentBorder: string;
    accentText: string;
  }
> = {
  1000: {
    label: 'Rp1.000',
    hero: 'Tjut Meutia · TE 2022',
    imagePath: rupiahAsset('rp-1000.jpg'),
    accentBg: 'bg-lime-50',
    accentBorder: 'border-lime-300',
    accentText: 'text-lime-900',
  },
  2000: {
    label: 'Rp2.000',
    hero: 'M. Hoesni Thamrin · TE 2022',
    imagePath: rupiahAsset('rp-2000.jpg'),
    accentBg: 'bg-slate-100',
    accentBorder: 'border-slate-300',
    accentText: 'text-slate-800',
  },
  5000: {
    label: 'Rp5.000',
    hero: 'Dr. K.H. Idham Chalid · TE 2022',
    imagePath: rupiahAsset('rp-5000.jpg'),
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-300',
    accentText: 'text-amber-900',
  },
  10000: {
    label: 'Rp10.000',
    hero: 'Frans Kaisiepo · TE 2022',
    imagePath: rupiahAsset('rp-10000.jpg'),
    accentBg: 'bg-purple-50',
    accentBorder: 'border-purple-300',
    accentText: 'text-purple-900',
  },
  20000: {
    label: 'Rp20.000',
    hero: 'Dr. G.S.S.J. Ratulangi · TE 2022',
    imagePath: rupiahAsset('rp-20000.jpg'),
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-300',
    accentText: 'text-emerald-900',
  },
  50000: {
    label: 'Rp50.000',
    hero: 'Ir. H. Djuanda · TE 2022',
    imagePath: rupiahAsset('rp-50000.jpg'),
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-300',
    accentText: 'text-sky-900',
  },
  100000: {
    label: 'Rp100.000',
    hero: 'Soekarno & M. Hatta · TE 2022',
    imagePath: rupiahAsset('rp-100000.jpg'),
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-300',
    accentText: 'text-rose-900',
  },
};

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

function renderPizzaCircle(numerator: number, denominator: number, colorFill: string = '#F59E0B') {
  const cx = 70;
  const cy = 70;
  const r = 56;

  if (denominator <= 1) {
    return (
      <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-32 sm:h-32">
        <circle cx={cx} cy={cy} r={r} fill={numerator >= 1 ? colorFill : '#F1F5F9'} stroke="#334155" strokeWidth="3" />
      </svg>
    );
  }

  const slices = [];
  for (let i = 0; i < denominator; i++) {
    const startAngle = (i * 2 * Math.PI) / denominator - Math.PI / 2;
    const endAngle = ((i + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArcFlag = 2 * Math.PI / denominator > Math.PI ? 1 : 0;

    const d = [
      `M ${cx} ${cy}`,
      `L ${x1} ${y1}`,
      `A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      'Z',
    ].join(' ');

    const isFilled = i < numerator;
    slices.push(
      <path
        key={i}
        d={d}
        fill={isFilled ? colorFill : '#F1F5F9'}
        stroke="#334155"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    );
  }

  return (
    <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-2xs">
      <circle cx={cx} cy={cy} r={r + 4} fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      {slices}
    </svg>
  );
}

function renderChocolateBar(numerator: number, denominator: number, colorFill: string = '#8B5CF6') {
  const cols = denominator <= 5 ? denominator : Math.ceil(denominator / 2);
  const rows = denominator <= 5 ? 1 : 2;
  const cellW = Math.floor(180 / cols);
  const cellH = rows === 1 ? 52 : 34;
  const totalW = cols * cellW;
  const totalH = rows * cellH;

  return (
    <svg
      viewBox={`0 0 ${totalW + 16} ${totalH + 16}`}
      className="w-44 sm:w-52 h-auto drop-shadow-2xs"
    >
      <rect
        x="4"
        y="4"
        width={totalW + 8}
        height={totalH + 8}
        rx="10"
        fill="#E2E8F0"
        stroke="#475569"
        strokeWidth="2.5"
      />
      {Array.from({ length: denominator }).map((_, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = 8 + c * cellW;
        const y = 8 + r * cellH;
        const isFilled = idx < numerator;
        return (
          <rect
            key={idx}
            x={x + 2}
            y={y + 2}
            width={cellW - 4}
            height={cellH - 4}
            rx="5"
            fill={isFilled ? colorFill : '#FFFFFF'}
            stroke="#334155"
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
}

export const ContextualMathVisual: React.FC<ContextualMathVisualProps> = ({ visual }) => {
  const [zoomedDenom, setZoomedDenom] = useState<RupiahDenom | null>(null);

  if (visual.kind === 'rupiah') {
    return (
      <div className="my-2.5 p-3.5 sm:p-4 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/60 border border-emerald-200/90 rounded-2xl shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Banknote className="w-4 h-4" />
            </div>
            <span className="text-xs sm:text-sm font-black text-slate-800">
              Ilustrasi Pecahan Uang Rupiah (Spesimen BI TE 2022)
            </span>
          </div>
          <span className="text-[10px] font-semibold text-slate-500">
            Ketuk gambar uang untuk memperbesar
          </span>
        </div>

        {/* Shopping item price tag if applicable */}
        {visual.itemLabel && typeof visual.itemPrice === 'number' && (
          <div className="mb-3 p-2.5 sm:p-3 bg-amber-50/90 border border-amber-200 rounded-xl flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-amber-600 shrink-0" />
              <span className="text-xs font-bold text-slate-700">
                Harga {visual.itemLabel}:
              </span>
            </div>
            <span className="font-fun text-sm sm:text-base font-black text-amber-900 bg-white px-2.5 py-0.5 rounded-lg border border-amber-300">
              {formatRupiah(visual.itemPrice)}
            </span>
          </div>
        )}

        {/* Banknotes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visual.banknotes.map((entry, idx) => {
            const meta = RUPIAH_METADATA[entry.denom];
            return (
              <div
                key={`${entry.denom}_${idx}`}
                onClick={() => setZoomedDenom(entry.denom)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setZoomedDenom(entry.denom);
                }}
                className={`group cursor-pointer rounded-2xl p-2.5 border ${meta.accentBorder} ${meta.accentBg} hover:shadow-md transition-all flex flex-col justify-between`}
              >
                <div className="relative flex items-center justify-center py-1">
                  {/* Stacked banknote effect when count > 1 */}
                  {entry.count > 1 && (
                    <div
                      className="absolute inset-x-3 top-2.5 bottom-0 rounded-lg bg-white/80 border border-slate-300 translate-x-1.5 translate-y-1.5 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative rounded-lg overflow-hidden border border-slate-300/90 shadow-xs bg-white w-full max-w-[230px] aspect-[2.15/1]">
                    <img
                      src={meta.imagePath}
                      alt={`Uang Spesimen ${meta.label} Bank Indonesia`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      loading="eager"
                    />
                    <div className="absolute bottom-1 right-1 bg-slate-900/75 text-white p-1 rounded-md opacity-80 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                <div className="mt-2 pt-1.5 border-t border-black/5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className={`font-fun text-sm font-black leading-none ${meta.accentText}`}>
                      {meta.label}
                    </p>
                    <p className="text-[10px] text-slate-600 font-medium truncate mt-0.5">
                      {meta.hero}
                    </p>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-fun text-xs font-black text-slate-900 shadow-2xs">
                    {entry.count} Lembar
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Attribution to Bank Indonesia */}
        <div className="mt-2.5 pt-2 border-t border-emerald-200/60 flex items-center justify-between text-[10px] text-slate-500">
          <span>Sumber Gambar: Spesimen Resmi Uang Rupiah Kertas TE 2022 — Bank Indonesia</span>
          <a
            href="https://www.bi.go.id/id/rupiah/gambar-uang/Default.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline"
          >
            <span>bi.go.id</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>

        {/* Zoom Lightbox Modal for Specimen Banknote */}
        {zoomedDenom && (
          <div
            onClick={() => setZoomedDenom(null)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-star-pop"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-4 sm:p-5 border-2 border-emerald-300 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-fun text-lg font-black text-slate-900">
                    Spesimen {RUPIAH_METADATA[zoomedDenom].label}
                  </h4>
                  <p className="text-xs text-slate-500 font-semibold">
                    {RUPIAH_METADATA[zoomedDenom].hero} · Bank Indonesia
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedDenom(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
                  aria-label="Tutup"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src={RUPIAH_METADATA[zoomedDenom].imagePath}
                  alt={`Spesimen ${RUPIAH_METADATA[zoomedDenom].label}`}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (visual.kind === 'fraction') {
    const hasSecond = typeof visual.secondNumerator === 'number' && visual.operator;
    return (
      <div className="my-2.5 p-3.5 sm:p-4 bg-gradient-to-br from-amber-50/70 via-white to-indigo-50/50 border border-amber-200/90 rounded-2xl shadow-2xs">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
              <PieChart className="w-4 h-4" />
            </div>
            <span className="text-xs sm:text-sm font-black text-slate-800">
              Visualisasi Pecahan ({visual.shape === 'pizza' ? 'Potongan Lingkaran' : 'Petak Cokelat'})
            </span>
          </div>
          <span className="text-[11px] font-bold text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-full">
            Penyebut: {visual.denominator} Bagian Sama Besar
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-2">
          <div className="flex flex-col items-center gap-1.5">
            {visual.shape === 'pizza'
              ? renderPizzaCircle(visual.numerator, visual.denominator, '#F59E0B')
              : renderChocolateBar(visual.numerator, visual.denominator, '#6366F1')}
            <span className="text-xs font-fun font-black text-slate-700 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
              {visual.numerator}/{visual.denominator} Bagian Berwarna
            </span>
          </div>

          {hasSecond && (
            <>
              <span className="font-fun text-3xl font-black text-indigo-600">
                {visual.operator}
              </span>
              <div className="flex flex-col items-center gap-1.5">
                {visual.shape === 'pizza'
                  ? renderPizzaCircle(visual.secondNumerator!, visual.denominator, '#10B981')
                  : renderChocolateBar(visual.secondNumerator!, visual.denominator, '#EC4899')}
                <span className="text-xs font-fun font-black text-slate-700 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
                  {visual.secondNumerator}/{visual.denominator} Bagian Berwarna
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (visual.kind === 'clock') {
    const hourAngle = ((visual.hour % 12) + visual.minute / 60) * 30;
    const minuteAngle = visual.minute * 6;

    return (
    <div className="my-2.5 p-3.5 sm:p-4 bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/50 border border-sky-200/90 rounded-2xl shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>
          <span className="text-xs sm:text-sm font-black text-slate-800">
            Jam Dinding Analog Sekolah
          </span>
        </div>
        {visual.activityLabel && (
          <span className="text-[11px] font-bold text-sky-800 bg-sky-100/80 px-2.5 py-0.5 rounded-full">
            {visual.activityLabel}
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-5 py-1">
        {/* Analog Clock SVG */}
        <svg viewBox="0 0 180 180" className="w-36 h-36 sm:w-40 sm:h-40 drop-shadow-xs shrink-0">
          {/* Outer rim */}
          <circle cx="90" cy="90" r="82" fill="#FFFFFF" stroke="#1E293B" strokeWidth="5" />
          <circle cx="90" cy="90" r="76" fill="none" stroke="#E2E8F0" strokeWidth="2" />

          {/* Minute & Hour tick marks */}
          {Array.from({ length: 60 }).map((_, i) => {
            const angle = (i * 6 * Math.PI) / 180;
            const isHourTick = i % 5 === 0;
            const rOuter = 74;
            const rInner = isHourTick ? 66 : 70;
            return (
              <line
                key={i}
                x1={90 + rInner * Math.sin(angle)}
                y1={90 - rInner * Math.cos(angle)}
                x2={90 + rOuter * Math.sin(angle)}
                y2={90 - rOuter * Math.cos(angle)}
                stroke={isHourTick ? '#334155' : '#CBD5E1'}
                strokeWidth={isHourTick ? '2.5' : '1.2'}
                strokeLinecap="round"
              />
            );
          })}

          {/* Numbers 1 - 12 */}
          {Array.from({ length: 12 }).map((_, i) => {
            const num = i + 1;
            const angle = (num * 30 * Math.PI) / 180;
            const rNum = 54;
            const x = 90 + rNum * Math.sin(angle);
            const y = 90 - rNum * Math.cos(angle);
            return (
              <text
                key={num}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-fun font-black fill-slate-800 text-[13px]"
              >
                {num}
              </text>
            );
          })}

          {/* Hour Hand (Jarum Pendek - Indigo) */}
          <g transform={`rotate(${hourAngle} 90 90)`}>
            <line
              x1="90"
              y1="96"
              x2="90"
              y2="52"
              stroke="#4F46E5"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          </g>

          {/* Minute Hand (Jarum Panjang - Rose) */}
          <g transform={`rotate(${minuteAngle} 90 90)`}>
            <line
              x1="90"
              y1="98"
              x2="90"
              y2="34"
              stroke="#E11D48"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>

          {/* Center Pin */}
          <circle cx="90" cy="90" r="5" fill="#1E293B" />
          <circle cx="90" cy="90" r="2" fill="#F8FAFC" />
        </svg>

        {/* Clock Legend & Delta Info */}
        <div className="flex flex-col gap-2 text-xs">
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
            <span className="w-3 h-3 rounded-full bg-indigo-600 shrink-0" />
            <span className="font-bold text-slate-700">Jarum Pendek = Jam</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
            <span className="w-3 h-3 rounded-full bg-rose-600 shrink-0" />
            <span className="font-bold text-slate-700">Jarum Panjang = Menit</span>
          </div>
          {typeof visual.deltaMinutes === 'number' && visual.deltaMinutes !== 0 && (
            <div className="px-3 py-1.5 rounded-xl bg-amber-100/90 border border-amber-300 font-fun font-black text-amber-950 text-center">
              {visual.deltaMinutes > 0
                ? `+ ${visual.deltaMinutes} Menit Kemudian`
                : `${visual.deltaMinutes} Menit Sebelumnya`}
            </div>
          )}
        </div>
      </div>
    </div>
    );
  }

  // Geometry (Bangun Datar) Visual — Modern Tactile Drafting Style
  if (visual.kind === 'geometry') {
    const unit = visual.unit || 'cm';
    const isPerimeter = visual.metric === 'perimeter';
    const isArea = visual.metric === 'area';
    const isCorners = visual.metric === 'corners';
    const isSides = visual.metric === 'sides';
    const isIdentify = visual.metric === 'identify';

    const theme = isPerimeter
      ? {
          gradStart: '#D1FAE5',
          gradEnd: '#A7F3D0',
          stroke: '#059669',
          strokeWidth: 4.5,
          badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-200',
          badgeText: 'Keliling · Jumlahkan Sisi Tepi',
          cardBg: 'from-emerald-50/75 via-white to-teal-50/60 border-emerald-200/90',
          iconBg: 'bg-emerald-100 text-emerald-700',
        }
      : isArea
      ? {
          gradStart: '#E0E7FF',
          gradEnd: '#C7D2FE',
          stroke: '#4F46E5',
          strokeWidth: 3.5,
          badgeBg: 'bg-indigo-100 text-indigo-900 border-indigo-200',
          badgeText: visual.showUnitGrid ? 'Luas · Hitung Petak Satuan' : 'Luas · Daerah di Dalam Bangun',
          cardBg: 'from-indigo-50/75 via-white to-violet-50/60 border-indigo-200/90',
          iconBg: 'bg-indigo-100 text-indigo-700',
        }
      : {
          gradStart: '#FEF3C7',
          gradEnd: '#FDE68A',
          stroke: '#D97706',
          strokeWidth: 4,
          badgeBg: 'bg-amber-100 text-amber-900 border-amber-200',
          badgeText: isIdentify ? 'Tebak Nama Bangun' : isCorners ? 'Hitung Titik Pojok Merah' : 'Hitung Garis Sisi Berwarna',
          cardBg: 'from-amber-50/75 via-white to-orange-50/50 border-amber-200/90',
          iconBg: 'bg-amber-100 text-amber-700',
        };

    const edgeColors = ['#4F46E5', '#0EA5E9', '#10B981', '#F59E0B', '#F43F5E', '#8B5CF6'];

    const renderPillLabel = (
      x: number,
      y: number,
      text: string,
      color: 'slate' | 'rose' | 'emerald' = 'slate'
    ) => {
      const padX = 10;
      const boxW = Math.max(54, text.length * 7.6 + padX * 2);
      const boxH = 24;
      const styles =
        color === 'rose'
          ? { fill: '#FFF1F2', stroke: '#FDA4AF', textFill: '#BE123C' }
          : color === 'emerald'
          ? { fill: '#ECFDF5', stroke: '#6EE7B7', textFill: '#047857' }
          : { fill: '#FFFFFF', stroke: '#CBD5E1', textFill: '#0F172A' };

      return (
        <g>
          <rect
            x={x - boxW / 2}
            y={y - boxH / 2}
            width={boxW}
            height={boxH}
            rx={12}
            fill={styles.fill}
            stroke={styles.stroke}
            strokeWidth="1.6"
          />
          <text
            x={x}
            y={y + 0.5}
            textAnchor="middle"
            dominantBaseline="central"
            fill={styles.textFill}
            className="font-fun font-black text-[12px]"
          >
            {text}
          </text>
        </g>
      );
    };

    const renderDimHorizontal = (x1: number, x2: number, y: number, label: string, color: 'slate' | 'emerald' = 'slate') => {
      const midX = (x1 + x2) / 2;
      const lineColor = color === 'emerald' ? '#059669' : '#64748B';
      return (
        <g>
          <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} stroke={lineColor} strokeWidth="1.8" strokeLinecap="round" />
          <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} stroke={lineColor} strokeWidth="1.8" strokeLinecap="round" />
          <line x1={x1} y1={y} x2={x2} y2={y} stroke={lineColor} strokeWidth="1.8" strokeDasharray="3 3" />
          {renderPillLabel(midX, y, label, color)}
        </g>
      );
    };

    const renderDimVertical = (x: number, y1: number, y2: number, label: string, labelOffsetX: number) => {
      const midY = (y1 + y2) / 2;
      return (
        <g>
          <line x1={x - 5} y1={y1} x2={x + 5} y2={y1} stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
          <line x1={x - 5} y1={y2} x2={x + 5} y2={y2} stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
          <line x1={x} y1={y1} x2={x} y2={y2} stroke="#64748B" strokeWidth="1.8" strokeDasharray="3 3" />
          {renderPillLabel(x + labelOffsetX, midY, label, 'slate')}
        </g>
      );
    };

    const renderPolygonPoints = (sidesCount: number, cx: number, cy: number, r: number, startDeg: number) => {
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i < sidesCount; i++) {
        const rad = ((startDeg + (360 / sidesCount) * i) * Math.PI) / 180;
        pts.push({ x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) });
      }
      return pts;
    };

    const renderColorfulSides = (pts: { x: number; y: number }[]) => (
      <g>
        {pts.map((p, idx) => {
          const next = pts[(idx + 1) % pts.length];
          const color = edgeColors[idx % edgeColors.length];
          return (
            <g key={idx}>
              <line
                x1={p.x}
                y1={p.y}
                x2={next.x}
                y2={next.y}
                stroke={color}
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle
                cx={(p.x + next.x) / 2}
                cy={(p.y + next.y) / 2}
                r="3.2"
                fill="#FFFFFF"
              />
            </g>
          );
        })}
      </g>
    );

    const renderCornerPins = (pts: { x: number; y: number }[]) => (
      <g>
        {pts.map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r="11" fill="#FDA4AF" opacity="0.45" />
            <circle cx={pt.x} cy={pt.y} r="7" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2.4" />
          </g>
        ))}
      </g>
    );

    const renderGeometrySvg = () => {
      const defs = (
        <defs>
          <linearGradient id="geoFillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.gradStart} />
            <stop offset="100%" stopColor={theme.gradEnd} />
          </linearGradient>
          <pattern id="geoDotBg" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1" fill="#CBD5E1" opacity="0.7" />
          </pattern>
          <filter id="geoDropShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.10" />
          </filter>
        </defs>
      );

      let content: React.ReactNode = null;

      if (visual.shape === 'square' || visual.shape === 'rectangle') {
        const wUnits = visual.width;
        const hUnits = visual.height ?? visual.width;
        const isSq = visual.shape === 'square';
        const aspect = isSq ? 1 : Math.min(2.1, Math.max(1.3, wUnits / hUnits));
        const maxW = isSq ? 114 : 162;
        const maxH = isSq ? 114 : 104;
        let rectW = maxW;
        let rectH = rectW / aspect;
        if (rectH > maxH) {
          rectH = maxH;
          rectW = rectH * aspect;
        }
        const centerX = isSq || isSides || isCorners || isIdentify ? 180 : 154;
        const centerY = isSides || isCorners || isIdentify ? 108 : 96;
        const x0 = centerX - rectW / 2;
        const y0 = centerY - rectH / 2;
        const x1 = x0 + rectW;
        const y1 = y0 + rectH;
        const corners = [
          { x: x0, y: y0 },
          { x: x1, y: y0 },
          { x: x1, y: y1 },
          { x: x0, y: y1 },
        ];

        const showTiles = Boolean(visual.showUnitGrid && wUnits <= 6 && hUnits <= 5);
        const tilePalette = ['#818CF8', '#6366F1', '#38BDF8', '#34D399'];

        content = (
          <>
            <g filter="url(#geoDropShadow)">
              <rect
                x={x0}
                y={y0}
                width={rectW}
                height={rectH}
                rx={showTiles ? 6 : 8}
                fill={showTiles ? '#EEF2FF' : 'url(#geoFillGrad)'}
                stroke={isSides ? 'none' : theme.stroke}
                strokeWidth={theme.strokeWidth}
              />
            </g>

            {showTiles && (
              <g>
                {Array.from({ length: hUnits }).map((_, row) =>
                  Array.from({ length: wUnits }).map((__, col) => {
                    const cellW = rectW / wUnits;
                    const cellH = rectH / hUnits;
                    const gap = 3;
                    const fill = tilePalette[(row + col) % tilePalette.length];
                    return (
                      <rect
                        key={`${row}-${col}`}
                        x={x0 + col * cellW + gap}
                        y={y0 + row * cellH + gap}
                        width={cellW - gap * 2}
                        height={cellH - gap * 2}
                        rx={5}
                        fill={fill}
                        opacity="0.82"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                    );
                  })
                )}
                {/* Column numbers along top */}
                {Array.from({ length: wUnits }).map((_, col) => {
                  const cellW = rectW / wUnits;
                  return (
                    <text
                      key={`col-${col}`}
                      x={x0 + col * cellW + cellW / 2}
                      y={y0 - 11}
                      textAnchor="middle"
                      className="font-fun font-black fill-indigo-600 text-[11px]"
                    >
                      {col + 1}
                    </text>
                  );
                })}
                {/* Row numbers along left */}
                {Array.from({ length: hUnits }).map((_, row) => {
                  const cellH = rectH / hUnits;
                  return (
                    <text
                      key={`row-${row}`}
                      x={x0 - 13}
                      y={y0 + row * cellH + cellH / 2 + 4}
                      textAnchor="middle"
                      className="font-fun font-black fill-indigo-600 text-[11px]"
                    >
                      {row + 1}
                    </text>
                  );
                })}
              </g>
            )}

            {/* Equal-side tick markers for square perimeter/area */}
            {isSq && (isPerimeter || (isArea && !showTiles)) && (
              <g stroke={theme.stroke} strokeWidth="2.4" strokeLinecap="round">
                <line x1={centerX} y1={y0 - 5} x2={centerX} y2={y0 + 5} />
                <line x1={centerX} y1={y1 - 5} x2={centerX} y2={y1 + 5} />
                <line x1={x0 - 5} y1={centerY} x2={x0 + 5} y2={centerY} />
                <line x1={x1 - 5} y1={centerY} x2={x1 + 5} y2={centerY} />
              </g>
            )}

            {isSides && renderColorfulSides(corners)}
            {isCorners && renderCornerPins(corners)}

            {(isPerimeter || isArea) && (
              <>
                {renderDimHorizontal(
                  x0,
                  x1,
                  y1 + 24,
                  isSq ? `s = ${wUnits} ${unit}` : `p = ${wUnits} ${unit}`,
                  isPerimeter ? 'emerald' : 'slate'
                )}
                {!isSq && renderDimVertical(x1 + 16, y0, y1, `l = ${hUnits} ${unit}`, 44)}
              </>
            )}
          </>
        );
      } else if (visual.shape === 'triangle') {
        const p1 = { x: 180, y: 34 };
        const p2 = { x: 96, y: 158 };
        const p3 = { x: 264, y: 158 };
        const pts = [p1, p2, p3];
        const ptsStr = pts.map((p) => `${p.x},${p.y}`).join(' ');

        content = (
          <>
            <g filter="url(#geoDropShadow)">
              <polygon
                points={ptsStr}
                fill="url(#geoFillGrad)"
                stroke={isSides ? 'none' : theme.stroke}
                strokeWidth={theme.strokeWidth}
                strokeLinejoin="round"
              />
            </g>

            {isArea && typeof visual.height === 'number' && (
              <>
                <line x1={p1.x} y1={p1.y} x2={p1.x} y2={p2.y} stroke="#E11D48" strokeWidth="2.5" strokeDasharray="5 4" />
                <rect x={p1.x} y={p2.y - 12} width="12" height="12" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.8" />
                {renderPillLabel(p1.x + 42, (p1.y + p2.y) / 2 + 4, `t = ${visual.height} ${unit}`, 'rose')}
                {renderDimHorizontal(p2.x, p3.x, p2.y + 24, `alas = ${visual.width} ${unit}`)}
              </>
            )}

            {isPerimeter && visual.sides && (
              <>
                {renderPillLabel(96, 92, `${visual.sides[0]} ${unit}`, 'emerald')}
                {renderPillLabel(264, 92, `${visual.sides[1]} ${unit}`, 'emerald')}
                {renderDimHorizontal(p2.x, p3.x, p2.y + 24, `${visual.sides[2]} ${unit}`, 'emerald')}
              </>
            )}

            {isSides && renderColorfulSides(pts)}
            {isCorners && renderCornerPins(pts)}
          </>
        );
      } else if (visual.shape === 'parallelogram') {
        const pts = [
          { x: 122, y: 42 },
          { x: 274, y: 42 },
          { x: 230, y: 158 },
          { x: 78, y: 158 },
        ];
        const ptsStr = pts.map((p) => `${p.x},${p.y}`).join(' ');
        content = (
          <>
            <g filter="url(#geoDropShadow)">
              <polygon
                points={ptsStr}
                fill="url(#geoFillGrad)"
                stroke={theme.stroke}
                strokeWidth={theme.strokeWidth}
                strokeLinejoin="round"
              />
            </g>
            {isArea && typeof visual.height === 'number' && (
              <>
                <line x1={122} y1={42} x2={122} y2={158} stroke="#E11D48" strokeWidth="2.5" strokeDasharray="5 4" />
                <rect x={122} y={146} width="12" height="12" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.8" />
                {renderPillLabel(168, 100, `t = ${visual.height} ${unit}`, 'rose')}
                {renderDimHorizontal(78, 230, 182, `alas = ${visual.width} ${unit}`)}
              </>
            )}
          </>
        );
      } else if (visual.shape === 'trapezoid') {
        const pts = [
          { x: 126, y: 58 },
          { x: 234, y: 58 },
          { x: 276, y: 158 },
          { x: 84, y: 158 },
        ];
        const ptsStr = pts.map((p) => `${p.x},${p.y}`).join(' ');
        content = (
          <>
            <g filter="url(#geoDropShadow)">
              <polygon
                points={ptsStr}
                fill="url(#geoFillGrad)"
                stroke={isSides ? 'none' : theme.stroke}
                strokeWidth={theme.strokeWidth}
                strokeLinejoin="round"
              />
            </g>
            {isArea && (
              <>
                {typeof visual.topBase === 'number' && renderDimHorizontal(126, 234, 30, `atas = ${visual.topBase} ${unit}`)}
                <line x1={126} y1={58} x2={126} y2={158} stroke="#E11D48" strokeWidth="2.5" strokeDasharray="5 4" />
                <rect x={126} y={146} width="12" height="12" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.8" />
                {typeof visual.height === 'number' && renderPillLabel(178, 108, `t = ${visual.height} ${unit}`, 'rose')}
                {renderDimHorizontal(84, 276, 182, `bawah = ${visual.width} ${unit}`)}
              </>
            )}
            {isSides && renderColorfulSides(pts)}
            {isCorners && renderCornerPins(pts)}
          </>
        );
      } else if (visual.shape === 'circle') {
        content = (
          <g filter="url(#geoDropShadow)">
            <circle
              cx="180"
              cy="108"
              r="66"
              fill="url(#geoFillGrad)"
              stroke={theme.stroke}
              strokeWidth={theme.strokeWidth}
            />
          </g>
        );
      } else {
        // Pentagon / Hexagon
        const count = visual.shape === 'pentagon' ? 5 : 6;
        const pts = renderPolygonPoints(count, 180, 108, 70, -90);
        const ptsStr = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
        content = (
          <>
            <g filter="url(#geoDropShadow)">
              <polygon
                points={ptsStr}
                fill="url(#geoFillGrad)"
                stroke={isSides ? 'none' : theme.stroke}
                strokeWidth={theme.strokeWidth}
                strokeLinejoin="round"
              />
            </g>
            {isSides && renderColorfulSides(pts)}
            {isCorners && renderCornerPins(pts)}
          </>
        );
      }

      return (
        <svg
          viewBox="0 0 360 210"
          className="w-full max-w-[380px] h-auto"
          role="img"
          aria-label={visual.hideShapeName ? 'Gambar bangun datar' : `Bangun datar ${visual.shapeName}`}
        >
          {defs}
          <rect x="4" y="4" width="352" height="202" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="10" y="10" width="340" height="190" rx="12" fill="url(#geoDotBg)" />
          {content}
        </svg>
      );
    };

    const headerTitle = visual.hideShapeName
      ? 'Amati Gambar Bangun Datar'
      : `Bangun Datar · ${visual.shapeName}`;

    return (
      <div className={`my-2.5 p-3.5 sm:p-4 bg-gradient-to-br ${theme.cardBg} border rounded-2xl shadow-2xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${theme.iconBg}`}>
              <Shapes className="w-4 h-4" />
            </div>
            <span className="text-xs sm:text-sm font-black text-slate-800">
              {headerTitle}
            </span>
          </div>
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${theme.badgeBg}`}>
            {theme.badgeText}
          </span>
        </div>

        <div className="flex items-center justify-center py-0.5">
          {renderGeometrySvg()}
        </div>
      </div>
    );
  }

  // Measurement (Pengukuran Satuan: Penggaris & Timbangan) Visual
  if (visual.kind === 'measurement') {
    const isRuler = visual.tool === 'ruler';

    const renderRulerReadSvg = () => {
      const maxCm = visual.maxScale || 15;
      const startX = 24;
      const rulerW = 312;
      const pxPerCm = rulerW / maxCm;
      const objW = visual.value * pxPerCm;

      return (
        <svg viewBox="0 0 360 150" className="w-full max-w-[390px] h-auto" role="img" aria-label={`Penggaris mengukur ${visual.objectName}`}>
          <rect x="4" y="4" width="352" height="142" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

          {/* Object (Colorful Pencil aligned from 0 to value) */}
          <g>
            {/* Dashed alignment guide lines */}
            <line x1={startX} y1="30" x2={startX} y2="86" stroke="#1CB0F6" strokeWidth="1.6" strokeDasharray="3 3" />
            <line x1={startX + objW} y1="30" x2={startX + objW} y2="86" stroke="#E11D48" strokeWidth="2" strokeDasharray="3 3" />

            {/* Tactile Pencil body */}
            <rect
              x={startX}
              y="34"
              width={Math.max(18, objW - 14)}
              height="24"
              rx="4"
              fill="#38BDF8"
              stroke="#0284C7"
              strokeWidth="2"
            />
            <rect x={startX} y="34" width="12" height="24" rx="4" fill="#FDA4AF" stroke="#E11D48" strokeWidth="1.8" />
            <polygon
              points={`${startX + Math.max(18, objW - 14)},34 ${startX + objW},46 ${startX + Math.max(18, objW - 14)},58`}
              fill="#FDE68A"
              stroke="#D97706"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <polygon
              points={`${startX + objW - 5},42.5 ${startX + objW},46 ${startX + objW - 5},49.5`}
              fill="#1E293B"
            />
          </g>

          {/* Wooden Ruler */}
          <rect x="14" y="84" width="332" height="44" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />
          {Array.from({ length: maxCm + 1 }).map((_, cm) => {
            const x = startX + cm * pxPerCm;
            const isTarget = cm === visual.value;
            return (
              <g key={cm}>
                <line
                  x1={x}
                  y1="84"
                  x2={x}
                  y2={cm % 5 === 0 ? 104 : 98}
                  stroke={isTarget ? '#E11D48' : '#92400E'}
                  strokeWidth={isTarget ? 2.6 : 1.6}
                />
                <text
                  x={x}
                  y="119"
                  textAnchor="middle"
                  fill={isTarget ? '#BE123C' : '#78350F'}
                  className="font-fun font-black text-[10px]"
                >
                  {cm}
                </text>
              </g>
            );
          })}
          <text x="339" y="102" textAnchor="end" className="font-fun font-bold fill-amber-800 text-[9px]">
            cm
          </text>
        </svg>
      );
    };

    const renderScaleReadSvg = () => {
      const maxVal = visual.maxScale || 10;
      const needleDeg = (visual.value / maxVal) * 360;
      return (
        <svg viewBox="0 0 260 190" className="w-full max-w-[260px] h-auto" role="img" aria-label={`Timbangan mengukur ${visual.objectName}`}>
          <rect x="4" y="4" width="252" height="182" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          {/* Top Pan & Fruit Basket */}
          <ellipse cx="130" cy="40" rx="54" ry="12" fill="#34D399" stroke="#059669" strokeWidth="2.4" />
          <rect x="122" y="46" width="16" height="16" fill="#94A3B8" />
          <circle cx="116" cy="30" r="10" fill="#FB923C" stroke="#EA580C" strokeWidth="1.8" />
          <circle cx="133" cy="27" r="11" fill="#F43F5E" stroke="#BE123C" strokeWidth="1.8" />
          <circle cx="147" cy="31" r="9" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />

          {/* Scale Body */}
          <rect x="64" y="60" width="132" height="114" rx="24" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <circle cx="130" cy="117" r="44" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" />

          {/* Dial Numbers 0..maxVal-1 */}
          {Array.from({ length: maxVal }).map((_, n) => {
            const ang = ((n / maxVal) * 360 * Math.PI) / 180;
            const tx = 130 + 32 * Math.sin(ang);
            const ty = 117 - 32 * Math.cos(ang);
            return (
              <text
                key={n}
                x={tx}
                y={ty}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-fun font-black fill-slate-700 text-[10px]"
              >
                {n}
              </text>
            );
          })}

          {/* Red Pointer Needle */}
          <g transform={`rotate(${needleDeg} 130 117)`}>
            <line x1="130" y1="122" x2="130" y2="85" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
          </g>
          <circle cx="130" cy="117" r="5" fill="#1E293B" />
          <text x="130" y="136" textAnchor="middle" className="font-fun font-bold fill-slate-400 text-[9px]">
            {visual.unit}
          </text>
        </svg>
      );
    };

    const renderConversionVisual = () => (
      <div className="w-full flex flex-wrap items-center justify-center gap-2.5 py-2">
        <div className="px-4 py-2.5 rounded-2xl bg-white border-2 border-sky-200 font-fun text-lg sm:text-xl font-black text-slate-800 shadow-2xs">
          {visual.value.toLocaleString('id-ID')} {visual.unit}
        </div>
        {visual.mode === 'combine' && typeof visual.secondaryValue === 'number' && visual.secondaryUnit && (
          <>
            <span className="font-fun text-xl font-black text-sky-600">
              {visual.combineOperator === '-' ? '−' : '+'}
            </span>
            <div className="px-4 py-2.5 rounded-2xl bg-white border-2 border-amber-200 font-fun text-lg sm:text-xl font-black text-slate-800 shadow-2xs">
              {visual.secondaryValue.toLocaleString('id-ID')} {visual.secondaryUnit}
            </div>
          </>
        )}
        <span className="font-fun text-xl font-black text-slate-400">→</span>
        <div className="px-4 py-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 font-fun text-lg sm:text-xl font-black text-emerald-800">
          ? {visual.targetUnit}
        </div>
      </div>
    );

    return (
      <div className="my-2.5 p-3.5 sm:p-4 bg-gradient-to-br from-sky-50/75 via-white to-amber-50/50 border border-sky-200/90 rounded-2xl shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
              {isRuler ? <Ruler className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
            </div>
            <span className="text-xs sm:text-sm font-black text-slate-800">
              {isRuler ? 'Pengukuran Panjang' : 'Pengukuran Berat'} · {visual.objectName}
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
            {visual.mode === 'read' ? 'Baca Alat Ukur' : `Ubah ke ${visual.targetUnit}`}
          </span>
        </div>

        <div className="flex items-center justify-center">
          {visual.mode === 'read'
            ? isRuler
              ? renderRulerReadSvg()
              : renderScaleReadSvg()
            : renderConversionVisual()}
        </div>
      </div>
    );
  }

  // Kurikulum Merdeka Visuals (Chart, Solid 3D, Grid Map, Angle/Protractor, Pattern)
  return <KurikulumVisuals visual={visual} />;
};
