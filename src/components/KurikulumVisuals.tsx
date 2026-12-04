import React from 'react';
import { BarChart3, Box, Compass, Grid3X3, Sparkles } from 'lucide-react';
import type { ContextualVisualData } from '../types/game';

type KurikulumVisual = Extract<
  ContextualVisualData,
  { kind: 'chart' | 'solid3d' | 'grid_map' | 'angle' | 'pattern' }
>;

export const KurikulumVisuals: React.FC<{ visual: KurikulumVisual }> = ({ visual }) => {
  // =========================================================================
  // 1. ANALISIS DATA & PELUANG (Piktogram, Diagram Batang, Garis, Data, Peluang)
  // =========================================================================
  if (visual.kind === 'chart') {
    if (visual.chartType === 'pictogram') {
      return (
        <div className="my-2 p-4 bg-gradient-to-br from-emerald-50/75 via-white to-sky-50/50 border-2 border-emerald-200 rounded-2xl">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
              <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
                {visual.title}
              </span>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              1 ikon = 1 buah
            </span>
          </div>

          <div className="space-y-2 bg-white rounded-2xl border-2 border-slate-200 p-3">
            {visual.items.map((item) => (
              <div key={item.label} className="flex items-center gap-3 py-1 border-b last:border-b-0 border-slate-100">
                <span className="w-20 font-fun text-xs sm:text-sm font-black text-slate-700 shrink-0">
                  {item.label}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {Array.from({ length: item.value }).map((_, idx) => (
                    <span
                      key={idx}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white font-fun font-black text-xs shadow-2xs"
                      style={{ backgroundColor: item.color || '#1CB0F6' }}
                    >
                      ●
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (visual.chartType === 'bar') {
      const maxVal = Math.max(12, ...visual.items.map((i) => i.value));
      const chartH = 116;
      const baseY = 148;
      const barW = 42;
      const startX = 64;
      const gap = 68;

      return (
        <div className="my-2 p-4 bg-gradient-to-br from-sky-50/75 via-white to-indigo-50/50 border-2 border-sky-200 rounded-2xl">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
              <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
                {visual.title}
              </span>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
              Diagram Batang
            </span>
          </div>

          <div className="flex justify-center">
            <svg viewBox="0 0 360 182" className="w-full max-w-[380px] h-auto" role="img" aria-label={visual.title}>
              <rect x="4" y="4" width="352" height="174" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              {/* Horizontal grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
                const y = baseY - ratio * chartH;
                const tickVal = Math.round(ratio * maxVal);
                return (
                  <g key={idx}>
                    <line x1="42" y1={y} x2="338" y2={y} stroke="#E2E8F0" strokeWidth="1.2" strokeDasharray={idx === 0 ? undefined : '3 3'} />
                    <text x="35" y={y + 3.5} textAnchor="end" className="font-fun font-bold fill-slate-400 text-[10px]">
                      {tickVal}
                    </text>
                  </g>
                );
              })}
              <line x1="42" y1={baseY - chartH - 8} x2="42" y2={baseY} stroke="#64748B" strokeWidth="2" />
              <line x1="42" y1={baseY} x2="338" y2={baseY} stroke="#64748B" strokeWidth="2" />

              {visual.items.map((item, idx) => {
                const h = (item.value / maxVal) * chartH;
                const x = startX + idx * gap;
                const y = baseY - h;
                return (
                  <g key={item.label}>
                    <rect x={x} y={y} width={barW} height={h} rx="8" fill={item.color || '#1CB0F6'} />
                    <text x={x + barW / 2} y={y - 7} textAnchor="middle" className="font-fun font-black fill-slate-800 text-[12px]">
                      {item.value}
                    </text>
                    <text x={x + barW / 2} y={baseY + 17} textAnchor="middle" className="font-fun font-bold fill-slate-700 text-[11px]">
                      {item.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      );
    }

    if (visual.chartType === 'line') {
      const maxVal = Math.max(35, ...visual.items.map((i) => i.value + 5));
      const chartH = 112;
      const baseY = 146;
      const startX = 64;
      const stepX = 65;
      const pts = visual.items.map((item, idx) => ({
        ...item,
        x: startX + idx * stepX,
        y: baseY - (item.value / maxVal) * chartH,
      }));
      const polylinePts = pts.map((p) => `${p.x},${p.y}`).join(' ');

      return (
        <div className="my-2 p-4 bg-gradient-to-br from-indigo-50/75 via-white to-sky-50/50 border-2 border-indigo-200 rounded-2xl">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
              <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
                {visual.title}
              </span>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
              Diagram Garis
            </span>
          </div>

          <div className="flex justify-center">
            <svg viewBox="0 0 360 180" className="w-full max-w-[380px] h-auto" role="img" aria-label={visual.title}>
              <rect x="4" y="4" width="352" height="172" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
                const y = baseY - ratio * chartH;
                return (
                  <g key={idx}>
                    <line x1="42" y1={y} x2="340" y2={y} stroke="#E2E8F0" strokeWidth="1.2" strokeDasharray={idx === 0 ? undefined : '3 3'} />
                    <text x="35" y={y + 3.5} textAnchor="end" className="font-fun font-bold fill-slate-400 text-[10px]">
                      {Math.round(ratio * maxVal)}
                    </text>
                  </g>
                );
              })}
              <line x1="42" y1={baseY - chartH - 8} x2="42" y2={baseY} stroke="#64748B" strokeWidth="2" />
              <line x1="42" y1={baseY} x2="340" y2={baseY} stroke="#64748B" strokeWidth="2" />
              <polyline points={polylinePts} fill="none" stroke="#4F46E5" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />

              {pts.map((p) => (
                <g key={p.label}>
                  <circle cx={p.x} cy={p.y} r="6" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2.5" />
                  <text x={p.x} y={p.y - 10} textAnchor="middle" className="font-fun font-black fill-indigo-900 text-[11px]">
                    {p.value}
                  </text>
                  <text x={p.x} y={baseY + 17} textAnchor="middle" className="font-fun font-bold fill-slate-700 text-[11px]">
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      );
    }

    if (visual.chartType === 'data_list' && visual.numbers) {
      return (
        <div className="my-2 p-4 bg-gradient-to-br from-violet-50/75 via-white to-sky-50/50 border-2 border-violet-200 rounded-2xl">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
              <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
                {visual.title}
              </span>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800">
              {visual.numbers.length} Data
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 py-1">
            {visual.numbers.map((n, idx) => (
              <div
                key={idx}
                className="min-w-[54px] h-14 px-3 rounded-2xl bg-white border-2 border-violet-200 border-b-4 flex items-center justify-center font-fun text-xl font-black text-slate-800 tabular-nums"
              >
                {n}
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Probability marble bag
    return (
      <div className="my-2 p-4 bg-gradient-to-br from-amber-50/75 via-white to-sky-50/50 border-2 border-amber-200 rounded-2xl">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              {visual.title}
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
            Isi Kantong
          </span>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {visual.items.flatMap((item) =>
              Array.from({ length: item.value }).map((_, i) => (
                <span
                  key={`${item.label}-${i}`}
                  className="w-9 h-9 rounded-full border-2 border-white shadow-sm relative"
                  style={{ backgroundColor: item.color || '#3B82F6' }}
                >
                  <span className="absolute top-1.5 left-2 w-2.5 h-2.5 rounded-full bg-white/45" />
                </span>
              ))
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-fun font-black text-slate-700">
            {visual.items.map((item) => (
              <span
                key={item.label}
                className="px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-1.5"
              >
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span>
                  {item.value} {item.label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. BANGUN RUANG 3D (Kubus, Balok, Bola, Tabung)
  // =========================================================================
  if (visual.kind === 'solid3d') {
    const unit = visual.unit || 'cm';
    const headerTitle = visual.hideShapeName
      ? 'Amati Bangun Ruang Ini'
      : `Bangun Ruang · ${visual.shapeName}`;

    return (
      <div className="my-2 p-4 bg-gradient-to-br from-indigo-50/75 via-white to-sky-50/60 border-2 border-indigo-200 rounded-2xl">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <Box className="w-4 h-4" />
            </div>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              {headerTitle}
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
            {visual.mode === 'volume'
              ? 'Volume (cm³)'
              : visual.mode === 'surface_area'
              ? 'Luas Permukaan (cm²)'
              : visual.mode === 'properties'
              ? 'Ciri Bangun Ruang'
              : 'Tebak Bangun Ruang'}
          </span>
        </div>

        <div className="flex justify-center">
          <svg viewBox="0 0 320 190" className="w-full max-w-[340px] h-auto" role="img" aria-label={headerTitle}>
            <rect x="4" y="4" width="312" height="182" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

            {visual.shape === 'cube' && (
              <g>
                {/* Back dashed edges */}
                <line x1="136" y1="34" x2="136" y2="122" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="136" y1="122" x2="96" y2="152" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="136" y1="122" x2="224" y2="122" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
                {/* Top face */}
                <polygon points="96,64 136,34 224,34 184,64" fill="#C7D2FE" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" />
                {/* Right face */}
                <polygon points="184,64 224,34 224,122 184,152" fill="#A5B4FC" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" />
                {/* Front face */}
                <polygon points="96,64 184,64 184,152 96,152" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" />
                {typeof visual.length === 'number' && (
                  <text x="140" y="172" textAnchor="middle" className="font-fun font-black fill-slate-800 text-[13px]">
                    {`s = ${visual.length} ${unit}`}
                  </text>
                )}
              </g>
            )}

            {visual.shape === 'cuboid' && (
              <g>
                <line x1="110" y1="42" x2="110" y2="120" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="110" y1="120" x2="66" y2="148" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="110" y1="120" x2="254" y2="120" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
                <polygon points="66,70 110,42 254,42 210,70" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.8" strokeLinejoin="round" />
                <polygon points="210,70 254,42 254,120 210,148" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.8" strokeLinejoin="round" />
                <polygon points="66,70 210,70 210,148 66,148" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.8" strokeLinejoin="round" />
                {typeof visual.length === 'number' && (
                  <text x="138" y="170" textAnchor="middle" className="font-fun font-black fill-slate-800 text-[13px]">
                    {`p = ${visual.length} ${unit}`}
                  </text>
                )}
                {typeof visual.width === 'number' && (
                  <text x="242" y="148" textAnchor="start" className="font-fun font-black fill-sky-700 text-[12px]">
                    {`l = ${visual.width} ${unit}`}
                  </text>
                )}
                {typeof visual.height === 'number' && (
                  <text x="262" y="86" textAnchor="start" className="font-fun font-black fill-rose-600 text-[12px]">
                    {`t = ${visual.height} ${unit}`}
                  </text>
                )}
              </g>
            )}

            {visual.shape === 'sphere' && (
              <g>
                <defs>
                  <radialGradient id="sphereGrad" cx="35%" cy="30%" r="68%">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="55%" stopColor="#FB923C" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </radialGradient>
                </defs>
                <circle cx="160" cy="95" r="58" fill="url(#sphereGrad)" stroke="#C2410C" strokeWidth="2.5" />
                <ellipse cx="160" cy="95" rx="58" ry="18" fill="none" stroke="#FFF7ED" strokeWidth="2" strokeDasharray="5 4" opacity="0.85" />
                <circle cx="138" cy="70" r="10" fill="#FFFFFF" opacity="0.45" />
              </g>
            )}

            {visual.shape === 'cylinder' && (
              <g>
                <path
                  d="M110,56 L110,136 A50,16 0 0,0 210,136 L210,56 Z"
                  fill="#A7F3D0"
                  stroke="#059669"
                  strokeWidth="2.8"
                />
                <ellipse cx="160" cy="56" rx="50" ry="16" fill="#D1FAE5" stroke="#059669" strokeWidth="2.8" />
                <path d="M110,136 A50,16 0 0,1 210,136" fill="none" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.6" />
              </g>
            )}
          </svg>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. PETA BERPETAK / KOORDINAT (Kelas 5)
  // =========================================================================
  if (visual.kind === 'grid_map') {
    const cols = ['A', 'B', 'C', 'D', 'E'];
    const cell = 32;
    const x0 = 56;
    const y0 = 18;

    return (
      <div className="my-2 p-4 bg-gradient-to-br from-emerald-50/75 via-white to-sky-50/50 border-2 border-emerald-200 rounded-2xl">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Grid3X3 className="w-4 h-4" />
            </div>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              {visual.title}
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
            Cari: {visual.targetName}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <svg viewBox="0 0 240 205" className="w-full max-w-[240px] h-auto" role="img" aria-label={visual.title}>
            <rect x="2" y="2" width="236" height="201" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            {/* 5x5 grid */}
            {Array.from({ length: 5 }).map((_, rIdx) => {
              const rowNum = 5 - rIdx;
              const y = y0 + rIdx * cell;
              return (
                <g key={rowNum}>
                  <text x={x0 - 14} y={y + cell / 2 + 4} textAnchor="middle" className="font-fun font-black fill-slate-500 text-[12px]">
                    {rowNum}
                  </text>
                  {cols.map((colLbl, cIdx) => {
                    const x = x0 + cIdx * cell;
                    return (
                      <rect
                        key={`${colLbl}-${rowNum}`}
                        x={x}
                        y={y}
                        width={cell}
                        height={cell}
                        fill={(rIdx + cIdx) % 2 === 0 ? '#F8FAFC' : '#FFFFFF'}
                        stroke="#CBD5E1"
                        strokeWidth="1.2"
                      />
                    );
                  })}
                </g>
              );
            })}
            {/* Column labels A-E */}
            {cols.map((colLbl, cIdx) => (
              <text
                key={colLbl}
                x={x0 + cIdx * cell + cell / 2}
                y={y0 + 5 * cell + 17}
                textAnchor="middle"
                className="font-fun font-black fill-indigo-600 text-[12px]"
              >
                {colLbl}
              </text>
            ))}

            {/* Points */}
            {visual.points.map((pt) => {
              const cx = x0 + pt.col * cell + cell / 2;
              const cy = y0 + (5 - pt.row) * cell + cell / 2;
              return (
                <g key={pt.name}>
                  {pt.highlight && <circle cx={cx} cy={cy} r="13" fill={pt.color} opacity="0.25" />}
                  <circle cx={cx} cy={cy} r="8.5" fill={pt.color} stroke="#FFFFFF" strokeWidth="2.2" />
                  <text x={cx} y={cy + 3.5} textAnchor="middle" fill="#FFFFFF" className="font-fun font-black text-[9px]">
                    {pt.name[0]}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="flex flex-wrap sm:flex-col gap-2 text-xs">
            {visual.points.map((pt) => (
              <div
                key={pt.name}
                className={`px-3 py-1.5 rounded-xl border-2 flex items-center gap-2 font-fun font-black ${
                  pt.highlight
                    ? 'bg-sky-50 border-[#1CB0F6] text-sky-900'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <span className="w-5 h-5 rounded-full text-white text-[10px] flex items-center justify-center shrink-0" style={{ backgroundColor: pt.color }}>
                  {pt.name[0]}
                </span>
                <span>{pt.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. SUDUT & BUSUR DERAJAT (Kelas 3 - 5)
  // =========================================================================
  if (visual.kind === 'angle') {
    const cx = 160;
    const cy = 148;
    const r = 92;
    const rad = (visual.degrees * Math.PI) / 180;
    const x2 = cx + r * Math.cos(rad);
    const y2 = cy - r * Math.sin(rad);
    const arcR = 34;
    const ax = cx + arcR * Math.cos(rad);
    const ay = cy - arcR * Math.sin(rad);
    const largeArc = visual.degrees > 180 ? 1 : 0;

    return (
      <div className="my-2 p-4 bg-gradient-to-br from-amber-50/75 via-white to-rose-50/50 border-2 border-amber-200 rounded-2xl">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
              {visual.showProtractor ? 'Pengukuran Sudut · Busur Derajat' : 'Amati Besar Sudut'}
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
            {visual.showProtractor ? 'Baca Skala 0° → 180°' : 'Jenis Sudut'}
          </span>
        </div>

        <div className="flex justify-center">
          <svg viewBox="0 0 320 175" className="w-full max-w-[350px] h-auto" role="img" aria-label="Gambar sudut">
            <rect x="4" y="4" width="312" height="167" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

            {/* Optional Protractor semi-circle */}
            {visual.showProtractor && (
              <g>
                <path
                  d={`M ${cx - 108} ${cy} A 108 108 0 0 1 ${cx + 108} ${cy} Z`}
                  fill="#FEF3C7"
                  fillOpacity="0.6"
                  stroke="#D97706"
                  strokeWidth="2"
                />
                {[0, 30, 45, 60, 90, 120, 135, 150, 180].map((d) => {
                  const dr = (d * Math.PI) / 180;
                  const xOut = cx + 108 * Math.cos(dr);
                  const yOut = cy - 108 * Math.sin(dr);
                  const xIn = cx + 96 * Math.cos(dr);
                  const yIn = cy - 96 * Math.sin(dr);
                  const xTxt = cx + 82 * Math.cos(dr);
                  const yTxt = cy - 82 * Math.sin(dr);
                  return (
                    <g key={d}>
                      <line x1={xIn} y1={yIn} x2={xOut} y2={yOut} stroke="#92400E" strokeWidth="1.8" />
                      <text x={xTxt} y={yTxt + 3} textAnchor="middle" className="font-fun font-bold fill-amber-900 text-[9px]">
                        {d}°
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {/* Angle wedge */}
            {visual.degrees === 90 ? (
              <rect x={cx} y={cy - 22} width="22" height="22" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2.2" />
            ) : (
              <path
                d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${ax} ${ay}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3.5"
              />
            )}

            {/* Base ray (0 deg) */}
            <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            {/* Angle ray */}
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
            <circle cx={cx} cy={cy} r="5.5" fill="#1E293B" />

            {!visual.showProtractor && (
              <text
                x={cx + 48 * Math.cos(rad / 2)}
                y={cy - 48 * Math.sin(rad / 2)}
                textAnchor="middle"
                className="font-fun font-black fill-rose-600 text-[13px]"
              >
                {visual.degrees}°
              </text>
            )}
          </svg>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 5. POLA, NILAI TEMPAT, PERBANDINGAN, & RASIO (Aljabar & Bilangan)
  // =========================================================================
  return (
    <div className="my-2 p-4 bg-gradient-to-br from-sky-50/75 via-white to-violet-50/50 border-2 border-sky-200 rounded-2xl">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-fun text-xs sm:text-sm font-black text-slate-800">
            {visual.title}
          </span>
        </div>
      </div>

      {visual.mode === 'place_value' && (
        <div className="flex flex-wrap items-center justify-center gap-6 bg-white rounded-2xl border-2 border-slate-200 p-4">
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-end gap-2">
              {Array.from({ length: visual.tens || 1 }).map((_, idx) => (
                <div key={idx} className="w-7 h-24 rounded-lg bg-[#1CB0F6] border-2 border-[#0284C7] flex flex-col justify-between p-0.5">
                  {Array.from({ length: 10 }).map((__, b) => (
                    <span key={b} className="w-full h-1.5 rounded-xs bg-white/45" />
                  ))}
                </div>
              ))}
            </div>
            <span className="font-fun text-xs font-black text-sky-700">
              {visual.tens} Puluhan
            </span>
          </div>

          <span className="font-fun text-2xl font-black text-slate-300">+</span>

          <div className="flex flex-col items-center gap-1.5">
            <div className="grid grid-cols-3 gap-1.5">
              {Array.from({ length: visual.ones || 0 }).map((_, idx) => (
                <span key={idx} className="w-6 h-6 rounded-md bg-amber-400 border-2 border-amber-500" />
              ))}
            </div>
            <span className="font-fun text-xs font-black text-amber-700">
              {visual.ones} Satuan
            </span>
          </div>
        </div>
      )}

      {visual.mode === 'compare' && (
        <div className="flex items-center justify-center gap-4 bg-white rounded-2xl border-2 border-slate-200 p-4">
          <div className="px-6 py-3 rounded-2xl bg-sky-50 border-2 border-sky-200 font-fun text-3xl font-black text-sky-900 tabular-nums">
            {visual.leftVal}
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center font-fun text-2xl font-black text-amber-800">
            ?
          </div>
          <div className="px-6 py-3 rounded-2xl bg-emerald-50 border-2 border-emerald-200 font-fun text-3xl font-black text-emerald-900 tabular-nums">
            {visual.rightVal}
          </div>
        </div>
      )}

      {(visual.mode === 'shapes' || visual.mode === 'numbers') && visual.tokens && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 bg-white rounded-2xl border-2 border-slate-200 p-4">
          {visual.tokens.map((tok, idx) => (
            <div
              key={idx}
              className={`min-w-[48px] h-12 px-3 rounded-2xl flex items-center justify-center font-fun font-black text-white shadow-2xs ${
                tok.label === '?' ? 'border-2 border-dashed border-amber-500 text-amber-900 bg-amber-100!' : ''
              }`}
              style={tok.label === '?' ? undefined : { backgroundColor: tok.color }}
            >
              {visual.mode === 'shapes' && tok.label !== '?' ? '' : tok.label}
            </div>
          ))}
        </div>
      )}

      {visual.mode === 'ratio' && (
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center gap-3">
            <span className="w-24 font-fun text-xs font-black text-rose-700 shrink-0">
              {visual.ratioLeftLabel}
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {Array.from({ length: visual.ratioLeft || 1 }).map((_, i) => (
                <span key={i} className="w-8 h-8 rounded-xl bg-rose-500 border-b-3 border-rose-700" />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-24 font-fun text-xs font-black text-sky-700 shrink-0">
              {visual.ratioRightLabel}
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {Array.from({ length: visual.ratioRight || 1 }).map((_, i) => (
                <span key={i} className="w-8 h-8 rounded-xl bg-[#1CB0F6] border-b-3 border-[#0284C7]" />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
