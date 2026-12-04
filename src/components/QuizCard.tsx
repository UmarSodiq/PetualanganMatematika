import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Lightbulb, Edit3, ArrowRight, CheckCircle2, XCircle, Flame, Star, Sparkles, Timer, Zap, Volume2, BookOpen, TrendingUp } from 'lucide-react';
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
  const timeUpTriggeredRef = useRef(false);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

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

      // Trigger colorful celebratory confetti
      confetti({
        particleCount: isTimeAttack ? 30 : 50,
        spread: 55,
        origin: { y: 0.7 },
        colors: ['#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6'],
      });

      const happyQuotes = isTimeAttack
        ? ['Cepat sekali! Benar!', 'Luar biasa cepat!', 'Hebat! Lanjut!', 'Kecepatan kilat!']
        : ['Hebat sekali! Tepat 100%!', 'Wah jawabanmu benar!', 'Kamu pintar sekali berhitung!', 'Bagus! Ayo pertahankan!'];
      setMascotCustomSpeech(happyQuotes[Math.floor(Math.random() * happyQuotes.length)]);
    } else {
      sound.playEncouragingWrong();
      setMascotMood('encouraging');
      const encouragingQuotes = isTimeAttack
        ? ['Ayo lanjut, masih ada waktu!', 'Fokus soal berikutnya!', 'Tetap semangat!']
        : ['Tidak apa-apa, yuk simak penjelasannya ya!', 'Sedikit lagi tepat! Coba ingat langkahnya.', 'Belajar dari kesalahan itu sangat hebat!'];
      setMascotCustomSpeech(encouragingQuotes[Math.floor(Math.random() * encouragingQuotes.length)]);
    }

    onAnswerSubmit(num, correct, timeSpent);

    // In Time Attack mode, auto-advance swiftly so player maintains high adrenaline rhythm
    if (isTimeAttack && timeLeft > 0) {
      autoAdvanceRef.current = setTimeout(() => {
        onNextQuestion();
      }, correct ? 400 : 700);
    }
  };

  const handleNext = () => {
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    sound.playPop();
    onNextQuestion();
  };

  // Streak multiplier display
  const comboMultiplier = streak >= 5 ? 3 : streak >= 3 ? 2 : 1;

  // Format time mm:ss
  const formattedMinutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const formattedSeconds = String(timeLeft % 60).padStart(2, '0');
  const timerPercentage = Math.max(0, Math.min(100, (timeLeft / 60) * 100));

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Time Attack Countdown Banner (Displayed when in Time Attack mode) */}
      {isTimeAttack && (
        <div className="mb-3 p-3 bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 rounded-2xl shadow-md text-white border-2 border-orange-400 animate-star-pop">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-xl bg-white/20 backdrop-blur-xs ${timeLeft <= 10 ? 'animate-bounce text-yellow-200' : ''}`}>
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-orange-100">
                  Mode Time Attack 60 Detik
                </p>
                <div className="flex items-baseline gap-1.5">
                  <span className={`font-fun text-2xl font-black tabular-nums tracking-wider ${timeLeft <= 10 ? 'text-yellow-200 scale-105' : 'text-white'}`}>
                    {formattedMinutes}:{formattedSeconds}
                  </span>
                  <span className="text-[11px] text-orange-100 font-semibold">tersisa</span>
                </div>
              </div>
            </div>

            {/* 2X Poin Ganda Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-yellow-400 text-yellow-950 rounded-full font-black text-xs shadow-xs animate-pulse">
              <Zap className="w-4 h-4 fill-yellow-950" />
              <span>POIN 2X LIPAT!</span>
            </div>
          </div>

          {/* Animated Countdown Progress Bar */}
          <div className="w-full h-3 bg-black/25 rounded-full overflow-hidden p-0.5 border border-white/20">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-linear ${
                timeLeft <= 10
                  ? 'bg-gradient-to-r from-yellow-300 to-rose-400 animate-pulse'
                  : timeLeft <= 30
                  ? 'bg-gradient-to-r from-yellow-300 to-orange-300'
                  : 'bg-gradient-to-r from-emerald-300 via-yellow-300 to-amber-300'
              }`}
              style={{ width: `${timerPercentage}%` }}
            />
          </div>
        </div>
      )}

      {/* Top HUD Bar */}
      <div className="flex items-center justify-between gap-2 mb-3 md:mb-4 p-3 md:p-4 bg-white rounded-2xl border border-slate-200/90 shadow-xs">
        {/* Progress indicator */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200/80 text-indigo-700 font-black text-xs md:text-sm">
            {currentIndex + 1}
          </div>
          <div>
            <p className="text-[10px] md:text-xs text-slate-400 font-semibold leading-none mb-0.5">
              {isTimeAttack ? 'Dijawab' : 'Soal'}
            </p>
            <p className="text-xs md:text-sm font-bold text-slate-800 leading-none">
              {currentIndex + 1} {!isTimeAttack && <span className="text-slate-400 font-normal">/ {totalQuestions}</span>}
            </p>
          </div>
        </div>

        {/* Streak Meter */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50/80 border border-orange-200 rounded-xl">
          <Flame className={`w-4 h-4 md:w-5 md:h-5 ${streak >= 3 ? 'text-orange-500 animate-bounce' : 'text-slate-400'}`} />
          <div>
            <p className="text-[9px] md:text-[10px] text-slate-500 font-bold uppercase tracking-wider leading-none">Kombo</p>
            <p className="text-xs font-black text-orange-600 leading-none mt-0.5">
              {streak}x {comboMultiplier > 1 && <span className="text-rose-600 font-black">({comboMultiplier}x)</span>}
            </p>
          </div>
        </div>

        {/* Score & Double Points */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50/80 border border-amber-200 rounded-xl">
          {isTimeAttack ? (
            <Zap className="w-4 h-4 md:w-5 md:h-5 fill-orange-500 text-orange-600" />
          ) : (
            <Star className="w-4 h-4 md:w-5 md:h-5 fill-yellow-400 text-yellow-500" />
          )}
          <span className="font-extrabold text-xs md:text-base text-amber-950 tabular-nums">
            {score}
          </span>
          <span className="text-[10px] md:text-[11px] text-amber-800 font-medium hidden sm:inline">
            {isTimeAttack ? 'poin (2x)' : 'poin'}
          </span>
        </div>
      </div>

      {/* Mobile Mascot Horizontal Banner (Compact zero-overflow companion bar) */}
      <div className="lg:hidden mb-2.5 px-3 py-2 bg-white rounded-2xl border border-slate-200/90 shadow-2xs flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            onClick={() => sound.playPop()}
            className="w-10 h-10 rounded-xl bg-indigo-50/70 border border-indigo-100 overflow-hidden flex items-center justify-center shrink-0 cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Maskot Sahabat"
          >
            <div className="scale-[0.42] origin-center pointer-events-none">
              <MascotCharacter
                mascotId={mascotId}
                mood={mascotMood}
                size="sm"
                showSpeech={false}
                equippedAccessories={equippedAccessories}
              />
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-700 line-clamp-1 leading-snug">
              {mascotCustomSpeech || (isTimeAttack ? 'Ayo cepat sebelum 60 detik habis!' : 'Hitung dengan teliti ya sahabat!')}
            </p>
          </div>
        </div>

        {/* Quick Tools on Mobile */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setShowScratchpad(true);
            }}
            className="min-h-[40px] px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 active:bg-slate-200 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
            title="Buka Papan Coretan"
            aria-label="Buka Papan Coretan"
          >
            <Edit3 className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Coretan</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setShowHint(!showHint);
              if (!showHint) setMascotMood('thinking');
            }}
            className={`min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors border ${
              showHint
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-slate-50 hover:bg-slate-100 active:bg-slate-200 text-slate-700 border-slate-200'
            }`}
            title="Bantuan Petunjuk"
            aria-label="Bantuan Petunjuk"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">Petunjuk</span>
          </button>
        </div>
      </div>

      {/* Main Play Area Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        {/* Left Column: Mascot Companion (Desktop View) */}
        <div className="hidden lg:flex lg:col-span-4 flex-col items-center justify-center">
          <div className="w-full bg-white p-5 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col items-center">
            <MascotCharacter
              mascotId={mascotId}
              mood={mascotMood}
              speechText={mascotCustomSpeech}
              size="md"
              showSpeech={true}
              equippedAccessories={equippedAccessories}
            />

            {/* Quick Action Tools under Mascot */}
            <div className="w-full mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setShowScratchpad(true);
                }}
                className="flex items-center gap-1.5 px-3 py-2 min-h-[44px] bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold transition-colors"
                title="Buka Papan Coret-Coret untuk berhitung manual"
              >
                <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                <span>Papan Coretan</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setShowHint(!showHint);
                  if (!showHint) setMascotMood('thinking');
                }}
                className={`flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl text-xs font-semibold transition-colors border ${
                  showHint
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                <span>{showHint ? 'Tutup Bantuan' : 'Petunjuk'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Question & Answers */}
        <div className="w-full lg:col-span-8 flex flex-col gap-3 md:gap-4">
          <div className="relative bg-white rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200/90 shadow-sm flex flex-col">
            {/* Story Context (if any) */}
            {question.storyContext && (
              <div className="mb-3.5 p-3.5 bg-indigo-50/70 border border-indigo-100 rounded-2xl flex items-start gap-2.5">
                <BookOpen className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <p className="text-xs md:text-sm text-indigo-950 leading-relaxed font-medium">
                  {question.storyContext}
                </p>
              </div>
            )}

            {/* Big Math Expression Display & Audio Read-Aloud */}
            <div className="relative my-2 md:my-3 py-5 md:py-8 px-4 bg-gradient-to-b from-slate-50 to-indigo-50/20 border border-slate-200/80 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center shadow-2xs">
              <span
                className={`font-fun font-black text-slate-900 tracking-wider tabular-nums text-center select-none ${
                  question.text.length > 16
                    ? 'text-2xl sm:text-3xl md:text-4xl'
                    : 'text-4xl sm:text-5xl md:text-6xl'
                }`}
              >
                {question.text}
              </span>

              {/* Speak Question Button with min-h-[44px] */}
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  const speakText = question.storyContext
                    ? `${question.storyContext} ${question.text.replace('?', 'berapa')}`
                    : `Berapa hasil dari ${question.text}?`;
                  sound.speakIndonesian(speakText);
                }}
                className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 rounded-full text-xs sm:text-sm font-bold shadow-2xs active:scale-95 transition-all min-h-[44px] touch-manipulation cursor-pointer"
                title="Dengarkan soal dibacakan"
              >
                <Volume2 className="w-4.5 h-4.5 text-indigo-600 shrink-0" />
                <span>Dengarkan Soal</span>
              </button>
            </div>

            {/* Contextual SD Math Visuals (Rupiah Bank Indonesia Specimen, Fractions, Analog Clock) */}
            {question.contextualVisual && (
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

            {/* Step-by-Step Hint Banner */}
            {showHint && (
              <div className="my-2 md:my-3 p-3 md:p-3.5 bg-amber-50/90 border border-amber-200 rounded-2xl flex items-start gap-2.5 animate-star-pop">
                <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-amber-900 mb-0.5">Petunjuk Ramah:</p>
                  <p className="text-xs md:text-sm text-amber-800 font-medium leading-snug">
                    {question.hint}
                  </p>
                </div>
              </div>
            )}

            {/* Multiple Choice Answers Grid */}
            <div className="mt-3 md:mt-4">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Pilih Jawabanmu:
                </p>
                <div className="flex items-center gap-2">
                  {isAdaptiveMode && (adaptiveTier === 3 || adaptiveChange) && (
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                        adaptiveTier === 3
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      <TrendingUp className="w-3 h-3" />
                      <span>
                        {adaptiveTier === 3
                          ? 'Tantangan Mahir (+5 Poin)'
                          : adaptiveChange === 'down'
                          ? 'Mode Ramah Aktif'
                          : 'Level Naik!'}
                      </span>
                    </span>
                  )}
                  {isTimeAttack && (
                    <span className="text-[11px] font-bold text-orange-600 animate-pulse flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-orange-500" />
                      <span>Poin 2x Lipat!</span>
                    </span>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {question.options.map((option, idx) => {
                  const isSelected = selectedAnswer === option;
                  const isAnswerOptionCorrect = option === question.answer;
                  const optionLetters = ['A', 'B', 'C', 'D'];

                  let buttonStyle = 'bg-slate-50 hover:bg-indigo-50/50 hover:border-indigo-300 text-slate-800 border-slate-200/90 shadow-2xs';

                  if (isAnswered) {
                    if (isAnswerOptionCorrect) {
                      buttonStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-md ring-2 ring-emerald-300';
                    } else if (isSelected) {
                      buttonStyle = 'bg-rose-500 border-rose-600 text-white';
                    } else {
                      buttonStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(option)}
                      className={`relative min-h-[60px] sm:min-h-[72px] py-3.5 px-4 rounded-2xl font-fun ${
                        question.optionLabels ? 'text-lg sm:text-2xl' : 'text-2xl sm:text-3xl'
                      } font-black border-2 border-b-4 transition-all duration-150 transform active:translate-y-1 active:border-b-2 flex items-center justify-center gap-2 touch-manipulation ${buttonStyle}`}
                    >
                      <span className="absolute top-2 left-2.5 text-[10px] font-bold opacity-40 select-none">
                        {optionLetters[idx]}
                      </span>
                      <span className="tabular-nums">
                        {question.optionLabels?.[option] ?? option}
                      </span>
                      {isAnswered && isAnswerOptionCorrect && (
                        <CheckCircle2 className="w-6 h-6 text-white inline-block animate-star-pop ml-1" />
                      )}
                      {isAnswered && isSelected && !isAnswerOptionCorrect && (
                        <XCircle className="w-6 h-6 text-white inline-block ml-1" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Answer Feedback & Explanation Box */}
            {isAnswered && (
              <div
                className={`mt-5 p-4 rounded-2xl border animate-star-pop ${
                  isCorrect
                    ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50/90 border-rose-200 text-rose-950'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {isCorrect ? (
                      <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-bold">
                        {isCorrect ? 'Luar Biasa, Jawabanmu Benar!' : 'Belum Tepat, Tapi Kamu Hebat Sudah Mencoba!'}
                      </p>
                      <p className="text-xs mt-0.5 opacity-90 leading-relaxed font-medium">
                        {question.explanation}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full sm:w-auto min-h-[46px] shrink-0 flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-fun font-bold text-sm md:text-base rounded-xl transition-all shadow-xs active:scale-98"
                  >
                    <span>{isLastQuestion ? 'Lihat Hasil Kuis' : 'Soal Berikutnya'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Scratchpad Modal */}
      <Scratchpad isOpen={showScratchpad} onClose={() => setShowScratchpad(false)} />
    </div>
  );
};
