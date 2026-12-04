import React, { useRef, useState, useEffect } from 'react';
import { Eraser, RotateCcw, X, Palette } from 'lucide-react';
import { sound } from '../utils/sound';

interface ScratchpadProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Scratchpad: React.FC<ScratchpadProps> = ({ isOpen, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#2563EB'); // Blue default
  const lineWidth = 3;
  const [isEraser, setIsEraser] = useState(false);

  const colors = ['#2563EB', '#DC2626', '#059669', '#7C3AED', '#0F172A'];

  useEffect(() => {
    if (isOpen) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Fit to container width/height
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * 2;
      canvas.height = rect.height * 2;
      ctx.scale(2, 2);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    let clientX: number;
    let clientY: number;

    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX: number;
    let clientY: number;

    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.strokeStyle = isEraser ? '#FFFFFF' : color;
    ctx.lineWidth = isEraser ? 22 : lineWidth;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const handleClear = () => {
    sound.playPop();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-xs">
      <div className="relative w-full sm:max-w-xl h-[85vh] sm:h-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border-t-4 sm:border-4 border-amber-300 overflow-hidden flex flex-col animate-star-pop">
        {/* Mobile Drag Indicator Bar */}
        <div className="sm:hidden w-10 h-1 bg-slate-300 rounded-full mx-auto my-2" />

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 sm:py-3 bg-amber-100 border-b border-amber-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-200 text-amber-800 flex items-center justify-center shrink-0">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-800 leading-tight">
                Papan Coret-Coret Hitung
              </h3>
              <p className="text-[10px] sm:text-[11px] text-slate-600">
                Gunakan jari untuk menghitung bersusun
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playPop();
              onClose();
            }}
            className="w-10 h-10 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 hover:text-slate-800 rounded-full hover:bg-amber-200 transition-colors"
            title="Tutup Papan"
            aria-label="Tutup Papan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Canvas Area */}
        <div className="relative flex-1 sm:h-80 bg-white cursor-crosshair touch-none">
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="w-full h-full bg-white touch-none"
          />
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 p-3 sm:px-4 sm:py-3 bg-slate-50 border-t border-slate-200 text-xs pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {/* Colors */}
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-slate-400 mr-0.5" />
            {colors.map((c) => (
              <button
                key={c}
                onClick={() => {
                  sound.playPop();
                  setColor(c);
                  setIsEraser(false);
                }}
                className={`w-7 h-7 sm:w-6 sm:h-6 rounded-full transition-transform ${
                  !isEraser && color === c ? 'scale-125 ring-2 ring-slate-800 ring-offset-1' : 'hover:scale-110 active:scale-95'
                }`}
                style={{ backgroundColor: c }}
                title={`Warna ${c}`}
                aria-label={`Warna ${c}`}
              />
            ))}
          </div>

          {/* Tools with min 44x44px target */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => {
                sound.playPop();
                setIsEraser(!isEraser);
              }}
              className={`min-h-[44px] px-3 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-colors ${
                isEraser
                  ? 'bg-rose-500 text-white'
                  : 'bg-white border border-slate-300 text-slate-700 active:bg-slate-100'
              }`}
            >
              <Eraser className="w-4 h-4" />
              <span>Hapus</span>
            </button>

            <button
              onClick={handleClear}
              className="min-h-[44px] px-3 py-2 bg-white border border-slate-300 text-slate-700 active:bg-slate-100 rounded-xl font-bold flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">Bersihkan</span>
            </button>

            <button
              onClick={() => {
                sound.playPop();
                onClose();
              }}
              className="min-h-[44px] px-4 py-2 bg-amber-500 active:bg-amber-600 text-white font-bold rounded-xl transition-colors shadow-xs"
            >
              Selesai
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
