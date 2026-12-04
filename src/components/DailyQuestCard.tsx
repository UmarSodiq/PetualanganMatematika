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

  // Format today's date in Indonesian friendly format
  const todayFormatted = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const handleClaimReward = () => {
    sound.playTriumph();
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'],
    });
    onClaim();
    setShowClaimSuccess(true);
  };

  return (
    <div className="w-full bg-gradient-to-br from-amber-500/10 via-amber-100/30 to-orange-500/10 border border-amber-300/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-2xs relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute -top-12 -right-12 w-44 h-44 bg-amber-300/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-44 h-44 bg-orange-300/20 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-xs shrink-0">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-fun text-sm sm:text-base font-black text-slate-900 leading-tight">
                Misi Harian
              </h3>
              <span className="text-[11px] text-slate-500 font-medium hidden sm:inline">
                · {todayFormatted}
              </span>
            </div>

            {/* Inline Progress Bars */}
            <div className="flex flex-wrap items-center gap-3 mt-1.5">
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-600 font-semibold">Kuis:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((step) => (
                    <span
                      key={step}
                      className={`w-3.5 h-2 rounded-full transition-colors ${
                        quizzesCompleted >= step ? 'bg-emerald-500' : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-fun font-black text-slate-800 tabular-nums">
                  {Math.min(quizzesCompleted, DAILY_QUEST_TARGET_QUIZZES)}/{DAILY_QUEST_TARGET_QUIZZES}
                </span>
              </div>

              <span className="text-slate-300" aria-hidden="true">|</span>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-600 font-semibold">Benar:</span>
                <div className="w-16 sm:w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500"
                    style={{ width: `${correctProgressPercent}%` }}
                  />
                </div>
                <span className="font-fun font-black text-slate-800 tabular-nums">
                  {correctAnswers}/{DAILY_QUEST_TARGET_CORRECT}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-2 shrink-0 border-t md:border-t-0 border-amber-200/60 pt-2 md:pt-0">
          {isClaimed ? (
            <div className="px-3 py-1.5 bg-emerald-100/90 border border-emerald-300 text-emerald-800 rounded-xl flex items-center gap-1.5 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>+{DAILY_QUEST_REWARD_STARS} Bintang Diklaim</span>
            </div>
          ) : isComplete ? (
            <button
              type="button"
              onClick={handleClaimReward}
              className="min-h-[40px] py-2 px-4 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 text-white font-fun font-black text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer animate-bounce-gentle"
            >
              <Gift className="w-4 h-4 text-white" />
              <span>Klaim +{DAILY_QUEST_REWARD_STARS} Bintang!</span>
            </button>
          ) : (
            <div className="flex items-center gap-1 px-3 py-1.5 bg-amber-400/25 border border-amber-300 text-amber-950 font-fun font-black text-xs rounded-xl">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
              <span>Hadiah +{DAILY_QUEST_REWARD_STARS} Bintang</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setShowInfoModal(true);
            }}
            className="w-9 h-9 rounded-xl bg-white/80 hover:bg-white text-slate-500 hover:text-slate-800 border border-slate-200/80 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            title="Penjelasan Misi Harian"
            aria-label="Penjelasan Misi Harian"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Info Modal Popup */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-star-pop">
          <div className="bg-white rounded-3xl border-3 border-amber-300 max-w-sm sm:max-w-md w-full p-5 sm:p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowInfoModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-fun text-xl font-black text-slate-900">
                  Petunjuk Quest Harian
                </h4>
                <p className="text-xs text-slate-500 font-semibold">
                  Tantangan latihan rutin setiap hari
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed my-4">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-black flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <strong className="text-slate-800">Selesaikan 3 Sesi Kuis:</strong>
                  <p className="mt-0.5">Boleh memilih kelas atau operasi apa saja (Kelas 1–6 SD, Standar maupun Time Attack).</p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-black flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <strong className="text-slate-800">Akumulasi Minimal 15 Jawaban Benar:</strong>
                  <p className="mt-0.5">Total jawaban benarmu dari ketiga kuis itu diakumulasi hingga mencapai 15 soal benar.</p>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-full bg-amber-200 text-amber-900 font-black flex items-center justify-center shrink-0">
                  <Gift className="w-3.5 h-3.5 text-amber-900" />
                </div>
                <div>
                  <strong className="text-amber-950">Hadiah +10 Bintang Emas & Lencana:</strong>
                  <p className="mt-0.5 text-amber-900">Bintang dapat dipakai untuk belanja aksesoris di Toko Maskot serta membuka lencana pahlawan harian!</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowInfoModal(false)}
              className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-fun font-bold text-xs rounded-xl transition-all"
            >
              Saya Mengerti, Ayo Berlatih!
            </button>
          </div>
        </div>
      )}

      {/* Claim Success Celebration Popup */}
      {showClaimSuccess && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-star-pop">
          <div className="bg-white rounded-3xl border-3 border-amber-300 max-w-sm w-full p-6 text-center shadow-2xl relative overflow-hidden animate-pop-bounce">
            <div className="w-16 h-16 mx-auto mb-3 rounded-3xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 flex items-center justify-center shadow-md animate-shimmer-glow">
              <Gift className="w-8 h-8 text-amber-950" />
            </div>

            <h4 className="font-fun text-2xl font-black text-slate-900">
              Hore! Hadiah Berhasil Diklaim!
            </h4>
            <p className="text-xs text-slate-600 mt-1">
              Kamu memperoleh <strong className="text-amber-600 font-black">+{DAILY_QUEST_REWARD_STARS} Bintang Emas</strong> ke tabungan bintangmu hari ini!
            </p>

            <div className="my-3 py-2 px-3 bg-amber-50 border border-amber-200 rounded-xl inline-flex items-center gap-1.5 text-xs font-black text-amber-900">
              <Award className="w-4 h-4 text-amber-600" />
              <span>Lencana Pahlawan Misi Harian Terbuka!</span>
            </div>

            <button
              type="button"
              onClick={() => setShowClaimSuccess(false)}
              className="w-full mt-2 py-2.5 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-fun font-bold text-sm rounded-xl transition-all shadow-xs"
            >
              Gunakan untuk Belanja / Lanjut Main
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
