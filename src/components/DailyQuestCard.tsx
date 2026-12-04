import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Gift,
  Star,
  Target,
  HelpCircle,
  X,
  Award,
} from 'lucide-react';
import { DailyQuestProgress } from '../types/game';
import {
  DAILY_QUEST_REWARD_STARS,
  DAILY_QUEST_TARGET_CORRECT,
  DAILY_QUEST_TARGET_QUIZZES,
} from '../utils/storage';
import { sound } from '../utils/sound';

interface DailyQuestCardProps {
  quest?: DailyQuestProgress;
  onClaim: () => void;
}

export const DailyQuestCard: React.FC<DailyQuestCardProps> = ({
  quest,
  onClaim,
}) => {
  const [showInfoModal, setShowInfoModal] = useState<boolean>(false);
  const [showClaimSuccess, setShowClaimSuccess] = useState<boolean>(false);

  const quizzesCompleted = quest?.quizzesCompleted ?? 0;
  const correctAnswers = quest?.correctAnswers ?? 0;
  const isClaimed = quest?.claimed ?? false;
  const isComplete =
    quizzesCompleted >= DAILY_QUEST_TARGET_QUIZZES &&
    correctAnswers >= DAILY_QUEST_TARGET_CORRECT;

  const correctProgressPercent = Math.min(
    100,
    Math.round((correctAnswers / DAILY_QUEST_TARGET_CORRECT) * 100)
  );

  const handleClaimReward = () => {
    sound.playTriumph();
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#58CC02', '#1CB0F6', '#FFC800', '#FF9600'],
    });
    onClaim();
    setShowClaimSuccess(true);
  };

  return (
    <div className="w-full bg-white border-2 border-slate-200 border-b-4 rounded-3xl p-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <Target className="w-5 h-5" strokeWidth={2.5} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-fun text-sm sm:text-base font-black text-slate-800 leading-tight">
              Misi Harian
            </h3>

            <div className="flex flex-wrap items-center gap-3 mt-1.5">
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-500 font-bold">Kuis</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((step) => (
                    <span
                      key={step}
                      className={`w-4 h-2.5 rounded-full transition-colors ${
                        quizzesCompleted >= step ? 'bg-[#58CC02]' : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-fun font-black text-slate-700 tabular-nums">
                  {Math.min(quizzesCompleted, DAILY_QUEST_TARGET_QUIZZES)}/{DAILY_QUEST_TARGET_QUIZZES}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-500 font-bold">Benar</span>
                <div className="w-16 sm:w-20 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1CB0F6] rounded-full transition-all duration-500"
                    style={{ width: `${correctProgressPercent}%` }}
                  />
                </div>
                <span className="font-fun font-black text-slate-700 tabular-nums">
                  {Math.min(correctAnswers, DAILY_QUEST_TARGET_CORRECT)}/{DAILY_QUEST_TARGET_CORRECT}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          {isClaimed ? (
            <div className="px-3 py-1.5 bg-emerald-50 border-2 border-emerald-200 text-emerald-700 rounded-2xl flex items-center gap-1.5 text-xs font-fun font-black">
              <CheckCircle2 className="w-4 h-4 text-[#58CC02] shrink-0" />
              <span>+{DAILY_QUEST_REWARD_STARS} Bintang Selesai</span>
            </div>
          ) : isComplete ? (
            <button
              type="button"
              onClick={handleClaimReward}
              className="min-h-[42px] py-2 px-4 bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-xs rounded-2xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Gift className="w-4 h-4 text-white" />
              <span>KLAIM +{DAILY_QUEST_REWARD_STARS} ⭐</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border-2 border-amber-200 text-amber-800 font-fun font-black text-xs rounded-2xl">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>+{DAILY_QUEST_REWARD_STARS} Bintang</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setShowInfoModal(true);
            }}
            className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-700 border-2 border-slate-200 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            title="Cara Menyelesaikan Misi Harian"
            aria-label="Cara Menyelesaikan Misi Harian"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Info Modal Popup */}
      {showInfoModal && (
        <div
          onClick={() => setShowInfoModal(false)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-star-pop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border-2 border-slate-200 border-b-4 max-w-sm w-full p-5 sm:p-6 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setShowInfoModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-fun text-lg font-black text-slate-800">
                  Misi Harian
                </h4>
                <p className="text-xs text-slate-500 font-semibold">
                  Selesaikan target harian untuk bonus bintang!
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 my-4">
              <div className="p-3 bg-slate-50 rounded-2xl border-2 border-slate-200 flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#58CC02] text-white font-fun font-black flex items-center justify-center shrink-0">
                  1
                </span>
                <span className="font-bold text-slate-700">Mainkan 3 sesi kuis (kelas/topik apa saja).</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border-2 border-slate-200 flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#1CB0F6] text-white font-fun font-black flex items-center justify-center shrink-0">
                  2
                </span>
                <span className="font-bold text-slate-700">Kumpulkan minimal 15 jawaban benar hari ini.</span>
              </div>

              <div className="p-3 bg-amber-50 rounded-2xl border-2 border-amber-200 flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-amber-400 text-amber-950 font-black flex items-center justify-center shrink-0">
                  <Gift className="w-3.5 h-3.5" />
                </span>
                <span className="font-bold text-amber-900">Dapatkan +{DAILY_QUEST_REWARD_STARS} Bintang & Lencana!</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowInfoModal(false)}
              className="w-full min-h-[44px] py-2.5 px-4 bg-[#1CB0F6] hover:bg-[#149EE0] border-b-4 border-[#0284C7] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-sm rounded-2xl transition-all cursor-pointer"
            >
              MENGERTI!
            </button>
          </div>
        </div>
      )}

      {/* Claim Success Celebration Popup */}
      {showClaimSuccess && (
        <div
          onClick={() => setShowClaimSuccess(false)}
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4 animate-star-pop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border-2 border-slate-200 border-b-4 max-w-sm w-full p-6 text-center shadow-2xl relative animate-pop-bounce"
          >
            <div className="w-16 h-16 mx-auto mb-3 rounded-3xl bg-amber-400 border-b-4 border-amber-600 flex items-center justify-center">
              <Gift className="w-8 h-8 text-white" />
            </div>

            <h4 className="font-fun text-2xl font-black text-slate-800">
              Hadiah Diklaim!
            </h4>
            <p className="text-sm text-slate-600 font-semibold mt-1">
              +<strong className="text-amber-600 font-black">{DAILY_QUEST_REWARD_STARS} Bintang</strong> masuk ke tabunganmu!
            </p>

            <div className="my-4 py-2 px-3 bg-amber-50 border-2 border-amber-200 rounded-2xl inline-flex items-center gap-1.5 text-xs font-fun font-black text-amber-900">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Lencana Pahlawan Misi Harian Terbuka!</span>
            </div>

            <button
              type="button"
              onClick={() => setShowClaimSuccess(false)}
              className="w-full min-h-[48px] mt-1 py-2.5 px-4 bg-[#58CC02] hover:bg-[#4FB802] border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 text-white font-fun font-black text-sm rounded-2xl transition-all cursor-pointer"
            >
              LANJUT MAIN!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
