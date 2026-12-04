import React, { useState } from 'react';
import {
  Play,
  BookOpen,
  Zap,
  Hash,
  GitBranch,
  Ruler,
  Shapes,
  BarChart3,
  Check,
  Sparkles,
} from 'lucide-react';
import { DailyQuestProgress, DifficultyLevel, GradeChoice, MathOperation, MascotId, QuizMode } from '../types/game';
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
  onOpenLesson?: (grade: GradeChoice, operation: MathOperation) => void;
  onOpenCharacterSelect: () => void;
  dailyQuest?: DailyQuestProgress;
  onClaimDailyQuest?: () => void;
  equippedAccessories?: {
    hat?: string;
    glasses?: string;
    necklace?: string;
  };
}

const ELEMENT_SUBTITLES: Record<GradeChoice, Record<'bilangan' | 'aljabar' | 'pengukuran' | 'geometri' | 'data_peluang', string>> = {
  kelas1: {
    bilangan: 'Membilang, Puluhan & < > =',
    aljabar: 'Pola Warna & Angka',
    pengukuran: 'Satuan Kotak & Hari',
    geometri: 'Bangun Datar & Ruang',
    data_peluang: 'Piktogram Buah',
  },
  kelas2: {
    bilangan: 'Hitung 100, Pecahan & BI',
    aljabar: 'Kotak Kosong (□)',
    pengukuran: 'Penggaris, Berat & Jam',
    geometri: 'Ciri Bangun Datar & Ruang',
    data_peluang: 'Piktogram & Total',
  },
  kelas3: {
    bilangan: 'Ratusan, × ÷ & Uang BI',
    aljabar: 'Kalimat Matematika (□)',
    pengukuran: 'Satuan, Jam & Sudut',
    geometri: 'Unsur Bangun & Keliling',
    data_peluang: 'Diagram Batang',
  },
  kelas4: {
    bilangan: 'Kelipatan, Persen & BI',
    aljabar: 'Pola Membesar/Mengecil',
    pengukuran: 'Luas, Keliling & Liter',
    geometri: 'Klasifikasi & Sudut',
    data_peluang: 'Analisis Diagram Batang',
  },
  kelas5: {
    bilangan: 'KPK, FPB, Pecahan & BI',
    aljabar: 'Nilai Huruf (x)',
    pengukuran: 'Luas & Busur Derajat',
    geometri: 'Kubus/Balok & Peta',
    data_peluang: 'Diagram Garis',
  },
  kelas6: {
    bilangan: 'KABATAKU & Pecahan',
    aljabar: 'Rasio & Perbandingan',
    pengukuran: 'Volume & Kecepatan',
    geometri: 'Kubus, Balok & Luas',
    data_peluang: 'Mean, Median & Peluang',
  },
};

