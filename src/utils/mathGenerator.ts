import { AdaptiveTier, DifficultyLevel, MathOperation, Question, RupiahDenom } from '../types/game';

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

export function generateAdaptiveQuestion(
  difficulty: DifficultyLevel,
  operation: MathOperation,
  index: number = 0,
  adaptiveTier: AdaptiveTier = 2
): Question {
  const id = `q_${Date.now()}_${index}_${Math.random().toString(36).substring(2, 6)}`;

  // Handle dedicated contextual topics
  if (operation === 'uang') {
    return generateRupiahQuestion(difficulty, id, adaptiveTier);
  }
  if (operation === 'pecahan') {
    return generateFractionQuestion(difficulty, id, adaptiveTier);
  }
  if (operation === 'waktu') {
    return generateClockQuestion(difficulty, id, adaptiveTier);
  }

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
