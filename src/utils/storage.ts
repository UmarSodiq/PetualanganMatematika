import { Badge, DailyQuestProgress, MascotAccessory, MascotId, PlayerStats, QuizResult } from '../types/game';

export const DAILY_QUEST_TARGET_QUIZZES = 3;
export const DAILY_QUEST_TARGET_CORRECT = 15;
export const DAILY_QUEST_REWARD_STARS = 10;

function getTodayDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const ALL_BADGES: Badge[] = [
  {
    id: 'pemula_pertama',
    title: 'Langkah Pertama',
    description: 'Menjawab 1 soal pertama dengan benar!',
    iconName: 'Sparkles',
    color: 'from-amber-400 to-yellow-500',
    category: 'pemula',
  },
  {
    id: 'streak_3',
    title: 'Bintang Tiga',
    description: 'Menjawab 3 soal benar berturut-turut tanpa jeda salah.',
    iconName: 'Zap',
    color: 'from-emerald-400 to-teal-500',
    category: 'streak',
  },
  {
    id: 'streak_5',
    title: 'Kilat Petir Beruntun',
    description: 'Hebat! Mencapai 5 streak jawaban benar beruntun.',
    iconName: 'Flame',
    color: 'from-orange-400 to-rose-500',
    category: 'streak',
  },
  {
    id: 'streak_10',
    title: 'Sang Tak Terkalahkan',
    description: 'Luar biasa! 10 streak berturut-turut bak master matematika.',
    iconName: 'Crown',
    color: 'from-purple-500 to-indigo-600',
    category: 'streak',
  },
  {
    id: 'bintang_3',
    title: 'Tiga Bintang Sempurna',
    description: 'Mendapatkan 3 Bintang Emas dalam satu sesi kuis!',
    iconName: 'Star',
    color: 'from-yellow-400 to-amber-500',
    category: 'skor',
  },
  {
    id: 'skor_200',
    title: 'Juara Angka 200',
    description: 'Meraih skor 200 poin atau lebih dalam satu permainan.',
    iconName: 'Trophy',
    color: 'from-blue-500 to-cyan-500',
    category: 'skor',
  },
  {
    id: 'kelas1_selesai',
    title: 'Petualang Cilik SD 1-2',
    description: 'Menyelesaikan kuis tingkat Kelas 1-2 dengan ceria.',
    iconName: 'Smile',
    color: 'from-pink-400 to-rose-400',
    category: 'operasi',
  },
  {
    id: 'kelas3_selesai',
    title: 'Penjelajah Pintar SD 3-4',
    description: 'Menyelesaikan kuis perkalian & penjumlahan Kelas 3-4.',
    iconName: 'Compass',
    color: 'from-teal-400 to-emerald-600',
    category: 'operasi',
  },
  {
    id: 'kelas5_selesai',
    title: 'Jagoan Tangguh SD 5-6',
    description: 'Menuntaskan tantangan hitung tingkat Kelas 5-6.',
    iconName: 'Award',
    color: 'from-indigo-400 to-violet-600',
    category: 'operasi',
  },
  {
    id: 'pantang_menyerah',
    title: 'Pahlawan Gigih',
    description: 'Terus berusaha dan menuntaskan kuis sampai akhir.',
    iconName: 'HeartHandshake',
    color: 'from-red-400 to-rose-500',
    category: 'semangat',
  },
  {
    id: 'sahabat_semua',
    title: 'Sahabat Sejati',
    description: 'Bermain kuis bersama Kiko, Robi, dan Bubu.',
    iconName: 'Users',
    color: 'from-sky-400 to-blue-500',
    category: 'semangat',
  },
  {
    id: 'kolektor_bintang',
    title: 'Kolektor 15 Bintang',
    description: 'Mengumpulkan total 15 Bintang Emas dari kuis matematika.',
    iconName: 'Medal',
    color: 'from-amber-500 to-yellow-600',
    category: 'skor',
  },
  {
    id: 'speed_runner',
    title: 'Kilat 60 Detik',
    description: 'Menjawab minimal 6 soal benar dalam Mode Time Attack 60 detik!',
    iconName: 'Zap',
    color: 'from-orange-500 to-rose-600',
    category: 'streak',
  },
  {
    id: 'quest_harian_juara',
    title: 'Pahlawan Misi Harian',
    description: 'Menyelesaikan Quest Harian (3 kuis & minimal 15 jawaban benar) dalam satu hari!',
    iconName: 'Award',
    color: 'from-amber-500 to-orange-500',
    category: 'semangat',
  },
  {
    id: 'maskot_eksklusif_draco',
    title: 'Penunggang Naga Bintang',
    description: 'Membuka dan mengadopsi Draco si Naga Bintang Legendaris di Toko seharga 100 Bintang!',
    iconName: 'Crown',
    color: 'from-amber-400 via-purple-500 to-indigo-600',
    category: 'boss',
  },
  {
    id: 'maskot_eksklusif_luna',
    title: 'Penjaga Rubah Rembulan',
    description: 'Membuka dan mengadopsi Luna si Rubah Bulan Ajaib di Toko seharga 100 Bintang!',
    iconName: 'Sparkles',
    color: 'from-cyan-400 via-sky-500 to-indigo-600',
    category: 'boss',
  },
  {
    id: 'maskot_eksklusif_leo',
    title: 'Kaisar Singa Surya',
    description: 'Membuka Leo si Singa Emas Kaisar Surya di Toko seharga 150 Bintang!',
    iconName: 'Crown',
    color: 'from-yellow-400 via-amber-500 to-orange-600',
    category: 'boss',
  },
  {
    id: 'maskot_eksklusif_astra',
    title: 'Mahadewa Unicorn Galaksi',
    description: 'Puncak Prestasi! Membuka Astra si Unicorn Galaksi Pelangi seharga 200 Bintang!',
    iconName: 'Sparkles',
    color: 'from-fuchsia-400 via-purple-500 to-cyan-500',
    category: 'boss',
  },
  // 8 LENCANA KHUSUS BOSS BATTLE (Setiap kelipatan 5: Pos 5 & Pos 10)
  {
    id: 'boss_katak_pohon',
    title: 'Penakluk Panglima Katak',
    description: 'Menang Boss Battle Pos 1-5 melawan Panglima Katak Pohon di Hutan Penjumlahan!',
    iconName: 'Shield',
    color: 'from-emerald-400 via-teal-500 to-green-600',
    category: 'boss',
  },
  {
    id: 'boss_raja_tupai',
    title: 'Penakluk Raja Tupai',
    description: 'Menang Boss Battle Pos 1-10 melawan Raja Tupai Bijak di Hutan Penjumlahan!',
    iconName: 'Crown',
    color: 'from-emerald-500 via-teal-500 to-emerald-700',
    category: 'boss',
  },
  {
    id: 'boss_monster_lumpur',
    title: 'Penjinak Monster Lumpur',
    description: 'Menumbangkan Monster Lumpur Rawa Pos 2-5 di Lembah Pengurangan!',
    iconName: 'Swords',
    color: 'from-amber-600 via-orange-600 to-yellow-700',
    category: 'boss',
  },
  {
    id: 'boss_golem_batu',
    title: 'Penghancur Golem Batu',
    description: 'Menumbangkan Golem Batu Raksasa Pos 2-10 Lembah Pengurangan dalam batas waktu ketat!',
    iconName: 'Flame',
    color: 'from-amber-500 via-orange-500 to-amber-700',
    category: 'boss',
  },
  {
    id: 'boss_serigala_badai',
    title: 'Penjinak Serigala Badai',
    description: 'Menaklukkan Serigala Badai Petir Pos 3-5 di lereng Gunung Matematika!',
    iconName: 'Zap',
    color: 'from-blue-500 via-indigo-500 to-cyan-600',
    category: 'boss',
  },
  {
    id: 'boss_garuda_emas',
    title: 'Penjinak Garuda Emas',
    description: 'Menaklukkan Garuda Emas Perkalian Kilat Pos 3-10 di puncak badai Gunung Matematika!',
    iconName: 'Zap',
    color: 'from-sky-500 via-blue-500 to-indigo-700',
    category: 'boss',
  },
  {
    id: 'boss_ksatria_zirah',
    title: 'Penakluk Ksatria Zirah',
    description: 'Mengalahkan Ksatria Zirah Besi Pos 4-5 di benteng Kastil KABATAKU!',
    iconName: 'Award',
    color: 'from-purple-500 via-violet-600 to-indigo-700',
    category: 'boss',
  },
  {
    id: 'boss_naga_bintang',
    title: 'Legenda Pembasmi Naga',
    description: 'Juara Tertinggi! Menguasai urutan operasi KABATAKU dan menundukkan Naga Bintang Pamungkas Pos 4-10!',
    iconName: 'Trophy',
    color: 'from-purple-600 via-pink-600 to-rose-700',
    category: 'boss',
  },
];

