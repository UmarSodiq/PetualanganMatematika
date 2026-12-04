import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Scale, Binary, Layers, Sparkles, CheckCircle2, XCircle, Award } from 'lucide-react';
import { PuzzleType, BalancePuzzle, SequencePuzzle, PyramidPuzzle } from '../types/game';
import { sound } from '../utils/sound';

interface MathPuzzlesProps {
  onRewardStar?: (stars: number) => void;
}

export const MathPuzzles: React.FC<MathPuzzlesProps> = ({ onRewardStar }) => {
  const [activeType, setActiveType] = useState<PuzzleType>('balance');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [streak, setStreak] = useState<number>(0);

  // Generate a balance scale puzzle
  const generateBalancePuzzle = (): BalancePuzzle => {
    const a = Math.floor(Math.random() * 12) + 5;
    const b = Math.floor(Math.random() * 10) + 3;
    const total = a + b;
    const c = Math.floor(Math.random() * (total - 3)) + 2;
    const missing = total - c;

    const opts = new Set<number>([missing]);
    opts.add(missing + 2);
    opts.add(Math.max(1, missing - 2));
    opts.add(missing + 5);
    while (opts.size < 4) opts.add(missing + opts.size);

    return {
      id: `bal_${Date.now()}`,
      leftValues: [a, b],
      rightKnown: [c],
      missingValue: missing,
      options: Array.from(opts).sort(() => Math.random() - 0.5),
      hint: `Sisi kiri bernilai ${a} + ${b} = ${total}. Berapa yang harus ditambahkan ke ${c} agar sama-sama bernilai ${total}?`,
    };
  };

  // Generate sequence puzzle
  const generateSequencePuzzle = (): SequencePuzzle => {
    const isTimes = Math.random() > 0.6;
    if (isTimes) {
      const start = Math.floor(Math.random() * 3) + 2; // 2 or 3 or 4
      const mult = 2; // times 2
      const seq = [start, start * mult, start * mult * mult, start * mult * mult * mult];
      const missingIdx = 2;
      const ans = seq[missingIdx];
      const displaySeq: (number | null)[] = [...seq];
      displaySeq[missingIdx] = null;

      const opts = new Set<number>([ans, ans + 2, ans - 2, ans + 4]);
      return {
        id: `seq_${Date.now()}`,
        sequence: displaySeq,
        missingIndex: missingIdx,
        answer: ans,
        ruleExplanation: `Pola ini selalu dikali ${mult} (kelipatan ganda)!`,
        options: Array.from(opts).sort(() => Math.random() - 0.5),
      };
    } else {
      const step = Math.floor(Math.random() * 5) + 3; // +3 to +7
      const start = Math.floor(Math.random() * 10) + 2;
      const seq = [start, start + step, start + step * 2, start + step * 3, start + step * 4];
      const missingIdx = Math.floor(Math.random() * 3) + 1; // 1, 2, or 3
      const ans = seq[missingIdx];
      const displaySeq: (number | null)[] = [...seq];
      displaySeq[missingIdx] = null;

      const opts = new Set<number>([ans, ans + step, ans - step, ans + 1]);
      return {
        id: `seq_${Date.now()}`,
        sequence: displaySeq,
        missingIndex: missingIdx,
        answer: ans,
        ruleExplanation: `Setiap angka bertambah ${step} langkah ke depan!`,
        options: Array.from(opts).sort(() => Math.random() - 0.5),
      };
    }
  };

  // Generate pyramid puzzle
  const generatePyramidPuzzle = (): PyramidPuzzle => {
    const a = Math.floor(Math.random() * 8) + 2;
    const b = Math.floor(Math.random() * 8) + 2;
    const c = Math.floor(Math.random() * 8) + 2;
    const m1 = a + b;
    const m2 = b + c;
    const top = m1 + m2;

    const positions: ('top' | 'mid_left' | 'mid_right' | 'bot_mid')[] = ['top', 'mid_left', 'mid_right'];
    const hiddenPos = positions[Math.floor(Math.random() * positions.length)];
    let ans = top;
    let hint = '';

    if (hiddenPos === 'top') {
      ans = top;
      hint = `Jumlahkan dua batu bata di bawahnya: ${m1} + ${m2}.`;
    } else if (hiddenPos === 'mid_left') {
      ans = m1;
      hint = `Batu bata di atas (${top}) dikurangi batu bata kanan (${m2}), atau jumlahkan ${a} + ${b}.`;
    } else {
      ans = m2;
      hint = `Batu bata di atas (${top}) dikurangi batu bata kiri (${m1}), atau jumlahkan ${b} + ${c}.`;
    }

    const opts = new Set<number>([ans, ans + 1, ans - 1, ans + 2]);
    return {
      id: `pyr_${Date.now()}`,
      bottom: [a, b, c],
      middle: [m1, m2],
      top,
      hiddenPosition: hiddenPos,
      missingAnswer: ans,
      options: Array.from(opts).sort(() => Math.random() - 0.5),
      hint,
    };
  };

  // State holders for each active puzzle
  const [balancePuzzle, setBalancePuzzle] = useState<BalancePuzzle>(generateBalancePuzzle());
  const [sequencePuzzle, setSequencePuzzle] = useState<SequencePuzzle>(generateSequencePuzzle());
  const [pyramidPuzzle, setPyramidPuzzle] = useState<PyramidPuzzle>(generatePyramidPuzzle());

  const resetForNext = (type: PuzzleType) => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsCorrect(false);

    if (type === 'balance') setBalancePuzzle(generateBalancePuzzle());
    else if (type === 'sequence') setSequencePuzzle(generateSequencePuzzle());
    else setPyramidPuzzle(generatePyramidPuzzle());
  };

  const handleSelectAnswer = (val: number, correctVal: number) => {
    if (isAnswered) return;
    sound.playPop();
    setSelectedAnswer(val);
    setIsAnswered(true);

    const ok = val === correctVal;
    setIsCorrect(ok);

    if (ok) {
      sound.playCorrect();
      setStreak((prev) => prev + 1);
      onRewardStar?.(1);
      confetti({
        particleCount: 40,
        spread: 55,
        origin: { y: 0.7 },
        colors: ['#F59E0B', '#10B981', '#3B82F6', '#EC4899'],
      });
    } else {
      sound.playEncouragingWrong();
      setStreak(0);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-4 space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600 p-4 sm:p-6 rounded-3xl border border-purple-400 shadow-md text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-xs rounded-full text-xs font-black text-purple-100 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Asah Otak & Logika Matematika</span>
          </div>
          <h2 className="font-fun text-2xl sm:text-3xl font-black leading-tight">
            Teka-Teki Angka Ajaib
          </h2>
          <p className="text-xs sm:text-sm text-purple-100 font-medium mt-1">
            Uji ketangkasan nalarmu dengan timbangan seimbang, pola deret angka, dan piramida hitung!
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/20 px-3.5 py-2 rounded-2xl border border-white/25">
          <Award className="w-5 h-5 text-yellow-300" />
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-purple-200">Kombo Teka-Teki</p>
            <p className="font-fun text-lg font-black text-white">{streak}x Benar</p>
          </div>
        </div>
      </div>

      {/* Puzzle Type Selector Tabs */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {(
          [
            { id: 'balance', label: 'Timbangan Seimbang', Icon: Scale },
            { id: 'sequence', label: 'Pola Deret Angka', Icon: Binary },
            { id: 'pyramid', label: 'Piramida Hitung', Icon: Layers },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              sound.playPop();
              setActiveType(tab.id);
              resetForNext(tab.id);
            }}
            className={`min-h-[50px] p-2.5 sm:p-3 rounded-2xl border transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 active:scale-95 touch-manipulation cursor-pointer ${
              activeType === tab.id
                ? 'bg-white border-purple-400 ring-2 ring-purple-300 shadow-md text-purple-900 font-black'
                : 'bg-white/80 border-slate-200 text-slate-600 hover:border-slate-300 font-bold'
            }`}
          >
            <tab.Icon className="w-5 h-5 text-purple-600" />
            <span className="text-xs sm:text-sm text-center">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Main Puzzle Card */}
      <div className="bg-white/95 p-5 sm:p-7 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col items-center">
        {/* 1. TIMBANGAN SEIMBANG */}
        {activeType === 'balance' && (
          <div className="w-full max-w-xl text-center space-y-4">
            <h3 className="font-fun text-lg sm:text-xl font-black text-slate-800">
              Buat Timbangan Kiri dan Kanan Bernilai Seimbang!
            </h3>

            {/* Visual Balance Scale Graphic */}
            <div className="py-4 sm:py-6 px-2 sm:px-4 bg-gradient-to-b from-sky-50 to-indigo-50/40 rounded-3xl border-2 border-indigo-100 flex flex-col items-center">
              <div className="flex items-center justify-between w-full max-w-md px-1 sm:px-2 gap-1.5 sm:gap-2">
                {/* Left Pan */}
                <div className="flex flex-col items-center">
                  <div className="p-2 sm:p-3.5 bg-amber-400 text-amber-950 font-fun font-black text-base sm:text-2xl rounded-xl sm:rounded-2xl shadow-sm border-2 border-amber-500 tabular-nums">
                    {balancePuzzle.leftValues.join(' + ')}
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-600 mt-1">
                    (Total: {balancePuzzle.leftValues.reduce((a, b) => a + b, 0)})
                  </span>
                  <div className="w-12 sm:w-16 h-1.5 sm:h-2 bg-slate-400 rounded-full mt-1.5 sm:mt-2" />
                </div>

                {/* Scale Fulcrum Center */}
                <div className="flex flex-col items-center text-center shrink-0">
                  <div className="w-1 h-8 sm:h-12 bg-slate-500 rounded-full" />
                  <div className="w-5 h-5 sm:w-6 sm:h-6 border-b-6 sm:border-b-8 border-l-6 sm:border-l-8 border-r-6 sm:border-r-8 border-transparent border-b-slate-700" />
                  <span className="text-[9px] sm:text-xs font-black text-indigo-700 mt-1 whitespace-nowrap">SEIMBANG (=)</span>
                </div>

                {/* Right Pan */}
                <div className="flex flex-col items-center">
                  <div className="p-2 sm:p-3.5 bg-teal-400 text-teal-950 font-fun font-black text-base sm:text-2xl rounded-xl sm:rounded-2xl shadow-sm border-2 border-teal-500 tabular-nums">
                    {balancePuzzle.rightKnown[0]} +{' '}
                    <span className="underline decoration-wavy text-rose-700 font-extrabold">
                      {isAnswered && isCorrect ? balancePuzzle.missingValue : '[ ? ]'}
                    </span>
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-600 mt-1">
                    (Cari angka [?])
                  </span>
                  <div className="w-12 sm:w-16 h-1.5 sm:h-2 bg-slate-400 rounded-full mt-1.5 sm:mt-2" />
                </div>
              </div>
            </div>

            {/* Multiple Choice Answers */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              {balancePuzzle.options.map((opt, i) => {
                const isSelected = selectedAnswer === opt;
                const isOptCorrect = opt === balancePuzzle.missingValue;

                let btnStyle = 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-slate-800';
                if (isAnswered) {
                  if (isOptCorrect) btnStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-md';
                  else if (isSelected) btnStyle = 'bg-rose-500 border-rose-600 text-white';
                  else btnStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
                }

                return (
                  <button
                    key={i}
                    disabled={isAnswered}
                    onClick={() => handleSelectAnswer(opt, balancePuzzle.missingValue)}
                    className={`min-h-[56px] py-3 rounded-2xl font-fun text-2xl font-black border-b-4 transition-all active:translate-y-1 active:border-b-0 touch-manipulation ${btnStyle}`}
                  >
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. POLA DERET ANGKA */}
        {activeType === 'sequence' && (
          <div className="w-full max-w-xl text-center space-y-4">
            <h3 className="font-fun text-lg sm:text-xl font-black text-slate-800">
              Temukan Angka Selanjutnya pada Pola Berikut!
            </h3>

            {/* Sequence row */}
            <div className="py-6 px-4 bg-gradient-to-b from-purple-50 to-indigo-50/40 rounded-3xl border-2 border-purple-200 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {sequencePuzzle.sequence.map((num, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-fun text-xl sm:text-2xl font-black border-2 shadow-xs ${
                      num === null
                        ? 'bg-amber-200 border-amber-400 text-amber-900 animate-bounce-gentle'
                        : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    {num === null ? (isAnswered && isCorrect ? sequencePuzzle.answer : '?') : num}
                  </div>
                  {i < sequencePuzzle.sequence.length - 1 && (
                    <span className="text-slate-400 font-black text-base">→</span>
                  )}
                </div>
              ))}
            </div>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              {sequencePuzzle.options.map((opt, i) => {
                const isSelected = selectedAnswer === opt;
                const isOptCorrect = opt === sequencePuzzle.answer;

                let btnStyle = 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-slate-800';
                if (isAnswered) {
                  if (isOptCorrect) btnStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-md';
                  else if (isSelected) btnStyle = 'bg-rose-500 border-rose-600 text-white';
                  else btnStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
                }

                return (
                  <button
                    key={i}
                    disabled={isAnswered}
                    onClick={() => handleSelectAnswer(opt, sequencePuzzle.answer)}
                    className={`min-h-[56px] py-3 rounded-2xl font-fun text-2xl font-black border-b-4 transition-all active:translate-y-1 active:border-b-0 touch-manipulation ${btnStyle}`}
                  >
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. PIRAMIDA HITUNG */}
        {activeType === 'pyramid' && (
          <div className="w-full max-w-xl text-center space-y-4">
            <h3 className="font-fun text-lg sm:text-xl font-black text-slate-800">
              Piramida Jumlah: Angka di atas adalah hasil tambah 2 angka di bawahnya!
            </h3>

            {/* Pyramid Visual */}
            <div className="py-6 px-4 bg-gradient-to-b from-orange-50 to-amber-50/40 rounded-3xl border-2 border-orange-200 flex flex-col items-center gap-2">
              {/* Top Brick */}
              <div
                className={`w-16 h-12 rounded-xl flex items-center justify-center font-fun text-xl font-black border-2 shadow-xs ${
                  pyramidPuzzle.hiddenPosition === 'top'
                    ? 'bg-amber-300 border-amber-500 text-amber-950 animate-bounce-gentle'
                    : 'bg-white border-slate-300 text-slate-800'
                }`}
              >
                {pyramidPuzzle.hiddenPosition === 'top'
                  ? isAnswered && isCorrect
                    ? pyramidPuzzle.top
                    : '?'
                  : pyramidPuzzle.top}
              </div>

              {/* Middle 2 Bricks */}
              <div className="flex items-center gap-2">
                {pyramidPuzzle.middle.map((m, idx) => {
                  const isHidden = (idx === 0 && pyramidPuzzle.hiddenPosition === 'mid_left') ||
                    (idx === 1 && pyramidPuzzle.hiddenPosition === 'mid_right');
                  return (
                    <div
                      key={idx}
                      className={`w-16 h-12 rounded-xl flex items-center justify-center font-fun text-xl font-black border-2 shadow-xs ${
                        isHidden
                          ? 'bg-amber-300 border-amber-500 text-amber-950 animate-bounce-gentle'
                          : 'bg-white border-slate-300 text-slate-800'
                      }`}
                    >
                      {isHidden ? (isAnswered && isCorrect ? m : '?') : m}
                    </div>
                  );
                })}
              </div>

              {/* Bottom 3 Bricks */}
              <div className="flex items-center gap-2">
                {pyramidPuzzle.bottom.map((b, idx) => (
                  <div
                    key={idx}
                    className="w-16 h-12 rounded-xl bg-amber-100 border-2 border-amber-300 text-amber-900 flex items-center justify-center font-fun text-xl font-black shadow-xs"
                  >
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              {pyramidPuzzle.options.map((opt, i) => {
                const isSelected = selectedAnswer === opt;
                const isOptCorrect = opt === pyramidPuzzle.missingAnswer;

                let btnStyle = 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-slate-800';
                if (isAnswered) {
                  if (isOptCorrect) btnStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-md';
                  else if (isSelected) btnStyle = 'bg-rose-500 border-rose-600 text-white';
                  else btnStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
                }

                return (
                  <button
                    key={i}
                    disabled={isAnswered}
                    onClick={() => handleSelectAnswer(opt, pyramidPuzzle.missingAnswer)}
                    className={`min-h-[56px] py-3 rounded-2xl font-fun text-2xl font-black border-b-4 transition-all active:translate-y-1 active:border-b-0 touch-manipulation ${btnStyle}`}
                  >
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Feedback / Explanation Banner & Next Puzzle Button */}
        {isAnswered && (
          <div
            className={`w-full max-w-xl mt-4 p-4 rounded-2xl border-2 animate-star-pop flex flex-col sm:flex-row items-center justify-between gap-3 ${
              isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-center gap-2 text-left">
              {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
              <p className="text-xs sm:text-sm font-bold">
                {isCorrect ? 'Jawaban Tepat Sekali! Logikamu Sangat Tajam!' : 'Belum Pas, Ayo Coba Soal Berikutnya!'}
              </p>
            </div>

            <button
              onClick={() => resetForNext(activeType)}
              className="w-full sm:w-auto min-h-[44px] px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-fun font-bold text-sm rounded-xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 transition-all shadow-md shrink-0 touch-manipulation"
            >
              Teka-Teki Berikutnya →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
