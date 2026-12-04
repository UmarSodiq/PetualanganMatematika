import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  MapPin,
  Star,
  Lock,
  Play,
  Compass,
  Sparkles,
  Award,
  Swords,
  Flame,
  CheckCircle2,
  Trophy,
  ArrowRight,
  X,
  Crown,
  Map,
  Apple,
  Footprints,
  Layers,
  Feather,
  ShieldAlert,
  Flower2,
  Wind,
  DoorOpen,
  CloudSun,
  Gem,
  Waves,
  Tent,
  Flower,
  Mountain,
  Milestone,
  Calculator,
  Zap,
  PieChart,
  Landmark,
  Snowflake,
  Castle,
  Boxes,
  Eye,
  Key,
  Link as LinkIcon,
  Telescope,
  Medal,
  TreePine,
} from 'lucide-react';
import { AdventureStage, DifficultyLevel, MathOperation, PlayerStats } from '../types/game';
import { sound } from '../utils/sound';
import { isBossStage } from '../utils/bossBattleData';

function getStageIconComponent(stageId: string) {
  switch (stageId) {
    // Pulau 1: Hutan Penjumlahan
    case 'stage_1_1':
      return { Icon: Apple, bg: 'bg-rose-50 text-rose-600 border-rose-200' };
    case 'stage_1_2':
      return { Icon: Footprints, bg: 'bg-amber-50 text-amber-600 border-amber-200' };
    case 'stage_1_3':
      return { Icon: Layers, bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    case 'stage_1_4':
      return { Icon: Feather, bg: 'bg-indigo-50 text-indigo-600 border-indigo-200' };
    case 'stage_1_5':
      return { Icon: ShieldAlert, bg: 'bg-gradient-to-tr from-amber-100 to-orange-100 text-orange-600 border-orange-300 ring-2 ring-orange-200' };
    case 'stage_1_6':
      return { Icon: Compass, bg: 'bg-teal-50 text-teal-600 border-teal-200' };
    case 'stage_1_7':
      return { Icon: Flower2, bg: 'bg-pink-50 text-pink-600 border-pink-200' };
    case 'stage_1_8':
      return { Icon: Wind, bg: 'bg-sky-50 text-sky-600 border-sky-200' };
    case 'stage_1_9':
      return { Icon: DoorOpen, bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    case 'stage_1_10':
      return { Icon: Crown, bg: 'bg-gradient-to-tr from-amber-100 to-yellow-100 text-amber-600 border-amber-300 ring-2 ring-amber-300' };

    // Pulau 2: Lembah Pengurangan
    case 'stage_2_1':
      return { Icon: CloudSun, bg: 'bg-sky-50 text-sky-600 border-sky-200' };
    case 'stage_2_2':
      return { Icon: Gem, bg: 'bg-cyan-50 text-cyan-600 border-cyan-200' };
    case 'stage_2_3':
      return { Icon: Waves, bg: 'bg-blue-50 text-blue-600 border-blue-200' };
    case 'stage_2_4':
      return { Icon: Tent, bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    case 'stage_2_5':
      return { Icon: ShieldAlert, bg: 'bg-gradient-to-tr from-amber-100 to-orange-100 text-orange-600 border-orange-300 ring-2 ring-orange-200' };
    case 'stage_2_6':
      return { Icon: Flower, bg: 'bg-purple-50 text-purple-600 border-purple-200' };
    case 'stage_2_7':
      return { Icon: Mountain, bg: 'bg-indigo-50 text-indigo-600 border-indigo-200' };
    case 'stage_2_8':
      return { Icon: Sparkles, bg: 'bg-violet-50 text-violet-600 border-violet-200' };
    case 'stage_2_9':
      return { Icon: Milestone, bg: 'bg-amber-50 text-amber-600 border-amber-200' };
    case 'stage_2_10':
      return { Icon: Crown, bg: 'bg-gradient-to-tr from-amber-100 to-yellow-100 text-amber-600 border-amber-300 ring-2 ring-amber-300' };

    // Pulau 3: Gunung Perkalian & Pembagian
    case 'stage_3_1':
      return { Icon: Calculator, bg: 'bg-blue-50 text-blue-600 border-blue-200' };
    case 'stage_3_2':
      return { Icon: Zap, bg: 'bg-amber-50 text-amber-600 border-amber-200' };
    case 'stage_3_3':
      return { Icon: PieChart, bg: 'bg-indigo-50 text-indigo-600 border-indigo-200' };
    case 'stage_3_4':
      return { Icon: Wind, bg: 'bg-teal-50 text-teal-600 border-teal-200' };
    case 'stage_3_5':
      return { Icon: Swords, bg: 'bg-gradient-to-tr from-orange-100 to-amber-100 text-orange-600 border-orange-300 ring-2 ring-orange-200' };
    case 'stage_3_6':
      return { Icon: Flame, bg: 'bg-rose-50 text-rose-600 border-rose-200' };
    case 'stage_3_7':
      return { Icon: Star, bg: 'bg-yellow-50 text-yellow-600 border-yellow-200' };
    case 'stage_3_8':
      return { Icon: Landmark, bg: 'bg-slate-100 text-slate-700 border-slate-300' };
    case 'stage_3_9':
      return { Icon: Snowflake, bg: 'bg-cyan-50 text-cyan-600 border-cyan-200' };
    case 'stage_3_10':
      return { Icon: Crown, bg: 'bg-gradient-to-tr from-amber-100 to-yellow-100 text-amber-600 border-amber-300 ring-2 ring-amber-300' };

    // Pulau 4: Kastil KABATAKU
    case 'stage_4_1':
      return { Icon: Castle, bg: 'bg-purple-50 text-purple-600 border-purple-200' };
    case 'stage_4_2':
      return { Icon: Boxes, bg: 'bg-indigo-50 text-indigo-600 border-indigo-200' };
    case 'stage_4_3':
      return { Icon: Milestone, bg: 'bg-violet-50 text-violet-600 border-violet-200' };
    case 'stage_4_4':
      return { Icon: Eye, bg: 'bg-purple-50 text-purple-600 border-purple-200' };
    case 'stage_4_5':
      return { Icon: ShieldAlert, bg: 'bg-gradient-to-tr from-rose-100 to-purple-100 text-rose-600 border-rose-300 ring-2 ring-rose-200' };
    case 'stage_4_6':
      return { Icon: Key, bg: 'bg-amber-50 text-amber-600 border-amber-200' };
    case 'stage_4_7':
      return { Icon: LinkIcon, bg: 'bg-slate-100 text-slate-700 border-slate-300' };
    case 'stage_4_8':
      return { Icon: Telescope, bg: 'bg-blue-50 text-blue-600 border-blue-200' };
    case 'stage_4_9':
      return { Icon: Medal, bg: 'bg-amber-50 text-amber-600 border-amber-200' };
    case 'stage_4_10':
      return { Icon: Crown, bg: 'bg-gradient-to-tr from-purple-100 via-rose-100 to-amber-100 text-purple-600 border-purple-300 ring-2 ring-purple-300' };

    default: {
      const match = stageId.match(/_(\d+)$/);
      const num = match ? parseInt(match[1], 10) : 1;
      if (num === 10) return { Icon: Crown, bg: 'bg-amber-100 text-amber-600 border-amber-300' };
      if (num % 5 === 0) return { Icon: Swords, bg: 'bg-orange-100 text-orange-600 border-orange-300' };
      return { Icon: Compass, bg: 'bg-teal-50 text-teal-600 border-teal-200' };
    }
  }
}

interface AdventureMapProps {
  stats: PlayerStats;
  onLaunchStage: (difficulty: DifficultyLevel, operation: MathOperation, questionCount: number, stageId: string) => void;
  justCompletedStageId?: string | null;
  justCompletedStars?: number;
  onClearCompleted?: () => void;
}

const ADVENTURE_STAGES: AdventureStage[] = [
  // ==========================================
  // PULAU 1: Hutan Penjumlahan Ceria (10 Pos)
  // ==========================================
  {
    id: 'stage_1_1',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 1: Apel Pertama di Dahan',
    subtitle: 'Penjumlahan ramah angka 1-10',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    questionCount: 5,
    rewardStars: 3,
  },
  {
    id: 'stage_1_2',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 2: Jejak Kaki Rubah Cerdik',
    subtitle: 'Penjumlahan angka 1-15',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    requiredPrevStageId: 'stage_1_1',
    questionCount: 5,
    rewardStars: 3,
  },
  {
    id: 'stage_1_3',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 3: Jembatan Ranting Pohon',
    subtitle: 'Penjumlahan hingga 20',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    requiredPrevStageId: 'stage_1_2',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_1_4',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 4: Sarang Burung Hantu Bijak',
    subtitle: 'Penjumlahan belasan dan puluhan kecil',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    requiredPrevStageId: 'stage_1_3',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_1_5',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 5: Panglima Katak Pohon',
    subtitle: 'Tantangan Bos Kelipatan 5: Penjumlahan 3 Angka',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    requiredPrevStageId: 'stage_1_4',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_1_6',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 6: Terowongan Jamur Menyala',
    subtitle: 'Penjumlahan angka 10-25',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    requiredPrevStageId: 'stage_1_5',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_1_7',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 7: Danau Teratai Angka',
    subtitle: 'Penjumlahan kombinasi hingga 30',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    requiredPrevStageId: 'stage_1_6',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_1_8',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 8: Lembah Angin Sejuk',
    subtitle: 'Penjumlahan tiga suku bertingkat',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    requiredPrevStageId: 'stage_1_7',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_1_9',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 9: Gerbang Mahkota Rimba',
    subtitle: 'Ujian ketangkasan sebelum bos kanopi',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    requiredPrevStageId: 'stage_1_8',
    questionCount: 8,
    rewardStars: 3,
  },
  {
    id: 'stage_1_10',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    title: 'Pos 10: Raja Tupai Bijak',
    subtitle: 'Bos Utama Kelipatan 5: Mahkota Penjumlahan Hutan',
    difficulty: 'kelas1_2',
    operation: 'tambah',
    requiredPrevStageId: 'stage_1_9',
    questionCount: 8,
    rewardStars: 3,
  },

  // ==========================================
  // PULAU 2: Lembah Pengurangan Ajaib (10 Pos)
  // ==========================================
  {
    id: 'stage_2_1',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 1: Balon Awan Biru',
    subtitle: 'Pengurangan ramah angka 1-15',
    difficulty: 'kelas1_2',
    operation: 'kurang',
    requiredPrevStageId: 'stage_1_5',
    questionCount: 5,
    rewardStars: 3,
  },
  {
    id: 'stage_2_2',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 2: Gua Kristal Hilang',
    subtitle: 'Pengurangan angka 1-20',
    difficulty: 'kelas1_2',
    operation: 'kurang',
    requiredPrevStageId: 'stage_2_1',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_2_3',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 3: Aliran Air Terjun',
    subtitle: 'Campuran Tambah & Kurang 20',
    difficulty: 'kelas1_2',
    operation: 'campur',
    requiredPrevStageId: 'stage_2_2',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_2_4',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 4: Ngarai Bayangan Teduh',
    subtitle: 'Pengurangan angka belasan beruntun',
    difficulty: 'kelas1_2',
    operation: 'kurang',
    requiredPrevStageId: 'stage_2_3',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_2_5',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 5: Monster Lumpur Ajaib',
    subtitle: 'Tantangan Bos Kelipatan 5: Pengurangan Beruntun Cepat',
    difficulty: 'kelas1_2',
    operation: 'kurang',
    requiredPrevStageId: 'stage_2_4',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_2_6',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 6: Lorong Bunga Lavender',
    subtitle: 'Pengurangan angka 20-35',
    difficulty: 'kelas1_2',
    operation: 'kurang',
    requiredPrevStageId: 'stage_2_5',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_2_7',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 7: Tebing Pelangi Sunyi',
    subtitle: 'Pengurangan bersusun dan selisih angka',
    difficulty: 'kelas1_2',
    operation: 'kurang',
    requiredPrevStageId: 'stage_2_6',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_2_8',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 8: Hutan Kristal Ungu',
    subtitle: 'Campuran tambah & kurang hingga 40',
    difficulty: 'kelas1_2',
    operation: 'campur',
    requiredPrevStageId: 'stage_2_7',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_2_9',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 9: Jembatan Tali Berayun',
    subtitle: 'Tantangan pengurangan kilat bertingkat',
    difficulty: 'kelas1_2',
    operation: 'kurang',
    requiredPrevStageId: 'stage_2_8',
    questionCount: 8,
    rewardStars: 3,
  },
  {
    id: 'stage_2_10',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    title: 'Pos 10: Golem Batu Raksasa',
    subtitle: 'Bos Utama Kelipatan 5: Kristal Batu Pengurangan Mantap',
    difficulty: 'kelas1_2',
    operation: 'kurang',
    requiredPrevStageId: 'stage_2_9',
    questionCount: 8,
    rewardStars: 3,
  },

  // ==========================================
  // PULAU 3: Gunung Perkalian & Pembagian (10 Pos)
  // ==========================================
  {
    id: 'stage_3_1',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 1: Lereng Tangga Kelipatan',
    subtitle: 'Perkalian dasar tabel 1-5',
    difficulty: 'kelas3_4',
    operation: 'kali',
    requiredPrevStageId: 'stage_2_5',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_3_2',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 2: Lembah Petir Perkalian',
    subtitle: 'Perkalian tabel 6-10',
    difficulty: 'kelas3_4',
    operation: 'kali',
    requiredPrevStageId: 'stage_3_1',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_3_3',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 3: Puncak Pembagian Rata',
    subtitle: 'Pembagian dasar habis bagi',
    difficulty: 'kelas3_4',
    operation: 'bagi',
    requiredPrevStageId: 'stage_3_2',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_3_4',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 4: Gua Angin Berbisik',
    subtitle: 'Kombinasi kali dan bagi 1-5',
    difficulty: 'kelas3_4',
    operation: 'campur',
    requiredPrevStageId: 'stage_3_3',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_3_5',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 5: Serigala Badai Petir',
    subtitle: 'Tantangan Bos Kelipatan 5: Ujian Kilat Tabel Perkalian',
    difficulty: 'kelas3_4',
    operation: 'kali',
    requiredPrevStageId: 'stage_3_4',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_3_6',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 6: Jalur Lava Membara',
    subtitle: 'Perkalian belasan dikali satuan',
    difficulty: 'kelas3_4',
    operation: 'kali',
    requiredPrevStageId: 'stage_3_5',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_3_7',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 7: Kawah Bintang Menyala',
    subtitle: 'Pembagian puluhan dengan pembagi satuan',
    difficulty: 'kelas3_4',
    operation: 'bagi',
    requiredPrevStageId: 'stage_3_6',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_3_8',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 8: Kuil Guntur Kuno',
    subtitle: 'Tabel perkalian acak cepat bersusun',
    difficulty: 'kelas3_4',
    operation: 'kali',
    requiredPrevStageId: 'stage_3_7',
    questionCount: 8,
    rewardStars: 3,
  },
  {
    id: 'stage_3_9',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 9: Puncak Salju Abadi',
    subtitle: 'Kombinasi perkalian & pembagian menantang',
    difficulty: 'kelas3_4',
    operation: 'campur',
    requiredPrevStageId: 'stage_3_8',
    questionCount: 8,
    rewardStars: 3,
  },
  {
    id: 'stage_3_10',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    title: 'Pos 10: Garuda Emas Perkalian',
    subtitle: 'Bos Utama Kelipatan 5: Ujian Kilat Berantai Gunung',
    difficulty: 'kelas3_4',
    operation: 'campur',
    requiredPrevStageId: 'stage_3_9',
    questionCount: 9,
    rewardStars: 3,
  },

  // ==========================================
  // PULAU 4: Kastil KABATAKU Juara (10 Pos)
  // ==========================================
  {
    id: 'stage_4_1',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 1: Gerbang Benteng Campuran',
    subtitle: 'Urutan operasi (Kali Bagi Tambah Kurang)',
    difficulty: 'kelas5_6',
    operation: 'campur',
    requiredPrevStageId: 'stage_3_5',
    questionCount: 6,
    rewardStars: 3,
  },
  {
    id: 'stage_4_2',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 2: Ruang Teka-Teki Kotak',
    subtitle: 'Mencari nilai angka yang hilang',
    difficulty: 'kelas5_6',
    operation: 'campur',
    requiredPrevStageId: 'stage_4_1',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_4_3',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 3: Menara Perkalian 2 Angka',
    subtitle: 'Perkalian belasan & puluhan bersusun',
    difficulty: 'kelas5_6',
    operation: 'kali',
    requiredPrevStageId: 'stage_4_2',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_4_4',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 4: Koridor Labirin Cermin',
    subtitle: 'Operasi hitung campuran KABATAKU dasar',
    difficulty: 'kelas5_6',
    operation: 'campur',
    requiredPrevStageId: 'stage_4_3',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_4_5',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 5: Ksatria Zirah Besi',
    subtitle: 'Tantangan Bos Kelipatan 5: Urutan Operasi Campuran Bertingkat',
    difficulty: 'kelas5_6',
    operation: 'campur',
    requiredPrevStageId: 'stage_4_4',
    questionCount: 7,
    rewardStars: 3,
  },
  {
    id: 'stage_4_6',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 6: Ruang Harta Karun Angka',
    subtitle: 'Operasi di dalam tanda kurung',
    difficulty: 'kelas5_6',
    operation: 'campur',
    requiredPrevStageId: 'stage_4_5',
    questionCount: 8,
    rewardStars: 3,
  },
  {
    id: 'stage_4_7',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 7: Jembatan Naga Gantung',
    subtitle: 'Tantangan pembagian bersusun bertingkat',
    difficulty: 'kelas5_6',
    operation: 'bagi',
    requiredPrevStageId: 'stage_4_6',
    questionCount: 8,
    rewardStars: 3,
  },
  {
    id: 'stage_4_8',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 8: Menara Pengawas Angkasa',
    subtitle: 'Hitung campuran 4 suku KABATAKU',
    difficulty: 'kelas5_6',
    operation: 'campur',
    requiredPrevStageId: 'stage_4_7',
    questionCount: 8,
    rewardStars: 3,
  },
  {
    id: 'stage_4_9',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 9: Altar Bintang Emas',
    subtitle: 'Kombinasi seluruh rumus matematika sekolah dasar',
    difficulty: 'kelas5_6',
    operation: 'campur',
    requiredPrevStageId: 'stage_4_8',
    questionCount: 9,
    rewardStars: 3,
  },
  {
    id: 'stage_4_10',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    title: 'Pos 10: Naga Bintang Matematika',
    subtitle: 'Bos Tertinggi Kelipatan 5: Tantangan Pamungkas Seluruh Dimensi',
    difficulty: 'kelas5_6',
    operation: 'campur',
    requiredPrevStageId: 'stage_4_9',
    questionCount: 10,
    rewardStars: 3,
  },
];

export const AdventureMap: React.FC<AdventureMapProps> = ({
  stats,
  onLaunchStage,
  justCompletedStageId,
  justCompletedStars = 3,
  onClearCompleted,
}) => {
  const [selectedIsland, setSelectedIsland] = useState<'island_1' | 'island_2' | 'island_3' | 'island_4'>('island_1');
  const [selectedStage, setSelectedStage] = useState<AdventureStage | null>(null);
  const [showLevelUpModal, setShowLevelUpModal] = useState<boolean>(false);
  const [animatedStarsCount, setAnimatedStarsCount] = useState<number>(0);
  const [isEnteringWorld, setIsEnteringWorld] = useState<boolean>(true);

  // Play portal entry sound & world entrance effect on mount
  useEffect(() => {
    sound.playWorldPortal();
    const timer = setTimeout(() => {
      setIsEnteringWorld(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const completedStage = justCompletedStageId
    ? ADVENTURE_STAGES.find((s) => s.id === justCompletedStageId)
    : null;

  const nextUnlockedStage = justCompletedStageId
    ? ADVENTURE_STAGES.find((s) => s.requiredPrevStageId === justCompletedStageId)
    : null;

  // Handle celebration when justCompletedStageId is passed
  useEffect(() => {
    if (justCompletedStageId && completedStage) {
      setSelectedIsland(completedStage.islandId as 'island_1' | 'island_2' | 'island_3' | 'island_4');
      setShowLevelUpModal(true);
      setAnimatedStarsCount(0);

      // Sound fanfare
      sound.playLevelUp();

      // Wave 1: Cheerful dual cannon confetti bursts
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 70,
        origin: { x: 0.1, y: 0.65 },
        colors: ['#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6'],
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 70,
        origin: { x: 0.9, y: 0.65 },
        colors: ['#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6'],
      });

      // Wave 2: Center golden starburst
      const t1 = setTimeout(() => {
        confetti({
          particleCount: 80,
          spread: 100,
          origin: { y: 0.45 },
          colors: ['#F59E0B', '#FCD34D', '#10B981', '#6366F1'],
        });
      }, 400);

      // Sequential Star Pop Reveal with sound
      const starTimer1 = setTimeout(() => {
        setAnimatedStarsCount(1);
        sound.playPop();
      }, 500);

      const starTimer2 = setTimeout(() => {
        if (justCompletedStars >= 2) {
          setAnimatedStarsCount(2);
          sound.playPop();
        }
      }, 950);

      const starTimer3 = setTimeout(() => {
        if (justCompletedStars >= 3) {
          setAnimatedStarsCount(3);
          sound.playStreak();
          // Extra golden sparkle burst on 3 stars
          confetti({
            particleCount: 45,
            spread: 90,
            origin: { y: 0.4 },
            colors: ['#F59E0B', '#FDE047', '#FEF08A'],
          });
        }
      }, 1400);

      return () => {
        clearTimeout(t1);
        clearTimeout(starTimer1);
        clearTimeout(starTimer2);
        clearTimeout(starTimer3);
      };
    }
  }, [justCompletedStageId, completedStage, justCompletedStars]);

  const handleCloseLevelUp = () => {
    sound.playPop();
    setShowLevelUpModal(false);
    if (onClearCompleted) onClearCompleted();
  };

  const islands = [
    {
      id: 'island_1' as const,
      name: 'Hutan Penjumlahan',
      levelRange: 'SD 1 - 2',
      Icon: TreePine,
      iconBg: 'bg-emerald-50 border-emerald-200 text-emerald-600',
      themeGradient: 'from-emerald-500 to-teal-600',
      borderColor: 'border-emerald-300',
    },
    {
      id: 'island_2' as const,
      name: 'Lembah Pengurangan',
      levelRange: 'SD 1 - 2',
      Icon: Gem,
      iconBg: 'bg-cyan-50 border-cyan-200 text-cyan-600',
      themeGradient: 'from-amber-500 to-orange-600',
      borderColor: 'border-amber-300',
    },
    {
      id: 'island_3' as const,
      name: 'Gunung Perkalian',
      levelRange: 'SD 3 - 4',
      Icon: Mountain,
      iconBg: 'bg-sky-50 border-sky-200 text-sky-600',
      themeGradient: 'from-sky-500 to-blue-600',
      borderColor: 'border-sky-300',
    },
    {
      id: 'island_4' as const,
      name: 'Kastil KABATAKU',
      levelRange: 'SD 5 - 6',
      Icon: Castle,
      iconBg: 'bg-purple-50 border-purple-200 text-purple-600',
      themeGradient: 'from-purple-500 to-indigo-600',
      borderColor: 'border-purple-300',
    },
  ];

  // Calculate stage unlocked state
  const isStageUnlocked = (stage: AdventureStage): boolean => {
    if (!stage.requiredPrevStageId) return true;
    const prevStars = stats.adventureProgress?.[stage.requiredPrevStageId] || 0;
    return prevStars >= 1;
  };

  const getStageStars = (stageId: string): number => {
    return stats.adventureProgress?.[stageId] || 0;
  };

  const currentIslandStages = ADVENTURE_STAGES.filter((s) => s.islandId === selectedIsland);

  // Total stars collected in adventure map
  const totalAdventureStars = Object.values(stats.adventureProgress || {}).reduce((a, b) => a + b, 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.90, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-4xl mx-auto my-4 space-y-4 relative"
    >
      {/* World Entry Cinematic Portal & Starlight Ripple */}
      <AnimatePresence>
        {isEnteringWorld && (
          <motion.div
            initial={{ opacity: 1, scale: 0.8 }}
            animate={{ opacity: 0, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden"
          >
            {/* Soft celestial portal ring */}
            <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-r from-teal-400/25 via-sky-400/25 to-indigo-500/25 blur-3xl animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Realm Entry Pill Banner */}
      <AnimatePresence>
        {isEnteringWorld && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.92 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="sticky top-2 z-40 flex justify-center pointer-events-none"
          >
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-900/95 via-slate-900/95 to-indigo-950/95 backdrop-blur-md border-2 border-teal-400/80 rounded-full shadow-2xl text-white text-xs font-fun font-black animate-bounce-gentle">
              <Sparkles className="w-4 h-4 text-teal-300 animate-spin-slow" />
              <span>Memasuki Dunia Petualangan Matematika...</span>
              <Compass className="w-4 h-4 text-amber-300 animate-pulse" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map Header Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 p-6 sm:p-7 rounded-3xl border border-teal-800/40 shadow-lg text-white flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="space-y-1.5 text-left">
          <div className="flex items-center gap-2 text-xs font-bold text-teal-300">
            <Compass className="w-4 h-4 text-teal-400" />
            <span>Peta Petualangan Angka</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>4 Kepulauan Fantasi</span>
          </div>
          <h2 className="font-fun text-2xl sm:text-3xl font-black text-white leading-tight">
            Jelajahi Dunia & Taklukkan Bos Matematika!
          </h2>
          <p className="text-xs sm:text-sm text-teal-100/90 font-medium max-w-xl">
            Selesaikan pos tantangan bertingkat, kumpulkan bintang emas, dan hadapi Bos Legendaris di akhir setiap pulau!
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center text-xl">
            <Star className="w-5 h-5 text-amber-300 fill-amber-300" />
          </div>
          <div>
            <p className="text-[10px] text-teal-200 font-bold uppercase tracking-wider">Koleksi Bintang</p>
            <p className="font-fun text-xl font-black text-amber-300 tabular-nums">
              {totalAdventureStars} <span className="text-xs text-teal-200/80 font-normal">/ 120</span>
            </p>
          </div>
        </div>
      </div>

      {/* Island Switcher Tabs with Progress Information */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {islands.map((island) => {
          const isSelected = selectedIsland === island.id;
          const islandStages = ADVENTURE_STAGES.filter((s) => s.islandId === island.id);
          const islandCompletedCount = islandStages.filter((s) => (stats.adventureProgress?.[s.id] || 0) >= 1).length;
          const islandStarsCount = islandStages.reduce((sum, s) => sum + (stats.adventureProgress?.[s.id] || 0), 0);
          const islandProgressPercent = Math.round((islandCompletedCount / 10) * 100);

          return (
            <button
              key={island.id}
              onClick={() => {
                sound.playPop();
                setSelectedIsland(island.id);
                setSelectedStage(null);
              }}
              className={`min-h-[64px] p-3 rounded-2xl border transition-all flex items-start gap-2.5 text-left active:scale-95 touch-manipulation cursor-pointer ${
                isSelected
                  ? 'bg-white border-teal-500 ring-2 ring-teal-200 shadow-sm'
                  : 'bg-white border-slate-200/90 hover:border-slate-300'
              }`}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border mt-0.5 ${island.iconBg}`}>
                <island.Icon className="w-5 h-5" strokeWidth={2.4} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <p className="font-fun text-xs sm:text-sm font-extrabold text-slate-800 truncate leading-tight">
                    {island.name}
                  </p>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded shrink-0">
                    {islandStarsCount}/30
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                  <span>{island.levelRange}</span>
                  <span className="font-bold text-teal-700">{islandCompletedCount}/10 Pos</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1.5">
                  <div
                    className={`h-full bg-gradient-to-r ${island.themeGradient} rounded-full transition-all duration-300`}
                    style={{ width: `${islandProgressPercent}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Island Quest Map Canvas */}
      <div className="relative bg-white p-5 sm:p-7 rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
        {/* Header inside canvas with integrated island progress */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 pb-3.5 border-b border-slate-100 gap-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-teal-600 shrink-0" />
            <div>
              <h3 className="font-fun text-lg sm:text-xl font-black text-slate-900 leading-tight">
                Jalur {islands.find((i) => i.id === selectedIsland)?.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Selesaikan Pos 1–10 secara berurutan · Pos 5 & 10 adalah Pertarungan Bos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-200/80 shrink-0">
            <div className="text-xs font-bold text-slate-700">
              Progres Pulau:{' '}
              <span className="font-fun font-black text-teal-700 tabular-nums">
                {currentIslandStages.filter((s) => getStageStars(s.id) > 0).length}/10 Pos
              </span>
            </div>
            <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(
                      0,
                      (currentIslandStages.filter((s) => getStageStars(s.id) > 0).length / 10) * 100
                    )
                  )}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Quest Stage Progression Nodes */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 my-2">
          {currentIslandStages.map((stage, idx) => {
            const unlocked = isStageUnlocked(stage);
            const stars = getStageStars(stage.id);
            const isCurrentSelected = selectedStage?.id === stage.id;
            const posNumber = idx + 1;
            const isBoss = posNumber % 5 === 0;
            const isFinalBoss = posNumber === 10;
            const isJustCompleted = justCompletedStageId === stage.id;
            const isNewlyUnlocked = nextUnlockedStage?.id === stage.id;

            return (
              <div
                key={stage.id}
                onClick={() => {
                  if (unlocked) {
                    sound.playPop();
                    setSelectedStage(stage);
                  } else {
                    sound.playEncouragingWrong();
                  }
                }}
                role="button"
                tabIndex={0}
                className={`relative p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between active:scale-[0.98] touch-manipulation cursor-pointer ${
                  isNewlyUnlocked
                    ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-200 shadow-sm'
                    : isJustCompleted
                    ? 'bg-emerald-50/80 border-emerald-400 ring-2 ring-emerald-200 shadow-sm'
                    : !unlocked
                    ? 'bg-slate-50/60 border-slate-200/60 opacity-60 cursor-not-allowed'
                    : isCurrentSelected
                    ? 'bg-teal-50/50 border-teal-500 ring-2 ring-teal-200 shadow-sm'
                    : isFinalBoss
                    ? 'bg-purple-50/40 border-purple-300 hover:border-purple-400 shadow-2xs'
                    : isBoss
                    ? 'bg-amber-50/40 border-amber-300 hover:border-amber-400 shadow-2xs'
                    : 'bg-white border-slate-200 hover:border-teal-300 shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    {(() => {
                      const iconData = getStageIconComponent(stage.id);
                      const StageIconComp = iconData.Icon;
                      return (
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center border shadow-2xs shrink-0 ${
                            !unlocked ? 'bg-slate-100 border-slate-200 text-slate-400' : iconData.bg
                          }`}
                        >
                          <StageIconComp className="w-5 h-5" strokeWidth={2.2} />
                        </div>
                      );
                    })()}

                    {unlocked ? (
                      <div className="flex items-center gap-0.5 text-yellow-500">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${s <= stars ? 'fill-yellow-400 text-yellow-500' : 'text-slate-200 fill-slate-200'}`}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="p-1 bg-slate-100 text-slate-400 rounded-lg">
                        <Lock className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 mb-0.5">
                    <span>Pos {posNumber}</span>
                    {isBoss && (
                      <span className="text-amber-700 font-extrabold">· {isFinalBoss ? 'Bos Akhir' : 'Bos Pos'}</span>
                    )}
                  </div>

                  <h4 className="font-fun text-sm font-black text-slate-800 leading-tight">
                    {stage.title.replace(/^Pos \d+: /, '')}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1 leading-snug">
                    {stage.subtitle}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100">
                  {unlocked ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        sound.playPop();
                        onLaunchStage(
                          stage.difficulty,
                          stage.operation,
                          stage.questionCount,
                          stage.id
                        );
                      }}
                      className={`w-full min-h-[38px] py-1.5 px-3 text-white font-fun font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer ${
                        isBoss
                          ? 'bg-amber-600 hover:bg-amber-700'
                          : 'bg-teal-600 hover:bg-teal-700'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>{isBoss ? 'Tantang Bos' : 'Mulai'}</span>
                    </button>
                  ) : (
                    <div className="w-full min-h-[38px] py-1.5 px-2 bg-slate-100 text-slate-400 font-fun font-semibold text-[11px] rounded-xl flex items-center justify-center gap-1 select-none">
                      <Lock className="w-3 h-3" />
                      <span>Terkunci</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Stage Detail & Launch Modal Popup */}
        {selectedStage && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-star-pop">
            <div className={`bg-white rounded-3xl border-3 shadow-2xl max-w-sm sm:max-w-md w-full p-4 sm:p-6 flex flex-col items-center text-center relative max-h-[90vh] overflow-y-auto ${
              isBossStage(selectedStage.id) ? 'border-rose-400 ring-4 ring-rose-200/60' : 'border-amber-300'
            }`}>
              <button
                type="button"
                onClick={() => setSelectedStage(null)}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-sm font-bold transition-colors"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>

              {(() => {
                const modalIconData = getStageIconComponent(selectedStage.id);
                const ModalIconComp = modalIconData.Icon;
                return (
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 flex items-center justify-center mb-3 shadow-md ${
                    isBossStage(selectedStage.id)
                      ? 'bg-rose-100 border-rose-300 text-rose-600 animate-float'
                      : modalIconData.bg
                  }`}>
                    <ModalIconComp className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={2.4} />
                  </div>
                );
              })()}

              {isBossStage(selectedStage.id) ? (
                <span className="text-xs font-black px-3 py-1 bg-gradient-to-r from-rose-500 to-amber-500 text-white rounded-full mb-1.5 shadow-2xs flex items-center gap-1">
                  <Swords className="w-3 h-3" />
                  <span>TANTANGAN BOSS BATTLE</span>
                </span>
              ) : (
                <span className="text-xs font-bold px-3 py-1 bg-amber-100 text-amber-900 rounded-full mb-1.5">
                  {selectedStage.islandName}
                </span>
              )}

              <h3 className="font-fun text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                {selectedStage.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xs leading-relaxed">
                {selectedStage.subtitle}
              </p>

              {isBossStage(selectedStage.id) ? (
                <div className="my-3 p-3 bg-gradient-to-r from-rose-50 via-amber-50 to-orange-50 border border-rose-200 rounded-2xl w-full text-left">
                  <div className="flex items-center gap-2 text-rose-800 font-bold text-xs mb-1">
                    <Flame className="w-4 h-4 text-rose-600" />
                    <span>Aturan Khusus Boss Battle:</span>
                  </div>
                  <ul className="text-[11px] text-slate-700 space-y-1">
                    <li className="flex items-center gap-1.5">• Batas waktu kilat setiap soal!</li>
                    <li className="flex items-center gap-1.5">• Kurangi Darah Bos (HP) dengan hitungan tepat</li>
                    <li className="flex items-center gap-1.5 text-amber-900 font-bold">
                      <Medal className="w-3.5 h-3.5 text-amber-600 shrink-0 inline" />
                      <span>Buka Lencana Spesial Penakluk Bos + 3 Bintang Emas</span>
                    </li>
                  </ul>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 w-full my-4">
                  <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-center">
                    <p className="text-[10px] text-amber-700 font-bold uppercase tracking-wider">Tantangan</p>
                    <p className="font-fun text-base font-black text-amber-900">{selectedStage.questionCount} Soal</p>
                  </div>
                  <div className="p-2.5 bg-yellow-50 rounded-xl border border-yellow-200 text-center">
                    <p className="text-[10px] text-yellow-700 font-bold uppercase tracking-wider">Hadiah</p>
                    <p className="font-fun text-base font-black text-yellow-900 flex items-center justify-center gap-1">
                      <span>Hingga 3</span>
                      <Star className="w-4 h-4 fill-amber-400 text-amber-500 inline" />
                    </p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  const stageToLaunch = selectedStage;
                  setSelectedStage(null);
                  onLaunchStage(
                    stageToLaunch.difficulty,
                    stageToLaunch.operation,
                    stageToLaunch.questionCount,
                    stageToLaunch.id
                  );
                }}
                className={`w-full min-h-[50px] py-3 px-6 text-white font-fun font-black text-base sm:text-lg rounded-2xl border-b-4 active:border-b-0 active:translate-y-1 transition-all shadow-lg flex items-center justify-center gap-2 ${
                  isBossStage(selectedStage.id)
                    ? 'bg-gradient-to-r from-rose-600 via-orange-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 border-rose-900'
                    : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-600 hover:to-orange-600 border-amber-800'
                }`}
              >
                {isBossStage(selectedStage.id) ? (
                  <>
                    <Swords className="w-5 h-5 fill-white" />
                    <span>Mulai Boss Battle Sekarang!</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-white" />
                    <span>Mulai Petualangan Pos Ini!</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedStage(null)}
                className="mt-3 text-xs font-semibold text-slate-500 hover:text-slate-800 py-1 transition-colors"
              >
                Kembali ke Peta
              </button>
            </div>
          </div>
        )}

        {/* LEVEL UP / STAGE CONQUERED POPUP MODAL */}
        {showLevelUpModal && completedStage && (
          <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-star-pop">
            {/* Elegant celebratory golden stars floating in the backdrop */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <Star className="absolute top-[18%] left-[12%] w-6 h-6 text-amber-300 fill-amber-300 animate-float-slow opacity-75" />
              <Sparkles className="absolute top-[22%] right-[14%] w-7 h-7 text-yellow-300 animate-float-slow opacity-80" style={{ animationDelay: '0.4s' }} />
              <Star className="absolute bottom-[20%] left-[15%] w-5 h-5 text-amber-400 fill-amber-400 animate-bounce-gentle opacity-70" style={{ animationDelay: '0.2s' }} />
              <Sparkles className="absolute bottom-[24%] right-[16%] w-6 h-6 text-emerald-300 animate-float-slow opacity-75" style={{ animationDelay: '0.6s' }} />
              <Award className="absolute top-[35%] right-[8%] w-6 h-6 text-amber-300 opacity-60 animate-wiggle" />
            </div>

            <div className="relative w-full max-w-md bg-white rounded-3xl border-3 border-amber-300 shadow-2xl p-5 sm:p-7 text-center flex flex-col items-center animate-pop-bounce overflow-y-auto max-h-[90vh]">
              {/* Rotating sunburst aura behind header badge */}
              <div className="absolute -top-16 inset-x-0 flex items-center justify-center pointer-events-none opacity-30">
                <div className="w-56 h-56 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-200 to-amber-500 blur-2xl animate-sunburst" />
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseLevelUp}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Shimmering Badge / Icon */}
              <div className="relative mb-3 mt-1">
                {(() => {
                  const completedIconData = getStageIconComponent(completedStage.id);
                  const CompletedIconComp = completedIconData.Icon;
                  return (
                    <div className="w-22 h-22 rounded-3xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 flex items-center justify-center text-white shadow-lg border-2 border-white animate-shimmer-glow">
                      <CompletedIconComp className="w-12 h-12 text-white drop-shadow-md" strokeWidth={2.5} />
                    </div>
                  );
                })()}
                <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-emerald-500 border-3 border-white text-white flex items-center justify-center shadow-md animate-bounce-gentle">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Header Pill */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-xs font-black mb-2 shadow-xs animate-bounce-gentle">
                <Trophy className="w-4 h-4 fill-white text-white" />
                <span>LEVEL UP! POS DITAKLUKKAN</span>
              </div>

              <h3 className="font-fun text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {completedStage.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xs">
                {completedStage.islandName} · {completedStage.subtitle}
              </p>

              {/* Animated Stars Earned with Sequential Pop */}
              <div className="flex flex-col items-center gap-1.5 my-3.5 p-3 bg-amber-50/90 border border-amber-200/90 rounded-2xl w-full">
                <div className="flex items-center justify-center gap-3">
                  {[1, 2, 3].map((starNum) => {
                    const isEarned = starNum <= justCompletedStars;
                    const isPopped = isEarned && starNum <= animatedStarsCount;

                    return (
                      <div
                        key={starNum}
                        className={`transition-all duration-300 transform ${
                          isPopped
                            ? 'scale-125 text-yellow-400 fill-yellow-400 drop-shadow-md animate-pop-bounce'
                            : isEarned
                            ? 'scale-90 text-amber-300/40 fill-amber-300/40'
                            : 'scale-90 text-slate-200 fill-slate-200'
                        }`}
                      >
                        <Star className="w-9 h-9" />
                      </div>
                    );
                  })}
                </div>
                <span className="text-xs font-extrabold text-amber-900 mt-1">
                  +{justCompletedStars} Bintang Baru Berhasil Diperoleh!
                </span>
              </div>

              {/* Next Stage Info Card */}
              {nextUnlockedStage ? (
                <div className={`w-full p-3.5 rounded-2xl border text-left my-2 transition-all ${
                  isBossStage(nextUnlockedStage.id)
                    ? 'bg-gradient-to-r from-rose-50 via-orange-50 to-amber-50 border-rose-300 shadow-sm'
                    : 'bg-emerald-50/90 border-emerald-200/90 shadow-xs'
                }`}>
                  <div className="flex items-center gap-2 mb-1.5">
                    {isBossStage(nextUnlockedStage.id) ? (
                      <>
                        <Swords className="w-4 h-4 text-rose-600 animate-pulse" />
                        <span className="text-xs font-black text-rose-900 uppercase">
                          PERINGATAN: BOS TELAH BANGKIT!
                        </span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" />
                        <span className="text-xs font-black text-emerald-900 uppercase tracking-wide">
                          POS BERIKUTNYA TERBUKA
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    {(() => {
                      const iconData = getStageIconComponent(nextUnlockedStage.id);
                      const IconComp = iconData.Icon;
                      return (
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shadow-2xs shrink-0 ${iconData.bg}`}>
                          <IconComp className="w-5 h-5" strokeWidth={2.2} />
                        </div>
                      );
                    })()}
                    <div className="min-w-0">
                      <p className="font-fun text-sm font-black text-slate-800 leading-tight truncate">
                        {nextUnlockedStage.title}
                      </p>
                      <p className="text-[11px] text-slate-600 truncate mt-0.5">
                        {nextUnlockedStage.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full p-3.5 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl text-center my-2 shadow-xs">
                  <p className="text-xs font-black text-indigo-900 flex items-center justify-center gap-1.5">
                    <Crown className="w-4 h-4 text-amber-500 fill-amber-400" />
                    <span>SEMUA POS DI PULAU INI SELESAI!</span>
                  </p>
                  <p className="text-[11px] text-indigo-700 mt-1">
                    Luar biasa! Kamu telah menaklukkan seluruh tantangan matematika di pulau ini!
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="w-full mt-3 flex flex-col gap-2.5">
                {nextUnlockedStage ? (
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseLevelUp();
                      onLaunchStage(
                        nextUnlockedStage.difficulty,
                        nextUnlockedStage.operation,
                        nextUnlockedStage.questionCount,
                        nextUnlockedStage.id
                      );
                    }}
                    className={`w-full min-h-[48px] py-3 px-5 text-white font-fun font-black text-sm sm:text-base rounded-2xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer ${
                      isBossStage(nextUnlockedStage.id)
                        ? 'bg-gradient-to-r from-rose-600 via-orange-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 border-b-4 border-rose-900 active:border-b-0'
                        : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 border-b-4 border-emerald-800 active:border-b-0'
                    }`}
                  >
                    <span>{isBossStage(nextUnlockedStage.id) ? 'Hadapi Boss Battle' : 'Mulai Pos Baru'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={handleCloseLevelUp}
                  className="w-full min-h-[42px] py-2.5 px-4 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 font-fun font-bold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Map className="w-4 h-4 text-slate-500" />
                  <span>Jelajahi Peta Petualangan</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