export const QuizSetup: React.FC<QuizSetupProps> = ({
  mascotId,
  onStartQuiz,
  onOpenLesson,
  onOpenCharacterSelect,
  dailyQuest,
  onClaimDailyQuest,
  equippedAccessories,
}) => {
  const [quizMode, setQuizMode] = useState<QuizMode>('standard');
  const [selectedGrade, setSelectedGrade] = useState<GradeChoice>('kelas1');
  const [selectedOperation, setSelectedOperation] = useState<MathOperation>('campur');

  const grades: {
    id: GradeChoice;
    label: string;
    phase: string;
    activeStyle: string;
    phaseTint: string;
  }[] = [
    {
      id: 'kelas1',
      label: 'Kelas 1',
      phase: 'Fase A',
      activeStyle: 'bg-emerald-50 border-[#58CC02] border-b-[#46A302] text-emerald-950',
      phaseTint: 'text-emerald-600',
    },
    {
      id: 'kelas2',
      label: 'Kelas 2',
      phase: 'Fase A',
      activeStyle: 'bg-emerald-50 border-[#58CC02] border-b-[#46A302] text-emerald-950',
      phaseTint: 'text-emerald-600',
    },
    {
      id: 'kelas3',
      label: 'Kelas 3',
      phase: 'Fase B',
      activeStyle: 'bg-sky-50 border-[#1CB0F6] border-b-[#0284C7] text-sky-950',
      phaseTint: 'text-sky-600',
    },
    {
      id: 'kelas4',
      label: 'Kelas 4',
      phase: 'Fase B',
      activeStyle: 'bg-sky-50 border-[#1CB0F6] border-b-[#0284C7] text-sky-950',
      phaseTint: 'text-sky-600',
    },
    {
      id: 'kelas5',
      label: 'Kelas 5',
      phase: 'Fase C',
      activeStyle: 'bg-violet-50 border-violet-500 border-b-violet-700 text-violet-950',
      phaseTint: 'text-violet-600',
    },
    {
      id: 'kelas6',
      label: 'Kelas 6',
      phase: 'Fase C',
      activeStyle: 'bg-violet-50 border-violet-500 border-b-violet-700 text-violet-950',
      phaseTint: 'text-violet-600',
    },
  ];

  const sub = ELEMENT_SUBTITLES[selectedGrade];

  const topicOptions: {
    id: MathOperation;
    label: string;
    hint: string;
    icon: React.ReactNode;
    iconTint: string;
  }[] = [
    {
      id: 'campur',
      label: 'Campur',
      hint: 'Semua 5 Elemen',
      icon: <Sparkles className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-amber-100 text-amber-600',
    },
    {
      id: 'bilangan',
      label: 'Bilangan',
      hint: sub.bilangan,
      icon: <Hash className="w-5 h-5" strokeWidth={2.5} />,
      iconTint: 'bg-emerald-100 text-emerald-600',
    },
    {
      id: 'aljabar',
      label: 'Aljabar',
      hint: sub.aljabar,
      icon: <GitBranch className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-indigo-100 text-indigo-600',
    },
    {
      id: 'pengukuran',
      label: 'Pengukuran',
      hint: sub.pengukuran,
      icon: <Ruler className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-sky-100 text-sky-600',
    },
    {
      id: 'geometri',
      label: 'Geometri',
      hint: sub.geometri,
      icon: <Shapes className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-violet-100 text-violet-600',
    },
    {
      id: 'data_peluang',
      label: 'Data & Peluang',
      hint: sub.data_peluang,
      icon: <BarChart3 className="w-5 h-5" strokeWidth={2.4} />,
      iconTint: 'bg-rose-100 text-rose-600',
    },
  ];

  const handleStart = () => {
    sound.playPop();
    const isTimeAttack = quizMode === 'time_attack';
    onStartQuiz(
      selectedGrade,
      selectedOperation,
      isTimeAttack ? 50 : 10,
      isTimeAttack,
      true
    );
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-2 sm:my-3 space-y-4">
      {/* Bright Cheerful Greeting Row */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 border-b-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onOpenCharacterSelect();
            }}
            className="relative w-16 h-16 rounded-2xl bg-sky-50 border-2 border-sky-200 overflow-hidden flex items-center justify-center shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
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
              Materi Kurikulum Merdeka SD · Kelas 1 sampai 6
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

      {/* Main Play Setup Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-slate-200 border-b-4 space-y-5">
        {/* Step 1: Pilih Kelas 1 - 6 */}
        <div>
          <p className="font-fun text-sm sm:text-base font-black text-slate-700 mb-2.5 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#1CB0F6] text-white text-xs flex items-center justify-center">
              1
            </span>
            <span>Pilih Kelasmu (1 – 6 SD)</span>
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {grades.map((g) => {
              const isSelected = selectedGrade === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setSelectedGrade(g.id);
                  }}
                  className={`relative rounded-2xl py-2.5 px-2 border-2 border-b-4 transition-all active:translate-y-0.5 active:border-b-2 flex flex-col items-center text-center cursor-pointer touch-manipulation ${
                    isSelected
                      ? g.activeStyle
                      : 'bg-white hover:bg-slate-50 border-slate-200 border-b-slate-300 text-slate-700'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#58CC02] text-white flex items-center justify-center shadow-xs">
                      <Check className="w-3 h-3" strokeWidth={3.5} />
                    </span>
                  )}
                  <span className={`text-[10px] font-extrabold uppercase tracking-wide ${g.phaseTint}`}>
                    {g.phase}
                  </span>
                  <span className="font-fun text-sm sm:text-base font-black leading-tight mt-0.5">
                    {g.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: 5 Elemen Kurikulum Merdeka + Campur */}
        <div>
          <p className="font-fun text-sm sm:text-base font-black text-slate-700 mb-2.5 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#58CC02] text-white text-xs flex items-center justify-center">
              2
            </span>
            <span>Pilih Elemen Materi</span>
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {topicOptions.map((op) => {
              const isSelected = selectedOperation === op.id;
              return (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setSelectedOperation(op.id);
                  }}
                  className={`min-h-[72px] p-3 rounded-2xl border-2 border-b-4 transition-all active:translate-y-0.5 active:border-b-2 flex items-center gap-3 text-left cursor-pointer touch-manipulation ${
                    isSelected
                      ? 'bg-sky-50 border-[#1CB0F6] border-b-[#0284C7] text-sky-950'
                      : 'bg-white hover:bg-slate-50 border-slate-200 border-b-slate-300 text-slate-700'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#1CB0F6] text-white' : op.iconTint
                    }`}
                  >
                    {op.icon}
                  </span>
                  <div className="min-w-0">
                    <span className="font-fun text-sm font-black block leading-tight truncate">
                      {op.label}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 block leading-tight mt-0.5 line-clamp-1">
                      {op.hint}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mode Switcher + Pelajari Materi Dulu + Giant Duolingo Play Button */}
        <div className="pt-2 space-y-2.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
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

            {onOpenLesson && (
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  onOpenLesson(selectedGrade, selectedOperation);
                }}
                className="min-h-[56px] px-4 py-3 rounded-2xl bg-teal-50 hover:bg-teal-100 border-2 border-teal-300 border-b-4 text-teal-800 font-fun font-black text-sm flex items-center justify-center gap-2 transition-all active:translate-y-0.5 cursor-pointer shrink-0 touch-manipulation"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Pelajari Materi Dulu</span>
              </button>
            )}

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
      </div>

      {/* Daily Quest */}
      <DailyQuestCard
        quest={dailyQuest}
        onClaim={onClaimDailyQuest || (() => {})}
      />
    </div>
  );
};
