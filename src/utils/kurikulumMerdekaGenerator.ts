import type {
  AdaptiveTier,
  DifficultyLevel,
  Question,
  Solid3DShape,
} from '../types/game';

export type KurikulumElement =
  | 'bilangan'
  | 'aljabar'
  | 'pengukuran'
  | 'geometri'
  | 'data_peluang';

export interface KurikulumSubGenerators {
  rupiah: (phase: 'kelas1_2' | 'kelas3_4' | 'kelas5_6', id: string, tier: AdaptiveTier) => Question;
  fraction: (phase: 'kelas1_2' | 'kelas3_4' | 'kelas5_6', id: string, tier: AdaptiveTier) => Question;
  clock: (phase: 'kelas1_2' | 'kelas3_4' | 'kelas5_6', id: string, tier: AdaptiveTier) => Question;
  geometry: (phase: 'kelas1_2' | 'kelas3_4' | 'kelas5_6', id: string, tier: AdaptiveTier) => Question;
  measurement: (phase: 'kelas1_2' | 'kelas3_4' | 'kelas5_6', id: string, tier: AdaptiveTier) => Question;
  arithmetic: (phase: 'kelas1_2' | 'kelas3_4' | 'kelas5_6', op: 'campur' | 'tambah' | 'kurang' | 'kali' | 'bagi', id: string, tier: AdaptiveTier) => Question;
}

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqueOptions(answer: number, candidates: number[], allowZero: boolean = false): number[] {
  const minVal = allowZero ? 0 : 1;
  const set = new Set<number>([answer]);
  for (const c of shuffle(candidates)) {
    if (Number.isInteger(c) && c >= minVal && !set.has(c) && set.size < 4) {
      set.add(c);
    }
  }
  let step = 1;
  while (set.size < 4) {
    if (answer + step >= minVal) set.add(answer + step);
    if (set.size < 4 && answer - step >= minVal) set.add(answer - step);
    step += 1;
  }
  return shuffle(Array.from(set));
}

function labeledOptions(
  answer: number,
  candidates: number[],
  formatter: (n: number) => string,
  allowZero: boolean = false
): { options: number[]; optionLabels: Record<number, string> } {
  const options = uniqueOptions(answer, candidates, allowZero);
  const optionLabels: Record<number, string> = {};
  options.forEach((o) => {
    optionLabels[o] = formatter(o);
  });
  return { options, optionLabels };
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}

export function resolveGradeNumber(difficulty: DifficultyLevel): 1 | 2 | 3 | 4 | 5 | 6 {
  switch (difficulty) {
    case 'kelas1':
      return 1;
    case 'kelas2':
    case 'kelas1_2':
      return 2;
    case 'kelas3':
      return 3;
    case 'kelas4':
    case 'kelas3_4':
      return 4;
    case 'kelas5':
      return 5;
    case 'kelas6':
    case 'kelas5_6':
    default:
      return 6;
  }
}

export function resolvePhase(difficulty: DifficultyLevel): 'kelas1_2' | 'kelas3_4' | 'kelas5_6' {
  const g = resolveGradeNumber(difficulty);
  if (g <= 2) return 'kelas1_2';
  if (g <= 4) return 'kelas3_4';
  return 'kelas5_6';
}

