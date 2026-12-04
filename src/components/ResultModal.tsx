import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Star, Trophy, RotateCcw, Home, Award, ChevronDown, ChevronUp, CheckCircle, XCircle, Zap, Map, Target, Gift, Sparkles } from 'lucide-react';
import { QuizResult, MascotId, DailyQuestProgress } from '../types/game';
import { sound } from '../utils/sound';
import { MascotCharacter } from './MascotCharacter';
import { DAILY_QUEST_TARGET_CORRECT, DAILY_QUEST_TARGET_QUIZZES } from '../utils/storage';

interface ResultModalProps {
  result: QuizResult;
  mascotId: MascotId;
  onPlayAgain: () => void;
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
}

export const ResultModal: React.FC<ResultModalProps> = ({
  result,
  mascotId,
  onPlayAgain,
  onGoHome,
  onGoAdventureMap,
  dailyQuest,
  onClaimDailyQuest,
  equippedAccessories,
  adventureStageId,
}) => {
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    // Sound & celebratory confetti burst
    if (adventureStageId) {
      sound.playLevelUp();
    } else {
      sound.playTriumph();
    }

    const end = Date.now() + (adventureStageId ? 2.8 * 1000 : 2 * 1000);
    const colors = ['#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6'];

    (function frame() {
      confetti({
        particleCount: adventureStageId ? 6 : 4,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: adventureStageId ? 6 : 4,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, [adventureStageId]);

  const accuracy = Math.round((result.correctCount / result.totalQuestions) * 100);

  return (
    <div className="w-full max-w-3xl mx-auto my-2 sm:my-4 animate-star-pop">
      <div className="bg-white rounded-3xl border border-amber-200/90 shadow-lg overflow-hidden p-4 sm:p-6 md:p-8 flex flex-col items-center">
        {/* Title Header */}
        <div className="text-center mb-2 sm:mb-4">
          {result.isTimeAttack ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full text-xs font-black mb-1.5 shadow-xs animate-bounce-gentle">
              <Zap className="w-3.5 h-3.5 fill-white" />
              <span>TIME ATTACK 60 DETIK · POIN 2X LIPAT!</span>
            </div>
          ) : (
            <p className="text-[10px] sm:text-xs uppercase tracking-widest font-black text-amber-600 mb-1">
              Kuis Selesai!
            </p>
          )}
          <h2 className="font-fun text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-800">
            {accuracy >= 80 ? 'Luar Biasa, Kamu Juara!' : accuracy >= 50 ? 'Bagus Sekali, Sahabat Hebat!' : 'Semangat Terus Belajarnya!'}
          </h2>

          {adventureStageId && (
            <div className="mt-3 p-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white rounded-2xl shadow-md border border-emerald-400 flex items-center justify-center gap-2.5 animate-star-pop">
              <Trophy className="w-5 h-5 text-amber-300 fill-amber-300 shrink-0" />
              <div className="text-left sm:text-center">
                <p className="text-[11px] font-black uppercase tracking-wider text-amber-200">
                  LEVEL UP · POS PETUALANGAN DITAKLUKKAN!
                </p>
                <p className="text-xs sm:text-sm font-bold text-white">
                  Hebat! Kamu memperoleh +{result.stars} Bintang Baru & Membuka Pos di Peta!
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Mascot Mascot Cheering */}
        <div className="my-1 sm:my-2">
          <MascotCharacter
            mascotId={mascotId}
            mood={accuracy >= 70 ? 'celebrating' : 'happy'}
            speechText={
              accuracy === 100
                ? 'Sempurna! Nilaimu 100% tanpa salah!'
                : accuracy >= 70
                ? 'Wah aku sangat bangga padamu!'
                : 'Hebat, kamu sudah berusaha sebaik mungkin!'
            }
            size="sm"
            equippedAccessories={equippedAccessories}
          />
        </div>

        {/* Stars Rating Display */}
        <div className="flex items-center gap-2 sm:gap-3 my-2 sm:my-4">
          {[1, 2, 3].map((starNum) => {
            const isEarned = starNum <= result.stars;
            return (
              <div
                key={starNum}
                className={`transition-all duration-300 transform ${
                  isEarned
                    ? 'scale-110 text-yellow-400 fill-yellow-400 drop-shadow-md animate-bounce-gentle'
                    : 'text-slate-200 fill-slate-200'
                }`}
                style={{ animationDelay: `${starNum * 0.15}s` }}
              >
                <Star className="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14" />
              </div>
            );
          })}
        </div>

        {/* Score & Metrics Bento */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 my-3">
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-center">
            <p className="text-[11px] sm:text-xs text-amber-700 font-semibold mb-0.5">
              {result.isTimeAttack ? 'Total Poin (2x)' : 'Total Skor'}
            </p>
            <p className="font-fun text-xl sm:text-2xl font-black text-amber-900 tabular-nums">
              {result.score}
            </p>
          </div>

          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-center">
            <p className="text-[11px] sm:text-xs text-emerald-700 font-semibold mb-0.5">
              {result.isTimeAttack ? 'Benar dlm 60s' : 'Jawaban Benar'}
            </p>
            <p className="font-fun text-xl sm:text-2xl font-black text-emerald-900 tabular-nums">
              {result.correctCount} {result.isTimeAttack ? 'soal' : `/ ${result.totalQuestions}`}
            </p>
          </div>

          <div className="p-3 bg-orange-50 border border-orange-200 rounded-2xl text-center">
            <p className="text-[11px] sm:text-xs text-orange-700 font-semibold mb-0.5">
              {result.isTimeAttack ? 'Kombo Tercepat' : 'Kombo Maksimal'}
            </p>
            <p className="font-fun text-xl sm:text-2xl font-black text-orange-900 tabular-nums">
              {result.maxStreak}x
            </p>
          </div>

          <div className="p-3 bg-sky-50 border border-sky-200 rounded-2xl text-center">
            <p className="text-[11px] sm:text-xs text-sky-700 font-semibold mb-0.5">
              {result.isTimeAttack ? 'Rata-rata Waktu' : 'Akurasi'}
            </p>
            <p className="font-fun text-xl sm:text-2xl font-black text-sky-900 tabular-nums">
              {result.isTimeAttack
                ? `${result.totalQuestions > 0 ? (60 / result.totalQuestions).toFixed(1) : 0}s`
                : `${accuracy}%`}
            </p>
          </div>
        </div>

        {/* Daily Quest Progress Update Banner */}
        {dailyQuest && (
          <div className="w-full my-1.5 sm:my-2">
            {dailyQuest.claimed ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs text-emerald-800">
                <span className="flex items-center gap-1.5 font-bold">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Quest Harian Hari Ini Telah Selesai!
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                  +10 Bintang Telah Diklaim
                </span>
              </div>
            ) : dailyQuest.quizzesCompleted >= DAILY_QUEST_TARGET_QUIZZES &&
              dailyQuest.correctAnswers >= DAILY_QUEST_TARGET_CORRECT ? (
              <div className="p-3.5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white rounded-2xl shadow-md border border-amber-400 flex flex-col sm:flex-row items-center justify-between gap-2.5 animate-star-pop">
                <div className="flex items-center gap-2 text-left">
                  <Gift className="w-6 h-6 text-yellow-200 shrink-0 animate-bounce" />
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-wider text-yellow-200">
                      TARGET QUEST HARIAN TERCAPAI!
                    </p>
                    <p className="text-xs font-bold text-white">
                      3 Kuis & {dailyQuest.correctAnswers}/15 Jawaban Benar
                    </p>
                  </div>
                </div>
                {onClaimDailyQuest && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.playTriumph();
                      confetti({
                        particleCount: 50,
                        spread: 60,
                        origin: { y: 0.6 },
                      });
                      onClaimDailyQuest();
                    }}
                    className="w-full sm:w-auto px-4 py-2 bg-white hover:bg-amber-50 text-amber-950 font-fun font-black text-xs rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Klaim +{dailyQuest.rewardStars || 10} Bintang!</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="p-3 bg-amber-50/90 border border-amber-200/90 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <Target className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="font-bold">Progres Quest Harian:</span>
                  <span className="text-slate-500 font-medium hidden md:inline">
                    (Target: 3 Kuis & 15 Jawaban Benar)
                  </span>
                </div>
                <div className="flex items-center gap-2 font-fun font-black text-amber-950">
                  <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-xs">
                    {Math.min(3, dailyQuest.quizzesCompleted)}/3 Kuis
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-xs">
                    {Math.min(15, dailyQuest.correctAnswers)}/15 Benar
                  </span>
                  <span className="text-xs text-amber-700 font-bold hidden sm:inline">
                    (Hadiah: +10 Bintang)
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Newly Unlocked Badges Notification (if any) */}
        {result.newlyUnlockedBadges && result.newlyUnlockedBadges.length > 0 && (
          <div className="w-full my-3 p-3.5 bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-100 border-2 border-amber-300 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-5 h-5 text-amber-600 animate-bounce" />
              <h4 className="text-xs sm:text-sm font-black text-amber-900">
                Selamat! Kamu Membuka Lencana Baru:
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.newlyUnlockedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-xl border border-amber-300 shadow-xs"
                >
                  <Award className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold text-slate-800">{badge.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Question Review Accordion */}
        <div className="w-full my-2.5">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setShowHistory(!showHistory);
            }}
            className="w-full min-h-[44px] flex items-center justify-between p-3 bg-slate-50 active:bg-slate-100 border border-slate-200 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 transition-colors"
          >
            <span>Periksa Jawaban Soal ({result.history.length} Soal)</span>
            {showHistory ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showHistory && (
            <div className="mt-2 space-y-2 max-h-60 overflow-y-auto pr-1">
              {result.history.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 sm:p-3 rounded-xl border text-xs flex flex-col gap-1 ${
                    item.isCorrect
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50/60 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1.5">
                      {item.isCorrect ? (
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                      <span>
                        Soal {idx + 1}: {item.question.text}
                      </span>
                    </span>
                    <span className="shrink-0 text-[11px] sm:text-xs">
                      {item.question.optionLabels?.[item.userAnswer] ?? item.userAnswer}{' '}
                      {!item.isCorrect && (
                        <span className="font-semibold text-emerald-700">
                          (Kunci: {item.question.optionLabels?.[item.question.answer] ?? item.question.answer})
                        </span>
                      )}
                    </span>
                  </div>
                  <p className="text-[11px] opacity-80 pl-5">{item.question.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="w-full mt-3 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onPlayAgain();
            }}
            className="w-full sm:flex-1 min-h-[48px] flex items-center justify-center gap-2 py-3 px-5 bg-amber-500 active:bg-amber-600 text-white font-fun font-bold text-sm sm:text-base rounded-2xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 transition-all shadow-md"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Main Lagi</span>
          </button>

          {adventureStageId && onGoAdventureMap && (
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                onGoAdventureMap();
              }}
              className="w-full sm:flex-1 min-h-[48px] flex items-center justify-center gap-2 py-3 px-5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-teal-600 active:scale-98 text-white font-fun font-black text-sm sm:text-base rounded-2xl border-b-4 border-emerald-800 active:border-b-0 active:translate-y-1 transition-all shadow-md cursor-pointer animate-bounce-gentle"
            >
              <Map className="w-5 h-5 text-white" />
              <span>Buka Peta Petualangan</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              onGoHome();
            }}
            className="w-full sm:flex-1 min-h-[48px] flex items-center justify-center gap-2 py-3 px-5 bg-white active:bg-slate-50 text-slate-700 font-fun font-bold text-sm sm:text-base rounded-2xl border-2 border-slate-300 active:translate-y-0.5 transition-all shadow-2xs"
          >
            <Home className="w-4 h-4 text-slate-500" />
            <span>Pilih Menu Lain</span>
          </button>
        </div>
      </div>
    </div>
  );
};
