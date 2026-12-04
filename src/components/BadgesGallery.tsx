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
    <div className="w-full max-w-4xl mx-auto my-4 p-4 md:p-6 bg-white/95 rounded-3xl border-3 border-amber-200 shadow-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-amber-100">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 sm:w-7 sm:h-7 text-amber-500" />
            <h2 className="font-fun text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-800">
              Ruang Lencana Prestasi
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Kumpulkan semua lencana dengan terus giat berlatih dan memecahkan teka-teki matematika!
          </p>
        </div>

        {/* Progress Pill */}
        <div className="flex items-center sm:flex-col sm:items-end justify-between gap-2 sm:gap-0 bg-amber-50 sm:bg-transparent p-2 sm:p-0 rounded-xl">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600">Total Koleksi:</span>
            <span className="font-fun text-lg sm:text-xl font-black text-amber-600 tabular-nums">
              {unlockedCount} / {totalCount}
            </span>
          </div>
          <div className="w-28 sm:w-36 h-2.5 sm:h-3 bg-slate-200 sm:bg-slate-100 rounded-full overflow-hidden mt-0 sm:mt-1.5 border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 sm:gap-2 my-3 sm:my-4 overflow-x-auto pb-1 relative">
        {(
          [
            { id: 'all', label: 'Semua Lencana' },
            { id: 'boss', label: `Lencana Bos (${bossBadgeUnlocked}/${bossBadgeCount})` },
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
            className={`relative min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors active:scale-95 touch-manipulation flex items-center cursor-pointer z-10 ${
              filter === tab.id
                ? 'text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {filter === tab.id && (
              <motion.div
                layoutId="badgeFilterGlider"
                className="absolute inset-0 bg-amber-500 rounded-xl shadow-xs -z-10"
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-2"
        >
        {filteredBadges.map((badge) => {
          const isUnlocked = stats.unlockedBadgeIds.includes(badge.id);
          const isBossBadge = badge.category === 'boss';

          return (
            <div
              key={badge.id}
              className={`relative p-4 rounded-2xl border-2 transition-all duration-200 flex items-start gap-3.5 ${
                isUnlocked
                  ? isBossBadge
                    ? 'bg-gradient-to-br from-amber-50/60 to-rose-50/40 border-amber-300 ring-2 ring-amber-200 shadow-sm hover:shadow-md hover:-translate-y-0.5'
                    : 'bg-white border-amber-200 shadow-sm hover:shadow-md hover:-translate-y-0.5'
                  : 'bg-slate-50/70 border-slate-200 opacity-70'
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