// =========================================================================
// 1. ELEMEN BILANGAN (Kelas 1 - 6)
// =========================================================================
function generateBilangan(
  grade: 1 | 2 | 3 | 4 | 5 | 6,
  id: string,
  tier: AdaptiveTier,
  sub: KurikulumSubGenerators
): Question {
  // KELAS 1: Membilang <= 20, Nilai Tempat (Puluhan & Satuan), Perbandingan (<, >, =), +/- <= 20
  if (grade === 1) {
    const roll = rand(0, 3);
    if (roll === 0) {
      // Nilai tempat puluhan & satuan (11 - 19 atau 20)
      const tens = rand(1, tier === 3 ? 3 : 2);
      const ones = rand(1, 9);
      const answer = tens * 10 + ones;
      const options = uniqueOptions(answer, [ones * 10 + tens, answer + 1, answer - 1, answer + 10]);
      return {
        id,
        text: `${tens} puluhan + ${ones} satuan = ?`,
        num1: tens * 10,
        operator: '+',
        num2: ones,
        answer,
        options,
        adaptiveTier: tier,
        storyContext: `Amati susunan balok puluhan dan kubus satuan di bawah ini. Bilangan berapakah yang terbentuk?`,
        hint: `1 batang puluhan bernilai 10. Jadi ${tens} puluhan = ${tens * 10}, lalu tambahkan ${ones} satuan.`,
        explanation: `${tens} puluhan (${tens * 10}) + ${ones} satuan (${ones}) = ${answer}.`,
        contextualVisual: {
          kind: 'pattern',
          mode: 'place_value',
          title: 'Nilai Tempat Puluhan & Satuan',
          tens,
          ones,
        },
      };
    }

    if (roll === 1) {
      // Membandingkan bilangan (<, >, =)
      const left = rand(4, 20);
      const right = Math.random() > 0.8 ? left : rand(4, 20);
      const answer = left < right ? 1 : left > right ? 2 : 3;
      const optionLabels: Record<number, string> = {
        1: '< (Lebih Kecil)',
        2: '> (Lebih Besar)',
        3: '= (Sama Dengan)',
      };
      return {
        id,
        text: `Bandingkan: ${left}  ...  ${right}`,
        num1: left,
        operator: '+',
        num2: right,
        answer,
        options: shuffle([1, 2, 3]),
        optionLabels,
        adaptiveTier: tier,
        storyContext: `Pilih tanda perbandingan yang tepat untuk membandingkan bilangan ${left} dan ${right}!`,
        hint: `Ingat: mulut tanda (< atau >) selalu terbuka ke arah bilangan yang lebih besar.`,
        explanation:
          left < right
            ? `${left} lebih kecil dari ${right}, sehingga tandanya adalah <.`
            : left > right
            ? `${left} lebih besar dari ${right}, sehingga tandanya adalah >.`
            : `${left} sama dengan ${right}, sehingga tandanya adalah =.`,
        contextualVisual: {
          kind: 'pattern',
          mode: 'compare',
          title: 'Membandingkan Dua Bilangan',
          leftVal: left,
          rightVal: right,
        },
      };
    }

    return sub.arithmetic('kelas1_2', Math.random() > 0.5 ? 'tambah' : 'kurang', id, tier);
  }

  // KELAS 2: Bilangan cacah <= 100 (+/-), pengenalan ×/÷ dasar, pecahan 1/2 & 1/4, Uang BI
  if (grade === 2) {
    const roll = rand(0, 3);
    if (roll === 0) return sub.fraction('kelas1_2', id, tier);
    if (roll === 1) return sub.rupiah('kelas1_2', id, tier);
    if (roll === 2) {
      // Pengenalan perkalian sebagai penjumlahan berulang (2-5)
      const groups = rand(2, 5);
      const each = rand(2, 5);
      const answer = groups * each;
      const options = uniqueOptions(answer, [groups + each, answer + each, Math.max(2, answer - each), answer + 2]);
      return {
        id,
        text: `${groups} × ${each} = ?`,
        num1: groups,
        operator: '×',
        num2: each,
        answer,
        options,
        adaptiveTier: tier,
        storyContext: `Ada ${groups} piring kue, dan setiap piring berisi ${each} kue donat. Berapa jumlah semua donat?`,
        hint: `Perkalian adalah penjumlahan berulang: ${Array(groups).fill(each).join(' + ')}.`,
        explanation: `${groups} × ${each} = ${Array(groups).fill(each).join(' + ')} = ${answer}.`,
      };
    }
    // Penjumlahan/pengurangan sampai 100
    const isAdd = Math.random() > 0.45;
    const a = rand(21, 65);
    const b = rand(12, isAdd ? 34 : a - 5);
    const answer = isAdd ? a + b : a - b;
    const options = uniqueOptions(answer, [answer + 10, Math.max(2, answer - 10), answer + 2, Math.max(2, answer - 2)]);
    return {
      id,
      text: `${a} ${isAdd ? '+' : '−'} ${b} = ?`,
      num1: a,
      operator: isAdd ? '+' : '-',
      num2: b,
      answer,
      options,
      adaptiveTier: tier,
      storyContext: isAdd
        ? `Di perpustakaan kelas ada ${a} buku cerita lalu ditambah ${b} buku baru. Berapa jumlah buku sekarang?`
        : `Kiko mempunyai ${a} kelereng lalu memberikan ${b} kelereng kepada adiknya. Berapa sisa kelereng Kiko?`,
      hint: `Hitung puluhan dengan puluhan, lalu satuan dengan satuan secara bersusun.`,
      explanation: `${a} ${isAdd ? '+' : '−'} ${b} = ${answer}.`,
    };
  }

  // KELAS 3: Bilangan cacah <= 1.000, ×/÷, membandingkan pecahan, Uang BI
  if (grade === 3) {
    const roll = rand(0, 3);
    if (roll === 0) return sub.rupiah('kelas3_4', id, tier);
    if (roll === 1) return sub.fraction('kelas3_4', id, tier);
    if (roll === 2) return sub.arithmetic('kelas3_4', Math.random() > 0.5 ? 'kali' : 'bagi', id, tier);
    // Penjumlahan/pengurangan ratusan (sampai 1.000)
    const isAdd = Math.random() > 0.45;
    const a = rand(120, 580);
    const b = rand(110, isAdd ? 390 : a - 40);
    const answer = isAdd ? a + b : a - b;
    const options = uniqueOptions(answer, [answer + 10, answer - 10, answer + 100, Math.max(10, answer - 100)]);
    return {
      id,
      text: `${a} ${isAdd ? '+' : '−'} ${b} = ?`,
      num1: a,
      operator: isAdd ? '+' : '-',
      num2: b,
      answer,
      options,
      adaptiveTier: tier,
      storyContext: isAdd
        ? `Sekolah mengumpulkan ${a} botol bekas di minggu pertama dan ${b} botol di minggu kedua. Berapa total botol?`
        : `Persediaan kertas di sekolah ada ${a} lembar, lalu dipakai ${b} lembar untuk ujian. Berapa sisa kertasnya?`,
      hint: `Susun ratusan, puluhan, dan satuan sejajar lurus ke bawah lalu hitung dari kanan.`,
      explanation: `${a} ${isAdd ? '+' : '−'} ${b} = ${answer}.`,
    };
  }

  // KELAS 4: Kelipatan & Faktor, Pecahan Senilai, Desimal/Persen, Uang BI
  if (grade === 4) {
    const roll = rand(0, 3);
    if (roll === 0) {
      // Kelipatan bilangan
      const base = rand(3, 9);
      const mult = rand(3, 8);
      const answer = base * mult;
      const d1 = answer + 1;
      const d2 = answer + base - 1;
      const d3 = Math.max(2, answer - 2);
      const options = uniqueOptions(answer, [d1, d2, d3, answer + 2]);
      return {
        id,
        text: `Manakah bilangan yang merupakan kelipatan dari ${base}?`,
        num1: base,
        operator: '×',
        num2: mult,
        answer,
        options,
        adaptiveTier: tier,
        storyContext: `Kelipatan ${base} adalah hasil perkalian ${base} dengan bilangan asli (1, 2, 3, ...). Pilih yang tepat!`,
        hint: `Cari bilangan yang habis dibagi ${base} tanpa sisa.`,
        explanation: `${answer} adalah kelipatan ${base} karena ${base} × ${mult} = ${answer}.`,
      };
    }
    if (roll === 1) {
      // Pecahan desimal & persen sederhana
      const pairs: { label: string; pct: number; frac: string }[] = [
        { label: '0,5', pct: 50, frac: '1/2' },
        { label: '0,25', pct: 25, frac: '1/4' },
        { label: '0,75', pct: 75, frac: '3/4' },
        { label: '0,2', pct: 20, frac: '1/5' },
        { label: '0,4', pct: 40, frac: '2/5' },
        { label: '0,1', pct: 10, frac: '1/10' },
        { label: '0,8', pct: 80, frac: '4/5' },
      ];
      const pick = pairs[rand(0, pairs.length - 1)];
      const askFromDecimal = Math.random() > 0.5;
      const { options, optionLabels } = labeledOptions(
        pick.pct,
        [10, 20, 25, 40, 50, 75, 80],
        (n) => `${n}%`
      );
      return {
        id,
        text: askFromDecimal
          ? `Ubah desimal ${pick.label} menjadi bentuk persen!`
          : `Ubah pecahan ${pick.frac} menjadi bentuk persen!`,
        num1: pick.pct,
        operator: '÷',
        num2: 100,
        answer: pick.pct,
        options,
        optionLabels,
        adaptiveTier: tier,
        storyContext: `Persen (%) artinya per seratus. Kalikan dengan 100% untuk mengubahnya ke bentuk persen.`,
        hint: askFromDecimal
          ? `Geser koma 2 langkah ke kanan: ${pick.label} × 100% = ${pick.pct}%.`
          : `Ubah penyebut ${pick.frac} menjadi 100, atau hitung ${pick.frac} × 100%.`,
        explanation: `${askFromDecimal ? pick.label : pick.frac} = ${pick.pct}/100 = ${pick.pct}%.`,
      };
    }
    if (roll === 2) return sub.rupiah('kelas3_4', id, tier);
    return sub.fraction('kelas3_4', id, tier);
  }

  // KELAS 5: KPK & FPB, Pecahan beda penyebut, Uang BI
  if (grade === 5) {
    const roll = rand(0, 3);
    if (roll === 0) {
      // KPK (Kelipatan Persekutuan Terkecil)
      const pairs: [number, number][] = [
        [4, 6],
        [6, 8],
        [4, 10],
        [6, 9],
        [8, 12],
        [5, 6],
        [9, 12],
        [6, 10],
      ];
      const [a, b] = pairs[rand(0, pairs.length - 1)];
      const answer = lcm(a, b);
      const options = uniqueOptions(answer, [a * b, gcd(a, b), answer + a, Math.max(4, answer - b)]);
      return {
        id,
        text: `Berapa KPK dari ${a} dan ${b}?`,
        num1: a,
        operator: '×',
        num2: b,
        answer,
        options,
        adaptiveTier: tier,
        storyContext: `Lampu taman A menyala setiap ${a} detik dan lampu B setiap ${b} detik. Pada detik ke berapa keduanya menyala bersamaan lagi pertama kali?`,
        hint: `Tulis kelipatan ${a} dan kelipatan ${b}, lalu cari bilangan terkecil yang sama di keduanya.`,
        explanation: `Kelipatan terkecil yang sama dari ${a} dan ${b} (KPK) adalah ${answer}.`,
      };
    }
    if (roll === 1) {
      // FPB (Faktor Persekutuan Terbesar)
      const pairs: [number, number][] = [
        [12, 18],
        [16, 24],
        [15, 25],
        [18, 27],
        [20, 30],
        [14, 21],
        [24, 36],
        [18, 24],
      ];
      const [a, b] = pairs[rand(0, pairs.length - 1)];
      const answer = gcd(a, b);
      const options = uniqueOptions(answer, [answer * 2, Math.max(2, answer - 1), answer + 2, Math.max(1, Math.floor(answer / 2))]);
      return {
        id,
        text: `Berapa FPB dari ${a} dan ${b}?`,
        num1: a,
        operator: '÷',
        num2: b,
        answer,
        options,
        adaptiveTier: tier,
        storyContext: `Ibu memiliki ${a} kue bolu dan ${b} kue donat yang akan dibagi rata ke beberapa kotak sebanyak mungkin. Berapa paling banyak kotak yang bisa dibuat?`,
        hint: `Cari bilangan pembagi terbesar yang dapat membagi habis ${a} maupun ${b}.`,
        explanation: `Faktor pembagi terbesar yang sama dari ${a} dan ${b} (FPB) adalah ${answer}.`,
      };
    }
    if (roll === 2) return sub.fraction('kelas5_6', id, tier);
    return sub.rupiah('kelas5_6', id, tier);
  }

  // KELAS 6: Operasi hitung campuran KABATAKU, Perkalian pecahan dengan bilangan asli, Uang BI
  const roll = rand(0, 2);
  if (roll === 0) {
    // Perkalian pecahan dengan bilangan asli: (num/den) * whole
    const den = [2, 3, 4, 5, 6, 8][rand(0, 5)];
    const num = rand(1, den - 1);
    const mult = rand(2, 6);
    const whole = den * mult;
    const answer = num * mult;
    const options = uniqueOptions(answer, [answer + num, Math.max(1, answer - num), num * den, whole - answer]);
    return {
      id,
      text: `${num}/${den} × ${whole} = ?`,
      num1: num,
      operator: '×',
      num2: whole,
      answer,
      options,
      adaptiveTier: tier,
      storyContext: `Dari ${whole} siswa Kelas 6, sebanyak ${num}/${den} bagian mengikuti ekstrakurikuler pramuka. Berapa banyak siswa yang ikut pramuka?`,
      hint: `Bagi dulu ${whole} ÷ ${den} = ${mult}, lalu kalikan hasilnya dengan pembilang ${num}.`,
      explanation: `${num}/${den} × ${whole} = ${num} × (${whole} ÷ ${den}) = ${num} × ${mult} = ${answer}.`,
    };
  }
  if (roll === 1) return sub.rupiah('kelas5_6', id, tier);
  return sub.arithmetic('kelas5_6', 'campur', id, tier);
}