export const ALL_ACCESSORIES: MascotAccessory[] = [
  // ===================== TOPI & MAHKOTA (8 ITEM) =====================
  {
    id: 'hat_scholar',
    name: 'Topi Sarjana Cilik',
    category: 'hat',
    costStars: 0,
    description: 'Topi toga untuk pelajar rajin dan pintar!',
    rarity: 'biasa',
  },
  {
    id: 'hat_crown',
    name: 'Mahkota Emas Juara',
    category: 'hat',
    costStars: 10,
    description: 'Mahkota megah untuk raja dan ratu matematika!',
    rarity: 'langka',
  },
  {
    id: 'hat_pirate',
    name: 'Topi Bajak Laut',
    category: 'hat',
    costStars: 20,
    description: 'Petualang pemberani penakluk angka samudera!',
    rarity: 'langka',
  },
  {
    id: 'hat_astro',
    name: 'Helm Astronot Galaxy',
    category: 'hat',
    costStars: 25,
    description: 'Terbang tinggi menembus bintang-bintang!',
    rarity: 'epik',
  },
  {
    id: 'hat_wizard',
    name: 'Topi Penyihir Bintang',
    category: 'hat',
    costStars: 22,
    description: 'Topi sihir bertabur bintang untuk mantra berhitung kilat!',
    rarity: 'epik',
  },
  {
    id: 'hat_knight',
    name: 'Helm Ksatria Perak',
    category: 'hat',
    costStars: 28,
    description: 'Helm baja perkasa pembasmi soal-soal tersulit!',
    rarity: 'epik',
  },
  {
    id: 'hat_crystal_crown',
    name: 'Mahkota Kristal Es Abadi',
    category: 'hat',
    costStars: 35,
    description: 'Mahkota kristal berkilauan es kutub para jawara!',
    rarity: 'legendaris',
  },
  {
    id: 'hat_samurai',
    name: 'Helm Kabuto Samurai',
    category: 'hat',
    costStars: 32,
    description: 'Helm ksatria samurai dengan lambang bulan sabit emas!',
    rarity: 'legendaris',
  },

  // ===================== KACAMATA & TOPENG (8 ITEM) =====================
  {
    id: 'glass_round',
    name: 'Kacamata Bulat Pintar',
    category: 'glasses',
    costStars: 0,
    description: 'Kacamata klasik yang membuat tampilan makin cerdas!',
    rarity: 'biasa',
  },
  {
    id: 'glass_cool',
    name: 'Kacamata Hitam Keren',
    category: 'glasses',
    costStars: 8,
    description: 'Tampil percaya diri dan penuh gaya saat berhitung!',
    rarity: 'biasa',
  },
  {
    id: 'glass_star',
    name: 'Kacamata Bintang Ceria',
    category: 'glasses',
    costStars: 12,
    description: 'Kacamata berbentuk bintang kemilau!',
    rarity: 'biasa',
  },
  {
    id: 'glass_hero',
    name: 'Topeng Pahlawan Super',
    category: 'glasses',
    costStars: 22,
    description: 'Topeng misterius sang pelindung dimensi matematika!',
    rarity: 'langka',
  },
  {
    id: 'glass_vr',
    name: 'Kacamata VR Masa Depan',
    category: 'glasses',
    costStars: 25,
    description: 'Melihat angka-angka mengambang di dunia hologram 3D!',
    rarity: 'epik',
  },
  {
    id: 'glass_pixel',
    name: 'Kacamata Pixel 8-Bit',
    category: 'glasses',
    costStars: 20,
    description: 'Kacamata kotak-kotak retro para juara gamer sejati!',
    rarity: 'epik',
  },
  {
    id: 'glass_cyber',
    name: 'Visor Cyberpunk Neon',
    category: 'glasses',
    costStars: 30,
    description: 'Pelindung mata neon berkilau dengan sensor kalkulator!',
    rarity: 'legendaris',
  },
  {
    id: 'glass_golden_mask',
    name: 'Topeng Emas Karnaval',
    category: 'glasses',
    costStars: 28,
    description: 'Topeng pesta dansa bangsawan dengan hiasan emas murni!',
    rarity: 'legendaris',
  },

  // ===================== KALUNG, DASI & SAYAP (8 ITEM) =====================
  {
    id: 'neck_bowtie',
    name: 'Dasi Kupu-Kupu Merah',
    category: 'necklace',
    costStars: 0,
    description: 'Dasi formal yang manis dan menggemaskan.',
    rarity: 'biasa',
  },
  {
    id: 'neck_medal',
    name: 'Medali Emas Juara 1',
    category: 'necklace',
    costStars: 15,
    description: 'Simbol kejayaan seorang juara sejati!',
    rarity: 'langka',
  },
  {
    id: 'neck_scarf',
    name: 'Syal Pelangi Hangat',
    category: 'necklace',
    costStars: 18,
    description: 'Syal rajut penuh warna yang nyaman dipakai.',
    rarity: 'biasa',
  },
  {
    id: 'neck_cape',
    name: 'Jubah Merah Pahlawan',
    category: 'necklace',
    costStars: 26,
    description: 'Jubah berkibar gagah saat memecahkan rekor streak!',
    rarity: 'epik',
  },
  {
    id: 'neck_wings',
    name: 'Sayap Peri Berkilauan',
    category: 'necklace',
    costStars: 30,
    description: 'Sepasang sayap bercahaya pembawa keberuntungan!',
    rarity: 'epik',
  },
  {
    id: 'neck_necklace',
    name: 'Kalung Mutiara Samudera',
    category: 'necklace',
    costStars: 22,
    description: 'Kilau mutiara indah penambah pesona maskotmu!',
    rarity: 'langka',
  },
  {
    id: 'neck_dragon_wings',
    name: 'Sayap Naga Api Perkasa',
    category: 'necklace',
    costStars: 38,
    description: 'Sayap naga merah membara yang membakar segala keraguan!',
    rarity: 'legendaris',
  },
  {
    id: 'neck_golden_cape',
    name: 'Jubah Kaisar Emas Megah',
    category: 'necklace',
    costStars: 36,
    description: 'Jubah keemasan mewah bertepi bulu putih sang penguasa!',
    rarity: 'legendaris',
  },
];

