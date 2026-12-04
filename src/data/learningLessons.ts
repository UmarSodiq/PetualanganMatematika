import type { GradeChoice, KurikulumElement, LearningLesson } from '../types/game';
import { LESSONS_KELAS_1 } from './lessonsKelas1.ts';
import { LESSONS_KELAS_2 } from './lessonsKelas2.ts';
import { LESSONS_KELAS_3 } from './lessonsKelas3.ts';
import { LESSONS_KELAS_4 } from './lessonsKelas4.ts';
import { LESSONS_KELAS_5 } from './lessonsKelas5.ts';
import { LESSONS_KELAS_6 } from './lessonsKelas6.ts';

export const ALL_LEARNING_LESSONS: LearningLesson[] = [
  ...LESSONS_KELAS_1,
  ...LESSONS_KELAS_2,
  ...LESSONS_KELAS_3,
  ...LESSONS_KELAS_4,
  ...LESSONS_KELAS_5,
  ...LESSONS_KELAS_6,
];

export const GRADE_CURRICULUM_META: Record<
  GradeChoice,
  {
    label: string;
    phase: 'Fase A' | 'Fase B' | 'Fase C';
    phaseFocus: string;
    activeStyle: string;
    phaseTint: string;
    badgeBg: string;
  }
> = {
  kelas1: {
    label: 'Kelas 1',
    phase: 'Fase A',
    phaseFocus: 'Fokus pada pengenalan konsep angka konkret, operasi hitung dasar, dan pengukuran sederhana menggunakan benda di sekitar.',
    activeStyle: 'bg-emerald-50 border-[#58CC02] border-b-[#46A302] text-emerald-950',
    phaseTint: 'text-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-800',
  },
  kelas2: {
    label: 'Kelas 2',
    phase: 'Fase A',
    phaseFocus: 'Fokus pada pengenalan konsep angka konkret, operasi hitung dasar, dan pengukuran sederhana menggunakan benda di sekitar.',
    activeStyle: 'bg-emerald-50 border-[#58CC02] border-b-[#46A302] text-emerald-950',
    phaseTint: 'text-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-800',
  },
  kelas3: {
    label: 'Kelas 3',
    phase: 'Fase B',
    phaseFocus: 'Fokus pada perluasan nilai bilangan hingga ribuan, penguasaan perkalian dan pembagian, serta pengenalan luas dan keliling.',
    activeStyle: 'bg-sky-50 border-[#1CB0F6] border-b-[#0284C7] text-sky-950',
    phaseTint: 'text-sky-600',
    badgeBg: 'bg-sky-100 text-sky-800',
  },
  kelas4: {
    label: 'Kelas 4',
    phase: 'Fase B',
    phaseFocus: 'Fokus pada perluasan nilai bilangan hingga ribuan, penguasaan perkalian dan pembagian, serta pengenalan luas dan keliling.',
    activeStyle: 'bg-sky-50 border-[#1CB0F6] border-b-[#0284C7] text-sky-950',
    phaseTint: 'text-sky-600',
    badgeBg: 'bg-sky-100 text-sky-800',
  },
  kelas5: {
    label: 'Kelas 5',
    phase: 'Fase C',
    phaseFocus: 'Fokus pada bilangan besar, operasi pecahan dan desimal kompleks, bangun ruang, serta pengenalan rasio dan peluang.',
    activeStyle: 'bg-violet-50 border-violet-500 border-b-violet-700 text-violet-950',
    phaseTint: 'text-violet-600',
    badgeBg: 'bg-violet-100 text-violet-800',
  },
  kelas6: {
    label: 'Kelas 6',
    phase: 'Fase C',
    phaseFocus: 'Fokus pada bilangan besar, operasi pecahan dan desimal kompleks, bangun ruang, serta pengenalan rasio dan peluang.',
    activeStyle: 'bg-violet-50 border-violet-500 border-b-violet-700 text-violet-950',
    phaseTint: 'text-violet-600',
    badgeBg: 'bg-violet-100 text-violet-800',
  },
};

export const ELEMENT_CURRICULUM_META: Record<
  KurikulumElement,
  {
    label: string;
    shortDesc: string;
    iconBg: string;
    pillBg: string;
    borderAccent: string;
  }
> = {
  bilangan: {
    label: 'Bilangan',
    shortDesc: 'Angka, Nilai Tempat & Hitung',
    iconBg: 'bg-emerald-100 text-emerald-700',
    pillBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    borderAccent: 'hover:border-emerald-300',
  },
  aljabar: {
    label: 'Aljabar',
    shortDesc: 'Pola, Kalimat □, x & Rasio',
    iconBg: 'bg-indigo-100 text-indigo-700',
    pillBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    borderAccent: 'hover:border-indigo-300',
  },
  pengukuran: {
    label: 'Pengukuran',
    shortDesc: 'Panjang, Berat, Jam, Luas & Volume',
    iconBg: 'bg-sky-100 text-sky-700',
    pillBg: 'bg-sky-50 text-sky-700 border-sky-200',
    borderAccent: 'hover:border-sky-300',
  },
  geometri: {
    label: 'Geometri',
    shortDesc: 'Bangun Datar, Ruang & Peta',
    iconBg: 'bg-violet-100 text-violet-700',
    pillBg: 'bg-violet-50 text-violet-700 border-violet-200',
    borderAccent: 'hover:border-violet-300',
  },
  data_peluang: {
    label: 'Analisis Data & Peluang',
    shortDesc: 'Piktogram, Grafik, 3M & Peluang',
    iconBg: 'bg-rose-100 text-rose-700',
    pillBg: 'bg-rose-50 text-rose-700 border-rose-200',
    borderAccent: 'hover:border-rose-300',
  },
};

export const ELEMENT_ORDER: KurikulumElement[] = [
  'bilangan',
  'aljabar',
  'pengukuran',
  'geometri',
  'data_peluang',
];

export const GRADE_ORDER: GradeChoice[] = [
  'kelas1',
  'kelas2',
  'kelas3',
  'kelas4',
  'kelas5',
  'kelas6',
];

export function getLessonsByGrade(grade: GradeChoice): LearningLesson[] {
  return ALL_LEARNING_LESSONS.filter((lesson) => lesson.grade === grade);
}

export function getLessonById(id: string): LearningLesson | undefined {
  return ALL_LEARNING_LESSONS.find((lesson) => lesson.id === id);
}

export function getLessonByGradeAndElement(
  grade: GradeChoice,
  element: KurikulumElement
): LearningLesson | undefined {
  return ALL_LEARNING_LESSONS.find(
    (lesson) => lesson.grade === grade && lesson.element === element
  );
}
