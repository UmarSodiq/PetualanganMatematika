import React, { useState } from 'react';
import {
  Trophy,
  Star,
  Flame,
  Award,
  CheckCircle2,
  Edit2,
  Check,
  Target,
  Printer,
  Sparkles,
  X,
  Medal,
  GraduationCap,
  Play,
  BarChart3,
} from 'lucide-react';
import { MathOperation, PlayerStats } from '../types/game';
import { savePlayerStats } from '../utils/storage';
import { sound } from '../utils/sound';

interface ScoreBoardProps {
  stats: PlayerStats;
  onUpdateStats: (newStats: PlayerStats) => void;
  onPracticeTopic?: (operation: MathOperation) => void;
}

const TOPIC_LABELS: Record<string, string> = {
  bilangan: 'Bilangan',
  aljabar: 'Aljabar',
  pengukuran: 'Pengukuran',
  geometri: 'Geometri',
  data_peluang: 'Data & Peluang',
  tambah: 'Penjumlahan (+)',
  kurang: 'Pengurangan (−)',
  kali: 'Perkalian (×)',
  bagi: 'Pembagian (÷)',
  uang: 'Uang Rupiah (BI)',
  pecahan: 'Pecahan Visual',
  waktu: 'Jam & Waktu',
  bangun_datar: 'Bangun Datar',
  satuan: 'Pengukuran Satuan',
};

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ stats, onUpdateStats, onPracticeTopic }) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [playerNameInput, setPlayerNameInput] = useState(stats.playerName);
  const [showCertificate, setShowCertificate] = useState(false);

  const handleSaveName = () => {
    sound.playPop();
    const trimmed = playerNameInput.trim() || 'Sahabat Pintar';
    const updated = { ...stats, playerName: trimmed };
    onUpdateStats(updated);
    savePlayerStats(updated);
    setIsEditingName(false);
  };

  const accuracy =
    stats.totalQuestions > 0
      ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100)
      : 0;

  return (
    <div className="w-full max-w-4xl mx-auto my-2 p-4 sm:p-6 bg-white rounded-3xl border-2 border-slate-200 border-b-4 print:my-0 print:p-0 print:border-0 print:shadow-none print:bg-transparent">
      {/* Player Header Card */}
      <div className="p-4 bg-slate-50 rounded-2xl border-2 border-slate-200 flex flex-wrap items-center justify-between gap-4 mb-5 print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              {isEditingName ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={playerNameInput}
                    onChange={(e) => setPlayerNameInput(e.target.value)}
                    maxLength={20}
                    className="min-h-[42px] px-3 py-1 text-sm font-bold bg-white border-2 border-sky-400 rounded-xl focus:outline-hidden"
                    placeholder="Nama / Panggilanmu"
                  />
                  <button
                    type="button"
                    onClick={handleSaveName}
                    className="min-h-[42px] min-w-[42px] flex items-center justify-center p-2 bg-[#58CC02] border-b-4 border-[#46A302] text-white rounded-xl cursor-pointer"
                    title="Simpan Nama"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-fun text-xl sm:text-2xl font-black text-slate-800">
                    {stats.playerName}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setIsEditingName(true);
                    }}
                    className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-200/70 transition-colors cursor-pointer"
                    title="Ubah Nama"
                    aria-label="Ubah Nama Panggilan"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
            <p className="text-xs text-slate-500 font-semibold">
              Pelajar Matematika Cilik
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="px-3.5 py-2 bg-amber-50 border-2 border-amber-200 rounded-2xl flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span className="font-fun font-black text-sm text-amber-900 tabular-nums">
              {stats.totalStars} Bintang
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playTriumph();
              setShowCertificate(true);
            }}
            className="min-h-[42px] px-4 py-2 bg-amber-400 hover:bg-amber-500 border-b-4 border-amber-600 active:border-b-0 active:translate-y-1 text-amber-950 font-fun font-black text-xs rounded-2xl transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <GraduationCap className="w-4 h-4 text-amber-950" />
            <span>Piagam Juara</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5 print:hidden">
        <div className="p-4 bg-amber-50/80 border-2 border-amber-200 rounded-2xl flex flex-col items-center text-center">
          <Trophy className="w-6 h-6 text-amber-500 mb-1" />
          <p className="text-xs text-slate-500 font-bold">Skor Tertinggi</p>
          <p className="font-fun text-2xl font-black text-slate-800 tabular-nums">
            {stats.highestScore}
          </p>
        </div>

        <div className="p-4 bg-orange-50/80 border-2 border-orange-200 rounded-2xl flex flex-col items-center text-center">
          <Flame className="w-6 h-6 text-orange-500 mb-1" />
          <p className="text-xs text-slate-500 font-bold">Kombo Terpanjang</p>
          <p className="font-fun text-2xl font-black text-slate-800 tabular-nums">
            {stats.highestStreak}×
          </p>
        </div>

        <div className="p-4 bg-emerald-50/80 border-2 border-emerald-200 rounded-2xl flex flex-col items-center text-center">
          <CheckCircle2 className="w-6 h-6 text-[#58CC02] mb-1" />
          <p className="text-xs text-slate-500 font-bold">Soal Benar</p>
          <p className="font-fun text-2xl font-black text-slate-800 tabular-nums">
            {stats.totalCorrect}
          </p>
        </div>

        <div className="p-4 bg-sky-50/80 border-2 border-sky-200 rounded-2xl flex flex-col items-center text-center">
          <Award className="w-6 h-6 text-[#1CB0F6] mb-1" />
          <p className="text-xs text-slate-500 font-bold">Akurasi</p>
          <p className="font-fun text-2xl font-black text-slate-800 tabular-nums">
            {accuracy}%
          </p>
        </div>
      </div>

      {/* Lifetime Learning Summary Card */}
      <div className="p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1CB0F6] text-white flex items-center justify-center shrink-0">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-fun text-sm sm:text-base font-black text-slate-800">
              Ringkasan Belajar
            </h4>
            <p className="text-xs text-slate-500 font-semibold">
              {stats.totalGames} sesi kuis · {stats.totalQuestions} soal dikerjakan
            </p>
          </div>
        </div>
        <div className="px-3.5 py-2 bg-white border-2 border-slate-200 rounded-xl flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-start">
          <span className="text-xs font-bold text-slate-500">Total Poin</span>
          <span className="font-fun text-base font-black text-[#1CB0F6] tabular-nums">
            {(stats.totalScore || 0).toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      {/* Analisis Akurasi per Topik (#1) */}
      {(() => {
        const entries = Object.entries(stats.topicStats || {})
          .filter(([key, val]) => val.total > 0 && TOPIC_LABELS[key])
          .map(([key, val]) => ({
            key: key as MathOperation,
            label: TOPIC_LABELS[key],
            correct: val.correct,
            total: val.total,
            pct: Math.round((val.correct / val.total) * 100),
          }))
          .sort((a, b) => a.pct - b.pct);

        if (entries.length === 0) return null;

        return (
          <div className="mt-5 p-4 sm:p-5 bg-white border-2 border-slate-200 rounded-2xl print:hidden">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#1CB0F6]" />
                <h4 className="font-fun text-sm sm:text-base font-black text-slate-800">
                  Analisis Kemampuan per Topik
                </h4>
              </div>
              <span className="text-[11px] font-bold text-slate-400 hidden sm:inline">
                Diurutkan dari yang perlu dilatih
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {entries.map((item) => {
                const barColor =
                  item.pct >= 80
                    ? 'bg-[#58CC02]'
                    : item.pct >= 55
                    ? 'bg-amber-400'
                    : 'bg-rose-500';
                const badgeStyle =
                  item.pct >= 80
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : item.pct >= 55
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200';

                return (
                  <div
                    key={item.key}
                    className="p-3 rounded-2xl bg-slate-50 border-2 border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-fun text-xs sm:text-sm font-black text-slate-800 truncate">
                          {item.label}
                        </span>
                        <span className={`px-2 py-0.5 rounded-lg border text-[11px] font-fun font-black tabular-nums ${badgeStyle}`}>
                          {item.pct}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mt-1.5">
                        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${item.pct}%` }} />
                      </div>
                      <p className="text-[10px] text-slate-500 font-semibold mt-1">
                        {item.correct} benar dari {item.total} soal
                      </p>
                    </div>

                    {onPracticeTopic && (
                      <button
                        type="button"
                        onClick={() => {
                          sound.playPop();
                          onPracticeTopic(item.key);
                        }}
                        className="px-3 py-2 min-h-[38px] rounded-xl bg-[#1CB0F6] hover:bg-[#149EE0] border-b-3 border-[#0284C7] active:border-b-0 active:translate-y-0.5 text-white font-fun font-black text-xs flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-white" />
                        <span>Latih</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* Certificate of Achievement Modal Overlay */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-star-pop print:static print:bg-transparent print:p-0 print:overflow-visible">
          <div className="bg-amber-50 border-4 border-amber-500 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-center text-slate-800 my-auto print:shadow-none print:max-w-none">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowCertificate(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 rounded-full bg-white/80 border border-slate-200 transition-colors cursor-pointer print:hidden"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Certificate Header Banner */}
            <div className="border-4 border-double border-amber-600/60 rounded-2xl p-6 bg-gradient-to-b from-white via-amber-50/50 to-white relative shadow-inner">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500 border-2 border-amber-600 flex items-center justify-center text-white mb-3 shadow-md">
                <Medal className="w-10 h-10 text-amber-100" strokeWidth={2.2} />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 rounded-full text-xs font-black uppercase tracking-wider text-amber-900 border border-amber-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Piagam Penghargaan Resmi</span>
              </div>

              <h2 className="font-fun text-2xl sm:text-3xl font-black text-amber-950 mt-2 tracking-wide uppercase">
                Juara Matematika Cilik
              </h2>
              <p className="text-xs text-slate-500 font-semibold mt-0.5">
                Petualangan Matematika Cilik Indonesia
              </p>

              <div className="my-4 border-t border-b border-amber-200 py-3">
                <p className="text-xs text-slate-500 font-medium">Dianugerahkan dengan penuh rasa bangga kepada:</p>
                <h3 className="font-fun text-2xl sm:text-3xl font-black text-indigo-950 mt-1">
                  {stats.playerName}
                </h3>
                <p className="text-xs text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
                  Atas ketekunan, kecerdasan, dan semangat pantang menyerah dalam menaklukkan soal-soal matematika, mengalahkan bos tantangan, serta mengumpulkan lencana prestasi gemilang!
                </p>
              </div>

              {/* Achievement Badges Row */}
              <div className="grid grid-cols-3 gap-2 my-4">
                <div className="p-2.5 bg-amber-100/70 border border-amber-300 rounded-xl">
                  <p className="text-[10px] text-amber-800 font-bold uppercase">Total Bintang</p>
                  <p className="font-fun text-lg font-black text-amber-950 flex items-center justify-center gap-1 mt-0.5">
                    <span>{stats.totalStars}</span>
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500 inline" />
                  </p>
                </div>
                <div className="p-2.5 bg-emerald-100/70 border border-emerald-300 rounded-xl">
                  <p className="text-[10px] text-emerald-800 font-bold uppercase">Soal Benar</p>
                  <p className="font-fun text-lg font-black text-emerald-950 flex items-center justify-center gap-1 mt-0.5">
                    <span>{stats.totalCorrect}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 inline" />
                  </p>
                </div>
                <div className="p-2.5 bg-purple-100/70 border border-purple-300 rounded-xl">
                  <p className="text-[10px] text-purple-800 font-bold uppercase">Akurasi</p>
                  <p className="font-fun text-lg font-black text-purple-950 flex items-center justify-center gap-1 mt-0.5">
                    <span>{accuracy}%</span>
                    <Target className="w-4 h-4 text-purple-600 inline" />
                  </p>
                </div>
              </div>

              {/* Signatures & Mascot Seals */}
              <div className="flex items-center justify-between pt-4 border-t border-amber-200 text-xs">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-slate-700 font-bold text-xs mb-1">
                    <Award className="w-4 h-4 text-amber-600 inline" />
                    <span>Tim Sahabat Maskot</span>
                  </div>
                  <p className="font-fun font-black text-slate-800">Kiko, Robi & Bubu</p>
                  <p className="text-[10px] text-slate-400">Sahabat Belajar Cilik</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 mx-auto rounded-full bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center text-amber-800 mb-1">
                    <Check className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <p className="font-fun font-black text-slate-800">Tersertifikasi</p>
                  <p className="text-[10px] text-slate-400">{new Date().toLocaleDateString('id-ID')}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex gap-2.5 justify-center print:hidden">
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  window.print();
                }}
                className="flex-1 min-h-[44px] py-2.5 px-4 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 text-amber-950 font-fun font-black text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-amber-400"
              >
                <Printer className="w-4 h-4 text-amber-950" />
                <span>Cetak / Simpan PDF Piagam</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCertificate(false)}
                className="min-h-[44px] py-2.5 px-5 bg-slate-800 hover:bg-slate-700 text-white font-fun font-bold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