export function openBossMysteryChest(stats: PlayerStats): {
  updatedStats: PlayerStats;
  rewardAccessory: MascotAccessory | null;
  bonusStars: number;
} {
  const owned = new Set(stats.ownedAccessoryIds || []);
  const unowned = ALL_ACCESSORIES.filter((a) => !owned.has(a.id));

  let rewardAccessory: MascotAccessory | null = null;
  let bonusStars = 10; // Bonus stars awarded with chest

  if (unowned.length > 0) {
    // Favor epic & legendary when defeating bosses!
    const weightedUnowned = [...unowned];
    // Add extra copies of rarer items to increase excitement
    unowned.forEach((item) => {
      if (item.rarity === 'legendaris' || item.rarity === 'epik') {
        weightedUnowned.push(item);
      }
    });
    const pickedIdx = Math.floor(Math.random() * weightedUnowned.length);
    rewardAccessory = weightedUnowned[pickedIdx];
    owned.add(rewardAccessory.id);
  } else {
    // If all accessories are already unlocked, give a big star jackpot!
    bonusStars = 35;
  }

  const updatedStats: PlayerStats = {
    ...stats,
    totalStars: stats.totalStars + bonusStars,
    starsAvailable: (stats.starsAvailable || 0) + bonusStars,
    ownedAccessoryIds: Array.from(owned),
  };

  savePlayerStats(updatedStats);
  return { updatedStats, rewardAccessory, bonusStars };
}

