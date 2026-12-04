import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ShoppingBag,
  Star,
  Check,
  Sparkles,
  Award,
  Crown,
  Glasses,
  Volume2,
  Lock,
  Zap,
  Moon,
  Flame,
  Shield,
  Trophy,
  GraduationCap,
  Rocket,
  Swords,
  Heart,
  Medal,
  Gem,
  Feather,
  Bell,
  Flower2,
  Eye,
  Compass,
  ChevronRight,
} from 'lucide-react';
import { MascotAccessory, MascotId, PlayerStats } from '../types/game';
import { ALL_ACCESSORIES, savePlayerStats } from '../utils/storage';
import { sound } from '../utils/sound';
import { MascotCharacter } from './MascotCharacter';

export const AccessoryIconBadge: React.FC<{ accessory: MascotAccessory; size?: 'sm' | 'lg' }> = ({
  accessory,
  size = 'sm',
}) => {
  const id = accessory.id;
  let IconComp: React.ElementType = Sparkles;

  if (id.includes('scholar')) IconComp = GraduationCap;
  else if (id.includes('crown') || id.includes('golden_cape')) IconComp = Crown;
  else if (id.includes('astro') || id.includes('propeller')) IconComp = Rocket;
  else if (id.includes('knight') || id.includes('shield') || id.includes('viking')) IconComp = Shield;
  else if (id.includes('samurai') || id.includes('pirate') || id.includes('ninja')) IconComp = Swords;
  else if (id.includes('crystal') || id.includes('diamond') || id.includes('necklace')) IconComp = Gem;
  else if (id.includes('heart')) IconComp = Heart;
  else if (id.includes('star') || id.includes('wizard') || id.includes('unicorn') || id.includes('party')) IconComp = Sparkles;
  else if (id.includes('cyber') || id.includes('vr') || id.includes('pixel') || id.includes('laser')) IconComp = Zap;
  else if (id.includes('dragon') || id.includes('phoenix')) IconComp = Flame;
  else if (id.includes('wings') || id.includes('butterfly')) IconComp = Feather;
  else if (id.includes('medal') || id.includes('sash')) IconComp = Medal;
  else if (id.includes('bell')) IconComp = Bell;
  else if (id.includes('flower') || id.includes('clover') || id.includes('mushroom')) IconComp = Flower2;
  else if (id.includes('detective') || id.includes('cowboy')) IconComp = Compass;
  else if (accessory.category === 'glasses') IconComp = Glasses;
  else if (accessory.category === 'hat') IconComp = Crown;
  else if (accessory.category === 'necklace') IconComp = Award;
  else IconComp = Eye;

  const colorStyle =
    accessory.rarity === 'legendaris'
      ? 'bg-amber-50 text-amber-600 border-amber-200'
      : accessory.rarity === 'epik'
      ? 'bg-purple-50 text-purple-600 border-purple-200'
      : accessory.rarity === 'langka'
      ? 'bg-sky-50 text-sky-600 border-sky-200'
      : 'bg-slate-50 text-indigo-600 border-slate-200';

  if (size === 'lg') {
    return (
      <div className={`w-14 h-14 mx-auto my-2 rounded-2xl border flex items-center justify-center shadow-sm ${colorStyle}`}>
        <IconComp className="w-7 h-7" strokeWidth={2.2} />
      </div>
    );
  }

  return (
    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${colorStyle}`}>
      <IconComp className="w-4.5 h-4.5" strokeWidth={2.2} />
    </div>
  );
};

interface MascotWardrobeProps {
  stats: PlayerStats;
  onUpdateStats: (newStats: PlayerStats) => void;
}

export const MascotWardrobe: React.FC<MascotWardrobeProps> = ({ stats, onUpdateStats }) => {
  const [filterCat, setFilterCat] = useState<'all' | 'mascot' | 'hat' | 'glasses' | 'necklace'>('all');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const availableStars = stats.starsAvailable ?? stats.totalStars;
  const ownedIds = new Set(stats.ownedAccessoryIds || ['hat_scholar', 'glass_round', 'neck_bowtie']);
  const equipped = stats.equippedAccessories || {};

  // Exclusive Mascots State & Definitions (100, 150, 200 stars)
  const ownedMascotSet = new Set<MascotId>(stats.ownedMascotIds || ['kiko', 'robi', 'bubu']);
  const [selectedExclusiveId, setSelectedExclusiveId] = useState<'draco' | 'luna' | 'leo' | 'astra'>('draco');

  const EXCLUSIVE_MASCOTS: {
    id: MascotId;
    name: string;
    speciesName: string;
    title: string;
    costStars: number;
    lore: string;
    voiceLine: string;
    badgeId: string;
    themeGradient: string;
    badgeBg: string;
    cardBorder: string;
    tierLabel: string;
    perks: { Icon: React.ElementType; label: string }[];
  }[] = [
    {
      id: 'draco',
      name: 'Draco si Naga Bintang',
      speciesName: 'Naga Kosmik',
      title: 'Naga Penjaga Rahasia Angka',
      costStars: 100,
      lore: 'Hanya penakluk matematika cilik dengan 100 Bintang yang dapat memanggil Draco. Memiliki auman magis dan sayap melayang saat kamu menjawab benar.',
      voiceLine: 'Aum bintang! Aku Draco, naga kosmik pelindung petualanganmu sahabat!',
      badgeId: 'maskot_eksklusif_draco',
      themeGradient: 'from-slate-900 via-indigo-950 to-slate-900',
      badgeBg: 'from-amber-400 to-yellow-500 text-amber-950',
      cardBorder: 'border-amber-400/80',
      tierLabel: 'Tingkat Mitos · 100 Bintang',
      perks: [
        { Icon: Zap, label: 'Suara & Auman Magis' },
        { Icon: Trophy, label: 'Lencana Naga Bintang' },
        { Icon: Sparkles, label: 'Dukungan Semua Aksesoris' },
      ],
    },
    {
      id: 'luna',
      name: 'Luna si Rubah Bulan',
      speciesName: 'Rubah Rembulan',
      title: 'Rubah Tiga Ekor Ahli Hitung Cepat',
      costStars: 100,
      lore: 'Rubah berekor tiga berkilauan yang terlahir dari cahaya rembulan. Cerdik menemukan pola angka tersembunyi dan trik berhitung kilat.',
      voiceLine: 'Yip! Aku Luna si rubah bulan, mari berhitung dengan pikiran jernih dan tenang!',
      badgeId: 'maskot_eksklusif_luna',
      themeGradient: 'from-slate-900 via-sky-950 to-slate-900',
      badgeBg: 'from-cyan-400 to-sky-400 text-sky-950',
      cardBorder: 'border-cyan-400/80',
      tierLabel: 'Tingkat Mitos · 100 Bintang',
      perks: [
        { Icon: Moon, label: 'Suara & Aura Rembulan' },
        { Icon: Trophy, label: 'Lencana Rubah Rembulan' },
        { Icon: Sparkles, label: 'Dukungan Semua Aksesoris' },
      ],
    },
    {
      id: 'leo',
      name: 'Leo si Singa Surya',
      speciesName: 'Singa Emas Kaisar',
      title: 'Kaisar Singa Penguasa Angka',
      costStars: 150,
      lore: 'Singa emas megah bermahkota surya yang memancarkan aura kemenangan matematika bagi penakluk dengan 150 Bintang.',
      voiceLine: 'Auman surya emas! Aku Leo, singa kaisar penakluk segala angka!',
      badgeId: 'maskot_eksklusif_leo',
      themeGradient: 'from-slate-900 via-amber-950 to-slate-900',
      badgeBg: 'from-yellow-400 to-amber-500 text-amber-950',
      cardBorder: 'border-yellow-400/80',
      tierLabel: 'Maha Kaisar · 150 Bintang',
      perks: [
        { Icon: Flame, label: 'Auman Kaisar Surya' },
        { Icon: Crown, label: 'Lencana Kaisar Singa' },
        { Icon: Sparkles, label: 'Aura Surya Keemasan' },
      ],
    },
    {
      id: 'astra',
      name: 'Astra si Unicorn Galaksi',
      speciesName: 'Unicorn Galaksi',
      title: 'Mahadewa Penguasa Semesta Matematika',
      costStars: 200,
      lore: 'Tingkat puncak bagi jawara sejati dengan 200 Bintang. Memiliki tanduk kristal emas ajaib dan aura galaksi pelangi.',
      voiceLine: 'Neiiiigh! Aku Astra, keajaiban galaksi kosmik membimbing langkahmu sahabat!',
      badgeId: 'maskot_eksklusif_astra',
      themeGradient: 'from-slate-900 via-purple-950 to-slate-900',
      badgeBg: 'from-fuchsia-400 to-pink-500 text-white',
      cardBorder: 'border-fuchsia-400/80',
      tierLabel: 'Mahadewa Kosmik · 200 Bintang',
      perks: [
        { Icon: Sparkles, label: 'Ringkik Kosmik Ajaib' },
        { Icon: Trophy, label: 'Lencana Galaksi Tertinggi' },
        { Icon: Shield, label: 'Tanduk Kristal Berkilau' },
      ],
    },
  ];

  const currentExclusiveMascot =
    EXCLUSIVE_MASCOTS.find((m) => m.id === selectedExclusiveId) || EXCLUSIVE_MASCOTS[0];
  const isCurrentExclusiveOwned = ownedMascotSet.has(currentExclusiveMascot.id);
  const isCurrentExclusiveActive = stats.selectedMascot === currentExclusiveMascot.id;

  const handleBuyOrEquipMascot = (mascot: typeof EXCLUSIVE_MASCOTS[0]) => {
    const isOwned = ownedMascotSet.has(mascot.id);

    if (isOwned) {
      sound.playTriumph();
      const updated: PlayerStats = {
        ...stats,
        selectedMascot: mascot.id,
      };
      onUpdateStats(updated);
      savePlayerStats(updated);
      setFeedbackMsg(`${mascot.name} kini menjadi maskot aktifmu!`);
      setTimeout(() => setFeedbackMsg(null), 3000);
      return;
    }

    if (availableStars < mascot.costStars) {
      sound.playEncouragingWrong();
      setFeedbackMsg(
        `Bintangmu belum cukup (${availableStars}/${mascot.costStars} Bintang). Kumpulkan ${
          mascot.costStars - availableStars
        } Bintang lagi dari kuis dan peta petualangan!`
      );
      setTimeout(() => setFeedbackMsg(null), 3500);
      return;
    }

    // Purchase exclusive mascot!
    sound.playTriumph();
    confetti({
      particleCount: 130,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#F59E0B', '#38BDF8', '#8B5CF6', '#FBBF24', '#6366F1', '#EC4899', '#10B981'],
    });

    const newOwnedMascots: MascotId[] = [...Array.from(ownedMascotSet), mascot.id];
    const newUnlockedBadges = new Set(stats.unlockedBadgeIds || []);
    newUnlockedBadges.add(mascot.badgeId);

    const updated: PlayerStats = {
      ...stats,
      starsAvailable: availableStars - mascot.costStars,
      ownedMascotIds: newOwnedMascots,
      selectedMascot: mascot.id,
      unlockedBadgeIds: Array.from(newUnlockedBadges),
    };

    onUpdateStats(updated);
    savePlayerStats(updated);
    setFeedbackMsg(
      `Selamat! Kamu berhasil membuka ${mascot.name} seharga ${mascot.costStars} Bintang dan meraih Lencana Legendaris!`
    );
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const handleBuyOrEquip = (acc: MascotAccessory) => {
    const isOwned = ownedIds.has(acc.id);

    if (isOwned) {
      // Toggle equip / unequip
      sound.playPop();
      const currentEquipped = equipped[acc.category as keyof typeof equipped];
      const isAlreadyEquipped = currentEquipped === acc.id;

      const newEquipped = { ...equipped };
      if (isAlreadyEquipped) {
        delete newEquipped[acc.category as keyof typeof newEquipped];
      } else {
        newEquipped[acc.category as keyof typeof newEquipped] = acc.id;
      }

      const updated: PlayerStats = {
        ...stats,
        equippedAccessories: newEquipped,
      };
      onUpdateStats(updated);
      savePlayerStats(updated);
      setFeedbackMsg(isAlreadyEquipped ? `${acc.name} dilepas!` : `${acc.name} berhasil dipakai!`);
      setTimeout(() => setFeedbackMsg(null), 2500);
    } else {
      // Purchase
      if (availableStars < acc.costStars) {
        sound.playEncouragingWrong();
        setFeedbackMsg(`Bintangmu belum cukup (${acc.costStars} Bintang). Ayo selesaikan kuis untuk mengumpulkan bintang!`);
        setTimeout(() => setFeedbackMsg(null), 3000);
        return;
      }

      sound.playTriumph();
      const newOwned = [...Array.from(ownedIds), acc.id];
      const newEquipped = {
        ...equipped,
        [acc.category]: acc.id,
      };

      const updated: PlayerStats = {
        ...stats,
        starsAvailable: availableStars - acc.costStars,
        ownedAccessoryIds: newOwned,
        equippedAccessories: newEquipped,
      };
      onUpdateStats(updated);
      savePlayerStats(updated);
      setFeedbackMsg(`Hore! ${acc.name} berhasil dibeli dan langsung dipakai!`);
      setTimeout(() => setFeedbackMsg(null), 3000);
    }
  };

  const handleUnequipAll = () => {
    sound.playPop();
    const updated: PlayerStats = {
      ...stats,
      equippedAccessories: {},
    };
    onUpdateStats(updated);
    savePlayerStats(updated);
    setFeedbackMsg('Semua aksesoris berhasil dilepas!');
    setTimeout(() => setFeedbackMsg(null), 2500);
  };

  const filteredAccessories = ALL_ACCESSORIES.filter((a) => {
    if (filterCat === 'all') return true;
    return a.category === filterCat;
  });

  return (
    <div className="w-full max-w-4xl mx-auto my-4 space-y-5">
      {/* Studio Header & Mascot Showcase */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Store Branding & Live Runway */}
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left flex-1 min-w-0">
            <div className="shrink-0 p-2 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center">
              <MascotCharacter
                mascotId={stats.selectedMascot}
                mood="happy"
                size="md"
                showSpeech={false}
                equippedAccessories={stats.equippedAccessories}
              />
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700">
                <ShoppingBag className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Toko Kostum & Maskot Sahabat</span>
              </div>
              <h2 className="font-fun text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                Ruang Gaya & Koleksi Maskot
              </h2>
              <p className="text-xs text-slate-500 max-w-md leading-relaxed">
                Tukarkan tabungan bintang hasil belajar untuk menghias karakter atau mengadopsi maskot eksklusif.
              </p>

              {/* Equipped accessories indicator */}
              <div className="pt-2 flex flex-wrap items-center gap-1.5 justify-center sm:justify-start">
                <span className="text-[11px] font-bold text-slate-400 mr-1">Dipakai:</span>
                {ALL_ACCESSORIES.filter((a) => Object.values(equipped).includes(a.id)).map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-50 border border-amber-200 text-amber-900 rounded-lg text-xs font-bold"
                  >
                    <span>{item.name}</span>
                  </span>
                ))}
                {Object.values(equipped).filter(Boolean).length === 0 && (
                  <span className="text-xs text-slate-400 italic">Belum ada aksesoris</span>
                )}
                {Object.values(equipped).filter(Boolean).length > 0 && (
                  <button
                    type="button"
                    onClick={handleUnequipAll}
                    className="text-[11px] font-bold text-rose-600 hover:text-rose-800 ml-1.5 underline cursor-pointer"
                  >
                    Lepas Semua
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right: Star Bank */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full sm:w-auto">
            {/* Stars Balance */}
            <div className="flex items-center gap-3 bg-amber-50/80 px-4 py-3 rounded-2xl border border-amber-200/90 shadow-2xs">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center shrink-0 shadow-xs">
                <Star className="w-5 h-5 fill-amber-950 text-amber-950" />
              </div>
              <div>
                <p className="text-[10px] text-amber-800/80 font-bold uppercase tracking-wider">Tabungan Bintang</p>
                <p className="font-fun text-xl font-black text-amber-950 tabular-nums">
                  {availableStars} <span className="text-xs font-normal text-amber-800/80">Bintang</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {feedbackMsg && (
          <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs font-bold text-emerald-800">
            {feedbackMsg}
          </div>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 relative no-scrollbar">
        {(
          [
            { id: 'all', label: 'Semua Koleksi', Icon: Sparkles },
            { id: 'mascot', label: 'Maskot Eksklusif', Icon: Crown },
            { id: 'hat', label: 'Topi & Mahkota', Icon: Crown },
            { id: 'glasses', label: 'Kacamata', Icon: Glasses },
            { id: 'necklace', label: 'Medali & Sayap', Icon: Award },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              sound.playPop();
              setFilterCat(tab.id);
            }}
            className={`relative min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors active:scale-95 touch-manipulation flex items-center gap-2 cursor-pointer z-10 ${
              filterCat === tab.id
                ? 'text-white font-black'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            {filterCat === tab.id && (
              <motion.div
                layoutId="wardrobeTabGlider"
                className="absolute inset-0 bg-indigo-600 rounded-xl shadow-xs -z-10"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <tab.Icon className="w-4 h-4 shrink-0" strokeWidth={2.2} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Compact Exclusive Mascot Teaser Banner when in 'all' view */}
      {filterCat === 'all' && (
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-4 border border-indigo-400/30 text-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-fun text-sm sm:text-base font-black text-amber-300">
                  4 Maskot Eksklusif Legendaris
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-indigo-200">
                  Draco · Luna · Leo · Astra
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Buka sahabat naga bintang, rubah bulan, singa surya, dan unicorn galaksi dengan tabungan bintangmu!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setFilterCat('mascot');
            }}
            className="w-full sm:w-auto min-h-[38px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-amber-950 font-fun font-black text-xs rounded-xl transition-all flex items-center justify-center gap-1 shrink-0 cursor-pointer"
          >
            <span>Lihat Maskot</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* EXCLUSIVE MASCOT HERO CARD: DRACO, LUNA, LEO, ASTRA (Full View in 'mascot' tab) */}
      {filterCat === 'mascot' && (
        <div
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${currentExclusiveMascot.themeGradient} border ${currentExclusiveMascot.cardBorder} p-5 sm:p-7 shadow-lg text-white transition-all duration-300`}
        >
          {/* Subtle cosmic aura background sparkles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          {/* Exclusive Mascot Switcher Tabs */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-black/40 rounded-2xl border border-white/10">
              {EXCLUSIVE_MASCOTS.map((m) => {
                const isSelected = selectedExclusiveId === m.id;
                const isOwned = ownedMascotSet.has(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setSelectedExclusiveId(m.id as any);
                    }}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-fun font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-sm font-black'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{m.name.split(' ')[0]}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-black/20 font-bold">
                      {m.costStars} Bintang
                    </span>
                    {isOwned && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" strokeWidth={3} />}
                  </button>
                );
              })}
            </div>

            <div className={`inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r ${currentExclusiveMascot.badgeBg} rounded-full text-xs font-black shadow-xs tracking-wide`}>
              <Crown className="w-3.5 h-3.5" />
              <span>{currentExclusiveMascot.tierLabel}</span>
            </div>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left Column: Lore, Details & Adoption Perks */}
            <div className="flex-1 text-center md:text-left space-y-3">
              <div>
                <h3 className="font-fun text-2xl sm:text-3xl font-black text-amber-300 leading-tight">
                  {currentExclusiveMascot.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-cyan-200 mt-1">
                  {currentExclusiveMascot.title}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                {currentExclusiveMascot.lore}
              </p>

              {/* Special Perks Badges */}
              <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-1">
                {currentExclusiveMascot.perks.map((p, idx) => {
                  const PerkIcon = p.Icon;
                  return (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-xs border border-white/20 rounded-xl text-xs font-bold text-slate-200"
                    >
                      <PerkIcon className="w-3.5 h-3.5 text-amber-300" />
                      <span>{p.label}</span>
                    </span>
                  );
                })}
              </div>

              {/* Star Progress Bar (if unowned) */}
              {!isCurrentExclusiveOwned && (
                <div className="pt-2 max-w-md mx-auto md:mx-0">
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span className="text-slate-300">Tabungan Bintang:</span>
                    <span className="text-amber-300 tabular-nums font-black">
                      {availableStars} / {currentExclusiveMascot.costStars} Bintang
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/80 p-0.5">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 rounded-full transition-all duration-500 shadow-xs"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(5, (availableStars / currentExclusiveMascot.costStars) * 100)
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Live Mascot Preview & Action Button */}
            <div className="flex flex-col items-center justify-center p-4 bg-white/5 border border-white/20 rounded-3xl shrink-0 w-full md:w-72 text-center backdrop-blur-xs">
              <div className="relative py-2">
                <MascotCharacter
                  key={currentExclusiveMascot.id}
                  mascotId={currentExclusiveMascot.id}
                  mood="happy"
                  size="md"
                  showSpeech={false}
                  equippedAccessories={isCurrentExclusiveActive ? stats.equippedAccessories : undefined}
                />
              </div>

              {/* Audio Test Voice button */}
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  sound.speakIndonesian(currentExclusiveMascot.voiceLine);
                }}
                className="mt-2 mb-3 inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white border border-white/30 rounded-full text-xs font-bold transition-all active:scale-95 cursor-pointer"
                title={`Dengarkan suara ${currentExclusiveMascot.name}`}
              >
                <Volume2 className="w-3.5 h-3.5 text-cyan-300" />
                <span>Dengarkan Suara Maskot</span>
              </button>

              {/* Action Button */}
              {isCurrentExclusiveActive ? (
                <div className="w-full min-h-[46px] px-4 py-2.5 bg-emerald-500/20 border-2 border-emerald-400/80 text-emerald-300 font-fun font-black text-xs sm:text-sm rounded-2xl flex items-center justify-center gap-1.5 shadow-sm">
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Maskot Aktif Digunakan</span>
                </div>
              ) : isCurrentExclusiveOwned ? (
                <button
                  type="button"
                  onClick={() => handleBuyOrEquipMascot(currentExclusiveMascot)}
                  className="w-full min-h-[46px] px-4 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-500 text-amber-950 font-fun font-black text-xs sm:text-sm rounded-2xl border-b-3 border-amber-700 active:border-b-0 active:translate-y-0.5 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Pilih Jadi Maskot Aktif</span>
                </button>
              ) : availableStars >= currentExclusiveMascot.costStars ? (
                <button
                  type="button"
                  onClick={() => handleBuyOrEquipMascot(currentExclusiveMascot)}
                  className="w-full min-h-[48px] px-4 py-3 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:from-amber-500 hover:to-yellow-400 text-amber-950 font-fun font-black text-sm rounded-2xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer animate-bounce-gentle active:scale-95"
                >
                  <Crown className="w-4 h-4" />
                  <span>Beli & Buka {currentExclusiveMascot.speciesName} ({currentExclusiveMascot.costStars} Bintang)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleBuyOrEquipMascot(currentExclusiveMascot)}
                  className="w-full min-h-[46px] px-4 py-2.5 bg-slate-800/90 border border-slate-700 text-slate-400 font-fun font-bold text-xs rounded-2xl flex items-center justify-center gap-1.5 cursor-not-allowed"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Kurang {currentExclusiveMascot.costStars - availableStars} Bintang</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Accessories Grid: 2 columns on mobile, 3 on tablet/desktop */}
      {filterCat !== 'mascot' && (
      <AnimatePresence mode="wait">
        <motion.div
          key={filterCat}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4"
        >
        {filteredAccessories.map((acc) => {
          const isOwned = ownedIds.has(acc.id);
          const isEquipped = equipped[acc.category as keyof typeof equipped] === acc.id;
          const canAfford = availableStars >= acc.costStars;

          const rarityTag =
            acc.rarity === 'legendaris'
              ? { label: 'Legendaris', cls: 'bg-amber-100 text-amber-900 border-amber-300' }
              : acc.rarity === 'epik'
              ? { label: 'Epik', cls: 'bg-purple-100 text-purple-900 border-purple-300' }
              : acc.rarity === 'langka'
              ? { label: 'Langka', cls: 'bg-blue-100 text-blue-900 border-blue-300' }
              : { label: 'Biasa', cls: 'bg-slate-100 text-slate-700 border-slate-200' };

          return (
            <div
              key={acc.id}
              className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                isEquipped
                  ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-300 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2 gap-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <AccessoryIconBadge accessory={acc} size="sm" />
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border truncate ${rarityTag.cls}`}>
                      {rarityTag.label}
                    </span>
                  </div>
                  {isEquipped ? (
                    <span className="text-[10px] font-black text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full flex items-center gap-0.5 shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                      <span>Dipakai</span>
                    </span>
                  ) : isOwned ? (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
                      Milik
                    </span>
                  ) : (
                    <span className="text-xs font-black text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1 shrink-0">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      <span>{acc.costStars}</span>
                    </span>
                  )}
                </div>

                <h4 className="font-fun text-sm sm:text-base font-black text-slate-800 leading-tight line-clamp-1">
                  {acc.name}
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-snug line-clamp-2">
                  {acc.description}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleBuyOrEquip(acc)}
                  className={`w-full min-h-[40px] py-1.5 px-3 rounded-xl font-fun font-bold text-xs transition-all active:scale-95 touch-manipulation flex items-center justify-center gap-1 cursor-pointer ${
                    isEquipped
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      : isOwned
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                      : canAfford
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  }`}
                >
                  {isEquipped ? (
                    'Lepas'
                  ) : isOwned ? (
                    'Pakai'
                  ) : canAfford ? (
                    `Beli (${acc.costStars} Bintang)`
                  ) : (
                    `Kurang ${acc.costStars - availableStars} Bintang`
                  )}
                </button>
              </div>
            </div>
          );
        })}
        </motion.div>
      </AnimatePresence>
      )}
    </div>
  );
};
