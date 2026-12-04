import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Compass, Puzzle, Shirt, Medal } from 'lucide-react';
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
  const isAsahOtak = currentTab === 'teka_teki' || currentTab === 'tabel';
  const isPrestasi = currentTab === 'lencana' || currentTab === 'skor' || currentTab === 'karakter';

  const tabs = [
    {
      id: 'kuis' as AppNavTab,
      label: 'Kuis',
      icon: Calculator,
      isActive: currentTab === 'kuis',
      onClick: () => onSelectTab('kuis'),
    },
    {
      id: 'peta' as AppNavTab,
      label: 'Peta',
      icon: Compass,
      isActive: currentTab === 'peta',
      onClick: () => onSelectTab('peta'),
    },
    {
      id: 'asah_otak' as const,
      label: 'Asah Otak',
      icon: Puzzle,
      isActive: isAsahOtak,
      onClick: () => onSelectTab(currentTab === 'tabel' ? 'tabel' : 'teka_teki'),
    },
    {
      id: 'toko' as AppNavTab,
      label: 'Toko',
      icon: Shirt,
      isActive: currentTab === 'toko',
      onClick: () => onSelectTab('toko'),
    },
    {
      id: 'prestasi' as const,
      label: 'Prestasi',
      icon: Medal,
      isActive: isPrestasi,
      onClick: () => onSelectTab(currentTab === 'skor' ? 'skor' : currentTab === 'karakter' ? 'karakter' : 'lencana'),
    },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200/80 shadow-[0_-4px_24px_rgba(15,23,42,0.06)] pb-[env(safe-area-inset-bottom)] print:hidden"
      aria-label="Navigasi Bawah Mobile"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1.5 max-w-md mx-auto relative">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => {
                sound.playPop();
                tab.onClick();
              }}
              className={`flex flex-col items-center justify-center min-h-[52px] py-1 transition-all duration-150 active:scale-95 cursor-pointer relative z-10 touch-manipulation ${
                tab.isActive
                  ? 'text-indigo-600 font-black'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab.isActive && (
                <motion.div
                  layoutId="bottomNavGlider"
                  className="absolute inset-x-1.5 inset-y-1 bg-indigo-50/90 border border-indigo-100/90 rounded-2xl -z-10 shadow-2xs"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <div
                className={`transition-transform duration-200 ${
                  tab.isActive ? 'scale-110 -translate-y-0.5' : 'scale-100'
                }`}
              >
                <Icon
                  className="w-5 h-5"
                  strokeWidth={tab.isActive ? 2.5 : 2}
                />
              </div>
              <span
                className={`text-[10px] tracking-tight mt-0.5 whitespace-nowrap transition-colors font-fun ${
                  tab.isActive ? 'text-indigo-700 font-black' : 'text-slate-500 font-semibold'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