const STATS_KEY = 'math_kids_stats_v1';
const VALID_MASCOT_IDS: MascotId[] = ['kiko', 'robi', 'bubu', 'draco', 'luna', 'leo', 'astra'];
const VALID_MASCOT_SET = new Set<string>(VALID_MASCOT_IDS);
const VALID_BADGE_SET = new Set<string>(ALL_BADGES.map((b) => b.id));
const VALID_ACCESSORY_SET = new Set<string>(ALL_ACCESSORIES.map((a) => a.id));

function createDefaultDailyQuest(): DailyQuestProgress {
  return {
    date: getTodayDateKey(),
    quizzesCompleted: 0,
    correctAnswers: 0,
    claimed: false,
    rewardStars: DAILY_QUEST_REWARD_STARS,
  };
}

export function getInitialStats(): PlayerStats {
  if (typeof window === 'undefined') {
    return createDefaultStats();
  }
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return createDefaultStats();
    const parsed = JSON.parse(raw);
    const totalStars = parsed.totalStars || 0;
    const starsAvailable = typeof parsed.starsAvailable === 'number' ? parsed.starsAvailable : totalStars;
    const todayKey = getTodayDateKey();
    const dailyQuest = parsed.dailyQuest && parsed.dailyQuest.date === todayKey
      ? parsed.dailyQuest
      : createDefaultDailyQuest();

    const selectedMascot: MascotId = VALID_MASCOT_SET.has(parsed.selectedMascot)
      ? parsed.selectedMascot
      : 'kiko';
    const ownedMascotIds: MascotId[] = Array.isArray(parsed.ownedMascotIds)
      ? parsed.ownedMascotIds.filter((id: string): id is MascotId => VALID_MASCOT_SET.has(id))
      : ['kiko', 'robi', 'bubu'];
    if (ownedMascotIds.length === 0) ownedMascotIds.push('kiko', 'robi', 'bubu');

    const ownedAccessoryIds: string[] = Array.isArray(parsed.ownedAccessoryIds)
      ? parsed.ownedAccessoryIds.filter((id: string) => VALID_ACCESSORY_SET.has(id))
      : ['hat_scholar', 'glass_round', 'neck_bowtie'];

    const rawEquipped = parsed.equippedAccessories || {};
    const equippedAccessories = {
      hat: VALID_ACCESSORY_SET.has(rawEquipped.hat) ? rawEquipped.hat : undefined,
      glasses: VALID_ACCESSORY_SET.has(rawEquipped.glasses) ? rawEquipped.glasses : undefined,
      necklace: VALID_ACCESSORY_SET.has(rawEquipped.necklace) ? rawEquipped.necklace : undefined,
    };

    const unlockedBadgeIds: string[] = Array.isArray(parsed.unlockedBadgeIds)
      ? parsed.unlockedBadgeIds.filter((id: string) => VALID_BADGE_SET.has(id))
      : [];

    const playedMascots: MascotId[] = Array.isArray(parsed.playedMascots)
      ? parsed.playedMascots.filter((id: string): id is MascotId => VALID_MASCOT_SET.has(id))
      : parsed.totalGames > 0
      ? [selectedMascot]
      : [];

    const completedLessonIds: string[] = Array.isArray(parsed.completedLessonIds)
      ? parsed.completedLessonIds.filter((id: unknown): id is string => typeof id === 'string')
      : [];

    return {
      playerName: parsed.playerName || 'Sahabat Pintar',
      selectedMascot,
      totalGames: parsed.totalGames || 0,
      totalCorrect: parsed.totalCorrect || 0,
      totalQuestions: parsed.totalQuestions || 0,
      totalScore: typeof parsed.totalScore === 'number' ? parsed.totalScore : (parsed.highestScore || 0),
      highestScore: parsed.highestScore || 0,
      highestStreak: parsed.highestStreak || 0,
      totalStars: totalStars,
      starsAvailable: Math.max(0, starsAvailable),
      unlockedBadgeIds,
      playedLevels: parsed.playedLevels || [],
      playedMascots,
      topicStats: parsed.topicStats && typeof parsed.topicStats === 'object' ? parsed.topicStats : {},
      adventureProgress: parsed.adventureProgress || { 'stage_1_1': 3 }, // stage 1-1 unlocked by default
      ownedMascotIds,
      ownedAccessoryIds,
      equippedAccessories,
      dailyQuest,
      completedLessonIds,
      lastPlayedAt: parsed.lastPlayedAt || new Date().toISOString(),
    };
  } catch {
    return createDefaultStats();
  }
}

