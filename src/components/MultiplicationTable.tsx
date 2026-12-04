import React, { useState } from 'react';
import { Grid, Sparkles, Volume2, Lightbulb, Layers, RotateCw, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/sound';

export const MultiplicationTable: React.FC = () => {
  const [selectedRow, setSelectedRow] = useState<number>(5);
  const [selectedCol, setSelectedCol] = useState<number>(6);
  const [activeTab, setActiveTab] = useState<'table' | 'quiz' | 'flashcard'>('table');

  // Mini quiz state
  const [quizQuestion, setQuizQuestion] = useState<{ r: number; c: number; options: number[] }>({
    r: 7,
    c: 8,
    options: [54, 56, 64, 48],
  });
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null);
  const [quizStreak, setQuizStreak] = useState<number>(0);

  // Flashcard state
  const [flashcardFilter, setFlashcardFilter] = useState<number | 'all'>('all');
  const [cardA, setCardA] = useState<number>(6);
  const [cardB, setCardB] = useState<number>(7);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [masteredCount, setMasteredCount] = useState<number>(0);

  const nextFlashcard = () => {
    sound.playPop();
    setIsFlipped(false);
    const newA = flashcardFilter === 'all' ? Math.floor(Math.random() * 9) + 2 : flashcardFilter;
    const newB = Math.floor(Math.random() * 9) + 2;
    setCardA(newA);
    setCardB(newB);
  };

  const handleCardMastered = () => {
    sound.playCorrect();
    setMasteredCount((prev) => prev + 1);
    nextFlashcard();
  };

  const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const cols = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const currentProduct = selectedRow * selectedCol;

  const handleCellClick = (r: number, c: number) => {
    sound.playPop();
    setSelectedRow(r);
    setSelectedCol(c);
  };

  const generateNewQuizQuestion = () => {
    const r = Math.floor(Math.random() * 9) + 2; // 2 to 10
    const c = Math.floor(Math.random() * 9) + 2;
    const ans = r * c;

    const opts = new Set<number>([ans]);
    const distractors = [ans + r, ans - r, ans + c, ans + 2, ans - 2, ans + 10, ans - 10];
    for (const d of distractors) {
      if (d > 0 && d !== ans && opts.size < 4) {
        opts.add(d);
      }
    }
    while (opts.size < 4) {
      opts.add(ans + opts.size * 3);
    }

    setQuizQuestion({
      r,
      c,
      options: Array.from(opts).sort(() => Math.random() - 0.5),
    });
    setQuizAnswered(null);
  };

  const handleQuizAnswer = (chosen: number) => {
    sound.playPop();
    setQuizAnswered(chosen);
    if (chosen === quizQuestion.r * quizQuestion.c) {
      sound.playCorrect();
      setQuizStreak((prev) => prev + 1);
    } else {
      sound.playEncouragingWrong();
      setQuizStreak(0);
    }
  };

  const getTrick = (num: number): string => {
    switch (num) {
      case 2:
        return 'Trik Angka 2: Hasilnya selalu bilangan genap kembar (misal: 2+2=4, 4+4=8).';
      case 5:
        return 'Trik Angka 5: Angka satuannya selalu bergantian antara 0 dan 5!';
      case 9:
        return 'Trik Ajaib 9: Jumlah angka hasil perkalian selalu 9 (misal: 18 -> 1+8=9, 27 -> 2+7=9, 36 -> 3+6=9)!';
      case 10:
        return 'Trik Angka 10: Cukup tambahkan angka 0 di belakang angka yang dikalikan (misal: 7 × 10 = 70).';
      default:
        return `Perkalian ${num} artinya menambahkan angka ${num} secara berulang sebanyak pengalinya.`;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-4 space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 p-4 sm:p-6 rounded-3xl border border-teal-400 shadow-md text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-xs rounded-full text-xs font-black text-teal-100 mb-2">
            <Grid className="w-3.5 h-3.5" />
            <span>Matriks Pythagoras Interaktif</span>
          </div>
          <h2 className="font-fun text-2xl sm:text-3xl font-black leading-tight">
            Tabel Perkalian 1 Sampai 10
          </h2>
          <p className="text-xs sm:text-sm text-teal-100 font-medium mt-1">
            Sentuh kotak mana saja untuk melihat hasil kali, pola hitung visual, dan rahasia trik cepatnya!
          </p>
        </div>

        {/* Tab switch */}
        <div className="w-full sm:w-auto grid grid-cols-3 sm:flex items-center gap-1 p-1 bg-black/20 rounded-2xl shrink-0">
          <button
            onClick={() => {
              sound.playPop();
              setActiveTab('table');
            }}
            className={`min-h-[44px] px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all text-center touch-manipulation active:scale-95 ${
              activeTab === 'table' ? 'bg-white text-teal-900 shadow-xs' : 'text-teal-100 hover:text-white'
            }`}
          >
            Tabel 1-10
          </button>
          <button
            onClick={() => {
              sound.playPop();
              setActiveTab('quiz');
              generateNewQuizQuestion();
            }}
            className={`min-h-[44px] px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all text-center touch-manipulation active:scale-95 ${
              activeTab === 'quiz' ? 'bg-white text-teal-900 shadow-xs' : 'text-teal-100 hover:text-white'
            }`}
          >
            Tebak Kotak
          </button>
          <button
            onClick={() => {
              sound.playPop();
              setActiveTab('flashcard');
              setIsFlipped(false);
            }}
            className={`min-h-[44px] px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 touch-manipulation active:scale-95 ${
              activeTab === 'flashcard' ? 'bg-white text-teal-900 shadow-xs' : 'text-teal-100 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Kartu Pintar</span>
          </button>
        </div>
      </div>

      {activeTab === 'table' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* 10x10 Interactive Table Grid */}
          <div className="lg:col-span-8 bg-white/95 p-3 sm:p-5 rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col">
            {/* Quick Row Selector for Mobile Ergonomics */}
            <div className="mb-3 p-2.5 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl border border-teal-200/80">
              <div className="flex items-center justify-between mb-1.5 px-0.5">
                <span className="text-[11px] sm:text-xs font-black text-teal-900 flex items-center gap-1">
                  <span>Pilih Cepat Baris Perkalian:</span>
                </span>
                <span className="text-[10px] text-teal-700 font-semibold hidden sm:inline">
                  Sentuh angka untuk sorot baris
                </span>
              </div>
              <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {rows.map((r) => (
                  <button
                    key={`quick_row_${r}`}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setSelectedRow(r);
                      handleCellClick(r, selectedCol);
                    }}
                    className={`min-h-[38px] min-w-[34px] sm:min-w-[38px] px-2 py-1 rounded-xl text-xs sm:text-sm font-fun font-black transition-all touch-manipulation active:scale-95 shrink-0 ${
                      selectedRow === r
                        ? 'bg-teal-600 text-white shadow-xs scale-105 ring-2 ring-teal-300'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-teal-400'
                    }`}
                  >
                    ×{r}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-[11px] text-teal-800 font-bold text-center mb-2 sm:hidden flex items-center justify-center gap-1 bg-teal-50 py-1.5 px-2.5 rounded-xl border border-teal-200">
              <span>Geser tabel ke samping untuk melihat seluruh kolom (1-10)</span>
            </div>

            <div className="overflow-x-auto overscroll-contain pb-2">
              <div className="min-w-[330px]">
              <div className="grid grid-cols-11 gap-1 text-center font-fun select-none">
                {/* Top-left corner */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 flex items-center justify-center font-black text-xs text-amber-700 bg-amber-100 rounded-lg">
                  ×
                </div>

                {/* Column Headers */}
                {cols.map((c) => (
                  <div
                    key={`col_${c}`}
                    className={`w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 flex items-center justify-center font-black text-xs sm:text-sm rounded-lg transition-colors ${
                      selectedCol === c ? 'bg-teal-500 text-white shadow-xs' : 'bg-amber-50 text-amber-900'
                    }`}
                  >
                    {c}
                  </div>
                ))}

                {/* Rows */}
                {rows.map((r) => (
                  <React.Fragment key={`row_group_${r}`}>
                    {/* Row Header */}
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 flex items-center justify-center font-black text-xs sm:text-sm rounded-lg transition-colors ${
                        selectedRow === r ? 'bg-teal-500 text-white shadow-xs' : 'bg-amber-50 text-amber-900'
                      }`}
                    >
                      {r}
                    </div>

                    {/* Matrix Cells */}
                    {cols.map((c) => {
                      const val = r * c;
                      const isIntersect = selectedRow === r && selectedCol === c;
                      const isHighlightedRow = selectedRow === r;
                      const isHighlightedCol = selectedCol === c;

                      return (
                        <button
                          key={`cell_${r}_${c}`}
                          onClick={() => handleCellClick(r, c)}
                          className={`w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 flex items-center justify-center text-[11px] sm:text-xs md:text-sm font-bold rounded-lg transition-all active:scale-95 touch-manipulation ${
                            isIntersect
                              ? 'bg-amber-500 text-white font-black ring-2 sm:ring-3 ring-amber-300 shadow-md scale-105 z-10'
                              : isHighlightedRow || isHighlightedCol
                              ? 'bg-teal-100 text-teal-900 font-extrabold'
                              : 'bg-slate-50 hover:bg-amber-100/60 text-slate-700'
                          }`}
                          title={`${r} × ${c} = ${val}`}
                        >
                          <span className="tabular-nums">{val}</span>
                        </button>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
            </div>

            <p className="text-[11px] text-slate-400 text-center mt-3">
              * Ketuk kotak mana saja untuk menyorot baris dan kolom perkalian.
            </p>
          </div>

          {/* Side Info & Visual Array Explanation */}
          <div className="lg:col-span-4 space-y-4">
            {/* Spotlight Card */}
            <div className="bg-white/95 p-5 rounded-3xl border-3 border-amber-200 shadow-sm text-center">
              <span className="text-xs uppercase tracking-wider font-black text-amber-600">
                Operasi Terpilih
              </span>
              <div className="font-fun text-4xl sm:text-5xl font-black text-slate-800 my-2 tracking-wide">
                {selectedRow} × {selectedCol} = <span className="text-teal-600">{currentProduct}</span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                "{selectedRow} dikali {selectedCol} sama dengan {currentProduct}"
              </p>

              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  sound.speakIndonesian(`${selectedRow} dikali ${selectedCol} sama dengan ${currentProduct}`);
                }}
                className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-full text-xs font-bold active:scale-95 transition-all min-h-[36px]"
                title="Dengarkan suara pelafalan perkalian"
              >
                <Volume2 className="w-4 h-4 text-teal-600" />
                <span>Dengarkan Pelafalan</span>
              </button>

              {/* Visual Matrix Representation */}
              <div className="mt-4 pt-3 border-t border-slate-100">
                <p className="text-[11px] font-bold text-slate-600 mb-2">
                  Matriks Visual: {selectedRow} baris × {selectedCol} kolom
                </p>
                <div
                  className="flex flex-wrap justify-center gap-1 max-w-[200px] mx-auto p-2 bg-amber-50/70 rounded-xl border border-amber-200"
                  style={{ maxHeight: '120px', overflowY: 'auto' }}
                >
                  {Array.from({ length: currentProduct }).map((_, i) => (
                    <div
                      key={i}
                      className="w-2.5 h-2.5 rounded-full bg-teal-500 shrink-0 animate-pulse"
                      style={{ animationDelay: `${(i % 10) * 0.05}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Math Trick Card */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-4 rounded-3xl border-2 border-amber-200 shadow-xs">
              <div className="flex items-center gap-2 mb-1.5">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <h4 className="font-fun text-sm font-black text-amber-900">
                  Rahasia Cepat Menghitung:
                </h4>
              </div>
              <p className="text-xs text-amber-950 font-medium leading-relaxed">
                {getTrick(selectedRow)}
              </p>
            </div>
          </div>
        </div>
      ) : activeTab === 'quiz' ? (
        /* Mini Practice Quiz Mode */
        <div className="bg-white/95 p-6 rounded-3xl border-3 border-amber-200 shadow-sm max-w-xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-black">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Kuis Tebak Kotak Perkalian</span>
          </div>

          <h3 className="font-fun text-xl sm:text-2xl font-black text-slate-800">
            Berapa isi kotak kosong ini?
          </h3>

          <div className="py-5 px-4 bg-gradient-to-b from-amber-50 to-orange-50 border-2 border-amber-200 rounded-3xl flex items-center justify-center">
            <span className="font-fun text-4xl sm:text-5xl font-black text-slate-800 tracking-wider">
              {quizQuestion.r} × {quizQuestion.c} = <span className="text-amber-600 underline">[ ? ]</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            {quizQuestion.options.map((opt, i) => {
              const correctAns = quizQuestion.r * quizQuestion.c;
              const isSelected = quizAnswered === opt;
              const isCorrect = opt === correctAns;

              let style = 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-slate-800';
              if (quizAnswered !== null) {
                if (isCorrect) style = 'bg-emerald-500 border-emerald-600 text-white font-black shadow-md';
                else if (isSelected) style = 'bg-rose-500 border-rose-600 text-white font-black';
                else style = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
              }

              return (
                <button
                  key={i}
                  disabled={quizAnswered !== null}
                  onClick={() => handleQuizAnswer(opt)}
                  className={`min-h-[56px] py-3 px-4 rounded-2xl font-fun text-2xl font-black border-b-4 transition-all active:translate-y-1 active:border-b-0 touch-manipulation ${style}`}
                >
                  <span className="tabular-nums">{opt}</span>
                </button>
              );
            })}
          </div>

          {quizAnswered !== null && (
            <div className="pt-2 animate-star-pop">
              <button
                onClick={generateNewQuizQuestion}
                className="w-full min-h-[48px] py-2.5 px-6 bg-amber-500 hover:bg-amber-600 text-white font-fun font-bold text-base rounded-2xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 transition-all shadow-md touch-manipulation"
              >
                Soal Tebakan Berikutnya →
              </button>
            </div>
          )}

          <div className="pt-2 flex items-center justify-center gap-2 text-xs text-slate-500 font-bold">
            <span>Kombo Tebakan Benar:</span>
            <span className="text-amber-600 font-black text-sm">{quizStreak}x</span>
          </div>
        </div>
      ) : (
        /* Kartu Pintar (Flashcard) Mode */
        <div className="bg-white/95 p-5 sm:p-7 rounded-3xl border-3 border-teal-200 shadow-sm max-w-xl mx-auto flex flex-col items-center text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-100/80 rounded-full text-xs font-black text-teal-800">
            <Layers className="w-3.5 h-3.5 text-teal-600" />
            <span>Kartu Kilat Hafalan Perkalian</span>
          </div>

          <h3 className="font-fun text-xl sm:text-2xl font-black text-slate-800">
            Uji Ingatan Kilatmu!
          </h3>

          {/* Table filter selector */}
          <div className="flex items-center gap-1.5 flex-wrap justify-center text-xs font-bold text-slate-600">
            <span>Fokus Tabel:</span>
            <button
              onClick={() => {
                sound.playPop();
                setFlashcardFilter('all');
                nextFlashcard();
              }}
              className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                flashcardFilter === 'all'
                  ? 'bg-teal-600 text-white border-teal-700'
                  : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
              }`}
            >
              Semua (1-10)
            </button>
            {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <button
                key={num}
                onClick={() => {
                  sound.playPop();
                  setFlashcardFilter(num);
                  setCardA(num);
                  setIsFlipped(false);
                }}
                className={`w-7 h-7 rounded-lg border font-fun font-bold cursor-pointer ${
                  flashcardFilter === num
                    ? 'bg-teal-600 text-white border-teal-700'
                    : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                }`}
              >
                {num}
              </button>
            ))}
          </div>

          {/* Interactive Flip Flashcard */}
          <div
            onClick={() => {
              sound.playPop();
              setIsFlipped(!isFlipped);
            }}
            role="button"
            tabIndex={0}
            className={`w-full max-w-sm py-10 px-6 rounded-3xl border-3 shadow-lg cursor-pointer transition-all duration-300 transform active:scale-98 select-none ${
              isFlipped
                ? 'bg-gradient-to-tr from-emerald-500 via-teal-500 to-emerald-600 border-emerald-400 text-white ring-4 ring-emerald-200'
                : 'bg-gradient-to-tr from-amber-400 via-yellow-400 to-amber-500 border-amber-300 text-slate-900 ring-4 ring-amber-200'
            }`}
          >
            {!isFlipped ? (
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-black uppercase tracking-widest px-3 py-1 bg-black/10 rounded-full">
                  Sentuh Kartu Untuk Balik
                </span>
                <span className="font-fun text-5xl sm:text-6xl font-black mt-2 tracking-wide drop-shadow-xs">
                  {cardA} × {cardB}
                </span>
                <span className="text-xs font-bold text-amber-950/80 mt-1">
                  Berapa hasilnya ya?
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 animate-star-pop">
                <span className="text-xs font-black uppercase tracking-widest px-3 py-1 bg-white/20 rounded-full">
                  Jawaban Tepat:
                </span>
                <span className="font-fun text-5xl sm:text-6xl font-black mt-2 tracking-wide text-white drop-shadow-md">
                  {cardA * cardB}
                </span>
                <span className="text-xs font-bold text-emerald-100 mt-1">
                  {cardA} × {cardB} = {cardA * cardB}
                </span>
              </div>
            )}
          </div>

          {/* Audio read-aloud button */}
          <div className="flex items-center gap-2 justify-center">
            <button
              onClick={(e) => {
                e.stopPropagation();
                sound.playPop();
                sound.speakIndonesian(
                  isFlipped
                    ? `${cardA} dikali ${cardB} sama dengan ${cardA * cardB}`
                    : `Berapa ${cardA} dikali ${cardB}?`
                );
              }}
              className="min-h-[40px] px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 transition-colors flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4 text-teal-600" />
              <span>Dengar Suara Pembaca</span>
            </button>
            <button
              onClick={() => {
                sound.playPop();
                setIsFlipped(!isFlipped);
              }}
              className="min-h-[40px] px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 transition-colors flex items-center gap-1.5"
            >
              <RotateCw className="w-4 h-4 text-amber-600" />
              <span>{isFlipped ? 'Tutup Jawaban' : 'Balik Kartu'}</span>
            </button>
          </div>

          {/* Action buttons */}
          <div className="w-full flex gap-3 pt-2">
            <button
              onClick={nextFlashcard}
              className="flex-1 min-h-[46px] py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-fun font-bold text-xs sm:text-sm rounded-2xl border border-slate-300 transition-all active:scale-95"
            >
              Belajar Lagi / Lewati
            </button>
            <button
              onClick={handleCardMastered}
              className="flex-1 min-h-[46px] py-2.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 text-white font-fun font-black text-xs sm:text-sm rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Sudah Hafal! (Lanjut)</span>
            </button>
          </div>

          <div className="pt-1 flex items-center gap-1.5 text-xs text-slate-500 font-bold">
            <span>Kartu yang Dikuasai:</span>
            <span className="text-emerald-600 font-black text-sm">{masteredCount} kartu</span>
          </div>
        </div>
      )}
    </div>
  );
};
