import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy,
  Sparkles,
  Zap,
  Flame,
  Crown,
  Star,
  Smile,
  Compass,
  Award,
  HeartHandshake,
  Users,
  Medal,
  Lock,
  CheckCircle,
  Shield,
  Swords,
} from 'lucide-react';
import { ALL_BADGES } from '../utils/storage';
import { PlayerStats } from '../types/game';
import { sound } from '../utils/sound';

interface BadgesGalleryProps {
  stats: PlayerStats;
  onClose?: () => void;
}

export const BadgesGallery: React.FC<BadgesGalleryProps> = ({ stats }) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked' | 'boss'>('all');

  const getIcon = (iconName: string, isUnlocked: boolean) => {
    const props = { className: `w-7 h-7 ${isUnlocked ? 'text-white' : 'text-slate-400'}` };
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'Zap':
        return <Zap {...props} />;
      case 'Flame':
        return <Flame {...props} />;
      case 'Crown':
        return <Crown {...props} />;
      case 'Star':
        return <Star {...props} />;
      case 'Trophy':
        return <Trophy {...props} />;
      case 'Smile':
        return <Smile {...props} />;
      case 'Compass':
        return <Compass {...props} />;
      case 'Award':
        return <Award {...props} />;
      case 'HeartHandshake':
        return <HeartHandshake {...props} />;
      case 'Users':
        return <Users {...props} />;
      case 'Medal':
        return <Medal {...props} />;
      case 'Shield':
        return <Shield {...props} />;
      case 'Swords':
        return <Swords {...props} />;
      default:
        return <Award {...props} />;
    }
  };

  const unlockedCount = stats.unlockedBadgeIds.length;
  const totalCount = ALL_BADGES.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  const filteredBadges = ALL_BADGES.filter((badge) => {
    const isUnlocked = stats.unlockedBadgeIds.includes(badge.id);
    if (filter === 'boss') return badge.category === 'boss';
    if (filter === 'unlocked') return isUnlocked;
    if (filter === 'locked') return !isUnlocked;
    return true;
  });

  const bossBadgeCount = ALL_BADGES.filter((b) => b.category === 'boss').length;
  const bossBadgeUnlocked = ALL_BADGES.filter((b) => b.category === 'boss' && stats.unlockedBadgeIds.includes(b.id)).length;

  return (
    <div className="w-full max-w-5xl mx-auto my-2 p-4 sm:p-6 bg-white rounded-3xl border-2 border-slate-200 border-b-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-500" />
            <h2 className="font-fun text-xl sm:text-2xl font-black text-slate-800">
              Lencana Prestasi
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
            Kumpulkan semua lencana dari kuis dan Boss Battle!
          </p>
        </div>

        {/* Progress Pill */}
        <div className="flex items-center sm:flex-col sm:items-end justify-between gap-2 sm:gap-1 bg-slate-50 sm:bg-transparent p-2.5 sm:p-0 rounded-2xl">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Terkumpul</span>
            <span className="font-fun text-lg font-black text-amber-600 tabular-nums">
              {unlockedCount}/{totalCount}
            </span>
          </div>
          <div className="w-28 sm:w-36 h-3 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#58CC02] rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 sm:gap-2 my-4 overflow-x-auto pb-1 relative no-scrollbar">
        {(
          [
            { id: 'all', label: 'Semua' },
            { id: 'boss', label: `Bos (${bossBadgeUnlocked}/${bossBadgeCount})` },
            { id: 'unlocked', label: `Dibuka (${unlockedCount})` },
            { id: 'locked', label: `Terkunci (${totalCount - unlockedCount})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              sound.playPop();
              setFilter(tab.id);
            }}
            className={`relative min-h-[40px] px-4 py-1.5 rounded-2xl text-xs sm:text-sm font-fun font-extrabold whitespace-nowrap transition-colors active:scale-95 flex items-center cursor-pointer z-10 ${
              filter === tab.id
                ? 'text-white'
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            {filter === tab.id && (
              <motion.div
                layoutId="badgeFilterGlider"
                className="absolute inset-0 bg-[#1CB0F6] rounded-2xl -z-10"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Badges Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-2"
        >
        {filteredBadges.map((badge) => {
          const isUnlocked = stats.unlockedBadgeIds.includes(badge.id);
          const isBossBadge = badge.category === 'boss';

          return (
            <div
              key={badge.id}
              className={`relative p-4 rounded-2xl border-2 border-b-4 transition-all flex items-start gap-3 ${
                isUnlocked
                  ? 'bg-white border-amber-300 border-b-amber-400'
                  : 'bg-slate-50/70 border-slate-200 border-b-slate-200 opacity-70'
              }`}
            >
              {/* Badge Icon Emblem */}
              <div
                className={`w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${
                  isUnlocked
                    ? `bg-gradient-to-br ${badge.color} ring-2 ring-amber-300`
                    : 'bg-slate-200 border border-slate-300'
                }`}
              >
                {getIcon(badge.iconName, isUnlocked)}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-sm font-bold text-slate-800 truncate">
                    {badge.title}
                  </h4>
                  {isUnlocked ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug line-clamp-2">
                  {badge.description}
                </p>
                <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                  {isUnlocked ? (
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                      Telah Diraih
                    </span>
                  ) : (
                    <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      Belum Terbuka
                    </span>
                  )}

                  {isBossBadge && (
                    <span className="text-[10px] font-black text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Swords className="w-3 h-3 text-rose-600" />
                      <span>Bos Battle</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