// =========================================================================
// 2. ELEMEN ALJABAR (Kelas 1 - 6)
// =========================================================================
function generateAljabar(grade: 1 | 2 | 3 | 4 | 5 | 6, id: string, tier: AdaptiveTier): Question {
  // KELAS 1: Pola gambar/warna sederhana atau pola bilangan +1/+2
  if (grade === 1) {
    if (Math.random() > 0.45) {
      const palette = [
        { id: 1, label: 'Merah', color: '#EF4444' },
        { id: 2, label: 'Biru', color: '#3B82F6' },
        { id: 3, label: 'Hijau', color: '#22C55E' },
        { id: 4, label: 'Kuning', color: '#F59E0B' },
      ];
      const [a, b] = shuffle(palette);
      const seq = [a, b, a, b, a];
      const answer = b.id;
      const optionLabels: Record<number, string> = {};
      palette.forEach((p) => {
        optionLabels[p.id] = p.label;
      });
      return {
        id,
        text: 'Warna apa yang melanjutkan pola di atas?',
        num1: answer,
        operator: '+',
        num2: 0,
        answer,
        options: shuffle(palette.map((p) => p.id)),
        optionLabels,
        adaptiveTier: tier,
        storyContext: `Amati urutan warna manik-manik pada gambar. Warna apa yang tepat untuk mengisi tanda [ ? ]?`,
        hint: `Polanya bergantian: ${a.label}, ${b.label}, ${a.label}, ${b.label}, ${a.label}, lalu ...`,
        explanation: `Karena polanya selang-seling ${a.label} dan ${b.label}, warna setelah ${a.label} adalah ${b.label}.`,
        contextualVisual: {
          kind: 'pattern',
          mode: 'shapes',
          title: 'Lanjutkan Pola Warna',
          tokens: [...seq.map((s) => ({ label: s.label, color: s.color })), { label: '?', color: '#94A3B8' }],
        },
      };
    }

    const step = rand(1, 2);
    const start = rand(1, 6);
    const nums = [start, start + step, start + step * 2, start + step * 3];
    const answer = start + step * 4;
    const options = uniqueOptions(answer, [answer + 1, answer + 2, Math.max(1, answer - 1), answer + step]);
    return {
      id,
      text: `${nums.join(', ')},  ?`,
      num1: nums[3],
      operator: '+',
      num2: step,
      answer,
      options,
      adaptiveTier: tier,
      storyContext: `Amati pola bilangan melompat di atas. Angka berapa yang mengisi tanda [ ? ]?`,
      hint: `Setiap langkah ke kanan bertambah +${step}. Jadi hitung ${nums[3]} + ${step}.`,
      explanation: `Polanya selalu bertambah ${step}, sehingga angka berikutnya adalah ${nums[3]} + ${step} = ${answer}.`,
      contextualVisual: {
        kind: 'pattern',
        mode: 'numbers',
        title: 'Pola Bilangan Sederhana',
        tokens: [...nums.map((n) => ({ label: String(n), color: '#1CB0F6' })), { label: '?', color: '#F59E0B' }],
      },
    };
  }

  // KELAS 2 & 3: Nilai belum diketahui (□) pada penjumlahan & pengurangan
  if (grade === 2 || grade === 3) {
    const isAdd = Math.random() > 0.45;
    const maxN = grade === 2 ? 40 : 180;
    const a = rand(grade === 2 ? 5 : 20, maxN);
    const missing = rand(grade === 2 ? 4 : 15, grade === 2 ? 25 : 95);
    const total = a + missing;
    const options = uniqueOptions(missing, [missing + 2, Math.max(1, missing - 2), missing + 10, total]);

    return {
      id,
      text: isAdd ? `${a} + □ = ${total}` : `${total} − □ = ${a}`,
      num1: total,
      operator: '-',
      num2: a,
      answer: missing,
      options,
      adaptiveTier: tier,
      storyContext: `Berapa bilangan yang tepat untuk menggantikan kotak kosong □ agar kalimat matematika ini benar?`,
      hint: `Cari selisihnya dengan menghitung ${total} − ${a}.`,
      explanation: `Karena ${total} − ${a} = ${missing}, maka nilai □ adalah ${missing}.`,
    };
  }

  // KELAS 4: Pola bilangan membesar & mengecil
  if (grade === 4) {
    const isGrowing = Math.random() > 0.45;
    const step = rand(3, 12);
    const start = isGrowing ? rand(4, 25) : rand(step * 5 + 10, step * 5 + 45);
    const nums = [0, 1, 2, 3].map((i) => (isGrowing ? start + i * step : start - i * step));
    const answer = isGrowing ? start + 4 * step : start - 4 * step;
    const options = uniqueOptions(answer, [answer + step, Math.max(1, answer - step), answer + 2, Math.max(1, answer - 2)]);
    return {
      id,
      text: `Lanjutkan pola: ${nums.join(', ')},  ?`,
      num1: nums[3],
      operator: isGrowing ? '+' : '-',
      num2: step,
      answer,
      options,
      adaptiveTier: tier,
      storyContext: `Temukan aturan pola bilangan ${isGrowing ? 'membesar' : 'mengecil'} di atas, lalu tentukan angka berikutnya!`,
      hint: `Setiap langkah ke kanan ${isGrowing ? `bertambah +${step}` : `berkurang −${step}`}.`,
      explanation: `Pola ${isGrowing ? `ditambah ${step}` : `dikurangi ${step}`}: ${nums[3]} ${isGrowing ? '+' : '−'} ${step} = ${answer}.`,
      contextualVisual: {
        kind: 'pattern',
        mode: 'numbers',
        title: isGrowing ? 'Pola Bilangan Membesar' : 'Pola Bilangan Mengecil',
        tokens: [...nums.map((n) => ({ label: String(n), color: '#6366F1' })), { label: '?', color: '#F59E0B' }],
      },
    };
  }

  // KELAS 5: Simbol huruf (x) mewakili nilai belum diketahui
  if (grade === 5) {
    const isMult = Math.random() > 0.45;
    if (isMult) {
      const k = rand(3, 9);
      const x = rand(4, 15);
      const rhs = k * x;
      const options = uniqueOptions(x, [x + 2, Math.max(1, x - 2), x + 3, k + x]);
      return {
        id,
        text: `Jika ${k} × x = ${rhs}, berapakah nilai x?`,
        num1: rhs,
        operator: '÷',
        num2: k,
        answer: x,
        options,
        adaptiveTier: tier,
        storyContext: `Huruf x mewakili sebuah bilangan misterius. Temukan nilai x agar persamaan ${k} × x = ${rhs} bernilai benar!`,
        hint: `Gunakan operasi kebalikan perkalian: x = ${rhs} ÷ ${k}.`,
        explanation: `x = ${rhs} ÷ ${k} = ${x}, karena ${k} × ${x} = ${rhs}.`,
      };
    }

    const k = rand(2, 5);
    const x = rand(3, 12);
    const c = rand(4, 15);
    const rhs = k * x + c;
    const options = uniqueOptions(x, [x + 1, Math.max(1, x - 1), x + 2, Math.max(1, rhs - c)]);
    return {
      id,
      text: `Jika (${k} × x) + ${c} = ${rhs}, nilai x = ?`,
      num1: rhs - c,
      operator: '÷',
      num2: k,
      answer: x,
      options,
      adaptiveTier: tier,
      storyContext: `Cari nilai huruf x dalam kalimat aljabar sederhana berikut!`,
      hint: `Kurangi dulu ${rhs} − ${c} = ${rhs - c}, lalu bagi hasilnya dengan ${k}.`,
      explanation: `${k} × x = ${rhs} − ${c} = ${rhs - c}, maka x = ${rhs - c} ÷ ${k} = ${x}.`,
    };
  }

  // KELAS 6: Rasio (Perbandingan) & Proporsi
  const rA = rand(2, 5);
  let rB = rand(2, 6);
  if (rB === rA) rB = rA + 1;
  const factor = rand(3, 8);
  const valA = rA * factor;
  const answer = rB * factor;
  const options = uniqueOptions(answer, [answer + rB, Math.max(2, answer - rB), valA + rB, rA * rB]);

  return {
    id,
    text: `Rasio Merah : Biru = ${rA} : ${rB}. Jika Merah = ${valA}, maka Biru = ?`,
    num1: valA,
    operator: '×',
    num2: rB,
    answer,
    options,
    adaptiveTier: tier,
    storyContext: `Perbandingan kelereng Merah dan Biru adalah ${rA} : ${rB}. Jika jumlah kelereng Merah ada ${valA} butir, berapa jumlah kelereng Biru?`,
    hint: `1 bagian rasio = ${valA} ÷ ${rA} = ${factor}. Maka untuk ${rB} bagian Biru: ${rB} × ${factor}.`,
    explanation: `Setiap 1 bagian bernilai ${valA} ÷ ${rA} = ${factor}. Jadi kelereng Biru = ${rB} × ${factor} = ${answer}.`,
    contextualVisual: {
      kind: 'pattern',
      mode: 'ratio',
      title: `Perbandingan ${rA} : ${rB}`,
      ratioLeft: rA,
      ratioRight: rB,
      ratioLeftLabel: `Merah (${valA})`,
      ratioRightLabel: 'Biru (?)',
    },
  };
}

