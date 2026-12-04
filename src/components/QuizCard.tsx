import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Lightbulb,
  Edit3,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Flame,
  Star,
  Timer,
  Zap,
  Volume2,
  TrendingUp,
  X,
} from 'lucide-react';
import { Question, MascotMood, MascotId, AdaptiveTier } from '../types/game';
import { sound } from '../utils/sound';
import { VisualCounter } from './VisualCounter';
import { ContextualMathVisual } from './ContextualMathVisual';
import { Scratchpad } from './Scratchpad';
import { MascotCharacter } from './MascotCharacter';

interface QuizCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  score: number;
  streak: number;
  mascotId: MascotId;
  isTimeAttack?: boolean;
  isAdaptiveMode?: boolean;
  adaptiveTier?: AdaptiveTier;
  adaptiveChange?: 'up' | 'down' | null;
  onAnswerSubmit: (userAnswer: number, isCorrect: boolean, timeSpentMs: number) => void;
  onNextQuestion: () => void;
  onTimeUp?: () => void;
  onExitQuiz?: () => void;
  isLastQuestion: boolean;
  equippedAccessories?: {
    hat?: string;
    glasses?: string;
    necklace?: string;
  };
}

export const QuizCard: React.FC<QuizCardProps> = ({
  question,
  currentIndex,
  totalQuestions,
  score,
  streak,
  mascotId,
  isTimeAttack = false,
  isAdaptiveMode = true,
  adaptiveTier = 2,
  adaptiveChange = null,
  onAnswerSubmit,
  onNextQuestion,
  onTimeUp,
  onExitQuiz,
  isLastQuestion,
  equippedAccessories,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showScratchpad, setShowScratchpad] = useState<boolean>(false);
  const [showVisualAid, setShowVisualAid] = useState<boolean>(Boolean(question.visualCounterType));
  const [mascotMood, setMascotMood] = useState<MascotMood>('idle');
  const [mascotCustomSpeech, setMascotCustomSpeech] = useState<string | undefined>(undefined);
  const [startTime, setStartTime] = useState<number>(Date.now());

  // 60-Second Countdown Timer for Time Attack
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const autoAdvanceRef = useRef<NodeJS.Timeout | null>(null);
  const onTimeUpRef = useRef(onTimeUp);
  const onNextQuestionRef = useRef(onNextQuestion);
  const timeUpTriggeredRef = useRef(false);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    onNextQuestionRef.current = onNextQuestion;
  }, [onNextQuestion]);

  // Initialize and run countdown timer in Time Attack mode
  useEffect(() => {
    if (!isTimeAttack) return;
    timeUpTriggeredRef.current = false;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }

        if (prev <= 6) {
          sound.playTimerTick();
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimeAttack]);

  // Trigger Time Up outside setState updater so parent state updates stay clean
  useEffect(() => {
    if (isTimeAttack && timeLeft === 0 && !timeUpTriggeredRef.current) {
      timeUpTriggeredRef.current = true;
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
      sound.playTimeUp();
      onTimeUpRef.current?.();
    }
  }, [isTimeAttack, timeLeft]);

  // Clean up auto-advance timeout
  useEffect(() => {
    return () => {
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    };
  }, []);

  // Reset state on question change
  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setShowHint(false);
    setShowVisualAid(Boolean(question.visualCounterType));
    setMascotMood('idle');
    setMascotCustomSpeech(undefined);
    setStartTime(Date.now());
  }, [question.id]);

  const handleSelectOption = (num: number) => {
    if (isAnswered) return;

    sound.playPop();
    const timeSpent = Date.now() - startTime;
    setSelectedAnswer(num);
    setIsAnswered(true);

    const correct = num === question.answer;
    setIsCorrect(correct);

    if (correct) {
      sound.playCorrect();
      setMascotMood(streak + 1 >= 3 ? 'celebrating' : 'happy');

      confetti({
        particleCount: isTimeAttack ? 28 : 48,
        spread: 55,
        origin: { y: 0.72 },
        colors: ['#58CC02', '#1CB0F6', '#FFC800', '#FF9600', '#CE82FF'],
      });

      const happyQuotes = isTimeAttack
        ? ['Cepat banget! Benar!', 'Keren! Lanjut!', 'Kilat!', 'Tepat!']
        : ['Hebat! Jawabanmu benar!', 'Pintar sekali!', 'Tepat 100%!', 'Keren, lanjut ya!'];
      setMascotCustomSpeech(happyQuotes[Math.floor(Math.random() * happyQuotes.length)]);
    } else {
      sound.playEncouragingWrong();
      setMascotMood('encouraging');
      const encouragingQuotes = isTimeAttack
        ? ['Ayo lanjut, waktu jalan!', 'Fokus soal berikutnya!', 'Semangat!']
        : ['Tidak apa-apa, yuk lihat caranya!', 'Hampir tepat! Coba lihat penjelasannya.', 'Belajar dari salah itu hebat!'];
      setMascotCustomSpeech(encouragingQuotes[Math.floor(Math.random() * encouragingQuotes.length)]);
    }

    onAnswerSubmit(num, correct, timeSpent);

    if (correct) {
      // Auto-advance swiftly on correct answer so kids stay in a joyful flow
      const delayMs = isTimeAttack ? 420 : 650;
      if (!isTimeAttack || timeLeft > 0) {
        autoAdvanceRef.current = setTimeout(() => {
          onNextQuestionRef.current();
        }, delayMs);
      }
    } else if (isTimeAttack && timeLeft > 0) {
      // In Time Attack mode, keep a brief window to see the correction without stalling the 60s clock
      autoAdvanceRef.current = setTimeout(() => {
        onNextQuestionRef.current();
      }, 950);
    }
  };

  const handleNext = () => {
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    sound.playPop();
    onNextQuestionRef.current();
  };

  // Keyboard shortcuts: 1-4 / A-D to answer, Enter / Space to continue after wrong answer
  useEffect(() => {
    if (showScratchpad) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (!isAnswered) {
        const idxMap: Record<string, number> = { '1': 0, a: 0, '2': 1, b: 1, '3': 2, c: 2, '4': 3, d: 3 };
        if (key in idxMap && question.options[idxMap[key]] !== undefined) {
          e.preventDefault();
          handleSelectOption(question.options[idxMap[key]]);
        }
      } else if (!isCorrect && (key === 'enter' || key === ' ')) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const comboMultiplier = streak >= 5 ? 3 : streak >= 3 ? 2 : 1;
  const formattedSeconds = String(timeLeft % 60).padStart(2, '0');
  const formattedMinutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const progressPercent = isTimeAttack
    ? Math.max(0, Math.min(100, (timeLeft / 60) * 100))
    : Math.max(6, Math.min(100, Math.round(((currentIndex + (isAnswered ? 1 : 0)) / Math.max(1, totalQuestions)) * 100)));

  const isVisualFirst =
    question.contextualVisual?.kind === 'geometry' ||
    question.contextualVisual?.kind === 'measurement' ||
    question.contextualVisual?.kind === 'chart' ||
    question.contextualVisual?.kind === 'solid3d' ||
    question.contextualVisual?.kind === 'grid_map' ||
    question.contextualVisual?.kind === 'angle' ||
    question.contextualVisual?.kind === 'pattern';
  const hasContextualVisual = Boolean(question.contextualVisual);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-3.5 sm:gap-4">
      {/* Duolingo-Style Focus Top Bar */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {onExitQuiz && (
          <button
            type="button"
            onClick={() => {
              if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
              sound.playPop();
              onExitQuiz();
            }}
            className="w-11 h-11 rounded-2xl bg-white hover:bg-slate-100 border-2 border-slate-200 border-b-4 active:translate-y-0.5 active:border-b-2 flex items-center justify-center text-slate-500 hover:text-slate-800 shrink-0 cursor-pointer transition-all"
            title="Keluar Kuis"
            aria-label="Keluar Kuis"
          >
            <X className="w-5 h-5" strokeWidth={2.6} />
          </button>
        )}

        {/* Chunky Glossy Progress / Timer Bar */}
        <div className="flex-1 flex items-center gap-2.5">
          <div className="flex-1 h-4.5 bg-slate-200 rounded-full overflow-hidden p-0.5">
            <div
              className={`h-full rounded-full transition-all relative ${
                isTimeAttack
                  ? timeLeft <= 10
                    ? 'bg-rose-500 duration-1000 ease-linear animate-pulse'
                    : 'bg-[#FF9600] duration-1000 ease-linear'
                  : 'bg-[#58CC02] duration-500 ease-out'
              }`}
              style={{ width: `${progressPercent}%` }}
            >
              <div className="absolute inset-x-2 top-0.5 h-1 rounded-full bg-white/35" />
            </div>
          </div>

          <span className="font-fun text-xs sm:text-sm font-black text-slate-600 tabular-nums shrink-0 flex items-center gap-1">
            {isTimeAttack ? (
              <>
                <Timer className={`w-4 h-4 ${timeLeft <= 10 ? 'text-rose-500 animate-bounce' : 'text-orange-500'}`} />
                <span className={timeLeft <= 10 ? 'text-rose-600' : 'text-slate-700'}>
                  {formattedMinutes}:{formattedSeconds}
                </span>
              </>
            ) : (
              <span>
                {currentIndex + 1}/{totalQuestions}
              </span>
            )}
          </span>
        </div>

        {/* Compact Streak & Score */}
        <div className="flex items-center gap-1.5 shrink-0">
          {streak > 0 && (
            <div className="h-10 px-2.5 rounded-2xl bg-orange-50 border-2 border-orange-200 flex items-center gap-1">
              <Flame className={`w-4 h-4 text-orange-500 ${streak >= 3 ? 'animate-bounce' : ''}`} />
              <span className="font-fun text-xs sm:text-sm font-black text-orange-600 tabular-nums">
                {streak}
                {comboMultiplier > 1 ? `×` : ''}
              </span>
            </div>
          )}

          <div className="h-10 px-3 rounded-2xl bg-amber-50 border-2 border-amber-200 flex items-center gap-1.5">
            {isTimeAttack ? (
              <Zap className="w-4 h-4 fill-orange-500 text-orange-500" />
            ) : (
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            )}
            <span className="font-fun text-xs sm:text-sm font-black text-amber-900 tabular-nums">
              {score}
            </span>
          </div>
        </div>
      </div>

      {/* Main Single-Column Question Stage */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-slate-200 border-b-4 flex flex-col gap-3.5">
        {/* Inline Mascot Companion + Quick Tool Buttons */}
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              onClick={() => sound.playPop()}
              className="w-12 h-12 rounded-2xl bg-sky-50 border-2 border-sky-200 overflow-hidden flex items-center justify-center shrink-0 cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Maskot Sahabat"
            >
              <div className="scale-[0.46] origin-center pointer-events-none">
                <MascotCharacter
                  mascotId={mascotId}
                  mood={mascotMood}
                  size="sm"
                  showSpeech={false}
                  equippedAccessories={equippedAccessories}
                />
              </div>
            </div>

            <div className="px-3.5 py-2 rounded-2xl rounded-tl-sm bg-slate-50 border-2 border-slate-200 text-xs sm:text-sm font-bold text-slate-700 leading-snug">
              {mascotCustomSpeech ||
                (question.storyContext
                  ? question.storyContext
                  : isTimeAttack
                  ? 'Ayo jawab cepat sebelum waktunya habis!'
                  : 'Hitung pelan-pelan ya, kamu pasti bisa!')}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                const speakText = question.storyContext
                  ? `${question.storyContext} ${question.text.replace('?', 'berapa')}`
                  : `Berapa hasil dari ${question.text}?`;
                sound.speakIndonesian(speakText);
              }}
              className="w-10 h-10 rounded-xl bg-sky-50 hover:bg-sky-100 border-2 border-sky-200 text-[#1CB0F6] flex items-center justify-center cursor-pointer active:scale-95 transition-all"
              title="Dengarkan Soal"
              aria-label="Dengarkan Soal"
            >
              <Volume2 className="w-4.5 h-4.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setShowScratchpad(true);
              }}
              className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-slate-100 border-2 border-slate-200 text-slate-600 flex items-center justify-center cursor-pointer active:scale-95 transition-all"
              title="Papan Coretan"
              aria-label="Papan Coretan"
            >
              <Edit3 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setShowHint(!showHint);
                if (!showHint) setMascotMood('thinking');
              }}
              className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center cursor-pointer active:scale-95 transition-all ${
                showHint
                  ? 'bg-amber-100 border-amber-400 text-amber-700'
                  : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-600'
              }`}
              title="Petunjuk"
              aria-label="Petunjuk"
            >
              <Lightbulb className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Visual First for Geometry & Measurement */}
        {isVisualFirst && question.contextualVisual && (
          <ContextualMathVisual visual={question.contextualVisual} />
        )}

        {/* Crisp Main Question Prompt */}
        <div
          className={`rounded-2xl px-4 flex flex-col items-center justify-center text-center ${
            hasContextualVisual
              ? 'py-3 bg-slate-50/80 border-2 border-slate-100'
              : 'py-7 sm:py-9 bg-sky-50/50 border-2 border-sky-100'
          }`}
        >
          <span
            className={`font-fun font-black text-slate-900 tabular-nums select-none ${
              question.text.length > 55
                ? 'text-base sm:text-xl tracking-normal leading-relaxed'
                : isVisualFirst || question.text.length > 16
                ? 'text-xl sm:text-3xl tracking-normal leading-snug'
                : 'text-4xl sm:text-6xl tracking-wide'
            }`}
          >
            {question.text}
          </span>

          {isAdaptiveMode && adaptiveChange && (
            <span
              className={`mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                adaptiveChange === 'down'
                  ? 'bg-sky-100 text-sky-700'
                  : adaptiveTier === 3
                  ? 'bg-violet-100 text-violet-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              <TrendingUp className="w-3 h-3" />
              <span>
                {adaptiveTier === 3
                  ? 'Level Mahir (+5 Poin)'
                  : adaptiveChange === 'down'
                  ? 'Mode Ramah'
                  : 'Level Naik!'}
              </span>
            </span>
          )}
        </div>

        {/* Contextual Visuals (Rupiah, Fraction, Clock) */}
        {question.contextualVisual && !isVisualFirst && (
          <ContextualMathVisual visual={question.contextualVisual} />
        )}

        {/* Visual Counter for early grades */}
        {question.visualCounterType && showVisualAid && (
          <VisualCounter
            num1={question.num1}
            num2={question.num2}
            operator={question.operator}
            type={question.visualCounterType}
          />
        )}

        {/* Hint Banner */}
        {showHint && (
          <div className="p-3.5 bg-amber-50 border-2 border-amber-200 rounded-2xl flex items-start gap-2.5 animate-star-pop">
            <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-950 font-semibold leading-snug">
              {question.hint}
            </p>
          </div>
        )}

        {/* 4 Chunky Duolingo-Style 3D Answer Tiles */}
        <div className="grid grid-cols-2 gap-3">
          {question.options.map((option, idx) => {
            const isSelected = selectedAnswer === option;
            const isAnswerOptionCorrect = option === question.answer;
            const optionLetters = ['A', 'B', 'C', 'D'];
            const displayLabel = question.optionLabels?.[option] ?? String(option);

            let buttonStyle =
              'bg-white hover:bg-sky-50 border-slate-200 border-b-slate-300 hover:border-sky-300 hover:border-b-sky-400 text-slate-800';

            if (isAnswered) {
              if (isAnswerOptionCorrect) {
                buttonStyle = 'bg-[#58CC02] border-[#46A302] border-b-[#3B8A02] text-white';
              } else if (isSelected) {
                buttonStyle = 'bg-[#FF4B4B] border-[#E03535] border-b-[#C42727] text-white';
              } else {
                buttonStyle = 'bg-slate-50 border-slate-200 border-b-slate-200 text-slate-400 opacity-55';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(option)}
                className={`relative min-h-[64px] sm:min-h-[76px] py-3.5 pl-9 pr-3 rounded-2xl font-fun ${
                  question.optionLabels
                    ? displayLabel.length > 24
                      ? 'text-xs sm:text-sm leading-snug'
                      : displayLabel.length > 10
                      ? 'text-base sm:text-xl leading-tight'
                      : 'text-lg sm:text-2xl'
                    : 'text-2xl sm:text-3xl'
                } font-black border-2 border-b-4 transition-all active:translate-y-0.5 active:border-b-2 flex items-center justify-center gap-2 cursor-pointer touch-manipulation ${buttonStyle}`}
              >
                <span
                  className={`absolute top-2 left-2.5 w-5 h-5 rounded-lg text-[10px] font-black flex items-center justify-center select-none ${
                    isAnswered && (isAnswerOptionCorrect || isSelected)
                      ? 'bg-white/25 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {optionLetters[idx]}
                </span>
                <span className="tabular-nums text-center">{displayLabel}</span>
                {isAnswered && isAnswerOptionCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-white shrink-0 animate-star-pop" />
                )}
                {isAnswered && isSelected && !isAnswerOptionCorrect && (
                  <XCircle className="w-5 h-5 text-white shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Show Explanation & Continue Banner ONLY when answer is wrong */}
        {isAnswered && !isCorrect && (
          <div className="p-4 rounded-2xl border-2 animate-star-pop flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-rose-50 border-rose-200 text-rose-950">
            <div className="flex items-start gap-2.5">
              <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-fun text-sm sm:text-base font-black leading-tight">
                  Belum Tepat — Yuk Lihat Pembahasannya:
                </p>
                <p className="text-xs sm:text-sm mt-0.5 opacity-95 leading-snug font-semibold">
                  {question.explanation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="w-full sm:w-auto min-h-[48px] shrink-0 flex items-center justify-center gap-2 px-6 py-2.5 text-white font-fun font-black text-sm sm:text-base rounded-2xl border-b-4 active:border-b-0 active:translate-y-1 transition-all cursor-pointer bg-[#1CB0F6] hover:bg-[#149EE0] border-[#0284C7]"
            >
              <span>{isLastQuestion ? 'LIHAT HASIL' : 'LANJUT'}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={3} />
            </button>
          </div>
        )}
      </div>

      {/* Scratchpad Modal */}
      <Scratchpad isOpen={showScratchpad} onClose={() => setShowScratchpad(false)} />
    </div>
  );
};
