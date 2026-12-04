import { BossBattleConfig, BossQuestion } from '../types/game';

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeOptions(answer: number): number[] {
  const options = new Set<number>();
  options.add(answer);

  const deltas = [-3, 3, -1, 1, -2, 2, -10, 10, -5, 5];
  for (const d of shuffleArray(deltas)) {
    const cand = answer + d;
    if (cand >= 0 && cand !== answer) {
      options.add(cand);
    }
    if (options.size >= 4) break;
  }

  let offset = 4;
  while (options.size < 4) {
    const cand = Math.max(0, answer + offset);
    if (cand !== answer) options.add(cand);
    offset++;
  }

  return shuffleArray(Array.from(options));
}

export const BOSS_CONFIGS: Record<string, BossBattleConfig> = {
  // ==========================================
  // PULAU 1: KELIPATAN 5
  // ==========================================
  stage_1_5: {
    stageId: 'stage_1_5',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    bossName: 'Panglima Katak Pohon',
    bossTitle: 'Penjaga Rawa Dahan Rendah',
    bossSubtitle: 'Ujian Penjumlahan Tiga Angka Kilat',
    badgeId: 'boss_katak_pohon',
    badgeTitle: 'Penakluk Panglima Katak',
    maxHp: 5,
    timeLimitPerQuestionSec: 12,
    themeColor: 'from-emerald-400 to-teal-600',
    bgGradient: 'from-emerald-950 via-slate-900 to-teal-950',
    borderColor: 'border-emerald-400',
    introQuote: 'Kwarnk! Kamu berhasil mencapai Pos 5! Mari kita uji kecepatan penjumlahan 3 angka sebelum kamu bisa lanjut ke puncak kanopi!',
    defeatQuote: 'Lompatan hitunganmu luar biasa cepat! Ambillah Lencana Perisai Katak Pohon ini dan lanjutkan ke Pos 10!',
  },
  stage_1_10: {
    stageId: 'stage_1_10',
    islandId: 'island_1',
    islandName: 'Hutan Penjumlahan Ceria',
    bossName: 'Raja Tupai Bijak',
    bossTitle: 'Penguasa Tertinggi Kanopi Rimba',
    bossSubtitle: 'Ujian Mahkota Penjumlahan Pamungkas',
    badgeId: 'boss_raja_tupai',
    badgeTitle: 'Penakluk Raja Tupai',
    maxHp: 6,
    timeLimitPerQuestionSec: 12,
    themeColor: 'from-emerald-500 to-teal-700',
    bgGradient: 'from-emerald-950 via-slate-900 to-teal-950',
    borderColor: 'border-emerald-400',
    introQuote: 'Selamat tiba di Pos 10, puncak tertinggi Hutan Penjumlahan! Buktikan kamu pantas mendapatkan mahkota bintang hutan rimba!',
    defeatQuote: 'Luar biasa! Penjumlahanmu secepat tupai melompat dahan! Terimalah Lencana Mahkota Hutan ini!',
  },

  // ==========================================
  // PULAU 2: KELIPATAN 5
  // ==========================================
  stage_2_5: {
    stageId: 'stage_2_5',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    bossName: 'Monster Lumpur Ajaib',
    bossTitle: 'Penjaga Ngarai Lumpur Berarus',
    bossSubtitle: 'Ujian Pengurangan Beruntun Cepat',
    badgeId: 'boss_monster_lumpur',
    badgeTitle: 'Penjinak Monster Lumpur',
    maxHp: 5,
    timeLimitPerQuestionSec: 12,
    themeColor: 'from-amber-600 to-orange-700',
    bgGradient: 'from-amber-950 via-slate-900 to-orange-950',
    borderColor: 'border-amber-400',
    introQuote: 'Graarr! Arus lumpur pengurangan akan menelanmu jika tidak teliti mengurangkan angka demi angka!',
    defeatQuote: 'Arus lumpurku surut oleh ketepatan penguranganmu! Bawa Lencana Taring Rawa ini!',
  },
  stage_2_10: {
    stageId: 'stage_2_10',
    islandId: 'island_2',
    islandName: 'Lembah Pengurangan Ajaib',
    bossName: 'Golem Batu Raksasa',
    bossTitle: 'Penjaga Ngarai Kristal Kuno',
    bossSubtitle: 'Ujian Pengurangan Kombinasi Bertingkat',
    badgeId: 'boss_golem_batu',
    badgeTitle: 'Penghancur Golem Batu',
    maxHp: 6,
    timeLimitPerQuestionSec: 12,
    themeColor: 'from-amber-500 to-orange-700',
    bgGradient: 'from-amber-950 via-slate-900 to-orange-950',
    borderColor: 'border-amber-400',
    introQuote: 'Pos 10 adalah benteng kristal terakhir! Runtuhkan pertahanan batu granitku dengan pengurangan bertingkat!',
    defeatQuote: 'Batu pertahananku retak oleh ketajaman akalmu! Terimalah Lencana Kristal Batu Lembah!',
  },

  // ==========================================
  // PULAU 3: KELIPATAN 5
  // ==========================================
  stage_3_5: {
    stageId: 'stage_3_5',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    bossName: 'Serigala Badai Petir',
    bossTitle: 'Penguasa Lereng Halilintar',
    bossSubtitle: 'Ujian Kilat Tabel Perkalian 1-8',
    badgeId: 'boss_serigala_badai',
    badgeTitle: 'Penjinak Serigala Badai',
    maxHp: 6,
    timeLimitPerQuestionSec: 12,
    themeColor: 'from-blue-500 to-indigo-700',
    bgGradient: 'from-blue-950 via-slate-900 to-indigo-950',
    borderColor: 'border-blue-400',
    introQuote: 'Auuuu! Di Pos 5 gunung ini, kilat perkalian menyambar secepat hembusan nafasku! Jawab sebelum petir jatuh!',
    defeatQuote: 'Kecepatan perkalianmu menjinakkan badai petirku! Ambil Lencana Petir Serigala ini dan naiklah ke Pos 10!',
  },
  stage_3_10: {
    stageId: 'stage_3_10',
    islandId: 'island_3',
    islandName: 'Gunung Perkalian & Pembagian',
    bossName: 'Garuda Emas Perkalian',
    bossTitle: 'Raja Petir Puncak Gunung',
    bossSubtitle: 'Ujian Perkalian & Pembagian Kilat Berantai',
    badgeId: 'boss_garuda_emas',
    badgeTitle: 'Penjinak Garuda Emas',
    maxHp: 7,
    timeLimitPerQuestionSec: 12,
    themeColor: 'from-sky-500 to-indigo-700',
    bgGradient: 'from-sky-950 via-slate-900 to-indigo-950',
    borderColor: 'border-sky-400',
    introQuote: 'Kamu tiba di puncak tertinggi Pos 10! Kepakan sayap emasku menguji kombinasi perkalian dan pembagian berantai!',
    defeatQuote: 'Kecepatan hitungmu melampaui kepakan sayap emasku! Kamu pantas menyandang Lencana Sayap Garuda Emas!',
  },

  // ==========================================
  // PULAU 4: KELIPATAN 5
  // ==========================================
  stage_4_5: {
    stageId: 'stage_4_5',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    bossName: 'Ksatria Zirah Besi',
    bossTitle: 'Panglima Gerbang KABATAKU',
    bossSubtitle: 'Ujian Urutan Operasi Campuran Bertingkat',
    badgeId: 'boss_ksatria_zirah',
    badgeTitle: 'Penakluk Ksatria Zirah',
    maxHp: 6,
    timeLimitPerQuestionSec: 14,
    themeColor: 'from-indigo-500 to-purple-700',
    bgGradient: 'from-indigo-950 via-slate-900 to-purple-950',
    borderColor: 'border-indigo-400',
    introQuote: 'Hentikan langkahmu! Di Pos 5 Kastil ini, hanya mereka yang mendahulukan perkalian dan pembagian sebelum tambah-kurang yang boleh lewat!',
    defeatQuote: 'Pedang hitungmu terbukti tajam dan taat aturan! Lanjutkan ke Pos 10 untuk menghadapi Raja Naga!',
  },
  stage_4_10: {
    stageId: 'stage_4_10',
    islandId: 'island_4',
    islandName: 'Kastil KABATAKU Juara',
    bossName: 'Naga Bintang Matematika',
    bossTitle: 'Bos Tertinggi Dimensi Angka',
    bossSubtitle: 'Tantangan Pamungkas Seluruh Aturan KABATAKU',
    badgeId: 'boss_naga_bintang',
    badgeTitle: 'Legenda Pembasmi Naga',
    maxHp: 8,
    timeLimitPerQuestionSec: 14,
    themeColor: 'from-purple-500 to-rose-700',
    bgGradient: 'from-purple-950 via-slate-950 to-rose-950',
    borderColor: 'border-purple-400',
    introQuote: 'Pos 10 Pamungkas! Akulah Naga Penjaga Tahta Angka Terakhir! Taklukkan seluruh operasi KABATAKU berantai untuk dinobatkan sebagai Legenda Abadi!',
    defeatQuote: 'Luar biasa tak tertandingi! Kamu adalah Legenda Matematika Sejati pembawa mahkota bintang semesta!',
  },
};