function createDefaultStats(): PlayerStats {
  return {
    playerName: 'Adik Juara',
    selectedMascot: 'kiko',
    totalGames: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    totalScore: 0,
    highestScore: 0,
    highestStreak: 0,
    totalStars: 5, // give 5 welcome stars for trying the wardrobe!
    starsAvailable: 5,
    unlockedBadgeIds: [],
    playedLevels: [],
    playedMascots: [],
    topicStats: {},
    adventureProgress: { 'stage_1_1': 3 },
    ownedMascotIds: ['kiko', 'robi', 'bubu'],
    ownedAccessoryIds: ['hat_scholar', 'glass_round', 'neck_bowtie'],
    equippedAccessories: { hat: 'hat_scholar', glasses: 'glass_round', necklace: 'neck_bowtie' },
    dailyQuest: createDefaultDailyQuest(),
    completedLessonIds: [],
    lastPlayedAt: new Date().toISOString(),
  };
}

export function savePlayerStats(stats: PlayerStats): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // quota exceeded fallback
  }
}

export function recordQuizCompletion(
  prevStats: PlayerStats,
  result: QuizResult,
  currentMascot: MascotId
): { updatedStats: PlayerStats; newBadges: Badge[] } {
  const newUnlockedIds = new Set(prevStats.unlockedBadgeIds);
  const newlyUnlocked: Badge[] = [];

  const updatedGames = prevStats.totalGames + 1;
  const updatedCorrect = prevStats.totalCorrect + result.correctCount;
  const updatedQuestions = prevStats.totalQuestions + result.totalQuestions;
  const updatedHighestScore = Math.max(prevStats.highestScore, result.score);
  const updatedHighestStreak = Math.max(prevStats.highestStreak, result.maxStreak);

  const prevTotalScore = prevStats.totalScore || 0;
  const newTotalScore = prevTotalScore + result.score;

  const updatedStars = prevStats.totalStars + result.stars;
  const updatedStarsAvailable = (prevStats.starsAvailable || 0) + result.stars;

  const playedLevelsSet = new Set(prevStats.playedLevels);
  playedLevelsSet.add(result.difficulty);
  const updatedPlayedLevels = Array.from(playedLevelsSet);

  const playedMascotsSet = new Set<MascotId>(prevStats.playedMascots || []);
  playedMascotsSet.add(currentMascot);
  const updatedPlayedMascots = Array.from(playedMascotsSet);

  // Track per-topic accuracy for parent/teacher & student weakness analysis
  const updatedTopicStats: Record<string, { correct: number; total: number }> = {
    ...(prevStats.topicStats || {}),
  };
  const addTopicSample = (topicKey: string, isCorrect: boolean) => {
    const prev = updatedTopicStats[topicKey] || { correct: 0, total: 0 };
    updatedTopicStats[topicKey] = {
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    };
  };
  if (result.operation === 'campur') {
    const opKeyMap: Record<'+' | '-' | '×' | '÷', string> = {
      '+': 'tambah',
      '-': 'kurang',
      '×': 'kali',
      '÷': 'bagi',
    };
    result.history.forEach((item) => {
      const k = opKeyMap[item.question.operator] || 'tambah';
      addTopicSample(k, item.isCorrect);
    });
  } else {
    result.history.forEach((item) => {
      addTopicSample(result.operation, item.isCorrect);
    });
  }

  // Daily quest calculation
  const todayKey = getTodayDateKey();
  const currentDailyQuest = prevStats.dailyQuest && prevStats.dailyQuest.date === todayKey
    ? { ...prevStats.dailyQuest }
    : createDefaultDailyQuest();

  const updatedDailyQuest: DailyQuestProgress = {
    ...currentDailyQuest,
    quizzesCompleted: currentDailyQuest.quizzesCompleted + 1,
    correctAnswers: currentDailyQuest.correctAnswers + result.correctCount,
  };

  const isDailyQuestComplete =
    updatedDailyQuest.quizzesCompleted >= DAILY_QUEST_TARGET_QUIZZES &&
    updatedDailyQuest.correctAnswers >= DAILY_QUEST_TARGET_CORRECT;

  // Check badges conditions
  const checkBadge = (id: string, condition: boolean) => {
    if (condition && !newUnlockedIds.has(id)) {
      newUnlockedIds.add(id);
      const b = ALL_BADGES.find((x) => x.id === id);
      if (b) newlyUnlocked.push(b);
    }
  };

  // 1. First correct answer
  checkBadge('pemula_pertama', updatedCorrect >= 1);

  // 2. Streaks
  checkBadge('streak_3', result.maxStreak >= 3 || updatedHighestStreak >= 3);
  checkBadge('streak_5', result.maxStreak >= 5 || updatedHighestStreak >= 5);
  checkBadge('streak_10', result.maxStreak >= 10 || updatedHighestStreak >= 10);

  // 3. 3 stars
  checkBadge('bintang_3', result.stars === 3);

  // 4. Score
  checkBadge('skor_200', result.score >= 200 || updatedHighestScore >= 200);

  // 5. Levels (supports both Kurikulum Merdeka Kelas 1-6 and phase IDs)
  checkBadge(
    'kelas1_selesai',
    (result.difficulty === 'kelas1' || result.difficulty === 'kelas2' || result.difficulty === 'kelas1_2') &&
      result.correctCount >= 5
  );
  checkBadge(
    'kelas3_selesai',
    (result.difficulty === 'kelas3' || result.difficulty === 'kelas4' || result.difficulty === 'kelas3_4') &&
      result.correctCount >= 5
  );
  checkBadge(
    'kelas5_selesai',
    (result.difficulty === 'kelas5' || result.difficulty === 'kelas6' || result.difficulty === 'kelas5_6') &&
      result.correctCount >= 5
  );

  // 6. Grit: Finished the quiz
  checkBadge('pantang_menyerah', result.totalQuestions >= 5);

  // 7. 15 Stars
  checkBadge('kolektor_bintang', updatedStars >= 15);

  // 8. Time Attack master
  checkBadge('speed_runner', Boolean(result.isTimeAttack && result.correctCount >= 6));

  // 9. Daily Quest Champion
  checkBadge('quest_harian_juara', isDailyQuestComplete);

  // 10. Sahabat Sejati: play quiz with Kiko, Robi, and Bubu
  checkBadge(
    'sahabat_semua',
    playedMascotsSet.has('kiko') &&
      playedMascotsSet.has('robi') &&
      playedMascotsSet.has('bubu')
  );

  const updatedStats: PlayerStats = {
    ...prevStats,
    selectedMascot: currentMascot,
    totalGames: updatedGames,
    totalCorrect: updatedCorrect,
    totalQuestions: updatedQuestions,
    totalScore: newTotalScore,
    highestScore: updatedHighestScore,
    highestStreak: updatedHighestStreak,
    totalStars: updatedStars,
    starsAvailable: updatedStarsAvailable,
    unlockedBadgeIds: Array.from(newUnlockedIds),
    playedLevels: updatedPlayedLevels,
    playedMascots: updatedPlayedMascots,
    topicStats: updatedTopicStats,
    dailyQuest: updatedDailyQuest,
    lastPlayedAt: new Date().toISOString(),
  };

  savePlayerStats(updatedStats);

  return {
    updatedStats,
    newBadges: newlyUnlocked,
  };
}

