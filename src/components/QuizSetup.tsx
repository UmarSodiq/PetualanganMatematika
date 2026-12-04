import React, { useState } from 'react';
import {
  Play,
  BookOpen,
  Zap,
  Sprout,
  Compass,
  Trophy,
  Banknote,
  PieChart,
  Clock,
  Shapes,
  Ruler,
  Check,
  Sparkles,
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
    gradeLabel: string;
    shortTag: string;
    activeCard: string;
    iconBg: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'kelas1_2',
      gradeLabel: 'Kelas 1 – 2',
      shortTag: 'Tambah & Kurang',
      activeCard: 'bg-emerald-50 border-[#58CC02] border-b-[#46A302] text-emerald-950',
      iconBg: 'bg-emerald-100 text-emerald-600',
      icon: <Sprout className="w-6 h-6" strokeWidth={2.5} />,
    },
    {
      id: 'kelas3_4',
      gradeLabel: 'Kelas 3 – 4',
      shortTag: 'Kali, Bagi & Luas',
      activeCard: 'bg-sky-50 border-[#1CB0F6] border-b-[#0284C7] text-sky-950',
      iconBg: 'bg-sky-100 text-sky-600',
      icon: <Compass className="w-6 h-6" strokeWidth={2.5} />,
    },
    {
      id: 'kelas5_6',
      gradeLabel: 'Kelas 5 – 6',
      shortTag: 'Campur & Geometri',
      activeCard: 'bg-violet-50 border-violet-500 border-b-violet-700 text-violet-950',
      iconBg: 'bg-violet-100 text-violet-600',
      icon: <Trophy className="w-6 h-6" strokeWidth={2.5} />,
    },
  ];

  const topicOptions: {
    id: MathOperation;
    label: string;
    symbol?: string;
    icon?: React.ReactNode;
    iconTint: string;
  }[] = [
    { id: 'campur', label: 'Campur', symbol: '✦', iconTint: 'bg-indigo-100 text-indigo-600' },
    { id: 'tambah', label: 'Tambah', symbol: '+', iconTint: 'bg-emerald-100 text-emerald-600' },
    { id: 'kurang', label: 'Kurang', symbol: '−', iconTint: 'bg-amber-100 text-amber-600' },
    { id: 'kali', label: 'Kali', symbol: '×', iconTint: 'bg-sky-100 text-sky-600' },
    { id: 'bagi', label: 'Bagi', symbol: '÷', iconTint: 'bg-rose-100 text-rose-600' },
    {
      id: 'uang',
      label: 'Uang BI',
      icon: <Banknote className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: 'pecahan',
      label: 'Pecahan',
      icon: <PieChart className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-orange-100 text-orange-600',
    },
    {
      id: 'waktu',
      label: 'Jam',
      icon: <Clock className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-sky-100 text-sky-600',
    },
    {
      id: 'bangun_datar',
      label: 'Bangun Datar',
      icon: <Shapes className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-violet-100 text-violet-600',
    },
    {
      id: 'satuan',
      label: 'Satuan',
      icon: <Ruler className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-teal-100 text-teal-600',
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
    <div className="w-full max-w-3xl mx-auto my-2 sm:my-3 space-y-4">
      {/* Bright Cheerful Duolingo-Style Greeting Row */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 border-b-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onOpenCharacterSelect();
            }}
            className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-sky-50 border-2 border-sky-200 overflow-hidden flex items-center justify-center shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
            title="Ganti Maskot"
            aria-label="Ganti Maskot"
          >
            <div className="scale-[0.58] origin-center pointer-events-none">
              <MascotCharacter
                mascotId={mascotId}
                mood="happy"
                size="sm"
                showSpeech={false}
                equippedAccessories={equippedAccessories}
              />
            </div>
          </button>

          <div className="min-w-0">
            <h1 className="font-fun text-xl sm:text-2xl font-black text-slate-800 leading-tight">
              Ayo Main Hitung!
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
              Pilih kelas dan topik, lalu mulai bermain.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onOpenCharacterSelect();
          }}
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-slate-50 hover:bg-sky-50 border-2 border-slate-200 hover:border-sky-300 text-xs font-fun font-black text-slate-600 hover:text-sky-700 transition-colors cursor-pointer shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Ganti Maskot</span>
        </button>
      </div>

      {/* Main Play Setup Card — Airy, Chunky, Minimal Text */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-slate-200 border-b-4 space-y-5">
        {/* Step 1: Pilih Kelas */}
        <div>
          <p className="font-fun text-sm sm:text-base font-black text-slate-700 mb-2.5 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#1CB0F6] text-white text-xs flex items-center justify-center">
              1
            </span>
            <span>Pilih Kelasmu</span>
          </p>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {difficulties.map((diff) => {
              const isSelected = selectedDifficulty === diff.id;
              return (
                <button
                  key={diff.id}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setSelectedDifficulty(diff.id);
                    if (
                      diff.id === 'kelas1_2' &&
                      (selectedOperation === 'kali' || selectedOperation === 'bagi')
                    ) {
                      setSelectedOperation('campur');
                    }
                  }}
                  className={`relative rounded-2xl p-3 sm:p-4 border-2 border-b-4 transition-all active:translate-y-0.5 active:border-b-2 flex flex-col items-center text-center gap-1.5 cursor-pointer touch-manipulation ${
                    isSelected
                      ? diff.activeCard
                      : 'bg-white hover:bg-slate-50 border-slate-200 border-b-slate-300 text-slate-700'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#58CC02] text-white flex items-center justify-center">
                      <Check className="w-3 h-3" strokeWidth={3.5} />
                    </span>
                  )}
                  <span className={`w-11 h-11 rounded-2xl flex items-center justify-center ${diff.iconBg}`}>
                    {diff.icon}
                  </span>
                  <span className="font-fun text-sm sm:text-base font-black leading-tight mt-0.5">
                    {diff.gradeLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 hidden sm:block">
                    {diff.shortTag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Pilih Topik */}
        <div>
          <p className="font-fun text-sm sm:text-base font-black text-slate-700 mb-2.5 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#58CC02] text-white text-xs flex items-center justify-center">
              2
            </span>
            <span>Pilih Topik</span>
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
            {topicOptions.map((op) => {
              const isSelected = selectedOperation === op.id;
              const isLockedForGrade1 =
                selectedDifficulty === 'kelas1_2' && (op.id === 'kali' || op.id === 'bagi');

              return (
                <button
                  key={op.id}
                  type="button"
                  disabled={isLockedForGrade1}
                  onClick={() => {
                    sound.playPop();
                    setSelectedOperation(op.id);
                  }}
                  className={`min-h-[60px] sm:min-h-[64px] px-2.5 py-2.5 rounded-2xl border-2 border-b-4 transition-all active:translate-y-0.5 active:border-b-2 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1.5 sm:gap-2.5 cursor-pointer touch-manipulation ${
                    isSelected
                      ? 'bg-sky-50 border-[#1CB0F6] border-b-[#0284C7] text-sky-950 font-black'
                      : isLockedForGrade1
                      ? 'bg-slate-50 border-slate-200 border-b-slate-200 text-slate-400 opacity-45 cursor-not-allowed'
                      : 'bg-white hover:bg-slate-50 border-slate-200 border-b-slate-300 text-slate-700 font-bold'
                  }`}
                >
                  <span
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 font-fun text-lg font-black ${
                      isSelected ? 'bg-[#1CB0F6] text-white' : op.iconTint
                    }`}
                  >
                    {op.symbol ? op.symbol : op.icon}
                  </span>
                  <span className="font-fun text-xs sm:text-sm leading-tight text-center sm:text-left">
                    {op.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mode Switcher + Giant Duolingo Play Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="inline-flex p-1 bg-slate-100 rounded-2xl border-2 border-slate-200 shrink-0">
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setQuizMode('standard');
              }}
              className={`flex-1 sm:flex-initial min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-fun font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                quizMode === 'standard'
                  ? 'bg-white text-slate-800 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#1CB0F6]" />
              <span>Santai</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setQuizMode('time_attack');
              }}
              className={`flex-1 sm:flex-initial min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-fun font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                quizMode === 'time_attack'
                  ? 'bg-orange-500 text-white shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Kilat 60d</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleStart}
            className={`flex-1 min-h-[56px] flex items-center justify-center gap-2.5 py-3.5 px-6 text-white font-fun font-black text-base sm:text-lg tracking-wide rounded-2xl border-b-4 active:border-b-0 active:translate-y-1 transition-all cursor-pointer touch-manipulation ${
              quizMode === 'time_attack'
                ? 'bg-[#FF9600] hover:bg-[#EB8A00] border-[#CC7700]'
                : 'bg-[#58CC02] hover:bg-[#4FB802] border-[#46A302]'
            }`}
          >
            {quizMode === 'time_attack' ? (
              <>
                <Zap className="w-5 h-5 fill-white" />
                <span>MULAI KILAT 60 DETIK!</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-white" />
                <span>MULAI MAIN!</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Daily Quest tucked neatly below the main Play Card */}
      <DailyQuestCard
        quest={dailyQuest}
        onClaim={onClaimDailyQuest || (() => {})}
      />
    </div>
  );
};
