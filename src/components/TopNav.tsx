import React from 'react';
import { motion } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Star,
  Calculator,
  Compass,
  Puzzle,
  Shirt,
  Medal,
  GraduationCap,
  Target,
  Sparkles,
} from 'lucide-react';
import { sound } from '../utils/sound';
import { DailyQuestProgress } from '../types/game';

export type AppNavTab = 'kuis' | 'peta' | 'tabel' | 'teka_teki' | 'toko' | 'lencana' | 'skor' | 'karakter';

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
  const isAsahOtak = currentTab === 'teka_teki' || currentTab === 'tabel';
  const isPrestasi = currentTab === 'lencana' || currentTab === 'skor' || currentTab === 'karakter';

  const navItems = [
    {
      id: 'kuis' as AppNavTab,
      label: 'Kuis Ceria',
      Icon: Calculator,
      isActive: currentTab === 'kuis',
      onClick: () => onSelectTab('kuis'),
    },
    {
      id: 'peta' as AppNavTab,
      label: 'Peta Petualangan',
      Icon: Compass,
      isActive: currentTab === 'peta',
      onClick: () => onSelectTab('peta'),
    },
    {
      id: 'teka_teki' as AppNavTab,
      label: 'Asah Otak',
      Icon: Puzzle,
      isActive: isAsahOtak,
      onClick: () => onSelectTab(currentTab === 'tabel' ? 'tabel' : 'teka_teki'),
    },
    {
      id: 'toko' as AppNavTab,
      label: 'Toko Maskot',
      Icon: Shirt,
      isActive: currentTab === 'toko',
      onClick: () => onSelectTab('toko'),
    },
    {
      id: 'prestasi' as const,
      label: 'Prestasi & Skor',
      Icon: Medal,
      isActive: isPrestasi,
      onClick: () => onSelectTab(currentTab === 'skor' ? 'skor' : currentTab === 'karakter' ? 'karakter' : 'lencana'),
    },
  ];

  const isQuestReadyToClaim =
    dailyQuest &&
    !dailyQuest.claimed &&
    dailyQuest.quizzesCompleted >= 3 &&
    dailyQuest.correctAnswers >= 15;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] print:hidden">
      <div className="max-w-6xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-3 md:gap-4">
        {/* Zone 1: Distinctive, Cheerful Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            sound.playPop();
            onSelectTab('kuis');
          }}
          className="group flex items-center gap-2.5 text-left focus-visible:outline-indigo-500 rounded-2xl cursor-pointer shrink-0 transition-transform active:scale-98"
        >
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
            <GraduationCap className="w-5 h-5 text-white" strokeWidth={2.4} />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400"></span>
            </span>
          </div>
          <div>
            <span className="font-fun text-base sm:text-lg font-black tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors block leading-none">
              Matematika Cilik
            </span>
            <span className="text-[10px] text-slate-400 font-semibold tracking-wide block mt-1 uppercase">
              Petualangan Angka
            </span>
          </div>
        </button>

        {/* Zone 2: Cohesive, Sleek Segmented Desktop Nav Track */}
        <nav
          className="hidden md:inline-flex items-center p-1 bg-slate-100/90 rounded-2xl border border-slate-200/80 gap-0.5 relative"
          aria-label="Navigasi Utama"
        >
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
                className={`relative px-3.5 py-1.5 min-h-[40px] rounded-xl text-xs lg:text-sm font-fun font-bold transition-colors flex items-center gap-1.5 cursor-pointer z-10 ${
                  item.isActive
                    ? 'text-indigo-700 font-black'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                {item.isActive && (
                  <motion.div
                    layoutId="desktopNavGlider"
                    className="absolute inset-0 bg-white rounded-xl shadow-xs border border-slate-200/80 -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Icon className={`w-4 h-4 shrink-0 transition-colors ${item.isActive ? 'text-indigo-600' : 'text-slate-400'}`} strokeWidth={item.isActive ? 2.5 : 2} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Integrated Game HUD (Stars Vault + Quest + Sound) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Daily Quest Status */}
          {dailyQuest && (
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                onOpenDailyQuest?.();
              }}
              className={`min-h-[44px] px-3 py-1.5 rounded-2xl border flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer touch-manipulation active:scale-95 ${
                isQuestReadyToClaim
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-amber-950 border-amber-400 shadow-sm animate-bounce-gentle'
                  : 'bg-slate-100/90 hover:bg-slate-200/80 border-slate-200/80 text-slate-700'
              }`}
              title="Quest Harian Hari Ini"
              aria-label="Quest Harian Hari Ini"
            >
              <Target
                className={`w-4 h-4 shrink-0 ${
                  isQuestReadyToClaim ? 'text-amber-950' : 'text-slate-500'
                }`}
              />
              <span className="font-fun text-xs">Quest</span>
              {isQuestReadyToClaim ? (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-amber-950 text-amber-200 rounded-md text-[9px] font-black uppercase">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>Klaim!</span>
                </span>
              ) : (
                <span className="text-[10px] text-slate-400 font-semibold hidden sm:inline tabular-nums">
                  {Math.min(3, dailyQuest.quizzesCompleted)}/3
                </span>
              )}
            </button>
          )}

          {/* Star Vault Coin Badge */}
          <div className="min-h-[44px] flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-amber-500/10 via-amber-400/15 to-yellow-500/10 border border-amber-300/80 rounded-2xl text-xs font-bold text-amber-950 shadow-2xs select-none">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center shadow-xs shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-900 text-amber-900" />
            </div>
            <span className="tabular-nums font-fun font-black text-sm text-amber-900">{totalStars}</span>
            <span className="text-[11px] text-amber-800/80 font-semibold hidden sm:inline">Bintang</span>
          </div>

          {/* Clean Audio Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            className={`w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl transition-all shrink-0 border border-slate-200/80 touch-manipulation active:scale-95 cursor-pointer ${
              soundEnabled
                ? 'bg-slate-100 hover:bg-slate-200/90 text-slate-700'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-400'
            }`}
            title={soundEnabled ? 'Matikan Suara Audio' : 'Nyalakan Suara Audio'}
            aria-label={soundEnabled ? 'Matikan Suara Audio' : 'Nyalakan Suara Audio'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4.5 h-4.5 text-emerald-600" />
            ) : (
              <VolumeX className="w-4.5 h-4.5 text-slate-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

