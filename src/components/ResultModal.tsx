import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Star,
  Trophy,
  RotateCcw,
  Home,
  Award,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  XCircle,
  Zap,
  Map,
  Gift,
  Sparkles,
  CloudUpload,
  AlertCircle,
} from 'lucide-react';
import { QuizResult, MascotId, DailyQuestProgress } from '../types/game';
import { sound } from '../utils/sound';
import { MascotCharacter } from './MascotCharacter';
import { DAILY_QUEST_TARGET_CORRECT, DAILY_QUEST_TARGET_QUIZZES } from '../utils/storage';

interface ResultModalProps {
  result: QuizResult;
  mascotId: MascotId;
  onPlayAgain: () => void;
  onRetryWrongQuestions?: () => void;
  onGoHome: () => void;
  onGoAdventureMap?: () => void;
  dailyQuest?: DailyQuestProgress;
  onClaimDailyQuest?: () => void;
  equippedAccessories?: {
    hat?: string;
    glasses?: string;
    necklace?: string;
  };
  adventureStageId?: string | null;
  assignmentTitle?: string;
  assignmentSubmitState?: 'idle' | 'submitting' | 'submitted' | 'error';
  onRetrySubmitAssignment?: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  result,
  mascotId,
  onPlayAgain,
  onRetryWrongQuestions,
  onGoHome,
  onGoAdventureMap,
  dailyQuest,
  onClaimDailyQuest,
  equippedAccessories,
  adventureStageId,
  assignmentTitle,
  assignmentSubmitState = 'idle',
  onRetrySubmitAssignment,
}) => {
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (adventureStageId) {
      sound.playLevelUp();
    } else {
      sound.playTriumph();
    }

    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#58CC02', '#1CB0F6', '#FFC800', '#FF9600'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#58CC02', '#1CB0F6', '#FFC800', '#FF9600'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, [adventureStageId]);

  const accuracy = Math.round((result.correctCount / result.totalQuestions) * 100);
  const wrongCount = result.history.filter((h) => !h.isCorrect).length;
  const canClaimQuest =
    dailyQuest &&
    !dailyQuest.claimed &&
    dailyQuest.quizzesCompleted >= DAILY_QUEST_TARGET_QUIZZES &&
    dailyQuest.correctAnswers >= DAILY_QUEST_TARGET_CORRECT;

  return (
    <div className="w-full max-w-2xl mx-auto my-2 sm:my-4 animate-star-pop">
      <div className="bg-white rounded-3xl border-2 border-slate-200 border-b-4 p-5 sm:p-7 flex flex-col items-center">
        {/* Clean Celebration Header */}
        <div className="text-center mb-3">
          {result.isTimeAttack ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-100 text-orange-700 border-2 border-orange-200 rounded-full text-xs font-fun font-black mb-2">
              <Zap className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
              <span>Kilat 60 Detik · Poin 2x</span>
            </span>
          ) : (
            <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 border-2 border-emerald-200 rounded-full text-xs font-fun font-black mb-2">
              Kuis Selesai!
            </span>
          )}
          <h2 className="font-fun text-2xl sm:text-3xl font-black text-slate-800">
            {accuracy >= 80
              ? 'Hebat Sekali, Juara!'
              : accuracy >= 50
              ? 'Bagus! Terus Berlatih ya!'
              : 'Keren Sudah Mencoba!'}
          </h2>
        </div>

        {/* Teacher Assignment Submission Status */}
        {assignmentTitle && (
          <div
            className={`w-full mb-3 px-4 py-3 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
              assignmentSubmitState === 'submitted'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : assignmentSubmitState === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-900'
                : 'bg-sky-50 border-sky-200 text-sky-900'
            }`}
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm font-fun font-black">
              {assignmentSubmitState === 'submitted' ? (
                <CheckCircle className="w-5 h-5 text-[#58CC02] shrink-0" />
              ) : assignmentSubmitState === 'error' ? (
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
              ) : (
                <CloudUpload className="w-5 h-5 text-[#1CB0F6] animate-pulse shrink-0" />
              )}
              <span>
                {assignmentSubmitState === 'submitted'
                  ? `Nilai "${assignmentTitle}" berhasil dikirim ke Dashboard Guru!`
                  : assignmentSubmitState === 'error'
                  ? `Gagal mengirim nilai "${assignmentTitle}". Coba kirim ulang.`
                  : `Mengirim nilai "${assignmentTitle}" ke Dashboard Guru...`}
              </span>
            </div>
            {assignmentSubmitState === 'error' && onRetrySubmitAssignment && (
              <button
                type="button"
                onClick={onRetrySubmitAssignment}
                className="px-3.5 py-1.5 bg-rose-500 hover:bg-rose-600 text-white font-fun font-black text-xs rounded-xl cursor-pointer shrink-0"
              >
                Kirim Ulang
              </button>
            )}
          </div>
        )}

        {/* Adventure Unlock Strip */}
        {adventureStageId && (
          <div className="w-full mb-3 px-4 py-2.5 bg-emerald-50 border-2 border-emerald-200 rounded-2xl flex items-center justify-center gap-2 text-emerald-900">
            <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
            <span className="font-fun text-xs sm:text-sm font-black">
              Pos Peta Ditaklukkan! +{result.stars} Bintang Baru
            </span>
          </div>
        )}

        {/* Mascot + 3 Crisp Stars */}
        <div className="my-1">
          <MascotCharacter
            mascotId={mascotId}
            mood={accuracy >= 70 ? 'celebrating' : 'happy'}
            size="sm"
            showSpeech={false}
            equippedAccessories={equippedAccessories}
          />
        </div>

        <div className="flex items-center gap-2.5 my-2">
          {[1, 2, 3].map((starNum) => {
            const isEarned = starNum <= result.stars;
            return (
              <Star
                key={starNum}
                className={`w-10 h-10 sm:w-12 sm:h-12 transition-transform ${
                  isEarned
                    ? 'scale-110 text-amber-400 fill-amber-400'
                    : 'text-slate-200 fill-slate-200'
                }`}
              />
            );
          })}
        </div>

        {/* 3 Clean Core Metric Cards */}
        <div className="w-full grid grid-cols-3 gap-2.5 sm:gap-3 my-3">
          <div className="p-3 bg-amber-50 border-2 border-amber-200 rounded-2xl text-center">
            <p className="text-[11px] text-amber-700 font-bold">Skor</p>
            <p className="font-fun text-xl sm:text-2xl font-black text-amber-900 tabular-nums mt-0.5">
              {result.score}
            </p>
          </div>

          <div className="p-3 bg-emerald-50 border-2 border-emerald-200 rounded-2xl text-center">
            <p className="text-[11px] text-emerald-700 font-bold">Benar</p>
            <p className="font-fun text-xl sm:text-2xl font-black text-emerald-900 tabular-nums mt-0.5">
              {result.correctCount}
              {!result.isTimeAttack && (
                <span className="text-sm font-bold text-emerald-600">/{result.totalQuestions}</span>
              )}
            </p>
          </div>

          <div className="p-3 bg-sky-50 border-2 border-sky-200 rounded-2xl text-center">
            <p className="text-[11px] text-sky-700 font-bold">
              {result.isTimeAttack ? 'Kombo' : 'Akurasi'}
            </p>
            <p className="font-fun text-xl sm:text-2xl font-black text-sky-900 tabular-nums mt-0.5">
              {result.isTimeAttack ? `${result.maxStreak}×` : `${accuracy}%`}
            </p>
          </div>
        </div>

        {/* Claimable Daily Quest Banner (shown only when ready to claim) */}
        {canClaimQuest && onClaimDailyQuest && (
          <div className="w-full my-2 p-3.5 bg-amber-50 border-2 border-amber-300 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-amber-600 shrink-0" />
              <span className="font-fun text-xs sm:text-sm font-black text-amber-950">
                Misi Harian Tercapai! Klaim bonus bintangmu:
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                sound.playTriumph();
                confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
                onClaimDailyQuest();
              }}
              className="w-full sm:w-auto px-4 py-2 bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-xs rounded-xl cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>KLAIM +{dailyQuest.rewardStars || 10} ⭐</span>
            </button>
          </div>
        )}

        {/* Newly Unlocked Badges */}
        {result.newlyUnlockedBadges && result.newlyUnlockedBadges.length > 0 && (
          <div className="w-full my-2 p-3.5 bg-amber-50/80 border-2 border-amber-200 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-4 h-4 text-amber-600" />
              <h4 className="font-fun text-xs sm:text-sm font-black text-amber-900">
                Lencana Baru Terbuka!
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.newlyUnlockedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-xl border-2 border-amber-200"
                >
                  <Award className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold text-slate-800">{badge.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Question Review Accordion */}
        <div className="w-full my-2">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setShowHistory(!showHistory);
            }}
            className="w-full min-h-[44px] flex items-center justify-between px-4 py-2.5 bg-slate-50 hover:bg-slate-100 border-2 border-slate-200 rounded-2xl text-xs sm:text-sm font-fun font-bold text-slate-700 transition-colors cursor-pointer"
          >
            <span>Lihat Pembahasan ({result.history.length} Soal)</span>
            {showHistory ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showHistory && (
            <div className="mt-2 space-y-2 max-h-60 overflow-y-auto pr-1">
              {result.history.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border-2 text-xs flex flex-col gap-1 ${
                    item.isCorrect
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50/70 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-bold">
                    <span className="flex items-center gap-1.5 min-w-0">
                      {item.isCorrect ? (
                        <CheckCircle className="w-4 h-4 text-[#58CC02] shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      )}
                      <span className="truncate">
                        {idx + 1}. {item.question.text}
                      </span>
                    </span>
                    <span className="shrink-0 font-fun font-black">
                      {item.question.optionLabels?.[item.userAnswer] ?? item.userAnswer}
                      {!item.isCorrect && (
                        <span className="text-emerald-700 ml-1">
                          (Benar: {item.question.optionLabels?.[item.question.answer] ?? item.question.answer})
                        </span>
                      )}
                    </span>
                  </div>
                  <p className="text-[11px] opacity-85 pl-5">{item.question.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Clean Chunky 3D Action Controls */}
        <div className="w-full mt-3 pt-3 border-t-2 border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {wrongCount > 0 && onRetryWrongQuestions && !assignmentTitle && (
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                onRetryWrongQuestions();
              }}
              className="flex-1 min-h-[50px] flex items-center justify-center gap-2 py-3 px-4 bg-[#FF9600] hover:bg-[#EB8A00] border-b-4 border-[#CC7700] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-sm rounded-2xl transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" strokeWidth={2.6} />
              <span>ULANGI {wrongCount} SALAH</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onPlayAgain();
            }}
            className="flex-1 min-h-[50px] flex items-center justify-center gap-2 py-3 px-5 bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-sm sm:text-base rounded-2xl transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={2.6} />
            <span>MAIN LAGI</span>
          </button>

          {adventureStageId && onGoAdventureMap && (
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                onGoAdventureMap();
              }}
              className="flex-1 min-h-[50px] flex items-center justify-center gap-2 py-3 px-5 bg-[#1CB0F6] hover:bg-[#149EE0] border-b-4 border-[#0284C7] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-sm sm:text-base rounded-2xl transition-all cursor-pointer"
            >
              <Map className="w-4 h-4" strokeWidth={2.6} />
              <span>BUKA PETA</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onGoHome();
            }}
            className="flex-1 min-h-[50px] flex items-center justify-center gap-2 py-3 px-5 bg-white hover:bg-slate-50 text-slate-700 font-fun font-black text-sm sm:text-base rounded-2xl border-2 border-slate-200 border-b-4 border-b-slate-300 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
          >
            <Home className="w-4 h-4 text-slate-500" />
            <span>MENU</span>
          </button>
        </div>
      </div>
    </div>
  );
};