// =========================================================================
// 3. ELEMEN PENGUKURAN (Kelas 1 - 6)
// =========================================================================
function generatePengukuran(
  grade: 1 | 2 | 3 | 4 | 5 | 6,
  id: string,
  tier: AdaptiveTier,
  sub: KurikulumSubGenerators
): Question {
  // KELAS 1: Satuan tidak baku (kotak/klip) & konsep waktu (pagi, siang, malam, hari)
  if (grade === 1) {
    if (Math.random() > 0.45) {
      const lengthBoxes = rand(3, 9);
      const { options, optionLabels } = labeledOptions(
        lengthBoxes,
        [lengthBoxes + 1, lengthBoxes + 2, Math.max(2, lengthBoxes - 1), lengthBoxes + 3],
        (n) => `${n} kotak`
      );
      return {
        id,
        text: 'Berapa panjang pensil dalam satuan kotak?',
        num1: lengthBoxes,
        operator: '+',
        num2: 0,
        answer: lengthBoxes,
        options,
        optionLabels,
        adaptiveTier: tier,
        storyContext: `Kiko mengukur panjang pensil menggunakan deretan kotak satuan yang sama besar. Ada berapa kotak panjang pensil itu?`,
        hint: `Hitung jumlah satuan dari angka 0 sampai ujung kanan pensil.`,
        explanation: `Panjang pensil sejajar dari 0 hingga ${lengthBoxes}, jadi panjangnya ${lengthBoxes} kotak satuan.`,
        contextualVisual: {
          kind: 'measurement',
          tool: 'ruler',
          mode: 'read',
          objectName: 'Pensil (Satuan Tidak Baku)',
          value: lengthBoxes,
          unit: 'kotak',
          targetUnit: 'kotak',
          maxScale: 10,
        },
      };
    }

    const dayQs: Array<{
      q: string;
      story: string;
      ans: number;
      labels: Record<number, string>;
      exp: string;
    }> = [
      {
        q: 'Setelah hari Senin adalah hari ...',
        story: 'Urutan hari: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu.',
        ans: 2,
        labels: { 1: 'Minggu', 2: 'Selasa', 3: 'Rabu', 4: 'Kamis' },
        exp: 'Urutan hari setelah Senin adalah hari Selasa.',
      },
      {
        q: 'Sebelum hari Jumat adalah hari ...',
        story: 'Ingat urutan hari dalam satu minggu ya!',
        ans: 4,
        labels: { 1: 'Sabtu', 2: 'Rabu', 3: 'Minggu', 4: 'Kamis' },
        exp: 'Hari tepat sebelum Jumat adalah hari Kamis.',
      },
      {
        q: 'Matahari terbit di sebelah timur pada waktu ...',
        story: 'Amati kegiatan sehari-hari di pagi, siang, sore, dan malam hari.',
        ans: 1,
        labels: { 1: 'Pagi hari', 2: 'Siang hari', 3: 'Sore hari', 4: 'Malam hari' },
        exp: 'Matahari terbit pada pagi hari.',
      },
      {
        q: 'Dalam 1 minggu ada berapa hari?',
        story: 'Hitung dari hari Senin sampai Minggu.',
        ans: 7,
        labels: { 5: '5 hari', 6: '6 hari', 7: '7 hari', 8: '8 hari' },
        exp: 'Dalam 1 minggu terdapat 7 hari (Senin sampai Minggu).',
      },
    ];
    const pick = dayQs[rand(0, dayQs.length - 1)];
    const keys = Object.keys(pick.labels).map(Number);
    return {
      id,
      text: pick.q,
      num1: pick.ans,
      operator: '+',
      num2: 0,
      answer: pick.ans,
      options: shuffle(keys),
      optionLabels: pick.labels,
      adaptiveTier: tier,
      storyContext: pick.story,
      hint: 'Ingat urutan waktu dan nama hari dalam seminggu.',
      explanation: pick.exp,
    };
  }

  // KELAS 2: Penggaris cm, timbangan kg, dan jam analog
  if (grade === 2) {
    return Math.random() > 0.45
      ? sub.measurement('kelas1_2', id, tier)
      : sub.clock('kelas1_2', id, tier);
  }

  // KELAS 3: Konversi satuan m/cm/kg/g, jam & durasi, serta konsep sudut
  if (grade === 3) {
    const roll = rand(0, 2);
    if (roll === 0) return sub.measurement('kelas3_4', id, tier);
    if (roll === 1) return sub.clock('kelas3_4', id, tier);
    return generateAngleClassifyQuestion(id, tier);
  }

  // KELAS 4: Luas & keliling (cm²/m²) + konversi volume cair (liter <-> ml)
  if (grade === 4) {
    if (Math.random() > 0.45) {
      return sub.geometry('kelas3_4', id, tier);
    }
    const toMl = Math.random() > 0.5;
    const liters = rand(2, 8);
    if (toMl) {
      const answer = liters * 1000;
      const { options, optionLabels } = labeledOptions(
        answer,
        [liters * 100, (liters + 1) * 1000, Math.max(1000, (liters - 1) * 1000), liters * 500],
        (n) => `${n.toLocaleString('id-ID')} ml`
      );
      return {
        id,
        text: `${liters} liter = ... ml`,
        num1: liters,
        operator: '×',
        num2: 1000,
        answer,
        options,
        optionLabels,
        adaptiveTier: tier,
        storyContext: `Sebuah galon kecil berisi ${liters} liter air minum. Berapa mililiter (ml) volume air tersebut?`,
        hint: `Ingat: 1 liter = 1.000 ml. Kalikan ${liters} × 1.000.`,
        explanation: `${liters} liter = ${liters} × 1.000 ml = ${answer.toLocaleString('id-ID')} ml.`,
        contextualVisual: {
          kind: 'measurement',
          tool: 'scale',
          mode: 'convert',
          objectName: 'Volume Air Minum',
          value: liters,
          unit: 'liter',
          targetUnit: 'ml',
        },
      };
    }
    const ml = liters * 1000;
    const { options, optionLabels } = labeledOptions(
      liters,
      [liters + 1, liters + 2, Math.max(1, liters - 1), liters * 10],
      (n) => `${n} liter`
    );
    return {
      id,
      text: `${ml.toLocaleString('id-ID')} ml = ... liter`,
      num1: ml,
      operator: '÷',
      num2: 1000,
      answer: liters,
      options,
      optionLabels,
      adaptiveTier: tier,
      storyContext: `Volume jus jeruk di dalam wadah adalah ${ml.toLocaleString('id-ID')} ml. Berapa liter volume jus tersebut?`,
      hint: `Ingat: 1.000 ml = 1 liter. Bagi ${ml.toLocaleString('id-ID')} dengan 1.000.`,
      explanation: `${ml.toLocaleString('id-ID')} ml ÷ 1.000 = ${liters} liter.`,
      contextualVisual: {
        kind: 'measurement',
        tool: 'scale',
        mode: 'convert',
        objectName: 'Jus Jeruk',
        value: ml,
        unit: 'ml',
        targetUnit: 'liter',
      },
    };
  }

  // KELAS 5: Luas bangun datar + membaca besar sudut dengan busur derajat
  if (grade === 5) {
    const roll = rand(0, 2);
    if (roll === 0) return generateProtractorQuestion(id, tier);
    if (roll === 1) return sub.measurement('kelas5_6', id, tier);
    return sub.geometry('kelas5_6', id, tier);
  }

  // KELAS 6: Volume & Luas Permukaan Kubus/Balok + Kecepatan-Jarak-Waktu
  if (Math.random() > 0.35) {
    return generateSolidVolumeOrSurfaceQuestion(id, tier);
  }
  const speed = [30, 40, 50, 60, 80][rand(0, 4)];
  const hours = rand(2, 5);
  const dist = speed * hours;
  const askDist = Math.random() > 0.45;
  if (askDist) {
    const { options, optionLabels } = labeledOptions(
      dist,
      [dist + speed, Math.max(20, dist - speed), speed + hours, dist + 20],
      (n) => `${n} km`
    );
    return {
      id,
      text: `Kecepatan ${speed} km/jam selama ${hours} jam. Berapa jaraknya?`,
      num1: speed,
      operator: '×',
      num2: hours,
      answer: dist,
      options,
      optionLabels,
      adaptiveTier: tier,
      storyContext: `Bus wisata melaju dengan kecepatan tetap ${speed} km/jam selama ${hours} jam. Berapa kilometer jarak yang ditempuh bus?`,
      hint: `Ingat rumus Jarak = Kecepatan × Waktu (${speed} × ${hours}).`,
      explanation: `Jarak = ${speed} km/jam × ${hours} jam = ${dist} km.`,
    };
  }
  const { options, optionLabels } = labeledOptions(
    speed,
    [speed + 10, Math.max(10, speed - 10), speed + 20, hours * 10],
    (n) => `${n} km/jam`
  );
  return {
    id,
    text: `Jarak ${dist} km ditempuh dalam ${hours} jam. Berapa kecepatannya?`,
    num1: dist,
    operator: '÷',
    num2: hours,
    answer: speed,
    options,
    optionLabels,
    adaptiveTier: tier,
    storyContext: `Mobil keluarga menempuh jarak ${dist} km dalam waktu ${hours} jam. Berapa kecepatan rata-rata mobil tersebut?`,
    hint: `Ingat rumus Kecepatan = Jarak ÷ Waktu (${dist} ÷ ${hours}).`,
    explanation: `Kecepatan = ${dist} km ÷ ${hours} jam = ${speed} km/jam.`,
  };
}