export function claimDailyQuestReward(stats: PlayerStats): {
  updatedStats: PlayerStats;
  success: boolean;
  rewardStars: number;
} {
  const todayKey = getTodayDateKey();
  const currentDailyQuest = stats.dailyQuest && stats.dailyQuest.date === todayKey
    ? stats.dailyQuest
    : createDefaultDailyQuest();

  const isEligible =
    !currentDailyQuest.claimed &&
    currentDailyQuest.quizzesCompleted >= DAILY_QUEST_TARGET_QUIZZES &&
    currentDailyQuest.correctAnswers >= DAILY_QUEST_TARGET_CORRECT;

  if (!isEligible) {
    return { updatedStats: stats, success: false, rewardStars: 0 };
  }

  const newUnlocked = new Set(stats.unlockedBadgeIds);
  newUnlocked.add('quest_harian_juara');

  const reward = currentDailyQuest.rewardStars || DAILY_QUEST_REWARD_STARS;

  const updatedStats: PlayerStats = {
    ...stats,
    totalStars: stats.totalStars + reward,
    starsAvailable: (stats.starsAvailable || 0) + reward,
    unlockedBadgeIds: Array.from(newUnlocked),
    dailyQuest: {
      ...currentDailyQuest,
      claimed: true,
    },
    lastPlayedAt: new Date().toISOString(),
  };

  savePlayerStats(updatedStats);
  return { updatedStats, success: true, rewardStars: reward };
}