export function isBossStage(stageId: string): boolean {
  // Bos hanya ada di pos kelipatan 5 (Pos 5 & Pos 10 di setiap pulau).
  const match = stageId.match(/_(\d+)$/);
  if (match) {
    const num = parseInt(match[1], 10);
    return num % 5 === 0;
  }
  return false;
}

export function generateBossQuestions(stageId: string, count: number = 6): BossQuestion[] {
  const questions: BossQuestion[] = [];

  for (let i = 0; i < count; i++) {
    const id = `boss_q_${stageId}_${i}_${Date.now()}`;

    // ==========================================
    // BOS 1-5: PANGLIMA KATAK POHON (Penjumlahan 3 Angka Cepat)
    // ==========================================
    if (stageId === 'stage_1_5') {
      const a = randomInt(2, 6);
      const b = randomInt(2, 6);
      const c = randomInt(2, 5);
      const answer = a + b + c;
      questions.push({
        id,
        text: `${a} + ${b} + ${c} = ?`,
        answer,
        options: makeOptions(answer),
        explanation: `${a} + ${b} = ${a + b}, lalu ${a + b} + ${c} = ${answer}.`,
        hint: `Tambahkan dua angka pertama dulu, lalu tambahkan angka ketiga.`,
        stepGuide: `Langkah: (${a} + ${b}) = ${a + b} → ${a + b} + ${c} = ${answer}`,
      });
    }

    // ==========================================
    // BOS 1-10: RAJA TUPAI BIJAK (Penjumlahan Kompleks)
    // ==========================================
    else if (stageId === 'stage_1_10') {
      const mode = i % 3;
      if (mode === 0) {
        const a = randomInt(5, 10);
        const b = randomInt(4, 9);
        const c = randomInt(3, 8);
        const answer = a + b + c;
        questions.push({
          id,
          text: `(${a} + ${b}) + ${c} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `Hitung dalam kurung: ${a} + ${b} = ${a + b}, lalu tambahkan ${c}: ${a + b} + ${c} = ${answer}.`,
          hint: `Kerjakan (${a} + ${b}) terlebih dahulu, baru ditambah ${c}.`,
          stepGuide: `Langkah: ${a} + ${b} = ${a + b} → ${a + b} + ${c} = ${answer}`,
        });
      } else if (mode === 1) {
        const a = randomInt(8, 14);
        const hidden = randomInt(6, 12);
        const sum = a + hidden;
        questions.push({
          id,
          text: `${a} + [ ? ] = ${sum}`,
          answer: hidden,
          options: makeOptions(hidden),
          explanation: `Cari angka yang hilang: ${sum} dikurangi ${a} adalah ${hidden}.`,
          hint: `Berapa langkah dari angka ${a} untuk sampai ke ${sum}?`,
          stepGuide: `Langkah: ${sum} - ${a} = ${hidden}`,
        });
      } else {
        const a = randomInt(9, 15);
        const b = randomInt(6, 12);
        const answer = a + b;
        questions.push({
          id,
          text: `${a} + ${b} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `${a} + ${b} = ${answer}.`,
          hint: `Gunakan teknik simpan satuan atau hitung maju.`,
          stepGuide: `Langkah: ${a} + ${b} = ${answer}`,
        });
      }
    }

    // ==========================================
    // BOS 2-5: MONSTER LUMPUR AJAIB (Pengurangan Beruntun)
    // ==========================================
    else if (stageId === 'stage_2_5') {
      const b = randomInt(2, 5);
      const c = randomInt(2, 4);
      const a = b + c + randomInt(4, 8);
      const answer = a - b - c;
      questions.push({
        id,
        text: `${a} - ${b} - ${c} = ?`,
        answer,
        options: makeOptions(answer),
        explanation: `${a} - ${b} = ${a - b}, lalu ${a - b} - ${c} = ${answer}.`,
        hint: `Kurangi angka pertama dengan angka kedua, lalu kurangi lagi hasilnya.`,
        stepGuide: `Langkah: (${a} - ${b}) = ${a - b} → ${a - b} - ${c} = ${answer}`,
      });
    }

    // ==========================================
    // BOS 2-10: GOLEM BATU RAKSASA (Pengurangan Kompleks)
    // ==========================================
    else if (stageId === 'stage_2_10') {
      const mode = i % 3;
      if (mode === 0) {
        const b = randomInt(4, 8);
        const c = randomInt(3, 7);
        const a = b + c + randomInt(6, 12);
        const answer = a - (b + c);
        questions.push({
          id,
          text: `${a} - (${b} + ${c}) = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `Kerjakan kurung dulu: ${b} + ${c} = ${b + c}. Lalu ${a} - ${b + c} = ${answer}.`,
          hint: `Hitung dalam tanda kurung (${b} + ${c}) dulu!`,
          stepGuide: `Langkah: (${b} + ${c}) = ${b + c} → ${a} - ${b + c} = ${answer}`,
        });
      } else if (mode === 1) {
        const a = randomInt(18, 30);
        const hidden = randomInt(7, 14);
        const result = a - hidden;
        questions.push({
          id,
          text: `${a} - [ ? ] = ${result}`,
          answer: hidden,
          options: makeOptions(hidden),
          explanation: `Cari pengurang: ${a} - ${result} = ${hidden}.`,
          hint: `Kurangkan angka awal ${a} dengan hasil akhir ${result}.`,
          stepGuide: `Langkah: ${a} - ${result} = ${hidden}`,
        });
      } else {
        const a = randomInt(12, 20);
        const b = randomInt(5, 10);
        const c = randomInt(4, 8);
        const answer = a + b - c;
        questions.push({
          id,
          text: `${a} + ${b} - ${c} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `${a} + ${b} = ${a + b}, lalu ${a + b} - ${c} = ${answer}.`,
          hint: `Hitung penjumlahan lebih dulu, baru kurangkan.`,
          stepGuide: `Langkah: ${a} + ${b} = ${a + b} → ${a + b} - ${c} = ${answer}`,
        });
      }
    }

    // ==========================================
    // BOS 3-5: SERIGALA BADAI PETIR (Tabel Perkalian 1-8 Kilat)
    // ==========================================
    else if (stageId === 'stage_3_5') {
      const mode = i % 2;
      if (mode === 0) {
        const a = randomInt(3, 8);
        const b = randomInt(3, 8);
        const answer = a * b;
        questions.push({
          id,
          text: `${a} × ${b} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `${a} dikali ${b} adalah ${answer}.`,
          hint: `Ingat tabel perkalian ${a}.`,
          stepGuide: `Perkalian: ${a} × ${b} = ${answer}`,
        });
      } else {
        const a = randomInt(3, 7);
        const hidden = randomInt(4, 8);
        const prod = a * hidden;
        questions.push({
          id,
          text: `${a} × [ ? ] = ${prod}`,
          answer: hidden,
          options: makeOptions(hidden),
          explanation: `${prod} dibagi ${a} adalah ${hidden}. Jadi ${a} × ${hidden} = ${prod}.`,
          hint: `Berapa kali ${a} agar menjadi ${prod}?`,
          stepGuide: `Langkah: ${prod} ÷ ${a} = ${hidden}`,
        });
      }
    }

    // ==========================================
    // BOS 3-10: GARUDA EMAS PERKALIAN (Kombinasi Kali & Bagi)
    // ==========================================
    else if (stageId === 'stage_3_10') {
      const mode = i % 3;
      if (mode === 0) {
        const a = randomInt(4, 9);
        const b = randomInt(3, 8);
        const c = randomInt(5, 15);
        const answer = a * b + c;
        questions.push({
          id,
          text: `(${a} × ${b}) + ${c} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `Hitung perkalian: ${a} × ${b} = ${a * b}. Lalu ${a * b} + ${c} = ${answer}.`,
          hint: `Dahulukan hitungan perkalian di dalam kurung!`,
          stepGuide: `Langkah: ${a} × ${b} = ${a * b} → ${a * b} + ${c} = ${answer}`,
        });
      } else if (mode === 1) {
        const divisor = randomInt(3, 6);
        const mult = randomInt(4, 9);
        const dividend = divisor * mult;
        const add = randomInt(4, 10);
        const answer = mult + add;
        questions.push({
          id,
          text: `(${dividend} ÷ ${divisor}) + ${add} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `${dividend} ÷ ${divisor} = ${mult}. Lalu ${mult} + ${add} = ${answer}.`,
          hint: `Kerjakan pembagian dulu: ${dividend} ÷ ${divisor}.`,
          stepGuide: `Langkah: ${dividend} ÷ ${divisor} = ${mult} → ${mult} + ${add} = ${answer}`,
        });
      } else {
        const a = randomInt(6, 9);
        const b = randomInt(4, 7);
        const sub = randomInt(5, 12);
        const answer = a * b - sub;
        questions.push({
          id,
          text: `${a} × ${b} - ${sub} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `${a} × ${b} = ${a * b}. Lalu ${a * b} - ${sub} = ${answer}.`,
          hint: `Dahulukan perkalian ${a} × ${b} sebelum dikurangi!`,
          stepGuide: `Langkah: ${a} × ${b} = ${a * b} → ${a * b} - ${sub} = ${answer}`,
        });
      }
    }

    // ==========================================
    // BOS 4-5: KSATRIA ZIRAH BESI (Urutan Operasi KABATAKU)
    // ==========================================
    else if (stageId === 'stage_4_5') {
      const mode = i % 2;
      if (mode === 0) {
        const a = randomInt(10, 25);
        const b = randomInt(3, 7);
        const c = randomInt(2, 6);
        const answer = a + b * c;
        questions.push({
          id,
          text: `${a} + ${b} × ${c} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `Aturan KABATAKU: Kalikan dulu! ${b} × ${c} = ${b * c}. Lalu tambahkan: ${a} + ${b * c} = ${answer}.`,
          hint: `Ingat! Perkalian harus dihitung LEBIH DULU daripada penjumlahan!`,
          stepGuide: `Langkah: ${b} × ${c} = ${b * c} → ${a} + ${b * c} = ${answer}`,
        });
      } else {
        const a = randomInt(4, 8);
        const b = randomInt(5, 9);
        const c = randomInt(6, 15);
        const answer = a * b - c;
        questions.push({
          id,
          text: `${a} × ${b} - ${c} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `Hitung perkalian dulu: ${a} × ${b} = ${a * b}. Lalu kurangi: ${a * b} - ${c} = ${answer}.`,
          hint: `Kerjakan ${a} × ${b} terlebih dahulu!`,
          stepGuide: `Langkah: ${a} × ${b} = ${a * b} → ${a * b} - ${c} = ${answer}`,
        });
      }
    }

    // ==========================================
    // BOS 4-10: NAGA BINTANG MATEMATIKA (KABATAKU Pamungkas)
    // ==========================================
    else {
      const mode = i % 3;
      if (mode === 0) {
        const a = randomInt(4, 8);
        const b = randomInt(3, 6);
        const c = randomInt(3, 6);
        const d = randomInt(5, 12);
        const answer = (a + b) * c - d;
        questions.push({
          id,
          text: `(${a} + ${b}) × ${c} - ${d} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `1. Dalam kurung: ${a} + ${b} = ${a + b}. 2. Kalikan: ${a + b} × ${c} = ${(a + b) * c}. 3. Kurangkan: ${(a + b) * c} - ${d} = ${answer}.`,
          hint: `Kerjakan urut: Dalam Kurung → Perkalian → Pengurangan.`,
          stepGuide: `Langkah: (${a} + ${b}) = ${a + b} → ${a + b} × ${c} = ${(a + b) * c} → ${(a + b) * c} - ${d} = ${answer}`,
        });
      } else if (mode === 1) {
        const div = randomInt(2, 5);
        const quot = randomInt(4, 8);
        const num = div * quot;
        const multA = randomInt(3, 6);
        const multB = randomInt(3, 5);
        const answer = multA * multB + quot;
        questions.push({
          id,
          text: `${multA} × ${multB} + ${num} ÷ ${div} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `1. Perkalian: ${multA} × ${multB} = ${multA * multB}. 2. Pembagian: ${num} ÷ ${div} = ${quot}. 3. Jumlahkan: ${multA * multB} + ${quot} = ${answer}.`,
          hint: `Selesaikan perkalian DAN pembagian dulu, baru jumlahkan hasilnya!`,
          stepGuide: `Langkah: (${multA} × ${multB}) = ${multA * multB}, (${num} ÷ ${div}) = ${quot} → ${multA * multB} + ${quot} = ${answer}`,
        });
      } else {
        const a = randomInt(30, 50);
        const b = randomInt(4, 7);
        const c = randomInt(3, 6);
        const answer = a - b * c;
        questions.push({
          id,
          text: `${a} - ${b} × ${c} = ?`,
          answer,
          options: makeOptions(answer),
          explanation: `Perkalian didahulukan: ${b} × ${c} = ${b * c}. Lalu ${a} - ${b * c} = ${answer}.`,
          hint: `Jangan kurangkan ${a} - ${b} dulu! Kalikan ${b} × ${c} terlebih dahulu!`,
          stepGuide: `Langkah: ${b} × ${c} = ${b * c} → ${a} - ${b * c} = ${answer}`,
        });
      }
    }
  }

  return questions;
}
