import React from 'react';
import { motion } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Star,
  BookOpen,
  Play,
  Compass,
  Puzzle,
  Smile,
  GraduationCap,
  Target,
  Sparkles,
} from 'lucide-react';
import { sound } from '../utils/sound';
import { DailyQuestProgress } from '../types/game';

export type AppNavTab = 'belajar' | 'kuis' | 'peta' | 'tabel' | 'teka_teki' | 'toko' | 'lencana' | 'skor' | 'karakter' | 'guru';

interface TopNavProps {
  currentTab: AppNavTab;
  onSelectTab: (tab: AppNavTab) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  totalStars: number;
  dailyQuest?: DailyQuestProgress;
  onOpenDailyQuest?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentTab,
  onSelectTab,
  soundEnabled,
  onToggleSound,
  totalStars,
  dailyQuest,
  onOpenDailyQuest,
}) => {
  const isLatihan = currentTab === 'teka_teki' || currentTab === 'tabel';
  const isProfil =
    currentTab === 'karakter' ||
    currentTab === 'toko' ||
    currentTab === 'lencana' ||
    currentTab === 'skor';

  const navItems = [
    {
      id: 'belajar' as const,
      label: 'Belajar',
      Icon: BookOpen,
      activeColor: 'text-teal-600',
      activeBg: 'bg-teal-50 border-teal-200',
      isActive: currentTab === 'belajar',
      onClick: () => onSelectTab('belajar'),
    },
    {
      id: 'kuis' as const,
      label: 'Main',
      Icon: Play,
      activeColor: 'text-[#1CB0F6]',
      activeBg: 'bg-sky-50 border-sky-200',
      isActive: currentTab === 'kuis',
      onClick: () => onSelectTab('kuis'),
    },
    {
      id: 'peta' as const,
      label: 'Peta',
      Icon: Compass,
      activeColor: 'text-[#58CC02]',
      activeBg: 'bg-emerald-50 border-emerald-200',
      isActive: currentTab === 'peta',
      onClick: () => onSelectTab('peta'),
    },
    {
      id: 'latihan' as const,
      label: 'Latihan',
      Icon: Puzzle,
      activeColor: 'text-violet-600',
      activeBg: 'bg-violet-50 border-violet-200',
      isActive: isLatihan,
      onClick: () => onSelectTab(currentTab === 'tabel' ? 'tabel' : 'teka_teki'),
    },
    {
      id: 'profil' as const,
      label: 'Profilku',
      Icon: Smile,
      activeColor: 'text-amber-600',
      activeBg: 'bg-amber-50 border-amber-200',
      isActive: isProfil,
      onClick: () =>
        onSelectTab(
          isProfil ? currentTab : 'karakter'
        ),
    },
  ];

  const isQuestReadyToClaim =
    dailyQuest &&
    !dailyQuest.claimed &&
    dailyQuest.quizzesCompleted >= 3 &&
    dailyQuest.correctAnswers >= 15;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b-2 border-slate-200/90 print:hidden">
      <div className="max-w-5xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onSelectTab('belajar');
          }}
          className="group flex items-center gap-2.5 text-left rounded-2xl cursor-pointer shrink-0 transition-transform active:scale-95"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white flex items-center justify-center shadow-xs group-hover:brightness-105 transition-all">
            <GraduationCap className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-fun text-lg sm:text-xl font-black tracking-tight text-slate-800 group-hover:text-[#1CB0F6] transition-colors leading-none">
            Matematika Cilik
          </span>
        </button>

        {/* 4 Kid-Friendly Desktop Nav Pills */}
        <nav className="hidden md:flex items-center gap-1.5" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            const Icon = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  sound.playPop();
                  item.onClick();
                }}
                className={`relative px-4 py-2 min-h-[42px] rounded-2xl text-sm font-fun font-extrabold transition-colors flex items-center gap-2 cursor-pointer z-10 ${
                  item.isActive
                    ? item.activeColor
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/80'
                }`}
              >
                {item.isActive && (
                  <motion.div
                    layoutId="desktopNavGlider"
                    className={`absolute inset-0 rounded-2xl border-2 -z-10 ${item.activeBg}`}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Icon className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Compact HUD: Claimable Quest (only when ready) + Stars + Sound */}
        <div className="flex items-center gap-2 shrink-0">
          {isQuestReadyToClaim && (
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                onOpenDailyQuest?.();
              }}
              className="min-h-[40px] px-3 py-1.5 rounded-2xl border-2 bg-amber-400 border-amber-500 border-b-4 text-amber-950 flex items-center gap-1 text-xs font-fun font-black transition-all cursor-pointer active:scale-95 animate-bounce-gentle"
              title="Klaim Hadiah Misi Harian"
              aria-label="Klaim Hadiah Misi Harian"
            >
              <Target className="w-4 h-4 shrink-0" />
              <Sparkles className="w-3.5 h-3.5" />
              <span>Klaim!</span>
            </button>
          )}

          <div
            className="min-h-[40px] flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border-2 border-amber-200 rounded-2xl select-none"
            title="Total Bintang Emas"
          >
            <Star className="w-4.5 h-4.5 fill-amber-400 text-amber-500 shrink-0" />
            <span className="tabular-nums font-fun font-black text-sm text-amber-900">
              {totalStars}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className={`w-10 h-10 flex items-center justify-center rounded-2xl border-2 transition-all shrink-0 active:scale-95 cursor-pointer ${
              soundEnabled
                ? 'bg-emerald-50 border-emerald-200 text-emerald-600 hover:bg-emerald-100'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'
            }`}
            title={soundEnabled ? 'Matikan Suara' : 'Nyalakan Suara'}
            aria-label={soundEnabled ? 'Matikan Suara' : 'Nyalakan Suara'}
          >
            {soundEnabled ? <Volume2 className="w-4.5 h-4.5" /> : <VolumeX className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
