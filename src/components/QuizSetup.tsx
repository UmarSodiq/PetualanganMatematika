import React, { useState } from 'react';
import {
  Play,
  Sparkles,
  BookOpen,
  Zap,
  RotateCcw,
  Sprout,
  Compass,
  Trophy,
  Banknote,
  PieChart,
  Clock,
} from 'lucide-react';
import { DailyQuestProgress, DifficultyLevel, MathOperation, MascotId, QuizMode } from '../types/game';
import { sound } from '../utils/sound';
import { MascotCharacter } from './MascotCharacter';
import { DailyQuestCard } from './DailyQuestCard';

interface QuizSetupProps {
  mascotId: MascotId;
  onStartQuiz: (
    difficulty: DifficultyLevel,
    operation: MathOperation,
    questionCount: number,
    isTimeAttack: boolean,
    isAdaptive: boolean
  ) => void;
  onOpenCharacterSelect: () => void;
  dailyQuest?: DailyQuestProgress;
  onClaimDailyQuest?: () => void;
  equippedAccessories?: {
    hat?: string;
    glasses?: string;
    necklace?: string;
  };
}

export const QuizSetup: React.FC<QuizSetupProps> = ({
  mascotId,
  onStartQuiz,
  onOpenCharacterSelect,
  dailyQuest,
  onClaimDailyQuest,
  equippedAccessories,
}) => {
  const [quizMode, setQuizMode] = useState<QuizMode>('standard');

  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('kelas1_2');
  const [selectedOperation, setSelectedOperation] = useState<MathOperation>('campur');

  const difficulties: {
    id: DifficultyLevel;
    title: string;
    gradeBadge: string;
    desc: string;
    topics: string[];
    color: string;
    border: string;
    accent: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'kelas1_2',
      title: 'Pemula Ceria',
      gradeBadge: 'Kelas 1 - 2 SD',
      desc: 'Penjumlahan & pengurangan angka 1-20 yang ramah dengan bantuan gambar visual buah & bintang.',
      topics: ['Tambah Kurang 1 - 20', 'Bantuan Hitung Visual', 'Soal Cerita Menyenangkan'],
      color: 'from-amber-50 to-yellow-100',
      border: 'border-amber-300',
      accent: 'text-amber-800',
      icon: <Sprout className="w-6 h-6 text-emerald-600" />,
    },
    {
      id: 'kelas3_4',
      title: 'Penjelajah Pintar',
      gradeBadge: 'Kelas 3 - 4 SD',
      desc: 'Operasi hitung hingga 100, tabel perkalian & pembagian 1-10, serta teka-teki angka hilang.',
      topics: ['Penjumlahan & Pengurangan ke 100', 'Tabel Perkalian 1 - 10', 'Pembagian Mudah & Pola'],
      color: 'from-teal-50 to-emerald-100',
      border: 'border-emerald-300',
      accent: 'text-emerald-800',
      icon: <Compass className="w-6 h-6 text-sky-600" />,
    },
    {
      id: 'kelas5_6',
      title: 'Jagoan Juara',
      gradeBadge: 'Kelas 5 - 6 SD',
      desc: 'Tantangan operasi campuran (KABATAKU), perkalian 2 digit, pembagian, dan penalaran nalar angka.',
      topics: ['Operasi Hitung Campuran', 'Perkalian 2 Angka', 'Soal Penalaran Logika'],
      color: 'from-indigo-50 to-purple-100',
      border: 'border-indigo-300',
      accent: 'text-indigo-800',
      icon: <Trophy className="w-6 h-6 text-purple-600" />,
    },
  ];

  const topicOptions: {
    id: MathOperation;
    label: string;
    badge?: string;
    symbol?: string;
    icon?: React.ReactNode;
  }[] = [
    { id: 'campur', label: 'Campur Semua', symbol: '✦' },
    { id: 'tambah', label: 'Penjumlahan', symbol: '+' },
    { id: 'kurang', label: 'Pengurangan', symbol: '−' },
    { id: 'kali', label: 'Perkalian', symbol: '×' },
    { id: 'bagi', label: 'Pembagian', symbol: '÷' },
    {
      id: 'uang',
      label: 'Uang Rupiah (BI)',
      badge: 'TE 2022',
      icon: <Banknote className="w-4 h-4 shrink-0 text-emerald-600" />,
    },
    {
      id: 'pecahan',
      label: 'Pecahan Visual',
      badge: 'Visual',
      icon: <PieChart className="w-4 h-4 shrink-0 text-amber-600" />,
    },
    {
      id: 'waktu',
      label: 'Jam & Waktu',
      badge: 'Analog',
      icon: <Clock className="w-4 h-4 shrink-0 text-sky-600" />,
    },
  ];

  const handleStart = () => {
    sound.playPop();
    const isTimeAttack = quizMode === 'time_attack';
    onStartQuiz(
      selectedDifficulty,
      selectedOperation,
      isTimeAttack ? 50 : 10,
      isTimeAttack,
      true
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-3 space-y-5">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-7 md:p-8 shadow-md border border-indigo-800/40 text-white">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
          <div className="md:col-span-8 text-left space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Kelas 1 – 6 SD</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>Petualangan Angka</span>
            </div>
            <h1 className="font-fun text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
              Ayo Taklukkan Angka Bersama Sahabat!
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100/90 font-medium max-w-xl leading-relaxed pt-0.5">
              Pilih tingkat kelasmu, kumpulkan bintang untuk membuka aksesoris dan maskot baru di toko.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className="w-full max-w-[200px] p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-inner flex flex-col items-center">
              <MascotCharacter
                mascotId={mascotId}
                mood="happy"
                speechText={quizMode === 'time_attack' ? 'Siap berhitung kilat 60 detik!' : 'Pilih tingkat kelasmu ya!'}
                size="sm"
                onTap={onOpenCharacterSelect}
                equippedAccessories={equippedAccessories}
              />
              <button
                onClick={() => {
                  sound.playPop();
                  onOpenCharacterSelect();
                }}
                className="mt-2 text-xs font-bold text-white/90 hover:text-white bg-white/15 hover:bg-white/25 active:bg-white/30 border border-white/25 rounded-xl px-3 py-1 transition-all min-h-[34px] flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Ganti Maskot</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Daily Quest Motivation Bar */}
      <DailyQuestCard
        quest={dailyQuest}
        onClaim={onClaimDailyQuest || (() => {})}
      />

      {/* Unified Quiz Configuration Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 md:p-7 border border-slate-200/90 shadow-xs space-y-6">
        {/* Top Row: Section Title + Mode Switcher (Standard vs Time Attack) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="font-fun text-lg sm:text-xl font-black text-slate-900">
              Atur Permainan Kuismu
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {quizMode === 'time_attack'
                ? 'Mode Time Attack: Jawab sebanyak mungkin dalam 60 detik (Bonus Poin 2x Lipat)!'
                : 'Mode Standar: 10 soal adaptif pintar dengan bantuan visual & petunjuk ramah.'}
            </p>
          </div>

          {/* Clean Segmented Mode Control */}
          <div className="inline-flex p-1 bg-slate-100 rounded-2xl border border-slate-200/80 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setQuizMode('standard');
              }}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-fun font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                quizMode === 'standard'
                  ? 'bg-white text-indigo-700 shadow-2xs font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Standar Santai</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setQuizMode('time_attack');
              }}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-fun font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                quizMode === 'time_attack'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xs font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Time Attack 60s</span>
            </button>
          </div>
        </div>

        {/* Step 1: Difficulty Level Selection */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 font-fun font-black text-xs flex items-center justify-center border border-indigo-100">
              1
            </span>
            <h3 className="font-fun text-sm sm:text-base font-black text-slate-800">
              Pilih Tingkat Kelas SD
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {difficulties.map((diff) => {
              const isSelected = selectedDifficulty === diff.id;

              return (
                <div
                  key={diff.id}
                  onClick={() => {
                    sound.playPop();
                    setSelectedDifficulty(diff.id);
                    if (diff.id === 'kelas1_2' && (selectedOperation === 'kali' || selectedOperation === 'bagi')) {
                      setSelectedOperation('campur');
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`relative cursor-pointer rounded-2xl p-3.5 sm:p-4 border transition-all duration-200 flex flex-col justify-between active:scale-[0.99] touch-manipulation ${
                    isSelected
                      ? diff.id === 'kelas1_2'
                        ? 'bg-emerald-50/80 border-emerald-500 ring-2 ring-emerald-200 shadow-2xs'
                        : diff.id === 'kelas3_4'
                        ? 'bg-sky-50/80 border-sky-500 ring-2 ring-sky-200 shadow-2xs'
                        : 'bg-purple-50/80 border-purple-500 ring-2 ring-purple-200 shadow-2xs'
                      : 'bg-slate-50/60 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="p-1.5 bg-white rounded-xl border border-slate-200/80">{diff.icon}</span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                        {diff.gradeBadge}
                      </span>
                    </div>

                    <h4 className="font-fun text-base font-black text-slate-800">
                      {diff.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {diff.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Unified Math Operation & Contextual Topics Grid */}
        <div className="pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 font-fun font-black text-xs flex items-center justify-center border border-indigo-100">
                2
              </span>
              <h3 className="font-fun text-sm sm:text-base font-black text-slate-800">
                Pilih Topik & Materi Matematika
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-slate-400 hidden sm:inline">
              Tingkat kesulitan menyesuaikan otomatis saat bermain
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {topicOptions.map((op) => {
              const isSelected = selectedOperation === op.id;
              const isNotForGrade1 =
                selectedDifficulty === 'kelas1_2' && (op.id === 'kali' || op.id === 'bagi');

              return (
                <button
                  key={op.id}
                  type="button"
                  disabled={isNotForGrade1}
                  onClick={() => {
                    sound.playPop();
                    setSelectedOperation(op.id);
                  }}
                  className={`min-h-[46px] flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all active:scale-95 touch-manipulation cursor-pointer text-left ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs font-black'
                      : isNotForGrade1
                      ? 'bg-slate-100 text-slate-400 border-slate-200 opacity-50 cursor-not-allowed'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    {op.symbol ? (
                      <span className="text-base font-fun leading-none shrink-0">{op.symbol}</span>
                    ) : (
                      <span className={isSelected ? '[&_svg]:!text-white' : ''}>{op.icon}</span>
                    )}
                    <span className="truncate">{op.label}</span>
                  </span>
                  {op.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold shrink-0 ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-white border border-slate-200 text-slate-500'
                      }`}
                    >
                      {op.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Start Button Integrated Inside Card */}
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={handleStart}
            className={`w-full sm:w-auto min-w-[280px] min-h-[54px] flex items-center justify-center gap-3 py-3.5 px-8 sm:px-10 text-white font-fun font-black text-base sm:text-lg rounded-2xl border-b-4 active:border-b-0 active:translate-y-1 transition-all shadow-lg touch-manipulation cursor-pointer ${
              quizMode === 'time_attack'
                ? 'bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 hover:from-orange-600 hover:to-rose-600 border-rose-800'
                : 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-teal-600 border-emerald-800'
            }`}
          >
            {quizMode === 'time_attack' ? (
              <>
                <Zap className="w-5 h-5 fill-white" />
                <span>Mulai Time Attack (60 Detik)!</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-white" />
                <span>Mulai Kuis (10 Soal)!</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

