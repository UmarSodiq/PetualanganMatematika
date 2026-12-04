import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Play, Compass, Puzzle, Smile } from 'lucide-react';
import { sound } from '../utils/sound';
import { AppNavTab } from './TopNav';

interface BottomTabBarProps {
  currentTab: AppNavTab;
  onSelectTab: (tab: AppNavTab) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  currentTab,
  onSelectTab,
}) => {
  const isLatihan = currentTab === 'teka_teki' || currentTab === 'tabel';
  const isProfil =
    currentTab === 'karakter' ||
    currentTab === 'toko' ||
    currentTab === 'lencana' ||
    currentTab === 'skor';

  const tabs = [
    {
      id: 'belajar' as const,
      label: 'Belajar',
      icon: BookOpen,
      activeText: 'text-teal-600',
      activeBg: 'bg-teal-50 border-teal-200',
      isActive: currentTab === 'belajar',
      onClick: () => onSelectTab('belajar'),
    },
    {
      id: 'kuis' as const,
      label: 'Main',
      icon: Play,
      activeText: 'text-[#1CB0F6]',
      activeBg: 'bg-sky-50 border-sky-200',
      isActive: currentTab === 'kuis',
      onClick: () => onSelectTab('kuis'),
    },
    {
      id: 'peta' as const,
      label: 'Peta',
      icon: Compass,
      activeText: 'text-[#58CC02]',
      activeBg: 'bg-emerald-50 border-emerald-200',
      isActive: currentTab === 'peta',
      onClick: () => onSelectTab('peta'),
    },
    {
      id: 'latihan' as const,
      label: 'Latihan',
      icon: Puzzle,
      activeText: 'text-violet-600',
      activeBg: 'bg-violet-50 border-violet-200',
      isActive: isLatihan,
      onClick: () => onSelectTab(currentTab === 'tabel' ? 'tabel' : 'teka_teki'),
    },
    {
      id: 'profil' as const,
      label: 'Profil',
      icon: Smile,
      activeText: 'text-amber-600',
      activeBg: 'bg-amber-50 border-amber-200',
      isActive: isProfil,
      onClick: () => onSelectTab(isProfil ? currentTab : 'karakter'),
    },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t-2 border-slate-200 pb-[env(safe-area-inset-bottom)] print:hidden"
      aria-label="Navigasi Bawah Mobile"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1.5 max-w-md mx-auto relative gap-0.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                sound.playPop();
                tab.onClick();
              }}
              className={`flex flex-col items-center justify-center min-h-[52px] py-1 transition-all duration-150 active:scale-95 cursor-pointer relative z-10 touch-manipulation ${
                tab.isActive ? `${tab.activeText} font-black` : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab.isActive && (
                <motion.div
                  layoutId="bottomNavGlider"
                  className={`absolute inset-x-0.5 inset-y-1 border-2 rounded-2xl -z-10 ${tab.activeBg}`}
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <Icon className="w-5 h-5" strokeWidth={tab.isActive ? 2.6 : 2} />
              <span className="text-[10px] tracking-tight mt-0.5 whitespace-nowrap font-fun font-bold">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