// =========================================================================
// 4. ELEMEN GEOMETRI (Kelas 1 - 6)
// =========================================================================
function generateAngleClassifyQuestion(id: string, tier: AdaptiveTier): Question {
  const pool = [
    { deg: 40, ans: 1, name: 'Sudut Lancip', desc: 'besarnya kurang dari 90°' },
    { deg: 60, ans: 1, name: 'Sudut Lancip', desc: 'besarnya kurang dari 90°' },
    { deg: 90, ans: 2, name: 'Sudut Siku-Siku', desc: 'besarnya tepat 90°' },
    { deg: 125, ans: 3, name: 'Sudut Tumpul', desc: 'besarnya lebih dari 90° (antara 90° dan 180°)' },
    { deg: 145, ans: 3, name: 'Sudut Tumpul', desc: 'besarnya lebih dari 90° (antara 90° dan 180°)' },
  ];
  const pick = pool[rand(0, pool.length - 1)];
  const optionLabels: Record<number, string> = {
    1: 'Sudut Lancip',
    2: 'Sudut Siku-Siku',
    3: 'Sudut Tumpul',
    4: 'Sudut Lurus',
  };
  return {
    id,
    text: 'Termasuk jenis sudut apakah gambar di atas?',
    num1: pick.deg,
    operator: '+',
    num2: 0,
    answer: pick.ans,
    options: shuffle([1, 2, 3, 4]),
    optionLabels,
    adaptiveTier: tier,
    storyContext: `Amati bukaan kedua kaki sudut (${pick.deg}°) pada gambar di atas. Jenis sudut apakah itu?`,
    hint: `Lancip < 90°, Siku-siku = tepat 90° (pojok kotak), Tumpul > 90° dan < 180°.`,
    explanation: `Sudut sebesar ${pick.deg}° adalah ${pick.name} karena ${pick.desc}.`,
    contextualVisual: {
      kind: 'angle',
      degrees: pick.deg,
      showProtractor: false,
      mode: 'classify',
    },
  };
}

function generateProtractorQuestion(id: string, tier: AdaptiveTier): Question {
  const degs = [30, 45, 60, 90, 120, 135, 150];
  const answer = degs[rand(0, degs.length - 1)];
  const { options, optionLabels } = labeledOptions(
    answer,
    degs.filter((d) => d !== answer),
    (n) => `${n}°`
  );
  return {
    id,
    text: 'Berapa besar sudut yang ditunjukkan busur derajat ini?',
    num1: answer,
    operator: '+',
    num2: 0,
    answer,
    options,
    optionLabels,
    adaptiveTier: tier,
    storyContext: `Garis dasar sudut berada di 0° sebelah kanan. Baca angka derajat pada busur yang ditunjuk garis merah!`,
    hint: `Ikuti skala angka dari 0° sebelah kanan menuju garis merah miring.`,
    explanation: `Garis merah menunjuk tepat pada skala ${answer}°, jadi besar sudutnya adalah ${answer}°.`,
    contextualVisual: {
      kind: 'angle',
      degrees: answer,
      showProtractor: true,
      mode: 'measure',
    },
  };
}

function generateSolidIdentifyQuestion(id: string, tier: AdaptiveTier): Question {
  const solids: { id: number; shape: Solid3DShape; name: string; objectHint: string; clue: string }[] = [
    { id: 1, shape: 'cube', name: 'Kubus', objectHint: 'dadu atau rubik', clue: 'Memiliki 6 sisi berbentuk persegi yang sama besar.' },
    { id: 2, shape: 'cuboid', name: 'Balok', objectHint: 'kotak sepatu atau lemari', clue: 'Memiliki 6 sisi berbentuk persegi panjang.' },
    { id: 3, shape: 'sphere', name: 'Bola', objectHint: 'kelereng atau buah jeruk', clue: 'Berbentuk bulat penuh tanpa sudut dan rusuk.' },
    { id: 4, shape: 'cylinder', name: 'Tabung', objectHint: 'kaleng susu atau gelas', clue: 'Memiliki alas dan tutup berbentuk lingkaran.' },
  ];
  const pick = solids[rand(0, solids.length - 1)];
  const optionLabels: Record<number, string> = {};
  solids.forEach((s) => {
    optionLabels[s.id] = s.name;
  });

  return {
    id,
    text: 'Apa nama bangun ruang pada gambar ini?',
    num1: pick.id,
    operator: '+',
    num2: 0,
    answer: pick.id,
    options: shuffle(solids.map((s) => s.id)),
    optionLabels,
    adaptiveTier: tier,
    storyContext: `Amati bentuk bangun ruang di atas (mirip ${pick.objectHint}). Apa nama bangun ruang tersebut?`,
    hint: pick.clue,
    explanation: `Bangun ruang pada gambar adalah ${pick.name}. ${pick.clue}`,
    contextualVisual: {
      kind: 'solid3d',
      shape: pick.shape,
      mode: 'identify',
      shapeName: pick.name,
      hideShapeName: true,
    },
  };
}