export function recordBossVictory(
  prevStats: PlayerStats,
  stageId: string,
  bossBadgeId: string,
  scoreEarned: number = 300,
  questionsAnswered: number = 5
): { updatedStats: PlayerStats; newBadge: Badge | null } {
  const currentUnlocked = new Set(prevStats.unlockedBadgeIds || []);
  let newBadge: Badge | null = null;

  if (!currentUnlocked.has(bossBadgeId)) {
    currentUnlocked.add(bossBadgeId);
    const found = ALL_BADGES.find((b) => b.id === bossBadgeId);
    if (found) newBadge = found;
  }

  const updatedAdventureProgress = {
    ...(prevStats.adventureProgress || {}),
    [stageId]: 3, // 3 stars for boss victory
  };

  const bonusStars = 3;
  const updatedTotalStars = prevStats.totalStars + bonusStars;
  const updatedStarsAvailable = (prevStats.starsAvailable || 0) + bonusStars;

  const updatedStats: PlayerStats = {
    ...prevStats,
    totalGames: prevStats.totalGames + 1,
    totalCorrect: prevStats.totalCorrect + questionsAnswered,
    totalQuestions: prevStats.totalQuestions + questionsAnswered,
    totalScore: (prevStats.totalScore || 0) + scoreEarned,
    highestScore: Math.max(prevStats.highestScore, scoreEarned),
    totalStars: updatedTotalStars,
    starsAvailable: updatedStarsAvailable,
    unlockedBadgeIds: Array.from(currentUnlocked),
    adventureProgress: updatedAdventureProgress,
    lastPlayedAt: new Date().toISOString(),
  };

  savePlayerStats(updatedStats);

  return { updatedStats, newBadge };
}

export function recordLessonCompletion(
  prevStats: PlayerStats,
  lessonId: string
): { updatedStats: PlayerStats; isFirstCompletion: boolean; rewardStars: number } {
  const existing = prevStats.completedLessonIds || [];
  if (existing.includes(lessonId)) {
    return {
      updatedStats: prevStats,
      isFirstCompletion: false,
      rewardStars: 0,
    };
  }

  const rewardStars = 2;
  const updatedStats: PlayerStats = {
    ...prevStats,
    totalStars: prevStats.totalStars + rewardStars,
    starsAvailable: (prevStats.starsAvailable || 0) + rewardStars,
    completedLessonIds: [...existing, lessonId],
    lastPlayedAt: new Date().toISOString(),
  };

  savePlayerStats(updatedStats);
  return {
    updatedStats,
    isFirstCompletion: true,
    rewardStars,
  };
}
