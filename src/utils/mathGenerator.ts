import type { AdaptiveTier, DifficultyLevel, GeometryShape, MathOperation, Question, RupiahDenom } from '../types/game';
import {
  generateKurikulumQuestion,
  resolvePhase,
  type KurikulumElement,
  type KurikulumSubGenerators,
} from './kurikulumMerdekaGenerator.ts';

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

const VISUAL_TYPES: ('apples' | 'stars' | 'balloons' | 'candies')[] = [
  'apples',
  'stars',
  'balloons',
  'candies',
];

function formatRp(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

function formatTimeHHMM(totalMinutes: number): string {
  const normalized = ((totalMinutes % 720) + 720) % 720;
  const hRaw = Math.floor(normalized / 60);
  const h = hRaw === 0 ? 12 : hRaw;
  const m = normalized % 60;
  return `Pukul ${String(h).padStart(2, '0')}.${String(m).padStart(2, '0')}`;
}

function generateRupiahQuestion(
  difficulty: DifficultyLevel,
  id: string,
  adaptiveTier: AdaptiveTier
): Question {
  if (difficulty === 'kelas1_2') {
    if (adaptiveTier === 1) {
      // Single denomination counting
      const denomPool: RupiahDenom[] = [1000, 2000, 5000];
      const denom = denomPool[randomInt(0, denomPool.length - 1)];
      const count = randomInt(2, 4);
      const answer = denom * count;
      const distractors = [
        denom * (count + 1),
        Math.max(1000, denom * (count - 1)),
        answer + 1000,
        answer + 2000,
      ];
      const optionsSet = new Set<number>([answer]);
      for (const d of shuffleArray(distractors)) {
        if (d > 0 && d !== answer && optionsSet.size < 4) optionsSet.add(d);
      }
      const options = shuffleArray(Array.from(optionsSet));
      const optionLabels: Record<number, string> = {};
      options.forEach((o) => {
        optionLabels[o] = formatRp(o);
      });

      return {
        id,
        text: `${count} lembar ${formatRp(denom)} = ?`,
        num1: denom,
        operator: '+',
        num2: count,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Kiko memiliki ${count} lembar uang pecahan ${formatRp(denom)} di dompetnya. Berapa jumlah uang Kiko seluruhnya?`,
        hint: `Jumlahkan ${formatRp(denom)} sebanyak ${count} kali.`,
        explanation: `${count} lembar uang ${formatRp(denom)} bernilai ${formatRp(answer)}.`,
        contextualVisual: {
          kind: 'rupiah',
          banknotes: [{ denom, count }],
          mode: 'total',
        },
      };
    }

    if (adaptiveTier === 2) {
      // Two denominations addition
      const pairs: [RupiahDenom, RupiahDenom][] = [
        [5000, 2000],
        [5000, 1000],
        [2000, 1000],
        [10000, 2000],
      ];
      const [d1, d2] = pairs[randomInt(0, pairs.length - 1)];
      const c1 = randomInt(1, 2);
      const c2 = randomInt(1, 3);
      const answer = d1 * c1 + d2 * c2;
      const distractors = [answer + 1000, answer - 1000, answer + 2000, d1 + d2, answer + 5000];
      const optionsSet = new Set<number>([answer]);
      for (const d of shuffleArray(distractors)) {
        if (d >= 1000 && d !== answer && optionsSet.size < 4) optionsSet.add(d);
      }
      const options = shuffleArray(Array.from(optionsSet));
      const optionLabels: Record<number, string> = {};
      options.forEach((o) => {
        optionLabels[o] = formatRp(o);
      });

      return {
        id,
        text: `Total Uang = ?`,
        num1: d1 * c1,
        operator: '+',
        num2: d2 * c2,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Bubu membawa ${c1} lembar uang ${formatRp(d1)} dan ${c2} lembar uang ${formatRp(d2)}. Berapa total uang saku Bubu?`,
        hint: `Hitung dulu: ${c1} × ${formatRp(d1)} = ${formatRp(d1 * c1)}, lalu tambahkan ${c2} × ${formatRp(d2)} = ${formatRp(d2 * c2)}.`,
        explanation: `${formatRp(d1 * c1)} + ${formatRp(d2 * c2)} = ${formatRp(answer)}.`,
        contextualVisual: {
          kind: 'rupiah',
          banknotes: [
            { denom: d1, count: c1 },
            { denom: d2, count: c2 },
          ],
          mode: 'total',
        },
      };
    }

    // Tier 3 (Kelas 1-2): Simple canteen change
    const paidDenom: RupiahDenom = Math.random() > 0.5 ? 10000 : 5000;
    const price = paidDenom === 10000 ? randomInt(3, 8) * 1000 : randomInt(2, 4) * 1000;
    const answer = paidDenom - price;
    const items = ['Susu Kotak Cokelat', 'Roti Keju Hangat', 'Pensil Gambar', 'Jus Jeruk Segar'];
    const itemLabel = items[randomInt(0, items.length - 1)];

    const optionsSet = new Set<number>([answer]);
    for (const d of shuffleArray([answer + 1000, Math.max(1000, answer - 1000), answer + 2000, price])) {
      if (d > 0 && d !== answer && optionsSet.size < 4) optionsSet.add(d);
    }
    let step = 1000;
    while (optionsSet.size < 4) {
      optionsSet.add(answer + step);
      step += 1000;
    }
    const options = shuffleArray(Array.from(optionsSet));
    const optionLabels: Record<number, string> = {};
    options.forEach((o) => {
      optionLabels[o] = formatRp(o);
    });

    return {
      id,
      text: `${formatRp(paidDenom)} - ${formatRp(price)} = ?`,
      num1: paidDenom,
      operator: '-',
      num2: price,
      answer,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: `Di kantin sekolah, Robi membeli ${itemLabel} seharga ${formatRp(price)} dan membayar dengan 1 lembar uang ${formatRp(paidDenom)}. Berapa uang kembalian Robi?`,
      hint: `Kurangkan uang yang dibayarkan (${formatRp(paidDenom)}) dengan harga ${itemLabel} (${formatRp(price)}).`,
      explanation: `Uang kembalian = ${formatRp(paidDenom)} - ${formatRp(price)} = ${formatRp(answer)}.`,
      contextualVisual: {
        kind: 'rupiah',
        banknotes: [{ denom: paidDenom, count: 1 }],
        itemLabel,
        itemPrice: price,
        mode: 'change',
      },
    };
  }

  if (difficulty === 'kelas3_4') {
    if (adaptiveTier === 1) {
      const pairs: [RupiahDenom, RupiahDenom][] = [
        [10000, 5000],
        [20000, 5000],
        [20000, 2000],
        [10000, 2000],
      ];
      const [d1, d2] = pairs[randomInt(0, pairs.length - 1)];
      const c1 = randomInt(1, 3);
      const c2 = randomInt(2, 4);
      const answer = d1 * c1 + d2 * c2;
      const optionsSet = new Set<number>([answer]);
      for (const d of shuffleArray([answer + 2000, answer - 2000, answer + 5000, answer - 5000, answer + 10000])) {
        if (d >= 2000 && d !== answer && optionsSet.size < 4) optionsSet.add(d);
      }
      const options = shuffleArray(Array.from(optionsSet));
      const optionLabels: Record<number, string> = {};
      options.forEach((o) => {
        optionLabels[o] = formatRp(o);
      });

      return {
        id,
        text: `Jumlah Uang = ?`,
        num1: d1 * c1,
        operator: '+',
        num2: d2 * c2,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Tabungan Kiko terdiri dari ${c1} lembar ${formatRp(d1)} dan ${c2} lembar ${formatRp(d2)}. Berapa total tabungan Kiko?`,
        hint: `${c1} × ${formatRp(d1)} = ${formatRp(d1 * c1)}, ditambah ${c2} × ${formatRp(d2)} = ${formatRp(d2 * c2)}.`,
        explanation: `${formatRp(d1 * c1)} + ${formatRp(d2 * c2)} = ${formatRp(answer)}.`,
        contextualVisual: {
          kind: 'rupiah',
          banknotes: [
            { denom: d1, count: c1 },
            { denom: d2, count: c2 },
          ],
          mode: 'total',
        },
      };
    }

    if (adaptiveTier === 2) {
      // Shopping change with Rp20.000 or Rp50.000
      const paidDenom: RupiahDenom = Math.random() > 0.45 ? 50000 : 20000;
      const price = paidDenom === 50000 ? randomInt(4, 9) * 5000 - 2000 : randomInt(2, 3) * 5000 + 2000;
      const answer = paidDenom - price;
      const items = ['Buku Cerita Bergambar', 'Kotak Pensil Warna', 'Paket Alat Tulis SD', 'Bekal Makan Siang'];
      const itemLabel = items[randomInt(0, items.length - 1)];

      const optionsSet = new Set<number>([answer]);
      for (const d of shuffleArray([answer + 2000, answer - 2000, answer + 5000, answer - 5000, answer + 1000])) {
        if (d > 0 && d !== answer && optionsSet.size < 4) optionsSet.add(d);
      }
      const options = shuffleArray(Array.from(optionsSet));
      const optionLabels: Record<number, string> = {};
      options.forEach((o) => {
        optionLabels[o] = formatRp(o);
      });

      return {
        id,
        text: `Kembalian dari ${formatRp(paidDenom)} = ?`,
        num1: paidDenom,
        operator: '-',
        num2: price,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Di koperasi sekolah, Bubu membeli ${itemLabel} seharga ${formatRp(price)} dan membayar memakai 1 lembar ${formatRp(paidDenom)}. Berapa kembalian yang diterima Bubu?`,
        hint: `Hitung selisihnya: ${formatRp(paidDenom)} dikurangi ${formatRp(price)}.`,
        explanation: `${formatRp(paidDenom)} - ${formatRp(price)} = ${formatRp(answer)}.`,
        contextualVisual: {
          kind: 'rupiah',
          banknotes: [{ denom: paidDenom, count: 1 }],
          itemLabel,
          itemPrice: price,
          mode: 'change',
        },
      };
    }

    // Tier 3 (Kelas 3-4): Denomination exchange (Tukar Uang Senilai)
    const bigDenom: RupiahDenom = Math.random() > 0.5 ? 20000 : 50000;
    const smallDenom: RupiahDenom = bigDenom === 20000 ? 2000 : 5000;
    const bigCount = randomInt(1, 2);
    const totalVal = bigDenom * bigCount;
    const answer = totalVal / smallDenom;

    const optionsSet = new Set<number>([answer]);
    for (const d of shuffleArray([answer + 2, Math.max(2, answer - 2), answer + 5, answer / 2])) {
      if (Number.isInteger(d) && d > 0 && d !== answer && optionsSet.size < 4) optionsSet.add(d);
    }
    let off = 1;
    while (optionsSet.size < 4) {
      if (answer + off !== answer) optionsSet.add(answer + off);
      off++;
    }
    const options = shuffleArray(Array.from(optionsSet));
    const optionLabels: Record<number, string> = {};
    options.forEach((o) => {
      optionLabels[o] = `${o} lembar`;
    });

    return {
      id,
      text: `${bigCount} × ${formatRp(bigDenom)} = [ ? ] lembar ${formatRp(smallDenom)}`,
      num1: totalVal,
      operator: '÷',
      num2: smallDenom,
      answer,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: `Robi ingin menukarkan ${bigCount} lembar uang ${formatRp(bigDenom)} miliknya menjadi pecahan ${formatRp(smallDenom)} seluruhnya. Berapa lembar uang ${formatRp(smallDenom)} yang didapat Robi?`,
      hint: `Total uang = ${formatRp(totalVal)}. Bagi ${totalVal.toLocaleString('id-ID')} dengan ${smallDenom.toLocaleString('id-ID')}.`,
      explanation: `${formatRp(totalVal)} ÷ ${formatRp(smallDenom)} = ${answer} lembar.`,
      contextualVisual: {
        kind: 'rupiah',
        banknotes: [
          { denom: bigDenom, count: bigCount },
          { denom: smallDenom, count: 1 },
        ],
        mode: 'exchange',
      },
    };
  }

  // Kelas 5 - 6 SD: Multi-denomination shopping & higher combinations
  const d1: RupiahDenom = adaptiveTier === 3 ? 100000 : 50000;
  const d2: RupiahDenom = adaptiveTier === 3 ? 50000 : adaptiveTier === 2 ? 20000 : 10000;
  const c1 = 1;
  const c2 = randomInt(1, 2);
  const totalPaid = d1 * c1 + d2 * c2;
  const itemPrice = totalPaid - randomInt(3, 9) * (adaptiveTier === 3 ? 3000 : 5000);
  const answer = totalPaid - itemPrice;
  const items = [
    'Ensiklopedia Sains Anak',
    'Sepatu Olahraga Sekolah',
    'Tas Ransel Petualang',
    'Set Alat Lukis Lengkap',
  ];
  const itemLabel = items[randomInt(0, items.length - 1)];

  const optionsSet = new Set<number>([answer]);
  for (const d of shuffleArray([answer + 3000, Math.max(2000, answer - 3000), answer + 5000, answer + 10000])) {
    if (d > 0 && d !== answer && optionsSet.size < 4) optionsSet.add(d);
  }
  const options = shuffleArray(Array.from(optionsSet));
  const optionLabels: Record<number, string> = {};
  options.forEach((o) => {
    optionLabels[o] = formatRp(o);
  });

  return {
    id,
    text: `Kembalian Belanja = ?`,
    num1: totalPaid,
    operator: '-',
    num2: itemPrice,
    answer,
    options,
    optionLabels,
    adaptiveTier,
    storyContext: `Untuk membeli ${itemLabel} seharga ${formatRp(itemPrice)}, Kiko membayar dengan ${c1} lembar ${formatRp(d1)} dan ${c2} lembar ${formatRp(d2)}. Berapa uang kembaliannya?`,
    hint: `Jumlahkan uang yang dibayar dulu (${formatRp(totalPaid)}), lalu kurangi dengan harga barang (${formatRp(itemPrice)}).`,
    explanation: `Total uang dibayar = ${formatRp(totalPaid)}. Kembalian = ${formatRp(totalPaid)} - ${formatRp(itemPrice)} = ${formatRp(answer)}.`,
    contextualVisual: {
      kind: 'rupiah',
      banknotes: [
        { denom: d1, count: c1 },
        { denom: d2, count: c2 },
      ],
      itemLabel,
      itemPrice,
      mode: 'change',
    },
  };
}

function generateFractionQuestion(
  difficulty: DifficultyLevel,
  id: string,
  adaptiveTier: AdaptiveTier
): Question {
  const shape: 'pizza' | 'chocolate' = Math.random() > 0.45 ? 'pizza' : 'chocolate';

  // Visual reading or same-denominator addition/subtraction encoded as numerator answer
  if (difficulty === 'kelas1_2' || (difficulty === 'kelas3_4' && adaptiveTier === 1)) {
    const denoms = difficulty === 'kelas1_2' ? [2, 3, 4, 6] : [4, 6, 8, 10];
    const denom = denoms[randomInt(0, denoms.length - 1)];
    const num = randomInt(1, denom - 1);
    // Encode fraction code as num * 100 + denom so each fraction has a unique numeric key
    const makeCode = (n: number, d: number) => n * 100 + d;
    const answer = makeCode(num, denom);

    const candidates: [number, number][] = [
      [num, denom],
      [Math.min(denom, num + 1), denom],
      [Math.max(1, num - 1), denom],
      [denom - num, denom],
      [num, denom + 2],
      [1, denom],
    ];

    const optionLabels: Record<number, string> = {};
    const optionsSet = new Set<number>();
    for (const [cn, cd] of candidates) {
      const code = makeCode(cn, cd);
      if (!optionsSet.has(code) && optionsSet.size < 4) {
        optionsSet.add(code);
        optionLabels[code] = `${cn}/${cd}`;
      }
    }
    let extraD = denom + 1;
    while (optionsSet.size < 4) {
      const code = makeCode(1, extraD);
      optionsSet.add(code);
      optionLabels[code] = `1/${extraD}`;
      extraD++;
    }

    return {
      id,
      text: `Nilai Pecahan Berwarna = ?`,
      num1: num,
      operator: '÷',
      num2: denom,
      answer,
      options: shuffleArray(Array.from(optionsSet)),
      optionLabels,
      adaptiveTier,
      storyContext:
        shape === 'pizza'
          ? `Sebuah pizza dipotong menjadi ${denom} bagian sama besar. Sebanyak ${num} potong diberi taburan keju berwarna. Berapa nilai pecahannya?`
          : `Sebatang cokelat dibagi menjadi ${denom} petak sama besar. Sebanyak ${num} petak sudah diwarnai. Berapa bagian pecahan yang berwarna?`,
      hint: `Pembilang (angka atas) adalah jumlah bagian berwarna (${num}), dan penyebut (angka bawah) adalah total seluruh potongan (${denom}).`,
      explanation: `Ada ${num} bagian berwarna dari total ${denom} bagian sama besar, sehingga nilainya adalah ${num}/${denom}.`,
      contextualVisual: {
        kind: 'fraction',
        shape,
        numerator: num,
        denominator: denom,
      },
    };
  }

  if (difficulty === 'kelas3_4' || (difficulty === 'kelas5_6' && adaptiveTier === 1)) {
    // Fraction addition or subtraction with same denominator
    const denoms = [4, 6, 8, 10];
    const denom = denoms[randomInt(0, denoms.length - 1)];
    const isAdd = adaptiveTier !== 3 || Math.random() > 0.45;
    let n1 = randomInt(1, Math.floor(denom / 2));
    let n2 = randomInt(1, denom - n1 - 1);
    if (!isAdd) {
      n1 = randomInt(Math.ceil(denom / 2), denom - 1);
      n2 = randomInt(1, n1 - 1);
    }
    const targetNum = isAdd ? n1 + n2 : n1 - n2;
    const makeCode = (n: number, d: number) => n * 100 + d;
    const answer = makeCode(targetNum, denom);

    const candidates: [number, number][] = [
      [targetNum, denom],
      [Math.min(denom, targetNum + 1), denom],
      [Math.max(1, targetNum - 1), denom],
      [targetNum, denom * 2],
      [n1 + n2 + 1, denom],
    ];
    const optionLabels: Record<number, string> = {};
    const optionsSet = new Set<number>();
    for (const [cn, cd] of candidates) {
      const code = makeCode(cn, cd);
      if (cn > 0 && !optionsSet.has(code) && optionsSet.size < 4) {
        optionsSet.add(code);
        optionLabels[code] = `${cn}/${cd}`;
      }
    }
    let extra = 1;
    while (optionsSet.size < 4) {
      const code = makeCode(extra, denom + 2);
      if (!optionsSet.has(code)) {
        optionsSet.add(code);
        optionLabels[code] = `${extra}/${denom + 2}`;
      }
      extra++;
    }

    return {
      id,
      text: `${n1}/${denom} ${isAdd ? '+' : '-'} ${n2}/${denom} = ?`,
      num1: n1,
      operator: isAdd ? '+' : '-',
      num2: n2,
      answer,
      options: shuffleArray(Array.from(optionsSet)),
      optionLabels,
      adaptiveTier,
      storyContext: isAdd
        ? `Bubu memakan ${n1}/${denom} bagian ${shape === 'pizza' ? 'pizza' : 'cokelat'}, lalu Kiko memakan ${n2}/${denom} bagian lagi. Berapa bagian yang dimakan mereka seluruhnya?`
        : `Tersedia ${n1}/${denom} bagian ${shape === 'pizza' ? 'pizza' : 'cokelat'} di meja, lalu diberikan ${n2}/${denom} bagian kepada sahabat. Berapa bagian yang tersisa?`,
      hint: `Karena penyebutnya sudah sama (${denom}), cukup ${isAdd ? 'jumlahkan' : 'kurangkan'} pembilangnya: ${n1} ${isAdd ? '+' : '-'} ${n2}.`,
      explanation: `${n1}/${denom} ${isAdd ? '+' : '-'} ${n2}/${denom} = ${targetNum}/${denom}.`,
      contextualVisual: {
        kind: 'fraction',
        shape,
        numerator: n1,
        denominator: denom,
        secondNumerator: n2,
        operator: isAdd ? '+' : '-',
      },
    };
  }

  // Kelas 5-6 Tier 2 & 3: Fraction of a whole number quantity (e.g. 3/4 dari 24)
  const denoms = [3, 4, 5, 6, 8];
  const denom = denoms[randomInt(0, denoms.length - 1)];
  const num = randomInt(1, denom - 1);
  const multiplier = randomInt(3, adaptiveTier === 3 ? 9 : 6);
  const totalItems = denom * multiplier;
  const answer = num * multiplier;

  const optionsSet = new Set<number>([answer]);
  for (const d of shuffleArray([
    answer + multiplier,
    Math.max(1, answer - multiplier),
    totalItems - answer,
    answer + 2,
    answer + 4,
  ])) {
    if (d > 0 && d !== answer && optionsSet.size < 4) optionsSet.add(d);
  }
  let off = 1;
  while (optionsSet.size < 4) {
    optionsSet.add(answer + off);
    off++;
  }

  return {
    id,
    text: `${num}/${denom} dari ${totalItems} = ?`,
    num1: totalItems,
    operator: '×',
    num2: num,
    answer,
    options: shuffleArray(Array.from(optionsSet)),
    adaptiveTier,
    storyContext: `Di perpustakaan kelas terdapat ${totalItems} buku cerita. Sebanyak ${num}/${denom} bagian dari buku tersebut adalah buku sains bergambar. Berapa jumlah buku sains bergambar?`,
    hint: `Bagi ${totalItems} dengan penyebut (${denom}) terlebih dahulu (${totalItems} ÷ ${denom} = ${multiplier}), lalu kalikan dengan pembilang (${num}).`,
    explanation: `${totalItems} ÷ ${denom} = ${multiplier}. Lalu ${multiplier} × ${num} = ${answer}.`,
    contextualVisual: {
      kind: 'fraction',
      shape,
      numerator: num,
      denominator: denom,
    },
  };
}

function generateClockQuestion(
  difficulty: DifficultyLevel,
  id: string,
  adaptiveTier: AdaptiveTier
): Question {
  const activities = [
    'Bel Masuk Sekolah',
    'Waktu Istirahat Pagi',
    'Mulai Belajar Matematika',
    'Latihan Pramuka Sore',
    'Membaca Buku di Taman',
  ];
  const activityLabel = activities[randomInt(0, activities.length - 1)];

  if (difficulty === 'kelas1_2') {
    const hour = randomInt(1, 11);
    const minute = adaptiveTier === 1 ? 0 : adaptiveTier === 2 ? (Math.random() > 0.3 ? 30 : 0) : 30;
    const deltaMinutes = adaptiveTier === 3 ? 60 : 0;
    const baseTotalMinutes = hour * 60 + minute;
    const answer = (baseTotalMinutes + deltaMinutes) % 720;

    const candidates = [
      answer,
      (answer + 60) % 720,
      (answer + 660) % 720,
      (answer + 30) % 720,
      (answer + 90) % 720,
    ];
    const optionLabels: Record<number, string> = {};
    const optionsSet = new Set<number>();
    for (const c of candidates) {
      if (!optionsSet.has(c) && optionsSet.size < 4) {
        optionsSet.add(c);
        optionLabels[c] = formatTimeHHMM(c);
      }
    }

    return {
      id,
      text: deltaMinutes > 0 ? `1 Jam Kemudian = ?` : `Pukul Berapa Ini?`,
      num1: hour,
      operator: '+',
      num2: minute,
      answer,
      options: shuffleArray(Array.from(optionsSet)),
      optionLabels,
      adaptiveTier,
      storyContext:
        deltaMinutes > 0
          ? `Jam dinding kelas menunjukkan waktu seperti pada gambar (${formatTimeHHMM(baseTotalMinutes)}). Pukul berapakah 1 jam kemudian?`
          : `Perhatikan jarum pendek dan jarum panjang pada jam dinding sekolah di bawah ini. Pukul berapakah yang ditunjukkan?`,
      hint:
        minute === 0
          ? `Jarum panjang di angka 12 berarti tepat (.00). Lihat angka yang ditunjuk jarum pendek!`
          : `Jarum panjang di angka 6 berarti lewat 30 menit (.30).`,
      explanation:
        deltaMinutes > 0
          ? `${formatTimeHHMM(baseTotalMinutes)} ditambah 1 jam menjadi ${formatTimeHHMM(answer)}.`
          : `Jarum jam menunjukkan ${formatTimeHHMM(answer)}.`,
      contextualVisual: {
        kind: 'clock',
        hour,
        minute,
        deltaMinutes: deltaMinutes || undefined,
        activityLabel,
      },
    };
  }

  if (difficulty === 'kelas3_4') {
    const hour = randomInt(1, 11);
    const minuteChoices = adaptiveTier === 1 ? [15, 30, 45] : [10, 15, 20, 25, 35, 40, 45, 50];
    const minute = minuteChoices[randomInt(0, minuteChoices.length - 1)];
    const deltaChoices = adaptiveTier === 1 ? [0] : adaptiveTier === 2 ? [0, 30] : [25, 35, 45];
    const deltaMinutes = deltaChoices[randomInt(0, deltaChoices.length - 1)];
    const baseTotal = hour * 60 + minute;
    const answer = (baseTotal + deltaMinutes) % 720;

    const candidates = [
      answer,
      (answer + 15) % 720,
      (answer + 705) % 720,
      (answer + 30) % 720,
      (answer + 60) % 720,
    ];
    const optionLabels: Record<number, string> = {};
    const optionsSet = new Set<number>();
    for (const c of candidates) {
      if (!optionsSet.has(c) && optionsSet.size < 4) {
        optionsSet.add(c);
        optionLabels[c] = formatTimeHHMM(c);
      }
    }

    return {
      id,
      text: deltaMinutes > 0 ? `${deltaMinutes} Menit Kemudian = ?` : `Pukul Berapa Sekarang?`,
      num1: hour,
      operator: '+',
      num2: minute,
      answer,
      options: shuffleArray(Array.from(optionsSet)),
      optionLabels,
      adaptiveTier,
      storyContext:
        deltaMinutes > 0
          ? `Kegiatan "${activityLabel}" dimulai pada waktu yang tampak di jam dinding (${formatTimeHHMM(baseTotal)}) dan berlangsung selama ${deltaMinutes} menit. Pukul berapa kegiatan selesai?`
          : `Perhatikan posisi jarum pendek (jam) dan jarum panjang (menit) pada jam dinding. Pukul berapakah itu?`,
      hint: `Setiap langkah angka pada jam dinding bernilai 5 menit. Angka ${minute / 5} berarti lewat ${minute} menit.${deltaMinutes > 0 ? ` Lalu tambahkan ${deltaMinutes} menit.` : ''}`,
      explanation:
        deltaMinutes > 0
          ? `Waktu awal adalah ${formatTimeHHMM(baseTotal)}. Ditambah ${deltaMinutes} menit menjadi ${formatTimeHHMM(answer)}.`
          : `Jarum pendek di jam ${hour} dan jarum panjang di menit ke-${minute}, yaitu ${formatTimeHHMM(answer)}.`,
      contextualVisual: {
        kind: 'clock',
        hour,
        minute,
        deltaMinutes: deltaMinutes || undefined,
        activityLabel,
      },
    };
  }

  // Kelas 5-6 SD: Elapsed duration (+45 to +135 minutes)
  const hour = randomInt(6, 10);
  const minute = [10, 15, 20, 25, 35, 40, 45, 50][randomInt(0, 7)];
  const deltaMinutes = adaptiveTier === 3 ? randomInt(7, 15) * 10 : randomInt(4, 9) * 15;
  const baseTotal = hour * 60 + minute;
  const answer = (baseTotal + deltaMinutes) % 720;

  const candidates = [
    answer,
    (answer + 15) % 720,
    (answer + 30) % 720,
    (answer + 705) % 720,
    (answer + 45) % 720,
  ];
  const optionLabels: Record<number, string> = {};
  const optionsSet = new Set<number>();
  for (const c of candidates) {
    if (!optionsSet.has(c) && optionsSet.size < 4) {
      optionsSet.add(c);
      optionLabels[c] = formatTimeHHMM(c);
    }
  }

  const hoursPart = Math.floor(deltaMinutes / 60);
  const minsPart = deltaMinutes % 60;
  const durationText =
    hoursPart > 0
      ? `${hoursPart} jam${minsPart > 0 ? ` ${minsPart} menit` : ''}`
      : `${deltaMinutes} menit`;

  return {
    id,
    text: `+ ${durationText} = ?`,
    num1: hour,
    operator: '+',
    num2: deltaMinutes,
    answer,
    options: shuffleArray(Array.from(optionsSet)),
    optionLabels,
    adaptiveTier,
    storyContext: `Kereta petualangan berangkat pada waktu seperti di jam dinding (${formatTimeHHMM(baseTotal)}). Perjalanan menuju museum sains memakan waktu ${durationText} (${deltaMinutes} menit). Pukul berapa kereta tiba?`,
    hint: `Waktu berangkat ${formatTimeHHMM(baseTotal)}. Tambahkan ${hoursPart} jam dan ${minsPart} menit. Ingat 60 menit = 1 jam.`,
    explanation: `${formatTimeHHMM(baseTotal)} ditambah ${durationText} (${deltaMinutes} menit) adalah ${formatTimeHHMM(answer)}.`,
    contextualVisual: {
      kind: 'clock',
      hour,
      minute,
      deltaMinutes,
      activityLabel,
    },
  };
}

function buildGeometryOptions(answer: number, candidates: number[]): number[] {
  const set = new Set<number>([answer]);
  for (const c of shuffleArray(candidates)) {
    if (c > 0 && Number.isInteger(c) && !set.has(c) && set.size < 4) {
      set.add(c);
    }
  }
  let offset = 2;
  while (set.size < 4) {
    if (answer + offset > 0) set.add(answer + offset);
    if (set.size < 4 && answer - offset > 0) set.add(answer - offset);
    offset += 2;
  }
  return shuffleArray(Array.from(set));
}

function makeLabeledOptions(
  answer: number,
  candidates: number[],
  unitSuffix: string
): { options: number[]; optionLabels: Record<number, string> } {
  const options = buildGeometryOptions(answer, candidates);
  const optionLabels: Record<number, string> = {};
  options.forEach((o) => {
    optionLabels[o] = `${o} ${unitSuffix}`;
  });
  return { options, optionLabels };
}

function generateGeometryQuestion(
  difficulty: DifficultyLevel,
  id: string,
  adaptiveTier: AdaptiveTier
): Question {
  // -------------------------------------------------------------
  // KELAS 1 - 2 SD: Mengenal Nama Bangun, Jumlah Sisi & Titik Sudut, Petak Satuan, Keliling Sederhana
  // -------------------------------------------------------------
  if (difficulty === 'kelas1_2') {
    const modeRoll =
      adaptiveTier === 1
        ? Math.random() > 0.45
          ? 0
          : 1
        : adaptiveTier === 2
        ? randomInt(0, 2)
        : randomInt(1, 3);

    // Mode 0: Tebak Nama Bangun Datar (tanpa membocorkan nama bangunnya)
    if (modeRoll === 0) {
      const catalog: { id: number; shape: GeometryShape; name: string; clue: string; objectHint: string }[] = [
        { id: 1, shape: 'triangle', name: 'Segitiga', clue: 'Memiliki 3 sisi lurus dan 3 titik sudut.', objectHint: 'potongan semangka atau penggaris' },
        { id: 2, shape: 'square', name: 'Persegi', clue: 'Memiliki 4 sisi yang sama panjang.', objectHint: 'ubin lantai atau papan catur' },
        { id: 3, shape: 'rectangle', name: 'Persegi Panjang', clue: 'Memiliki 4 sisi dengan 2 sisi panjang dan 2 sisi pendek.', objectHint: 'papan tulis atau buku tulis' },
        { id: 4, shape: 'pentagon', name: 'Segi Lima', clue: 'Memiliki 5 sisi lurus dan 5 titik sudut.', objectHint: 'lencana bintang atau rumah kecil' },
        { id: 5, shape: 'hexagon', name: 'Segi Enam', clue: 'Memiliki 6 sisi lurus dan 6 titik sudut.', objectHint: 'sarang lebah madu' },
        { id: 6, shape: 'trapezoid', name: 'Trapesium', clue: 'Memiliki 4 sisi dengan sepasang sisi sejajar yang berbeda panjang.', objectHint: 'atap rumah' },
      ];
      const maxIdx = adaptiveTier === 1 ? 3 : catalog.length - 1;
      const pick = catalog[randomInt(0, maxIdx)];
      const distractors = shuffleArray(catalog.filter((c) => c.id !== pick.id)).slice(0, 3);
      const chosen = shuffleArray([pick, ...distractors]);
      const optionLabels: Record<number, string> = {};
      chosen.forEach((c) => {
        optionLabels[c.id] = c.name;
      });

      return {
        id,
        text: 'Apa nama bangun datar pada gambar?',
        num1: pick.id,
        operator: '+',
        num2: 0,
        answer: pick.id,
        options: chosen.map((c) => c.id),
        optionLabels,
        adaptiveTier,
        storyContext: `Amati bentuk bangun datar berwarna di bawah ini (mirip bentuk ${pick.objectHint}). Apa nama bangun datar tersebut?`,
        hint: pick.clue,
        explanation: `Bangun pada gambar adalah ${pick.name}. ${pick.clue}`,
        contextualVisual: {
          kind: 'geometry',
          shape: pick.shape,
          metric: 'identify',
          width: pick.shape === 'rectangle' ? 6 : 4,
          height: pick.shape === 'rectangle' ? 3 : 4,
          shapeName: pick.name,
          hideShapeName: true,
        },
      };
    }

    // Mode 1: Hitung Jumlah Sisi atau Titik Sudut (tanpa membocorkan nama bangunnya)
    if (modeRoll === 1) {
      const shapesPool: { shape: GeometryShape; name: string; count: number }[] = [
        { shape: 'triangle', name: 'Segitiga', count: 3 },
        { shape: 'square', name: 'Persegi', count: 4 },
        { shape: 'rectangle', name: 'Persegi Panjang', count: 4 },
        { shape: 'pentagon', name: 'Segi Lima', count: 5 },
        { shape: 'hexagon', name: 'Segi Enam', count: 6 },
      ];
      const pick = shapesPool[randomInt(0, adaptiveTier === 1 ? 2 : shapesPool.length - 1)];
      const askCorners = Math.random() > 0.5;
      const answer = pick.count;
      const unitWord = askCorners ? 'titik sudut' : 'sisi';
      const { options, optionLabels } = makeLabeledOptions(answer, [3, 4, 5, 6, 8], unitWord);

      return {
        id,
        text: askCorners
          ? 'Ada berapa titik sudut bangun ini?'
          : 'Ada berapa jumlah sisi bangun ini?',
        num1: answer,
        operator: '+',
        num2: 0,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: askCorners
          ? 'Titik sudut adalah pojok pertemuan dua garis. Coba hitung semua titik pojok merah pada bangun di bawah ini!'
          : 'Sisi adalah garis lurus pembentuk tepi bangun. Coba hitung seluruh garis warna di tepi bangun di bawah ini!',
        hint: askCorners
          ? 'Hitung pelan-pelan setiap lingkaran merah di ujung sudut bangun.'
          : 'Hitung setiap garis tepi berwarna berbeda secara berurutan mengelilingi bangun.',
        explanation: `Bangun pada gambar adalah ${pick.name}, yang memiliki tepat ${answer} ${unitWord}.`,
        contextualVisual: {
          kind: 'geometry',
          shape: pick.shape,
          metric: askCorners ? 'corners' : 'sides',
          width: pick.shape === 'rectangle' ? 6 : 4,
          height: pick.shape === 'rectangle' ? 3 : 4,
          shapeName: pick.name,
          hideShapeName: true,
        },
      };
    }

    // Mode 2: Hitung Banyak Kotak / Petak Satuan (Visual Mosaic Grid)
    if (modeRoll === 2) {
      const w = randomInt(2, 4);
      const h = randomInt(2, 3);
      const isSquare = w === h;
      const answer = w * h;
      const { options, optionLabels } = makeLabeledOptions(
        answer,
        [answer + 1, answer + 2, Math.max(2, answer - 1), w + h, answer + 3],
        'petak'
      );
      const shapeName = isSquare ? 'Persegi' : 'Persegi Panjang';

      return {
        id,
        text: 'Ada berapa seluruh petak warna di dalam bangun?',
        num1: w,
        operator: '×',
        num2: h,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Bubu menyusun lantai mainan berbentuk ${shapeName} dari petak-petak persegi kecil. Hitung berapa jumlah seluruh petak satuan warna di dalamnya!`,
        hint: `Ada ${h} baris, dan tiap baris berisi ${w} petak. Kamu boleh menghitung kotaknya satu per satu.`,
        explanation: `Terdapat ${h} baris × ${w} kolom = ${answer} petak satuan.`,
        contextualVisual: {
          kind: 'geometry',
          shape: isSquare ? 'square' : 'rectangle',
          metric: 'area',
          width: w,
          height: h,
          unit: 'petak',
          showUnitGrid: true,
          shapeName,
        },
      };
    }

    // Mode 3 (Tier 3 Kelas 1-2): Keliling Sederhana
    const isTriangle = Math.random() > 0.5;
    if (isTriangle) {
      const s = randomInt(3, 7);
      const answer = s * 3;
      const { options, optionLabels } = makeLabeledOptions(
        answer,
        [s * 2, s * 4, answer + 2, Math.max(3, answer - 3)],
        'cm'
      );
      return {
        id,
        text: `Berapa keliling segitiga dengan sisi ${s} cm ini?`,
        num1: s,
        operator: '+',
        num2: s,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Robi ingin menempel pita mengelilingi tepi segitiga sama sisi. Panjang setiap sisinya adalah ${s} cm. Berapa panjang seluruh pita (kelilingnya)?`,
        hint: `Keliling berarti menjumlahkan semua sisi tepi: ${s} + ${s} + ${s}.`,
        explanation: `Keliling segitiga = ${s} cm + ${s} cm + ${s} cm = ${answer} cm.`,
        contextualVisual: {
          kind: 'geometry',
          shape: 'triangle',
          metric: 'perimeter',
          width: s,
          sides: [s, s, s],
          unit: 'cm',
          shapeName: 'Segitiga Sama Sisi',
        },
      };
    }

    const s = randomInt(2, 6);
    const answer = s * 4;
    const { options, optionLabels } = makeLabeledOptions(
      answer,
      [s * 2, s * 3, answer + 4, Math.max(4, answer - 2)],
      'cm'
    );
    return {
      id,
      text: `Berapa keliling persegi dengan sisi ${s} cm ini?`,
      num1: s,
      operator: '×',
      num2: 4,
      answer,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: `Bingkai foto Kiko berbentuk Persegi dengan panjang setiap sisinya ${s} cm. Berapa keliling seluruh tepi bingkai foto tersebut?`,
      hint: `Persegi memiliki 4 sisi yang sama panjang. Jumlahkan: ${s} + ${s} + ${s} + ${s} (atau 4 × ${s}).`,
      explanation: `Keliling persegi = ${s} + ${s} + ${s} + ${s} = ${answer} cm.`,
      contextualVisual: {
        kind: 'geometry',
        shape: 'square',
        metric: 'perimeter',
        width: s,
        height: s,
        unit: 'cm',
        shapeName: 'Persegi',
      },
    };
  }

  // -------------------------------------------------------------
  // KELAS 3 - 4 SD: Keliling & Luas Persegi, Persegi Panjang, dan Keliling Segitiga
  // -------------------------------------------------------------
  if (difficulty === 'kelas3_4') {
    const mode =
      adaptiveTier === 1
        ? randomInt(0, 1)
        : adaptiveTier === 2
        ? randomInt(1, 3)
        : randomInt(2, 4);

    if (mode === 0) {
      const s = randomInt(4, 10);
      const answer = 4 * s;
      const { options, optionLabels } = makeLabeledOptions(
        answer,
        [s * s, 2 * s, answer + 4, Math.max(4, answer - 4)],
        'cm'
      );
      return {
        id,
        text: `Berapa keliling persegi dengan sisi ${s} cm?`,
        num1: 4,
        operator: '×',
        num2: s,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Sebuah taman bunga berbentuk Persegi pada maket memiliki panjang sisi ${s} cm. Hitunglah keliling seluruh tepi taman tersebut!`,
        hint: `Semua 4 sisi persegi sama panjang. Rumus keliling persegi = 4 × sisi = 4 × ${s}.`,
        explanation: `Keliling persegi = 4 × ${s} cm = ${answer} cm.`,
        contextualVisual: {
          kind: 'geometry',
          shape: 'square',
          metric: 'perimeter',
          width: s,
          height: s,
          unit: 'cm',
          shapeName: 'Persegi',
        },
      };
    }

    if (mode === 1) {
      const w = adaptiveTier === 1 ? randomInt(3, 6) : randomInt(5, 11);
      let h = adaptiveTier === 1 ? randomInt(2, 5) : randomInt(3, 8);
      if (h === w) h = Math.max(2, h - 1);
      const p = Math.max(w, h);
      const l = Math.min(w, h);
      const answer = p * l;
      const { options, optionLabels } = makeLabeledOptions(
        answer,
        [2 * (p + l), p + l, answer + p, Math.max(4, answer - l)],
        'cm²'
      );
      return {
        id,
        text: `Berapa luas persegi panjang (${p} cm × ${l} cm)?`,
        num1: p,
        operator: '×',
        num2: l,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Kertas origami berbentuk Persegi Panjang memiliki panjang ${p} cm dan lebar ${l} cm. Berapa luas daerah di dalam kertas origami tersebut?`,
        hint: `Rumus luas persegi panjang = panjang × lebar = ${p} × ${l}.`,
        explanation: `Luas persegi panjang = ${p} cm × ${l} cm = ${answer} cm².`,
        contextualVisual: {
          kind: 'geometry',
          shape: 'rectangle',
          metric: 'area',
          width: p,
          height: l,
          unit: 'cm',
          showUnitGrid: p <= 6 && l <= 5,
          shapeName: 'Persegi Panjang',
        },
      };
    }

    if (mode === 2) {
      const p = adaptiveTier === 3 ? randomInt(10, 16) : randomInt(6, 12);
      const l = adaptiveTier === 3 ? randomInt(5, 9) : randomInt(3, Math.min(8, p - 2));
      const answer = 2 * (p + l);
      const { options, optionLabels } = makeLabeledOptions(
        answer,
        [p + l, p * l, answer + 4, Math.max(6, answer - 2)],
        'cm'
      );
      return {
        id,
        text: `Berapa keliling persegi panjang (p = ${p} cm, l = ${l} cm)?`,
        num1: p,
        operator: '+',
        num2: l,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Papan mading kelas berbentuk Persegi Panjang berukuran panjang ${p} cm dan lebar ${l} cm akan dihias pita di keempat tepinya. Berapa keliling papan tersebut?`,
        hint: `Jumlahkan keempat sisinya: ${p} + ${l} + ${p} + ${l}, atau gunakan rumus 2 × (${p} + ${l}).`,
        explanation: `Keliling persegi panjang = 2 × (${p} + ${l}) = 2 × ${p + l} = ${answer} cm.`,
        contextualVisual: {
          kind: 'geometry',
          shape: 'rectangle',
          metric: 'perimeter',
          width: p,
          height: l,
          unit: 'cm',
          shapeName: 'Persegi Panjang',
        },
      };
    }

    if (mode === 3) {
      const s = adaptiveTier === 3 ? randomInt(8, 12) : randomInt(4, 9);
      const answer = s * s;
      const { options, optionLabels } = makeLabeledOptions(
        answer,
        [4 * s, answer + s, Math.max(4, answer - s), answer + 4],
        'cm²'
      );
      return {
        id,
        text: `Berapa luas persegi dengan sisi ${s} cm?`,
        num1: s,
        operator: '×',
        num2: s,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Sehelai sapu tangan berbentuk Persegi memiliki panjang sisi ${s} cm. Hitunglah luas seluruh permukaan sapu tangan tersebut!`,
        hint: `Rumus luas persegi = sisi × sisi = ${s} × ${s}.`,
        explanation: `Luas persegi = ${s} cm × ${s} cm = ${answer} cm².`,
        contextualVisual: {
          kind: 'geometry',
          shape: 'square',
          metric: 'area',
          width: s,
          height: s,
          unit: 'cm',
          showUnitGrid: s <= 5,
          shapeName: 'Persegi',
        },
      };
    }

    // mode 4: Keliling segitiga
    const a = randomInt(6, 12);
    const b = randomInt(6, 12);
    const minC = Math.max(4, Math.abs(a - b) + 2);
    const maxC = Math.min(15, a + b - 2);
    const c = randomInt(minC, maxC);
    const answer = a + b + c;
    const { options, optionLabels } = makeLabeledOptions(
      answer,
      [answer + 3, Math.max(6, answer - 3), a + b, answer + 5],
      'cm'
    );
    return {
      id,
      text: `Berapa keliling segitiga (${a} cm, ${b} cm, dan ${c} cm)?`,
      num1: a,
      operator: '+',
      num2: b + c,
      answer,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: `Layar perahu mainan berbentuk Segitiga memiliki panjang sisi ${a} cm, ${b} cm, dan ${c} cm. Berapa keliling layar segitiga tersebut?`,
      hint: `Keliling segitiga diperoleh dengan menjumlahkan ketiga sisinya: ${a} + ${b} + ${c}.`,
      explanation: `Keliling segitiga = ${a} cm + ${b} cm + ${c} cm = ${answer} cm.`,
      contextualVisual: {
        kind: 'geometry',
        shape: 'triangle',
        metric: 'perimeter',
        width: c,
        sides: [a, b, c],
        unit: 'cm',
        shapeName: 'Segitiga',
      },
    };
  }

  // -------------------------------------------------------------
  // KELAS 5 - 6 SD: Luas Segitiga, Jajar Genjang, dan Trapesium
  // -------------------------------------------------------------
  const mode =
    adaptiveTier === 1
      ? randomInt(0, 1)
      : adaptiveTier === 2
      ? randomInt(0, 2)
      : randomInt(1, 2);

  if (mode === 0) {
    const base = randomInt(adaptiveTier === 1 ? 3 : 4, adaptiveTier === 1 ? 7 : 10) * 2;
    const height = randomInt(adaptiveTier === 1 ? 4 : 5, adaptiveTier === 1 ? 10 : 14);
    const answer = (base * height) / 2;
    const { options, optionLabels } = makeLabeledOptions(
      answer,
      [base * height, answer + base, Math.max(6, answer - height), answer + 6],
      'cm²'
    );
    return {
      id,
      text: `Berapa luas segitiga (alas ${base} cm, tinggi ${height} cm)?`,
      num1: base,
      operator: '×',
      num2: height,
      answer,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: `Pintu tenda perkemahan berbentuk Segitiga memiliki alas ${base} cm dan tinggi tegak lurus ${height} cm. Hitunglah luas kain pintu tenda tersebut!`,
      hint: `Rumus luas segitiga = (alas × tinggi) ÷ 2 = (${base} × ${height}) ÷ 2.`,
      explanation: `Luas segitiga = (${base} × ${height}) ÷ 2 = ${base * height} ÷ 2 = ${answer} cm².`,
      contextualVisual: {
        kind: 'geometry',
        shape: 'triangle',
        metric: 'area',
        width: base,
        height,
        unit: 'cm',
        shapeName: 'Segitiga',
      },
    };
  }

  if (mode === 1) {
    const base = randomInt(adaptiveTier === 3 ? 10 : 6, adaptiveTier === 3 ? 20 : 14);
    const height = randomInt(adaptiveTier === 3 ? 7 : 4, adaptiveTier === 3 ? 14 : 10);
    const answer = base * height;
    const { options, optionLabels } = makeLabeledOptions(
      answer,
      [Math.round(answer / 2), 2 * (base + height), answer + base, Math.max(8, answer - height)],
      'cm²'
    );
    return {
      id,
      text: `Berapa luas jajar genjang (alas ${base} cm, tinggi ${height} cm)?`,
      num1: base,
      operator: '×',
      num2: height,
      answer,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: `Sebuah petak kebun berbentuk Jajar Genjang pada denah memiliki panjang alas ${base} cm dan tinggi tegak lurus ${height} cm. Berapa luas petak kebun tersebut?`,
      hint: `Rumus luas jajar genjang = alas × tinggi = ${base} × ${height}.`,
      explanation: `Luas jajar genjang = ${base} cm × ${height} cm = ${answer} cm².`,
      contextualVisual: {
        kind: 'geometry',
        shape: 'parallelogram',
        metric: 'area',
        width: base,
        height,
        unit: 'cm',
        shapeName: 'Jajar Genjang',
      },
    };
  }

  // mode 2: Luas Trapesium
  const topBase = randomInt(adaptiveTier === 3 ? 6 : 4, adaptiveTier === 3 ? 12 : 9);
  const bottomBase = topBase + randomInt(2, 5) * 2;
  const height = randomInt(adaptiveTier === 3 ? 6 : 4, adaptiveTier === 3 ? 12 : 9);
  const sumBases = topBase + bottomBase;
  const answer = (sumBases * height) / 2;
  const { options, optionLabels } = makeLabeledOptions(
    answer,
    [sumBases * height, bottomBase * height, answer + height, Math.max(10, answer - height)],
    'cm²'
  );
  return {
    id,
    text: `Berapa luas trapesium (atas ${topBase} cm, bawah ${bottomBase} cm, tinggi ${height} cm)?`,
    num1: sumBases,
    operator: '×',
    num2: height,
    answer,
    options,
    optionLabels,
    adaptiveTier,
    storyContext: `Atap rumah boneka berbentuk Trapesium memiliki sisi atas ${topBase} cm, sisi bawah ${bottomBase} cm, dan tinggi ${height} cm. Berapa luas atap tersebut?`,
    hint: `Rumus luas trapesium = ((sisi atas + sisi bawah) × tinggi) ÷ 2 = ((${topBase} + ${bottomBase}) × ${height}) ÷ 2.`,
    explanation: `Jumlah sisi sejajar = ${topBase} + ${bottomBase} = ${sumBases} cm. Luas = (${sumBases} × ${height}) ÷ 2 = ${answer} cm².`,
    contextualVisual: {
      kind: 'geometry',
      shape: 'trapezoid',
      metric: 'area',
      width: bottomBase,
      topBase,
      height,
      unit: 'cm',
      shapeName: 'Trapesium',
    },
  };
}

function generateMeasurementQuestion(
  difficulty: DifficultyLevel,
  id: string,
  adaptiveTier: AdaptiveTier
): Question {
  const formatUnitValue = (n: number, unit: string) => `${n.toLocaleString('id-ID')} ${unit}`;

  const makeUnitOptions = (answer: number, candidates: number[], unit: string) => {
    const options = buildGeometryOptions(answer, candidates);
    const optionLabels: Record<number, string> = {};
    options.forEach((o) => {
      optionLabels[o] = formatUnitValue(o, unit);
    });
    return { options, optionLabels };
  };

  // -------------------------------------------------------------
  // KELAS 1 - 2 SD: Membaca Penggaris (cm) & Timbangan (kg)
  // -------------------------------------------------------------
  if (difficulty === 'kelas1_2') {
    const useScale = adaptiveTier >= 2 && Math.random() > 0.5;
    if (!useScale) {
      const items = ['Pensil Warna', 'Krayon Biru', 'Penghapus Karet', 'Pita Kado', 'Sisir Rambut'];
      const objectName = items[randomInt(0, items.length - 1)];
      const lengthCm = randomInt(3, adaptiveTier === 1 ? 10 : 14);
      const { options, optionLabels } = makeUnitOptions(
        lengthCm,
        [lengthCm + 1, lengthCm + 2, Math.max(2, lengthCm - 1), Math.max(2, lengthCm - 2)],
        'cm'
      );

      return {
        id,
        text: `Berapa panjang ${objectName} pada penggaris ini?`,
        num1: lengthCm,
        operator: '+',
        num2: 0,
        answer: lengthCm,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Kiko meletakkan ${objectName} tepat mulai dari angka 0 di penggaris. Amati ujung kanannya menunjuk angka berapa!`,
        hint: `Lihat angka pada penggaris tepat di bawah ujung kanan ${objectName}.`,
        explanation: `Ujung ${objectName} dimulai dari 0 cm dan berakhir di angka ${lengthCm} cm, jadi panjangnya ${lengthCm} cm.`,
        contextualVisual: {
          kind: 'measurement',
          tool: 'ruler',
          mode: 'read',
          objectName,
          value: lengthCm,
          unit: 'cm',
          targetUnit: 'cm',
          maxScale: 15,
        },
      };
    }

    const fruits = ['Semangka Segar', 'Jeruk Manis', 'Apel Merah', 'Beras Kantong', 'Mangga Harum'];
    const objectName = fruits[randomInt(0, fruits.length - 1)];
    const weightKg = randomInt(1, adaptiveTier === 3 ? 9 : 6);
    const { options, optionLabels } = makeUnitOptions(
      weightKg,
      [weightKg + 1, weightKg + 2, Math.max(1, weightKg - 1), weightKg + 3],
      'kg'
    );

    return {
      id,
      text: `Berapa berat ${objectName} pada timbangan ini?`,
      num1: weightKg,
      operator: '+',
      num2: 0,
      answer: weightKg,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: `Ibu menimbang ${objectName} di timbangan dapur. Lihat jarum merah timbangan menunjuk ke angka berapa!`,
      hint: `Amati angka yang ditunjuk langsung oleh jarum merah pada timbangan.`,
      explanation: `Jarum timbangan menunjuk tepat ke angka ${weightKg}, sehingga berat ${objectName} adalah ${weightKg} kg.`,
      contextualVisual: {
        kind: 'measurement',
        tool: 'scale',
        mode: 'read',
        objectName,
        value: weightKg,
        unit: 'kg',
        targetUnit: 'kg',
        maxScale: 10,
      },
    };
  }

  // -------------------------------------------------------------
  // KELAS 3 - 4 SD: Konversi Satuan Panjang (m <-> cm) & Berat (kg <-> g)
  // -------------------------------------------------------------
  if (difficulty === 'kelas3_4') {
    const mode = randomInt(0, 3);
    if (mode === 0) {
      // m -> cm
      const m = randomInt(2, adaptiveTier === 3 ? 12 : 8);
      const answer = m * 100;
      const { options, optionLabels } = makeUnitOptions(
        answer,
        [m * 10, m * 1000, (m + 1) * 100, Math.max(100, (m - 1) * 100)],
        'cm'
      );
      return {
        id,
        text: `${m} m = ... cm`,
        num1: m,
        operator: '×',
        num2: 100,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Panjang tali pramuka milik Robi adalah ${m} meter (m). Berapa panjang tali tersebut dalam sentimeter (cm)?`,
        hint: `Ingat: 1 meter (m) = 100 sentimeter (cm). Kalikan ${m} × 100.`,
        explanation: `Karena 1 m = 100 cm, maka ${m} m = ${m} × 100 = ${formatUnitValue(answer, 'cm')}.`,
        contextualVisual: {
          kind: 'measurement',
          tool: 'ruler',
          mode: 'convert',
          objectName: 'Tali Pramuka',
          value: m,
          unit: 'm',
          targetUnit: 'cm',
        },
      };
    }

    if (mode === 1) {
      // cm -> m
      const m = randomInt(2, adaptiveTier === 3 ? 12 : 9);
      const cm = m * 100;
      const { options, optionLabels } = makeUnitOptions(
        m,
        [m + 1, m + 2, Math.max(1, m - 1), m * 10],
        'm'
      );
      return {
        id,
        text: `${cm.toLocaleString('id-ID')} cm = ... m`,
        num1: cm,
        operator: '÷',
        num2: 100,
        answer: m,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Panjang pita hias kelas adalah ${cm.toLocaleString('id-ID')} cm. Berapa meter (m) panjang pita tersebut?`,
        hint: `Ingat: 100 cm = 1 m. Bagi ${cm} dengan 100 (coret dua angka 0).`,
        explanation: `${cm.toLocaleString('id-ID')} cm ÷ 100 = ${m} m.`,
        contextualVisual: {
          kind: 'measurement',
          tool: 'ruler',
          mode: 'convert',
          objectName: 'Pita Hias',
          value: cm,
          unit: 'cm',
          targetUnit: 'm',
        },
      };
    }

    if (mode === 2) {
      // kg -> g
      const kg = randomInt(2, adaptiveTier === 3 ? 9 : 6);
      const answer = kg * 1000;
      const { options, optionLabels } = makeUnitOptions(
        answer,
        [kg * 100, (kg + 1) * 1000, Math.max(1000, (kg - 1) * 1000), kg * 500],
        'g'
      );
      return {
        id,
        text: `${kg} kg = ... g`,
        num1: kg,
        operator: '×',
        num2: 1000,
        answer,
        options,
        optionLabels,
        adaptiveTier,
        storyContext: `Bubu membeli ${kg} kilogram (kg) tepung terigu untuk membuat kue. Berapa gram (g) berat tepung tersebut?`,
        hint: `Ingat: 1 kg = 1.000 gram (g). Kalikan ${kg} × 1.000.`,
        explanation: `1 kg = 1.000 g, sehingga ${kg} kg = ${kg} × 1.000 = ${formatUnitValue(answer, 'g')}.`,
        contextualVisual: {
          kind: 'measurement',
          tool: 'scale',
          mode: 'convert',
          objectName: 'Tepung Kue',
          value: kg,
          unit: 'kg',
          targetUnit: 'g',
          maxScale: 10,
        },
      };
    }

    // g -> kg
    const kg = randomInt(2, adaptiveTier === 3 ? 9 : 7);
    const grams = kg * 1000;
    const { options, optionLabels } = makeUnitOptions(
      kg,
      [kg + 1, kg + 2, Math.max(1, kg - 1), kg * 10],
      'kg'
    );
    return {
      id,
      text: `${grams.toLocaleString('id-ID')} g = ... kg`,
      num1: grams,
      operator: '÷',
      num2: 1000,
      answer: kg,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: `Berat satu keranjang jeruk adalah ${grams.toLocaleString('id-ID')} gram. Berapa kilogram (kg) berat keranjang jeruk itu?`,
      hint: `Ingat: 1.000 g = 1 kg. Bagi ${grams.toLocaleString('id-ID')} dengan 1.000.`,
      explanation: `${grams.toLocaleString('id-ID')} g ÷ 1.000 = ${kg} kg.`,
      contextualVisual: {
        kind: 'measurement',
        tool: 'scale',
        mode: 'convert',
        objectName: 'Keranjang Jeruk',
        value: grams,
        unit: 'g',
        targetUnit: 'kg',
        maxScale: 10,
      },
    };
  }

  // -------------------------------------------------------------
  // KELAS 5 - 6 SD: Operasi Penjumlahan & Pengurangan Beda Satuan
  // -------------------------------------------------------------
  const mode = randomInt(0, 2);
  if (mode === 0) {
    // m + cm -> cm
    const m = randomInt(2, adaptiveTier === 3 ? 8 : 5);
    const extraCm = randomInt(1, 9) * 10 + (adaptiveTier === 3 ? 5 : 0);
    const answer = m * 100 + extraCm;
    const { options, optionLabels } = makeUnitOptions(
      answer,
      [answer + 100, Math.max(50, answer - 100), m * 10 + extraCm, answer + 50],
      'cm'
    );
    return {
      id,
      text: `${m} m + ${extraCm} cm = ... cm`,
      num1: m * 100,
      operator: '+',
      num2: extraCm,
      answer,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: `Panjang bambu pertama ${m} m dan bambu kedua ${extraCm} cm. Jika disambung, berapa panjang seluruhnya dalam cm?`,
      hint: `Ubah dulu ${m} m menjadi ${m * 100} cm, lalu tambahkan dengan ${extraCm} cm.`,
      explanation: `${m} m = ${m * 100} cm. Maka ${m * 100} cm + ${extraCm} cm = ${formatUnitValue(answer, 'cm')}.`,
      contextualVisual: {
        kind: 'measurement',
        tool: 'ruler',
        mode: 'combine',
        objectName: 'Sambungan Bambu',
        value: m,
        unit: 'm',
        secondaryValue: extraCm,
        secondaryUnit: 'cm',
        combineOperator: '+',
        targetUnit: 'cm',
      },
    };
  }

  if (mode === 1) {
    // kg + g -> g (or kg - g -> g at tier 3)
    const isSub = adaptiveTier === 3 && Math.random() > 0.5;
    const kg = randomInt(2, 6);
    const extraG = randomInt(1, 8) * 100;
    const answer = isSub ? kg * 1000 - extraG : kg * 1000 + extraG;
    const { options, optionLabels } = makeUnitOptions(
      answer,
      [answer + 200, Math.max(100, answer - 200), answer + 500, isSub ? kg * 1000 + extraG : kg * 1000 - extraG],
      'g'
    );
    return {
      id,
      text: `${kg} kg ${isSub ? '−' : '+'} ${extraG} g = ... g`,
      num1: kg * 1000,
      operator: isSub ? '-' : '+',
      num2: extraG,
      answer,
      options,
      optionLabels,
      adaptiveTier,
      storyContext: isSub
        ? `Ibu memiliki ${kg} kg gula pasir lalu dipakai ${extraG} g untuk membuat puding. Berapa gram sisa gula pasir Ibu?`
        : `Sebuah paket berisi ${kg} kg buku dan ${extraG} g alat tulis. Berapa gram berat total paket tersebut?`,
      hint: `Ubah ${kg} kg menjadi ${(kg * 1000).toLocaleString('id-ID')} g terlebih dahulu, lalu ${isSub ? 'kurangi' : 'tambahkan'} ${extraG} g.`,
      explanation: `${kg} kg = ${(kg * 1000).toLocaleString('id-ID')} g. Jadi ${(kg * 1000).toLocaleString('id-ID')} ${isSub ? '−' : '+'} ${extraG} = ${formatUnitValue(answer, 'g')}.`,
      contextualVisual: {
        kind: 'measurement',
        tool: 'scale',
        mode: 'combine',
        objectName: isSub ? 'Sisa Gula Pasir' : 'Paket Sekolah',
        value: kg,
        unit: 'kg',
        secondaryValue: extraG,
        secondaryUnit: 'g',
        combineOperator: isSub ? '-' : '+',
        targetUnit: 'g',
        maxScale: 10,
      },
    };
  }

  // km + m -> m
  const km = randomInt(1, adaptiveTier === 3 ? 5 : 3);
  const extraM = randomInt(1, 9) * 100;
  const answer = km * 1000 + extraM;
  const { options, optionLabels } = makeUnitOptions(
    answer,
    [answer + 500, Math.max(100, answer - 500), km * 100 + extraM, answer + 1000],
    'm'
  );
  return {
    id,
    text: `${km} km + ${extraM} m = ... m`,
    num1: km * 1000,
    operator: '+',
    num2: extraM,
    answer,
    options,
    optionLabels,
    adaptiveTier,
    storyContext: `Jarak rumah Kiko ke sekolah adalah ${km} km lebih ${extraM} m. Berapa meter jarak seluruhnya?`,
    hint: `Ingat: 1 km = 1.000 m. Ubah ${km} km menjadi ${(km * 1000).toLocaleString('id-ID')} m, lalu tambah ${extraM} m.`,
    explanation: `${km} km = ${(km * 1000).toLocaleString('id-ID')} m. Total jarak = ${(km * 1000).toLocaleString('id-ID')} + ${extraM} = ${formatUnitValue(answer, 'm')}.`,
    contextualVisual: {
      kind: 'measurement',
      tool: 'ruler',
      mode: 'combine',
      objectName: 'Jarak ke Sekolah',
      value: km,
      unit: 'km',
      secondaryValue: extraM,
      secondaryUnit: 'm',
      combineOperator: '+',
      targetUnit: 'm',
    },
  };
}

export function generateAdaptiveQuestion(
  difficulty: DifficultyLevel,
  operation: MathOperation,
  index: number = 0,
  adaptiveTier: AdaptiveTier = 2
): Question {
  const id = `q_${Date.now()}_${index}_${Math.random().toString(36).substring(2, 6)}`;
  const phase = resolvePhase(difficulty);

  const subGenerators: KurikulumSubGenerators = {
    rupiah: generateRupiahQuestion,
    fraction: generateFractionQuestion,
    clock: generateClockQuestion,
    geometry: generateGeometryQuestion,
    measurement: generateMeasurementQuestion,
    arithmetic: (p, opName, qId, tier) => generateArithmeticQuestion(p, opName, qId, tier),
  };

  // Handle 5 Elemen Utama Kurikulum Merdeka (Kelas 1 - 6)
  if (
    operation === 'bilangan' ||
    operation === 'aljabar' ||
    operation === 'pengukuran' ||
    operation === 'geometri' ||
    operation === 'data_peluang'
  ) {
    return generateKurikulumQuestion(difficulty, operation, id, adaptiveTier, subGenerators);
  }

  // For specific grades kelas1..kelas6 with 'campur', mix across all 5 Kurikulum Merdeka elements!
  if (
    operation === 'campur' &&
    (difficulty === 'kelas1' ||
      difficulty === 'kelas2' ||
      difficulty === 'kelas3' ||
      difficulty === 'kelas4' ||
      difficulty === 'kelas5' ||
      difficulty === 'kelas6')
  ) {
    const elements: KurikulumElement[] = [
      'bilangan',
      'aljabar',
      'pengukuran',
      'geometri',
      'data_peluang',
    ];
    const pickedElement = elements[index % elements.length];
    return generateKurikulumQuestion(difficulty, pickedElement, id, adaptiveTier, subGenerators);
  }

  // Handle dedicated contextual topics
  if (operation === 'uang') {
    return generateRupiahQuestion(phase, id, adaptiveTier);
  }
  if (operation === 'pecahan') {
    return generateFractionQuestion(phase, id, adaptiveTier);
  }
  if (operation === 'waktu') {
    return generateClockQuestion(phase, id, adaptiveTier);
  }
  if (operation === 'bangun_datar') {
    return generateGeometryQuestion(phase, id, adaptiveTier);
  }
  if (operation === 'satuan') {
    return generateMeasurementQuestion(phase, id, adaptiveTier);
  }

  return generateArithmeticQuestion(phase, operation, id, adaptiveTier);
}

function generateArithmeticQuestion(
  difficulty: 'kelas1_2' | 'kelas3_4' | 'kelas5_6',
  operation: 'campur' | 'tambah' | 'kurang' | 'kali' | 'bagi',
  id: string,
  adaptiveTier: AdaptiveTier
): Question {
  // Determine actual operator to use
  let op: '+' | '-' | '×' | '÷' = '+';
  if (operation === 'campur') {
    if (difficulty === 'kelas1_2') {
      op = Math.random() > 0.5 ? '+' : '-';
    } else {
      const ops: ('+' | '-' | '×' | '÷')[] = ['+', '-', '×', '÷'];
      op = ops[Math.floor(Math.random() * ops.length)];
    }
  } else {
    const map: Record<'tambah' | 'kurang' | 'kali' | 'bagi', '+' | '-' | '×' | '÷'> = {
      tambah: '+',
      kurang: '-',
      kali: '×',
      bagi: '÷',
    };
    op = map[operation];
  }

  let num1 = 0;
  let num2 = 0;
  let answer = 0;
  let text = '';
  let hint = '';
  let explanation = '';
  let storyContext: string | undefined = undefined;
  const visualType = VISUAL_TYPES[Math.floor(Math.random() * VISUAL_TYPES.length)];

  // -------------------------------------------------------------
  // GRADE 1 - 2 (KELAS 1 - 2): Adaptive scaling across Tier 1, 2, 3
  // -------------------------------------------------------------
  if (difficulty === 'kelas1_2') {
    const variationType =
      adaptiveTier === 1 ? 1 : adaptiveTier === 2 ? randomInt(1, 4) : randomInt(2, 4);

    if (op === '+' || op === '×') {
      op = '+';
      if (variationType === 1) {
        const maxVal = adaptiveTier === 1 ? 6 : 10;
        num1 = randomInt(2, maxVal);
        num2 = randomInt(1, maxVal);
        answer = num1 + num2;
        text = `${num1} + ${num2} = ?`;
        hint = `Coba hitung maju dari angka ${num1}, lalu tambahkan ${num2} langkah ke depan.`;
        explanation = `Jika kita punya ${num1} benda dan ditambah ${num2} benda lagi, semuanya menjadi ${answer}.`;
      } else if (variationType === 2) {
        num1 = randomInt(3, adaptiveTier === 3 ? 14 : 9);
        const missing = randomInt(2, adaptiveTier === 3 ? 12 : 9);
        answer = missing;
        const total = num1 + missing;
        num2 = missing;
        text = `${num1} + [ ? ] = ${total}`;
        hint = `Berapa angka yang harus ditambahkan ke ${num1} agar menjadi ${total}? Coba hitung selisihnya: ${total} - ${num1}.`;
        explanation = `Untuk mencapai ${total} dari ${num1}, kita butuh ${answer} langkah lagi (${total} - ${num1} = ${answer}).`;
      } else if (variationType === 3) {
        const a = randomInt(2, adaptiveTier === 3 ? 8 : 5);
        const b = randomInt(2, adaptiveTier === 3 ? 7 : 4);
        const c = randomInt(1, adaptiveTier === 3 ? 7 : 5);
        num1 = a;
        num2 = b;
        answer = a + b + c;
        text = `${a} + ${b} + ${c} = ?`;
        hint = `Hitung bertahap: pertama ${a} + ${b} = ${a + b}, lalu tambahkan ${c}.`;
        explanation = `${a} + ${b} = ${a + b}. Lalu ${a + b} + ${c} = ${answer}.`;
      } else {
        num1 = randomInt(4, adaptiveTier === 3 ? 14 : 9);
        num2 = randomInt(3, adaptiveTier === 3 ? 11 : 8);
        answer = num1 + num2;
        text = `${num1} + ${num2} = ?`;
        hint = `Kumpulkan semua benda menjadi satu lalu hitung totalnya.`;
        explanation = `${num1} ditambah ${num2} sama dengan ${answer}.`;
      }

      const stories = [
        `Kiko memetik ${num1} buah apel merah di kebun. Bubu membawakan ${num2} buah pir manis. Berapa jumlah semua buah mereka?`,
        `Robi mengumpulkan ${num1} bintang berkilau di langit malam, lalu menemukan ${num2} koin emas. Berapa koleksi Robi seluruhnya?`,
        `Ada ${num1} burung pipit bernyanyi di ranting pohon, lalu datang ${num2} burung kenari lagi. Berapa burung di pohon sekarang?`,
        `Ibu memanggang ${num1} biskuit cokelat, lalu membuat ${num2} biskuit stroberi yang lezat. Berapa jumlah biskuit semuanya?`,
      ];
      storyContext = stories[Math.floor(Math.random() * stories.length)];
    } else {
      op = '-';
      if (variationType === 1) {
        num2 = randomInt(1, adaptiveTier === 1 ? 5 : 8);
        num1 = num2 + randomInt(2, adaptiveTier === 1 ? 6 : 10);
        answer = num1 - num2;
        text = `${num1} - ${num2} = ?`;
        hint = `Mulai dari ${num1}, lalu hitung mundur sebanyak ${num2} kali.`;
        explanation = `${num1} dikurangi ${num2} hasilnya adalah ${answer}.`;
      } else if (variationType === 2) {
        num1 = randomInt(9, adaptiveTier === 3 ? 24 : 18);
        const missing = randomInt(2, adaptiveTier === 3 ? 11 : 7);
        answer = missing;
        const remainder = num1 - missing;
        num2 = missing;
        text = `${num1} - [ ? ] = ${remainder}`;
        hint = `Dari ${num1} tersisa ${remainder}. Berapa yang hilang? Hitung: ${num1} - ${remainder}.`;
        explanation = `${num1} harus dikurangi ${answer} agar tersisa ${remainder}.`;
      } else if (variationType === 3) {
        const big = randomInt(11, adaptiveTier === 3 ? 25 : 18);
        const small = randomInt(3, 9);
        num1 = big;
        num2 = small;
        answer = big - small;
        text = `${big} - ${small} = ?`;
        hint = `Berapa jarak atau selisih antara ${big} dan ${small}?`;
        explanation = `Selisih antara ${big} dan ${small} adalah ${answer}.`;
      } else {
        num2 = randomInt(2, adaptiveTier === 3 ? 9 : 7);
        num1 = num2 + randomInt(3, adaptiveTier === 3 ? 14 : 9);
        answer = num1 - num2;
        text = `${num1} - ${num2} = ?`;
        hint = `Bayangkan benda yang diambil atau terbang menjauh.`;
        explanation = `${num1} - ${num2} = ${answer}.`;
      }

      const stories = [
        `Bubu punya ${num1} balon warna-warni yang indah, lalu ${num2} balon terlepas terbang ke awan. Berapa balon yang masih dipegang Bubu?`,
        `Ada ${num1} biskuit renyah di dalam toples. Kiko memakan ${num2} biskuit saat istirahat. Berapa sisa biskuit di toples?`,
        `Robi membawa ${num1} baterai cadangan di tasnya, dan ${num2} baterai sudah digunakan untuk robot mini. Berapa baterai yang tersisa?`,
      ];
      storyContext = stories[Math.floor(Math.random() * stories.length)];
    }
  }

  // -------------------------------------------------------------
  // GRADE 3 - 4 (KELAS 3 - 4): Adaptive scaling across Tier 1, 2, 3
  // -------------------------------------------------------------
  else if (difficulty === 'kelas3_4') {
    const variationType =
      adaptiveTier === 1 ? 1 : adaptiveTier === 2 ? randomInt(1, 3) : randomInt(2, 3);

    if (op === '+') {
      if (variationType === 1) {
        num1 = randomInt(12, adaptiveTier === 1 ? 35 : 65);
        num2 = randomInt(10, adaptiveTier === 1 ? 25 : 34);
        answer = num1 + num2;
        text = `${num1} + ${num2} = ?`;
        hint = `Jumlahkan puluhannya dulu: ${Math.floor(num1 / 10) * 10} + ${Math.floor(num2 / 10) * 10}, lalu tambahkan satuannya.`;
        explanation = `${num1} + ${num2} = ${answer}.`;
      } else if (variationType === 2) {
        const target = randomInt(50, adaptiveTier === 3 ? 120 : 95);
        const known = randomInt(20, target - 12);
        answer = target - known;
        num1 = known;
        num2 = answer;
        text = `${known} + [ ? ] = ${target}`;
        hint = `Untuk mencari angka dalam kotak, kurangkan ${target} dengan ${known}.`;
        explanation = `Kotak kosong = ${target} - ${known} = ${answer}.`;
      } else {
        const a = randomInt(14, adaptiveTier === 3 ? 45 : 35);
        const b = randomInt(12, adaptiveTier === 3 ? 35 : 25);
        const c = randomInt(9, adaptiveTier === 3 ? 28 : 20);
        num1 = a;
        num2 = b;
        answer = a + b + c;
        text = `${a} + ${b} + ${c} = ?`;
        hint = `Hitung dua angka pertama dulu: ${a} + ${b} = ${a + b}, lalu tambahkan ${c}.`;
        explanation = `${a} + ${b} = ${a + b}. Kemudian ${a + b} + ${c} = ${answer}.`;
      }
    } else if (op === '-') {
      if (variationType === 1) {
        num2 = randomInt(11, adaptiveTier === 1 ? 25 : 45);
        num1 = num2 + randomInt(12, adaptiveTier === 1 ? 30 : 50);
        answer = num1 - num2;
        text = `${num1} - ${num2} = ?`;
        hint = `Gunakan cara pengurangan bersusun: kurangkan satuan terlebih dahulu.`;
        explanation = `${num1} - ${num2} = ${answer}.`;
      } else if (variationType === 2) {
        num1 = randomInt(45, adaptiveTier === 3 ? 115 : 90);
        const rem = randomInt(15, num1 - 12);
        answer = num1 - rem;
        num2 = answer;
        text = `${num1} - [ ? ] = ${rem}`;
        hint = `Berapa yang dikurangkan dari ${num1} sehingga menghasilkan ${rem}? Hitung: ${num1} - ${rem}.`;
        explanation = `${num1} - ${rem} = ${answer}. Jadi kotak berisi ${answer}.`;
      } else {
        const a = randomInt(65, adaptiveTier === 3 ? 120 : 99);
        const b = randomInt(15, 32);
        const c = randomInt(6, 18);
        num1 = a;
        num2 = b;
        answer = a - b - c;
        text = `${a} - ${b} - ${c} = ?`;
        hint = `Kurangkan secara bertahap: ${a} - ${b} = ${a - b}, lalu kurangi ${c} lagi.`;
        explanation = `${a} - ${b} = ${a - b}, lalu ${a - b} - ${c} = ${answer}.`;
      }
    } else if (op === '×') {
      if (variationType === 1) {
        num1 = randomInt(2, adaptiveTier === 1 ? 6 : 9);
        num2 = randomInt(2, adaptiveTier === 1 ? 6 : 9);
        answer = num1 * num2;
        text = `${num1} × ${num2} = ?`;
        hint = `Perkalian adalah penjumlahan berulang: ${num1} dijumlahkan sebanyak ${num2} kali.`;
        explanation = `${num1} × ${num2} = ${answer}.`;
        storyContext = `Robi menyusun ${num2} rak mainan. Tiap rak menampung ${num1} robot mini. Berapa total robot seluruhnya?`;
      } else if (variationType === 2) {
        num1 = randomInt(3, 9);
        const factor = randomInt(3, adaptiveTier === 3 ? 12 : 9);
        const prod = num1 * factor;
        answer = factor;
        num2 = factor;
        text = `${num1} × [ ? ] = ${prod}`;
        hint = `Angka berapa jika dikalikan ${num1} menghasilkan ${prod}? Coba ingat tabel perkalian ${num1}.`;
        explanation = `${num1} × ${answer} = ${prod}, jadi kotak berisi angka ${answer}.`;
      } else {
        num1 = randomInt(3, 9) * 10;
        num2 = randomInt(2, adaptiveTier === 3 ? 8 : 6);
        answer = num1 * num2;
        text = `${num1} × ${num2} = ?`;
        hint = `Kalikan angka depannya dulu: (${num1 / 10} × ${num2}), lalu tambahkan angka 0 di belakang.`;
        explanation = `${num1 / 10} × ${num2} = ${(num1 / 10) * num2}, ditambah nol di belakang menjadi ${answer}.`;
      }
    } else {
      if (variationType === 1) {
        num2 = randomInt(2, adaptiveTier === 1 ? 6 : 9);
        answer = randomInt(2, adaptiveTier === 1 ? 7 : 10);
        num1 = num2 * answer;
        text = `${num1} ÷ ${num2} = ?`;
        hint = `Ingat perkalian kebalikannya: Berapa dikali ${num2} yang hasilnya ${num1}?`;
        explanation = `${num1} ÷ ${num2} = ${answer} karena ${num2} × ${answer} = ${num1}.`;
        storyContext = `Ibu membagikan ${num1} permen buah manis kepada ${num2} anak secara sama rata. Tiap anak mendapat berapa permen?`;
      } else {
        const div = randomInt(3, adaptiveTier === 3 ? 11 : 8);
        const ans = randomInt(3, adaptiveTier === 3 ? 11 : 9);
        const total = div * ans;
        num1 = total;
        num2 = div;
        answer = div;
        text = `${total} ÷ [ ? ] = ${ans}`;
        hint = `Berapa angka pembaginya? Hitung: ${total} ÷ ${ans}.`;
        explanation = `${total} ÷ ${answer} = ${ans}.`;
      }
    }
  }

  // -------------------------------------------------------------
  // GRADE 5 - 6 (KELAS 5 - 6): Adaptive scaling across Tier 1, 2, 3
  // -------------------------------------------------------------
  else {
    const puzzleType =
      adaptiveTier === 1 ? randomInt(1, 3) : adaptiveTier === 2 ? randomInt(1, 6) : randomInt(3, 6);

    if (puzzleType === 1 && (op === '×' || operation === 'campur')) {
      num1 = randomInt(11, adaptiveTier === 1 ? 18 : 28);
      num2 = randomInt(4, adaptiveTier === 1 ? 9 : 16);
      op = '×';
      answer = num1 * num2;
      text = `${num1} × ${num2} = ?`;
      const tensPart = Math.floor(num1 / 10) * 10;
      const onesPart = num1 % 10;
      hint =
        num2 > 10
          ? `Gunakan sifat distributif: (${num1} × 10) + (${num1} × ${num2 - 10}) jika membantu.`
          : num2 === 10
          ? `Perkalian dengan 10 sangat mudah: tinggal tambahkan satu angka 0 di belakang ${num1}.`
          : onesPart > 0
          ? `Gunakan sifat distributif: (${tensPart} × ${num2}) + (${onesPart} × ${num2}) jika membantu.`
          : `Hitung puluhan terlebih dahulu: ${num1 / 10} × ${num2} = ${(num1 / 10) * num2}, lalu tambahkan satu angka 0 di belakang.`;
      explanation = `${num1} × ${num2} = ${answer}.`;
    } else if (puzzleType === 2 && (op === '÷' || operation === 'campur')) {
      num2 = randomInt(4, adaptiveTier === 1 ? 9 : 15);
      answer = randomInt(11, adaptiveTier === 1 ? 20 : 35);
      num1 = num2 * answer;
      op = '÷';
      text = `${num1} ÷ ${num2} = ?`;
      hint = `Gunakan cara pembagian bersusun (porogapit). Cari kelipatan ${num2} terdekat.`;
      explanation = `${num1} ÷ ${num2} = ${answer} karena ${num2} × ${answer} = ${num1}.`;
    } else if (puzzleType === 3) {
      const a = randomInt(4, adaptiveTier === 3 ? 12 : 9);
      const b = randomInt(3, adaptiveTier === 3 ? 11 : 8);
      const isAdd = Math.random() > 0.4;
      const c = randomInt(5, 25);
      num1 = a;
      num2 = b;
      op = '×';
      answer = isAdd ? a * b + c : a * b - c;
      text = isAdd ? `${a} × ${b} + ${c} = ?` : `${a} × ${b} - ${c} = ?`;
      hint = `Ingat aturan KABATAKU: Dahulukan perkalian (${a} × ${b} = ${a * b}), baru lakukan ${isAdd ? 'penjumlahan' : 'pengurangan'}.`;
      explanation = `Kerjakan perkalian dulu: ${a} × ${b} = ${a * b}. Lalu ${isAdd ? `${a * b} + ${c} = ${answer}` : `${a * b} - ${c} = ${answer}`}.`;
    } else if (puzzleType === 4) {
      const a = randomInt(8, adaptiveTier === 3 ? 25 : 20);
      const b = randomInt(2, 8);
      const c = randomInt(3, adaptiveTier === 3 ? 9 : 7);
      const isPlus = Math.random() > 0.4;
      num1 = a;
      num2 = b;
      op = '×';
      const bracketVal = isPlus ? a + b : a - b;
      answer = bracketVal * c;
      text = isPlus ? `(${a} + ${b}) × ${c} = ?` : `(${a} - ${b}) × ${c} = ?`;
      hint = `Kerjakan operasi di dalam kurung terlebih dahulu: ${isPlus ? `${a} + ${b} = ${bracketVal}` : `${a} - ${b} = ${bracketVal}`}, lalu kalikan dengan ${c}.`;
      explanation = `Hitung dalam kurung: ${isPlus ? `${a} + ${b} = ${bracketVal}` : `${a} - ${b} = ${bracketVal}`}. Lalu ${bracketVal} × ${c} = ${answer}.`;
    } else if (puzzleType === 5) {
      const c = randomInt(2, adaptiveTier === 3 ? 9 : 6);
      const divRes = randomInt(3, adaptiveTier === 3 ? 12 : 9);
      const b = c * divRes;
      const a = randomInt(15, 45);
      num1 = a;
      num2 = b;
      op = '÷';
      answer = a + divRes;
      text = `${a} + ${b} ÷ ${c} = ?`;
      hint = `Ingat KABATAKU: Dahulukan pembagian (${b} ÷ ${c} = ${divRes}), baru jumlahkan dengan ${a}.`;
      explanation = `Hitung pembagian dulu: ${b} ÷ ${c} = ${divRes}. Lalu tambahkan: ${a} + ${divRes} = ${answer}.`;
    } else {
      const a = randomInt(3, adaptiveTier === 3 ? 9 : 7);
      const missing = randomInt(3, adaptiveTier === 3 ? 12 : 9);
      const b = randomInt(4, 15);
      const total = a * missing + b;
      num1 = a;
      num2 = missing;
      op = '×';
      answer = missing;
      text = `${a} × [ ? ] + ${b} = ${total}`;
      hint = `Kurangkan ${total} dengan ${b} terlebih dahulu (${total - b}), lalu bagi hasilnya dengan ${a}.`;
      explanation = `Pertama: ${total} - ${b} = ${total - b}. Kemudian: ${total - b} ÷ ${a} = ${answer}.`;
    }
  }

  // Generate 4 distinct options including correct answer
  const optionsSet = new Set<number>();
  optionsSet.add(answer);

  const distractors = [
    answer + 1,
    answer - 1,
    answer + 2,
    answer - 2,
    answer + 10,
    answer - 10,
    answer + 5,
    answer - 5,
  ];

  for (const d of shuffleArray(distractors)) {
    if (d >= 0 && d !== answer && optionsSet.size < 4) {
      optionsSet.add(d);
    }
  }

  let offset = 3;
  while (optionsSet.size < 4) {
    const candidate = Math.max(1, answer + (Math.random() > 0.5 ? offset : -offset));
    if (candidate !== answer) {
      optionsSet.add(candidate);
    }
    offset++;
  }

  return {
    id,
    text,
    num1,
    operator: op,
    num2,
    answer,
    options: shuffleArray(Array.from(optionsSet)),
    hint,
    explanation,
    storyContext,
    adaptiveTier,
    visualCounterType:
      difficulty === 'kelas1_2' && num1 <= 15 && num2 <= 15 ? visualType : undefined,
  };
}

export function generateQuizSet(
  difficulty: DifficultyLevel,
  operation: MathOperation,
  count: number = 10,
  initialTier: AdaptiveTier = 2
): Question[] {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateAdaptiveQuestion(difficulty, operation, i, initialTier));
  }
  return questions;
}