function generateSolidVolumeOrSurfaceQuestion(id: string, tier: AdaptiveTier): Question {
  const isCube = Math.random() > 0.5;
  const askSurface = tier === 3 && Math.random() > 0.5;

  if (isCube) {
    const s = rand(3, tier === 1 ? 6 : 9);
    const answer = askSurface ? 6 * s * s : s * s * s;
    const unit = askSurface ? 'cm²' : 'cm³';
    const { options, optionLabels } = labeledOptions(
      answer,
      askSurface
        ? [s * s, 4 * s * s, answer + 6, Math.max(6, answer - 6)]
        : [s * s, 6 * s * s, answer + s, Math.max(8, answer - s * 2)],
      (n) => `${n.toLocaleString('id-ID')} ${unit}`
    );
    return {
      id,
      text: askSurface
        ? `Berapa luas permukaan kubus (sisi ${s} cm)?`
        : `Berapa volume kubus (sisi ${s} cm)?`,
      num1: s,
      operator: '×',
      num2: s,
      answer,
      options,
      optionLabels,
      adaptiveTier: tier,
      storyContext: askSurface
        ? `Kotak kado berbentuk Kubus memiliki panjang rusuk ${s} cm. Berapa luas kertas kado untuk membungkus seluruh permukaannya?`
        : `Bak air mini berbentuk Kubus memiliki panjang rusuk ${s} cm. Berapa volume kubus tersebut?`,
      hint: askSurface
        ? `Luas permukaan kubus = 6 × sisi × sisi = 6 × ${s} × ${s}.`
        : `Volume kubus = sisi × sisi × sisi = ${s} × ${s} × ${s}.`,
      explanation: askSurface
        ? `Luas permukaan kubus = 6 × (${s} × ${s}) = 6 × ${s * s} = ${answer} cm².`
        : `Volume kubus = ${s} × ${s} × ${s} = ${answer} cm³.`,
      contextualVisual: {
        kind: 'solid3d',
        shape: 'cube',
        mode: askSurface ? 'surface_area' : 'volume',
        length: s,
        width: s,
        height: s,
        unit: 'cm',
        shapeName: 'Kubus',
      },
    };
  }

  const p = rand(5, 10);
  const l = rand(3, 6);
  const t = rand(2, 6);
  const answer = askSurface ? 2 * (p * l + p * t + l * t) : p * l * t;
  const unit = askSurface ? 'cm²' : 'cm³';
  const { options, optionLabels } = labeledOptions(
    answer,
    askSurface
      ? [p * l + p * t + l * t, p * l * t, answer + 10, Math.max(10, answer - 10)]
      : [p + l + t, p * l, answer + p * l, Math.max(10, answer - l * t)],
    (n) => `${n.toLocaleString('id-ID')} ${unit}`
  );
  return {
    id,
    text: askSurface
      ? `Berapa luas permukaan balok (${p} × ${l} × ${t} cm)?`
      : `Berapa volume balok (p = ${p} cm, l = ${l} cm, t = ${t} cm)?`,
    num1: p * l,
    operator: '×',
    num2: t,
    answer,
    options,
    optionLabels,
    adaptiveTier: tier,
    storyContext: askSurface
      ? `Kotak sepatu berbentuk Balok berukuran panjang ${p} cm, lebar ${l} cm, dan tinggi ${t} cm. Berapa luas seluruh permukaannya?`
      : `Akuarium berbentuk Balok berukuran panjang ${p} cm, lebar ${l} cm, dan tinggi ${t} cm. Berapa volume balok tersebut?`,
    hint: askSurface
      ? `Luas permukaan balok = 2 × ((p×l) + (p×t) + (l×t)).`
      : `Volume balok = panjang × lebar × tinggi = ${p} × ${l} × ${t}.`,
    explanation: askSurface
      ? `Luas = 2 × (${p * l} + ${p * t} + ${l * t}) = 2 × ${p * l + p * t + l * t} = ${answer} cm².`
      : `Volume balok = ${p} × ${l} × ${t} = ${answer} cm³.`,
    contextualVisual: {
      kind: 'solid3d',
      shape: 'cuboid',
      mode: askSurface ? 'surface_area' : 'volume',
      length: p,
      width: l,
      height: t,
      unit: 'cm',
      shapeName: 'Balok',
    },
  };
}

function generateGridMapQuestion(id: string, tier: AdaptiveTier): Question {
  const cols = ['A', 'B', 'C', 'D', 'E'];
  const landmarks = [
    { name: 'Sekolah', color: '#1CB0F6' },
    { name: 'Taman', color: '#58CC02' },
    { name: 'Rumah', color: '#F59E0B' },
    { name: 'Perpustakaan', color: '#8B5CF6' },
  ];
  const used = new Set<string>();
  const points = landmarks.map((lm) => {
    let col = rand(0, 4);
    let row = rand(1, 5);
    while (used.has(`${col}-${row}`)) {
      col = rand(0, 4);
      row = rand(1, 5);
    }
    used.add(`${col}-${row}`);
    return { ...lm, col, row, highlight: false };
  });

  const targetIdx = rand(0, points.length - 1);
  points[targetIdx].highlight = true;
  const target = points[targetIdx];
  const encode = (c: number, r: number) => c * 10 + r;
  const answer = encode(target.col, target.row);

  const distractorCoords: number[] = [];
  points.forEach((p, idx) => {
    if (idx !== targetIdx) distractorCoords.push(encode(p.col, p.row));
  });
  // Also add swapped coordinate if distinct
  if (target.row - 1 >= 0 && target.row - 1 <= 4) {
    distractorCoords.push(encode(target.row - 1, target.col + 1));
  }

  const options = uniqueOptions(answer, distractorCoords);
  const optionLabels: Record<number, string> = {};
  options.forEach((code) => {
    const c = Math.min(4, Math.max(0, Math.floor(code / 10)));
    const r = Math.min(5, Math.max(1, code % 10));
    optionLabels[code] = `(${cols[c]}, ${r})`;
  });

  return {
    id,
    text: `Di koordinat mana letak ${target.name} pada peta?`,
    num1: target.col + 1,
    operator: '+',
    num2: target.row,
    answer,
    options,
    optionLabels,
    adaptiveTier: tier,
    storyContext: `Baca huruf kolom di bawah (A–E) terlebih dahulu, lalu angka baris di kiri (1–5). Tentukan posisi ${target.name}!`,
    hint: `Cari ikon ${target.name}, lihat huruf di bawahnya (${cols[target.col]}), lalu lihat angka di samping kirinya (${target.row}).`,
    explanation: `${target.name} berada di kolom ${cols[target.col]} dan baris ${target.row}, sehingga koordinatnya adalah (${cols[target.col]}, ${target.row}).`,
    contextualVisual: {
      kind: 'grid_map',
      title: 'Peta Berpetak (Koordinat)',
      targetName: target.name,
      points,
    },
  };
}

function generateGeometri(
  grade: 1 | 2 | 3 | 4 | 5 | 6,
  id: string,
  tier: AdaptiveTier,
  sub: KurikulumSubGenerators
): Question {
  // KELAS 1 & 2: Bangun datar (termasuk lingkaran) & Bangun ruang sederhana
  if (grade === 1 || grade === 2) {
    const roll = rand(0, 2);
    if (roll === 0) return generateSolidIdentifyQuestion(id, tier);
    if (roll === 1 && grade === 1) {
      // Mengenal lingkaran vs segitiga/persegi/persegi panjang
      const optionLabels: Record<number, string> = {
        1: 'Lingkaran',
        2: 'Segitiga',
        3: 'Persegi',
        4: 'Persegi Panjang',
      };
      return {
        id,
        text: 'Apa nama bangun datar pada gambar ini?',
        num1: 1,
        operator: '+',
        num2: 0,
        answer: 1,
        options: shuffle([1, 2, 3, 4]),
        optionLabels,
        adaptiveTier: tier,
        storyContext: `Amati bentuk bangun datar yang melingkar penuh seperti roda sepeda dan uang koin ini!`,
        hint: `Bangun ini tidak memiliki sudut tajam dan tepinya melengkung bulat.`,
        explanation: `Bangun datar berbentuk bulat sempurna disebut Lingkaran.`,
        contextualVisual: {
          kind: 'geometry',
          shape: 'circle',
          metric: 'identify',
          width: 4,
          shapeName: 'Lingkaran',
          hideShapeName: true,
        },
      };
    }
    return sub.geometry('kelas1_2', id, tier);
  }

  // KELAS 3 & 4: Unsur bangun datar, jenis sudut, keliling & luas
  if (grade === 3 || grade === 4) {
    if (Math.random() > 0.65) return generateAngleClassifyQuestion(id, tier);
    return sub.geometry('kelas3_4', id, tier);
  }

  // KELAS 5: Ciri kubus/balok (rusuk/sisi/titik sudut) & Peta Berpetak (Koordinat)
  if (grade === 5) {
    const roll = rand(0, 2);
    if (roll === 0) return generateGridMapQuestion(id, tier);
    if (roll === 1) {
      const shape: Solid3DShape = Math.random() > 0.5 ? 'cube' : 'cuboid';
      const shapeName = shape === 'cube' ? 'Kubus' : 'Balok';
      const props = [
        { label: 'rusuk', answer: 12, unit: 'rusuk', hint: '4 rusuk bawah + 4 rusuk tegak + 4 rusuk atas = 12 rusuk.' },
        { label: 'sisi', answer: 6, unit: 'sisi', hint: 'Sisi depan, belakang, kiri, kanan, atas, dan bawah = 6 sisi.' },
        { label: 'titik sudut', answer: 8, unit: 'titik sudut', hint: '4 titik sudut di atas + 4 titik sudut di bawah = 8 titik sudut.' },
      ];
      const pick = props[rand(0, props.length - 1)];
      const { options, optionLabels } = labeledOptions(pick.answer, [4, 6, 8, 10, 12], (n) => `${n} ${pick.unit}`);
      return {
        id,
        text: `Berapa jumlah ${pick.label} pada bangun ruang ${shapeName}?`,
        num1: pick.answer,
        operator: '+',
        num2: 0,
        answer: pick.answer,
        options,
        optionLabels,
        adaptiveTier: tier,
        storyContext: `Amati gambar bangun ruang ${shapeName} di atas. Berapa banyak ${pick.label} yang dimilikinya?`,
        hint: pick.hint,
        explanation: `Bangun ruang ${shapeName} memiliki ${pick.answer} ${pick.unit} (6 sisi, 12 rusuk, 8 titik sudut).`,
        contextualVisual: {
          kind: 'solid3d',
          shape,
          mode: 'properties',
          shapeName,
        },
      };
    }
    return sub.geometry('kelas5_6', id, tier);
  }

  // KELAS 6: Bangun ruang (Volume/Luas Permukaan Kubus & Balok) + Bangun datar lanjut
  return Math.random() > 0.35
    ? generateSolidVolumeOrSurfaceQuestion(id, tier)
    : sub.geometry('kelas5_6', id, tier);
}

// =========================================================================
// 5. ELEMEN ANALISIS DATA & PELUANG (Kelas 1 - 6)
// =========================================================================
function generateDataPeluang(grade: 1 | 2 | 3 | 4 | 5 | 6, id: string, tier: AdaptiveTier): Question {
  // KELAS 1 & 2: Piktogram sederhana
  if (grade === 1 || grade === 2) {
    const categories = [
      { label: 'Apel', color: '#F43F5E' },
      { label: 'Jeruk', color: '#F97316' },
      { label: 'Mangga', color: '#22C55E' },
    ];
    const vals = shuffle([rand(2, 4), rand(5, 6), rand(1, 3)]);
    // Ensure unique max
    if (vals[0] === vals[1]) vals[1] = Math.min(7, vals[1] + 1);
    if (vals[2] === vals[1] || vals[2] === vals[0]) vals[2] = Math.max(1, Math.min(vals[0], vals[1]) - 1);
    const items = categories.map((c, idx) => ({ ...c, value: vals[idx] }));

    if (grade === 1 || Math.random() > 0.5) {
      const target = items[rand(0, items.length - 1)];
      const { options, optionLabels } = labeledOptions(
        target.value,
        [target.value + 1, target.value + 2, Math.max(1, target.value - 1), items.reduce((s, x) => s + x.value, 0)],
        (n) => `${n} buah`
      );
      return {
        id,
        text: `Berapa banyak ${target.label} pada piktogram di atas?`,
        num1: target.value,
        operator: '+',
        num2: 0,
        answer: target.value,
        options,
        optionLabels,
        adaptiveTier: tier,
        storyContext: `Setiap 1 gambar mewakili 1 buah kesukaan siswa. Hitung jumlah gambar pada baris ${target.label}!`,
        hint: `Hitung ikon pada baris ${target.label} satu per satu dari kiri ke kanan.`,
        explanation: `Pada baris ${target.label} terdapat tepat ${target.value} gambar, jadi jumlahnya ${target.value} buah.`,
        contextualVisual: {
          kind: 'chart',
          chartType: 'pictogram',
          title: 'Piktogram Buah Kesukaan Kelas',
          items,
          iconSymbol: 'apple',
        },
      };
    }

    // Kelas 2: Total semua data pada piktogram
    const total = items.reduce((s, i) => s + i.value, 0);
    const { options, optionLabels } = labeledOptions(
      total,
      [total + 2, Math.max(3, total - 2), total + 1, Math.max(3, total - 1)],
      (n) => `${n} buah`
    );
    return {
      id,
      text: 'Berapa jumlah seluruh buah pada piktogram di atas?',
      num1: items[0].value + items[1].value,
      operator: '+',
      num2: items[2].value,
      answer: total,
      options,
      optionLabels,
      adaptiveTier: tier,
      storyContext: `Jumlahkan semua gambar buah dari baris Apel, Jeruk, dan Mangga!`,
      hint: `Jumlahkan: ${items.map((i) => i.value).join(' + ')}.`,
      explanation: `Total seluruh buah = ${items.map((i) => `${i.label} (${i.value})`).join(' + ')} = ${total} buah.`,
      contextualVisual: {
        kind: 'chart',
        chartType: 'pictogram',
        title: 'Piktogram Buah Kesukaan Kelas',
        items,
        iconSymbol: 'apple',
      },
    };
  }

  // KELAS 3 & 4: Diagram Batang
  if (grade === 3 || grade === 4) {
    const subjects = [
      { label: 'Bola', color: '#1CB0F6' },
      { label: 'Lukis', color: '#F59E0B' },
      { label: 'Musik', color: '#8B5CF6' },
      { label: 'Tari', color: '#58CC02' },
    ];
    const rawVals = [rand(4, 12), rand(4, 12), rand(4, 12), rand(4, 12)];
    const maxVal = Math.max(...rawVals);
    const minVal = Math.min(...rawVals);
    const items = subjects.map((s, idx) => ({ ...s, value: rawVals[idx] }));

    const askDiff = grade === 4 && maxVal > minVal && Math.random() > 0.45;
    if (askDiff) {
      const answer = maxVal - minVal;
      const { options, optionLabels } = labeledOptions(
        answer,
        [answer + 2, Math.max(1, answer - 1), maxVal + minVal, maxVal],
        (n) => `${n} siswa`
      );
      return {
        id,
        text: 'Berapa selisih hobi terbanyak dan paling sedikit?',
        num1: maxVal,
        operator: '-',
        num2: minVal,
        answer,
        options,
        optionLabels,
        adaptiveTier: tier,
        storyContext: `Amati diagram batang hobi siswa Kelas ${grade}. Cari selisih antara batang tertinggi dan batang terendah!`,
        hint: `Batang tertinggi = ${maxVal}, batang terendah = ${minVal}. Hitung ${maxVal} − ${minVal}.`,
        explanation: `Selisih terbanyak dan tersedikit = ${maxVal} − ${minVal} = ${answer} siswa.`,
        contextualVisual: {
          kind: 'chart',
          chartType: 'bar',
          title: `Diagram Batang Hobi Siswa Kelas ${grade}`,
          items,
          unit: 'siswa',
        },
      };
    }

    const total = items.reduce((s, x) => s + x.value, 0);
    const { options, optionLabels } = labeledOptions(
      total,
      [total + 3, Math.max(5, total - 3), total + 5, Math.max(5, total - 2)],
      (n) => `${n} siswa`
    );
    return {
      id,
      text: 'Berapa jumlah seluruh siswa pada diagram batang ini?',
      num1: items[0].value + items[1].value,
      operator: '+',
      num2: items[2].value + items[3].value,
      answer: total,
      options,
      optionLabels,
      adaptiveTier: tier,
      storyContext: `Jumlahkan banyak siswa dari keempat batang hobi (Bola, Lukis, Musik, dan Tari)!`,
      hint: `Jumlahkan keempat nilai: ${items.map((i) => i.value).join(' + ')}.`,
      explanation: `Jumlah seluruh siswa = ${items.map((i) => i.value).join(' + ')} = ${total} siswa.`,
      contextualVisual: {
        kind: 'chart',
        chartType: 'bar',
        title: `Diagram Batang Hobi Siswa Kelas ${grade}`,
        items,
        unit: 'siswa',
      },
    };
  }

  // KELAS 5: Diagram Garis
  if (grade === 5) {
    const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'];
    const items = days.map((label) => ({ label, value: rand(10, 35) }));
    const askTotal = Math.random() > 0.5;
    if (!askTotal) {
      const i1 = rand(0, 3);
      const i2 = i1 + 1;
      const diff = Math.abs(items[i2].value - items[i1].value);
      if (diff > 0) {
        const direction = items[i2].value > items[i1].value ? 'kenaikan' : 'penurunan';
        const { options, optionLabels } = labeledOptions(
          diff,
          [diff + 2, Math.max(1, diff - 2), diff + 5, items[i2].value],
          (n) => `${n} buku`
        );
        return {
          id,
          text: `Berapa ${direction} pengunjung dari ${items[i1].label} ke ${items[i2].label}?`,
          num1: Math.max(items[i1].value, items[i2].value),
          operator: '-',
          num2: Math.min(items[i1].value, items[i2].value),
          answer: diff,
          options,
          optionLabels,
          adaptiveTier: tier,
          storyContext: `Diagram garis menunjukkan jumlah buku dipinjam di perpustakaan. Hitung ${direction} dari hari ${items[i1].label} (${items[i1].value}) ke ${items[i2].label} (${items[i2].value})!`,
          hint: `Cari selisih nilai hari ${items[i1].label} dan ${items[i2].label}.`,
          explanation: `Selisihnya = |${items[i2].value} − ${items[i1].value}| = ${diff} buku.`,
          contextualVisual: {
            kind: 'chart',
            chartType: 'line',
            title: 'Diagram Garis Peminjaman Buku',
            items,
            unit: 'buku',
          },
        };
      }
    }
    const maxItem = items.reduce((best, cur) => (cur.value > best.value ? cur : best), items[0]);
    const { options, optionLabels } = labeledOptions(
      maxItem.value,
      [maxItem.value + 4, Math.max(5, maxItem.value - 4), items[0].value, maxItem.value + 2],
      (n) => `${n} buku`
    );
    return {
      id,
      text: 'Berapa jumlah peminjaman buku TERTINGGI pada diagram garis?',
      num1: maxItem.value,
      operator: '+',
      num2: 0,
      answer: maxItem.value,
      options,
      optionLabels,
      adaptiveTier: tier,
      storyContext: `Amati titik puncak tertinggi pada diagram garis peminjaman buku perpustakaan!`,
      hint: `Lihat titik paling tinggi pada grafik (${maxItem.label}).`,
      explanation: `Peminjaman tertinggi terjadi pada hari ${maxItem.label} sebanyak ${maxItem.value} buku.`,
      contextualVisual: {
        kind: 'chart',
        chartType: 'line',
        title: 'Diagram Garis Peminjaman Buku',
        items,
        unit: 'buku',
      },
    };
  }

  // KELAS 6: Mean (Rata-Rata), Median, Modus, dan Skala Peluang
  const roll = rand(0, 3);
  if (roll === 0) {
    // Mean (Rata-rata bulat pasti!)
    const mean = rand(6, 9) * 10; // 60, 70, 80, 90
    const d1 = rand(1, 2) * 5;
    const d2 = rand(1, 2) * 5;
    const numbers = shuffle([mean - d1, mean + d1, mean - d2, mean + d2, mean]);
    const sum = numbers.reduce((a, b) => a + b, 0);
    const options = uniqueOptions(mean, [mean + 5, mean - 5, mean + 10, mean - 10]);
    return {
      id,
      text: 'Berapa nilai rata-rata (mean) dari data ulangan di atas?',
      num1: sum,
      operator: '÷',
      num2: 5,
      answer: mean,
      options,
      adaptiveTier: tier,
      storyContext: `Berikut adalah 5 nilai ulangan matematika Kiko. Hitung rata-rata (mean) seluruh nilai tersebut!`,
      hint: `Mean = (jumlah semua data) ÷ banyak data = (${numbers.join(' + ')}) ÷ 5.`,
      explanation: `Jumlah data = ${sum}. Rata-rata (mean) = ${sum} ÷ 5 = ${mean}.`,
      contextualVisual: {
        kind: 'chart',
        chartType: 'data_list',
        title: 'Data Nilai Ulangan (Cari Mean)',
        items: [],
        numbers,
      },
    };
  }

  if (roll === 1) {
    // Median (nilai tengah dari 5 bilangan terurut)
    const base = [rand(5, 7) * 10, rand(6, 8) * 10, rand(7, 9) * 10, rand(8, 10) * 10, rand(8, 10) * 10];
    const sorted = [...base].sort((a, b) => a - b);
    const answer = sorted[2];
    const numbers = shuffle(sorted);
    const options = uniqueOptions(answer, [sorted[0], sorted[1], sorted[3], sorted[4], answer + 5]);
    return {
      id,
      text: 'Berapa nilai tengah (median) dari data di atas?',
      num1: answer,
      operator: '+',
      num2: 0,
      answer,
      options,
      adaptiveTier: tier,
      storyContext: `Urutkan dulu ke-5 data dari terkecil sampai terbesar, lalu cari angka yang berada tepat di tengah (median)!`,
      hint: `Urutan dari kecil ke besar: ${sorted.join(', ')}. Angka ke-3 adalah mediannya.`,
      explanation: `Setelah diurutkan (${sorted.join(', ')}), nilai tengah (median) adalah ${answer}.`,
      contextualVisual: {
        kind: 'chart',
        chartType: 'data_list',
        title: 'Data Nilai (Cari Median)',
        items: [],
        numbers,
      },
    };
  }

  if (roll === 2) {
    // Modus (paling sering muncul)
    const modeVal = rand(6, 9) * 10;
    const others = [50, 60, 70, 80, 90, 100].filter((x) => x !== modeVal);
    const [o1, o2, o3] = shuffle(others);
    const numbers = shuffle([modeVal, modeVal, modeVal, o1, o2, o3]);
    const options = uniqueOptions(modeVal, [o1, o2, o3]);
    return {
      id,
      text: 'Berapa nilai yang paling sering muncul (modus)?',
      num1: modeVal,
      operator: '+',
      num2: 0,
      answer: modeVal,
      options,
      adaptiveTier: tier,
      storyContext: `Modus adalah data yang frekuensinya paling banyak muncul. Amati kartu angka di atas!`,
      hint: `Hitung berapa kali masing-masing angka muncul pada deretan kartu.`,
      explanation: `Angka ${modeVal} muncul sebanyak 3 kali (paling banyak), jadi modusnya adalah ${modeVal}.`,
      contextualVisual: {
        kind: 'chart',
        chartType: 'data_list',
        title: 'Data Nilai (Cari Modus)',
        items: [],
        numbers,
      },
    };
  }

  // Skala Peluang (Pasti, Mungkin, Tidak Mungkin)
  const scenarios = [
    {
      items: [{ label: 'Merah', value: 6, color: '#EF4444' }],
      targetColor: 'Merah',
      ans: 1,
      exp: 'Semua 6 kelereng di kantong berwarna Merah, sehingga terambil Merah adalah PASTI.',
    },
    {
      items: [
        { label: 'Biru', value: 4, color: '#3B82F6' },
        { label: 'Kuning', value: 2, color: '#F59E0B' },
      ],
      targetColor: 'Kuning',
      ans: 2,
      exp: 'Di kantong ada kelereng Biru dan Kuning, sehingga terambil Kuning adalah MUNGKIN.',
    },
    {
      items: [
        { label: 'Hijau', value: 5, color: '#22C55E' },
        { label: 'Biru', value: 2, color: '#3B82F6' },
      ],
      targetColor: 'Merah',
      ans: 3,
      exp: 'Tidak ada satu pun kelereng Merah di dalam kantong, sehingga terambil Merah adalah TIDAK MUNGKIN.',
    },
  ];
  const pick = scenarios[rand(0, scenarios.length - 1)];
  const optionLabels: Record<number, string> = {
    1: 'Pasti',
    2: 'Mungkin',
    3: 'Tidak Mungkin',
  };
  return {
    id,
    text: `Bagaimana peluang terambil 1 kelereng ${pick.targetColor}?`,
    num1: pick.ans,
    operator: '+',
    num2: 0,
    answer: pick.ans,
    options: shuffle([1, 2, 3]),
    optionLabels,
    adaptiveTier: tier,
    storyContext: `Amati isi kantong kelereng di atas. Jika kamu mengambil 1 kelereng secara acak tanpa melihat, bagaimana peluang terambil warna ${pick.targetColor}?`,
    hint: `Pasti = semua warnanya sama; Mungkin = ada sebagian; Tidak Mungkin = warnanya tidak ada di kantong.`,
    explanation: pick.exp,
    contextualVisual: {
      kind: 'chart',
      chartType: 'probability',
      title: 'Skala Peluang Kantong Kelereng',
      items: pick.items,
      iconSymbol: 'marble',
    },
  };
}

export function generateKurikulumQuestion(
  difficulty: DifficultyLevel,
  element: KurikulumElement,
  id: string,
  adaptiveTier: AdaptiveTier,
  sub: KurikulumSubGenerators
): Question {
  const grade = resolveGradeNumber(difficulty);
  switch (element) {
    case 'bilangan':
      return generateBilangan(grade, id, adaptiveTier, sub);
    case 'aljabar':
      return generateAljabar(grade, id, adaptiveTier);
    case 'pengukuran':
      return generatePengukuran(grade, id, adaptiveTier, sub);
    case 'geometri':
      return generateGeometri(grade, id, adaptiveTier, sub);
    case 'data_peluang':
      return generateDataPeluang(grade, id, adaptiveTier);
  }
}
