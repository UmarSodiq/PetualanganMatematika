import type { LearningLesson } from '../types/game';

export const LESSONS_KELAS_6: LearningLesson[] = [
  {
    id: 'kelas6_bilangan',
    grade: 'kelas6',
    phase: 'Fase C',
    element: 'bilangan',
    title: 'Bilangan 1.000.000, KABATAKU & × ÷ Pecahan',
    summary: 'Bilangan cacah hingga 1.000.000, operasi hitung campuran (KABATAKU), serta perkalian dan pembagian pecahan.',
    objectives: [
      'Membaca dan menghitung bilangan cacah sampai dengan 1.000.000 (jutaan)',
      'Menerapkan urutan prioritas operasi hitung campuran (KABATAKU) secara tepat',
      'Menghitung perkalian dan pembagian pecahan dengan bilangan asli maupun sesama pecahan',
    ],
    formulaBox: {
      label: 'Aturan KABATAKU & Pembagian Pecahan',
      content: 'Prioritas: 1) Dalam Kurung ( ) → 2) Kali/Bagi (urut kiri ke kanan) → 3) Tambah/Kurang (urut kiri ke kanan) • Pembagian pecahan: a/b ÷ c/d = a/b × d/c!',
    },
    sections: [
      {
        title: '1. Operasi Hitung Campuran (Aturan KABATAKU)',
        explanation:
          'Bilangan cacah kini mencapai jutaan (1.000.000 = satu juta, 6 angka nol!). Saat bertemu operasi hitung campuran (+, −, ×, ÷, dan tanda kurung), kamu WAJIB mengikuti tangga kekuatan operasi KABATAKU agar hasilnya tidak salah. Uji langsung di stepper interaktif ini!',
        keyPoints: [
          'Tingkat 1 (Terkuat): Operasi di dalam Tanda Kurung ( ) dikerjakan pertama',
          'Tingkat 2: Kali (×) dan Bagi (÷) sama kuat → kerjakan urut dari KIRI ke kanan',
          'Tingkat 3: Tambah (+) dan Kurang (−) sama kuat → kerjakan urut dari KIRI ke kanan',
        ],
        interactiveDemo: 'kabataku_order',
        commonMistake: {
          wrong: 'Menghitung 10 + 4 × 3 langsung dari kiri → 14 × 3 = 42',
          right: 'Perkalian lebih kuat dari penjumlahan → kerjakan 4 × 3 = 12 dulu, baru 10 + 12 = 22',
          why: 'Dalam matematika internasional (PEMDAS/KABATAKU), × dan ÷ harus selalu diselesaikan sebelum + dan −.',
        },
      },
      {
        title: '2. Perkalian Pecahan dengan Bilangan Asli & Pecahan',
        explanation:
          'Perkalian pecahan sangat praktis karena penyebut TIDAK perlu disamakan! Cukup kalikan pembilang × pembilang dan penyebut × penyebut. Untuk pecahan × bilangan asli, kalikan bilangan asli dengan pembilangnya (atau sederhanakan silang lebih dulu).',
        keyPoints: [
          'Pecahan × Pecahan: 2/3 × 4/5 = (2×4) / (3×5) = 8/15',
          'Pecahan × Bilangan Asli: 3/4 × 12 = (3×12)/4 = 36/4 = 9',
          'Bisa menyederhanakan silang sebelum mengalikan agar angkanya tetap kecil',
        ],
        visual: {
          kind: 'fraction',
          shape: 'chocolate',
          numerator: 3,
          denominator: 4,
        },
        comparisonTable: {
          title: 'Ringkasan Perkalian vs Pembagian Pecahan',
          headers: ['Operasi', 'Aturan Rumus', 'Contoh Hitungan'],
          rows: [
            ['a/b × n', '(a × n) / b', '3/4 × 8 = 24/4 = 6'],
            ['a/b × c/d', '(a × c) / (b × d)', '2/3 × 3/5 = 6/15 = 2/5'],
            ['a/b ÷ n', 'a/b × 1/n', '4/5 ÷ 2 = 4/5 × 1/2 = 4/10 = 2/5'],
            ['a/b ÷ c/d', 'a/b × d/c (balik pecahan kedua!)', '1/2 ÷ 1/4 = 1/2 × 4/1 = 2'],
          ],
        },
      },
      {
        title: '3. Pembagian Pecahan (Trik Ubah Kali & Balik)',
        explanation:
          'Untuk membagi pecahan dengan pecahan lain maupun bilangan asli, ubah tanda bagi (÷) menjadi KALI (×), lalu BALIK pecahan kedua (pembilang bertukar posisi dengan penyebut)! Ingat: bilangan asli n artinya n/1.',
        keyPoints: [
          'Hanya pecahan KEDUA (setelah tanda ÷) yang dibalik, pecahan depan tetap!',
          'Contoh makna nyata: 1/2 liter sirup ÷ gelas 1/4 liter = 1/2 × 4/1 = 2 gelas',
        ],
        realLifeTip: 'Jika memiliki pita panjang 3/4 meter dan ingin dipotong sepanjang 1/8 meteran, banyak potongannya = 3/4 ÷ 1/8 = 3/4 × 8/1 = 6 potongan!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Operasi Hitung Campuran KABATAKU',
        problem: 'Hitunglah hasil dari 36 − 4 × 5 + (12 ÷ 3)!',
        steps: [
          'Kerjakan dalam kurung terlebih dulu: (12 ÷ 3) = 4 → menjadi 36 − 4 × 5 + 4.',
          'Kerjakan perkalian sebelum tambah/kurang: 4 × 5 = 20 → menjadi 36 − 20 + 4.',
          'Hitung berurutan dari kiri ke kanan: 36 − 20 = 16, lalu 16 + 4 = 20.',
        ],
        finalAnswer: '20',
      },
      {
        title: 'Contoh 2: Pembagian Pecahan Soal Cerita',
        problem: 'Ibu mempunyai 3/4 liter madu dan ingin memasukkannya ke botol-botol kecil berkapasitas 1/8 liter. Berapa botol kecil yang terisi penuh?',
        steps: [
          'Tulis kalimat matematikanya: 3/4 ÷ 1/8.',
          'Ubah ÷ menjadi × lalu balik pecahan kedua (1/8 → 8/1): 3/4 × 8/1.',
          'Kalikan lurus: (3 × 8) / (4 × 1) = 24 / 4 = 6 botol kecil.',
        ],
        finalAnswer: '6 botol kecil',
      },
    ],
    checkQuestions: [
      {
        question: 'Hasil yang tepat dari 24 + 6 × 3 adalah ...',
        options: ['42', '90', '33', '78'],
        correctIndex: 0,
        explanation: 'Kerjakan perkalian lebih dulu (6 × 3 = 18), baru tambah 24 + 18 = 42.',
      },
      {
        question: 'Hasil dari 2/5 × 15 adalah ...',
        options: ['6', '30', '5', '10'],
        correctIndex: 0,
        explanation: '(2 × 15) ÷ 5 = 30 ÷ 5 = 6.',
      },
      {
        question: 'Hasil dari 2/3 ÷ 1/6 adalah ...',
        options: ['4', '1/9', '2/18', '3'],
        correctIndex: 0,
        explanation: '2/3 × 6/1 = 12/3 = 4.',
      },
    ],
  },
  {
    id: 'kelas6_aljabar',
    grade: 'kelas6',
    phase: 'Fase C',
    element: 'aljabar',
    title: 'Rasio (Perbandingan) & Proporsi Senilai',
    summary: 'Memahami serta menerapkan konsep rasio a : b dan proporsi dalam pemecahan masalah sehari-hari.',
    objectives: [
      'Menyatakan perbandingan dua besaran dalam bentuk rasio paling sederhana a : b',
      'Mencari nilai sesungguhnya dari perbandingan jika salah satu bagian atau totalnya diketahui',
      'Menerapkan proporsi senilai pada resep masakan, denah, dan campuran bahan',
    ],
    formulaBox: {
      label: 'Rumus Rasio & Proporsi',
      content: 'Rasio A : B selalu mengikuti urutan yang ditanya • Nilai 1 Bagian = Jumlah Diketahui ÷ Angka Rasio Diketahui • Jika diketahui JUMLAH keduanya, jumlahkan dulu kedua angka rasionya!',
    },
    sections: [
      {
        title: '1. Mengenal Rasio & Menyederhanakan Perbandingan',
        explanation:
          'Rasio adalah cara membandingkan dua jumlah benda secara teratur dengan tanda titik dua (:). Misalnya 4 apel dibanding 6 jeruk ditulis 4 : 6, dan dapat disederhanakan dengan membagi FPB-nya (dibagi 2) menjadi 2 : 3!',
        keyPoints: [
          'Urutan penulisan TIDAK boleh terbalik (rasio Sirup : Air = 2 : 3 ≠ 3 : 2)',
          'Sederhanakan rasio dengan membagi kedua angka dengan FPB-nya sampai tidak bisa dibagi lagi',
          'Coba ubah kelipatan resep di bawah dan amati rasionya tetap 2 : 3!',
        ],
        interactiveDemo: 'ratio_mix',
        commonMistake: {
          wrong: 'Jika perbandingan umur Kakak : Adik = 5 : 2 dan diketahui jumlah umur keduanya 21 tahun, langsung membagi 21 ÷ 5 atau 21 ÷ 2',
          right: 'Karena yang diketahui JUMLAH umur keduanya, jumlahkan dulu rasionya: 5 + 2 = 7 bagian → 1 bagian = 21 ÷ 7 = 3 tahun!',
          why: 'Pembagi harus cocok dengan apa yang diketahui: kalau diketahui jumlah keduanya → jumlahkan angka rasio; kalau selisih → kurangi angka rasio!',
        },
      },
      {
        title: '2. Menentukan Nilai Sebenarnya dari Rasio (Proporsi)',
        explanation:
          'Proporsi terjadi saat dua rasio mempunyai perbandingan yang sama (contoh 2 : 3 = 6 : 9). Trik paling gampang adalah selalu mencari berapa nilai untuk 1 bagian rasio terlebih dahulu!',
        keyPoints: [
          'Nilai Ditanya = (Rasio Ditanya ÷ Rasio Diketahui) × Jumlah Diketahui',
          'Proporsi senilai: jika satu besaran dikali 3, pasangannya ikut dikali 3',
        ],
        visual: {
          kind: 'pattern',
          mode: 'ratio',
          title: 'Visual Perbandingan Budi : Andi = 3 : 5',
          ratioLeft: 3,
          ratioRight: 5,
          ratioLeftLabel: 'Budi (3)',
          ratioRightLabel: 'Andi (5)',
        },
        comparisonTable: {
          title: '3 Tipe Soal Cerita Rasio A : B = 3 : 5',
          headers: ['Yang Diketahui di Soal', 'Pembagi untuk Mencari 1 Bagian'],
          rows: [
            ['Diketahui nilai A (misal A = 18)', '18 ÷ 3 (angka rasio A) = 6'],
            ['Diketahui JUMLAH A + B (misal 40)', '40 ÷ (3 + 5) = 40 ÷ 8 = 5'],
            ['Diketahui SELISIH B − A (misal 12)', '12 ÷ (5 − 3) = 12 ÷ 2 = 6'],
          ],
        },
      },
      {
        title: '3. Penerapan Proporsi dalam Kehidupan Sehari-Hari',
        explanation:
          'Konsep proporsi dipakai koki saat menggandakan resep kue, petugas apotek mencampur cairan, hingga pekerja bangunan mencampur takaran semen dan pasir agar hasilnya selalu pas!',
        keyPoints: [
          'Jika 2 liter bensin bisa menempuh 30 km, maka 6 liter bensin (3 kali lipat) menempuh 3 × 30 = 90 km',
        ],
        realLifeTip: 'Saat membuat teh manis untuk 4 orang dengan takaran biasa 2 sendok gula untuk 1 gelas, kamu memakai proporsi senilai 4 × 2 = 8 sendok gula!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Proporsi Saat Salah Satu Nilai Diketahui',
        problem: 'Perbandingan kelereng Budi dan Andi adalah 3 : 5. Jika Budi memiliki 18 butir kelereng, berapa banyak kelereng Andi?',
        visual: {
          kind: 'pattern',
          mode: 'ratio',
          title: 'Rasio Budi : Andi = 3 : 5',
          ratioLeft: 3,
          ratioRight: 5,
          ratioLeftLabel: 'Budi (3)',
          ratioRightLabel: 'Andi (5)',
        },
        steps: [
          'Cocokkan rasio milik Budi: 3 bagian mewakili 18 butir.',
          'Cari nilai 1 bagian terlebih dulu: 18 ÷ 3 = 6 butir per bagian.',
          'Karena Andi memiliki 5 bagian, kalikan: 5 × 6 = 30 butir kelereng.',
        ],
        finalAnswer: '30 butir kelereng Andi',
      },
      {
        title: 'Contoh 2: Proporsi Saat Jumlah Keduanya Diketahui',
        problem: 'Rasio siswa laki-laki dan perempuan di Kelas 6 adalah 2 : 3. Jika total murid sekelas ada 35 siswa, berapa banyak siswa perempuan?',
        steps: [
          'Yang diketahui adalah TOTAL murid sekelas, jadi jumlahkan angka rasionya: 2 + 3 = 5 bagian.',
          'Cari nilai 1 bagian: 35 ÷ 5 = 7 siswa.',
          'Siswa perempuan berasio 3 bagian → 3 × 7 = 21 siswa perempuan.',
        ],
        finalAnswer: '21 siswa perempuan',
      },
    ],
    checkQuestions: [
      {
        question: 'Bentuk rasio paling sederhana dari 18 : 24 adalah ...',
        options: ['3 : 4', '6 : 8', '9 : 12', '4 : 3'],
        correctIndex: 0,
        explanation: 'Bagi kedua bilangan dengan FPB-nya yaitu 6 → (18÷6) : (24÷6) = 3 : 4.',
      },
      {
        question: 'Rasio gula : tepung dalam adonan kue adalah 2 : 5. Jika memakai 20 sendok tepung, banyak gula yang dibutuhkan adalah ...',
        options: ['8 sendok', '10 sendok', '4 sendok', '12 sendok'],
        correctIndex: 0,
        explanation: '5 bagian = 20 → 1 bagian = 4. Gula (2 bagian) = 2 × 4 = 8 sendok.',
      },
      {
        question: 'Perbandingan buku Siti dan Dayu adalah 3 : 4. Jika jumlah buku mereka berdua 28 buah, banyak buku Siti adalah ...',
        options: ['12 buah', '16 buah', '7 buah', '21 buah'],
        correctIndex: 0,
        explanation: 'Total rasio = 3 + 4 = 7 → 1 bagian = 28 ÷ 7 = 4 → Siti (3 bagian) = 12 buah.',
      },
    ],
  },
  {
    id: 'kelas6_pengukuran',
    grade: 'kelas6',
    phase: 'Fase C',
    element: 'pengukuran',
    title: 'Volume–Luas Permukaan & Jarak–Kecepatan–Waktu',
    summary: 'Menghitung volume & luas permukaan kubus-balok (serta gabungan) serta soal cerita waktu, jarak, dan kecepatan.',
    objectives: [
      'Menghitung volume kubus, balok, serta bangun ruang gabungannya (cm³, m³)',
      'Menghitung luas permukaan total 6 sisi kubus maupun balok (cm²)',
      'Menggunakan segitiga rumus Jarak (J), Kecepatan (K), dan Waktu (W) pada soal perjalanan',
    ],
    formulaBox: {
      label: 'Rumus Volume, Luas Permukaan & JKW',
      content: 'V Kubus = s³ • LP Kubus = 6 × s² • V Balok = p × l × t • LP Balok = 2 × (pl + pt + lt) • J = K × W | K = J ÷ W | W = J ÷ K.',
    },
    sections: [
      {
        title: '1. Volume & Luas Permukaan Kubus–Balok (+ Gabungan)',
        explanation:
          'VOLUME (cm³) mengukur seberapa penuh isi di dalam ruangan bangun (contoh air dalam akuarium). LUAS PERMUKAAN (cm²) mengukur luas kertas kado yang menyelimuti ke-6 sisi luarnya. Untuk bangun gabungan, pecah menjadi dua bangun lalu jumlahkan volumenya! Geser ukuran p, l, t di simulator 3D di bawah.',
        keyPoints: [
          'Volume Balok = p × l × t • Volume Kubus = s × s × s',
          'Luas Permukaan Balok = 2 × ((p×l) + (p×t) + (l×t)) karena tiap pasangan sisi ada 2 (kembar)',
          'Hati-hati pada luas permukaan gabungan: sisi yang saling berimpit menempel di tengah TIDAK dihitung sebagai kulit luar!',
        ],
        interactiveDemo: 'cuboid_volume',
        commonMistake: {
          wrong: 'Menghitung Luas Permukaan Balok hanya dengan menjumlahkan (p×l) + (p×t) + (l×t) tanpa dikali 2',
          right: 'Balok punya 6 sisi (3 pasang berhadapan: bawah-atas, depan-belakang, kiri-kanan), jadi WAJIB dikali 2!',
          why: 'Tanpa dikali 2, kamu hanya menghitung 3 dari 6 sisi permukaan luar balok.',
        },
      },
      {
        title: '2. Masalah Waktu, Jarak & Kecepatan (Segitiga JKW)',
        explanation:
          'Kecepatan (K) menunjukkan jarak yang ditempuh dalam 1 jam (km/jam). Bayangkan segitiga dengan J di puncak atas, serta K dan W bersebelahan di bawah! Tutup huruf yang dicari untuk tahu rumusnya. Geser kecepatan & waktu di tracker jalan berikut.',
        keyPoints: [
          'Cari Jarak (J) = Kecepatan × Waktu (satuan km atau m)',
          'Cari Kecepatan (K) = Jarak ÷ Waktu (satuan km/jam)',
          'Cari Waktu (W) = Jarak ÷ Kecepatan (ubah desimal jam ke menit jika perlu: 0,5 jam = 30 menit)',
        ],
        interactiveDemo: 'jkw_speed',
        comparisonTable: {
          title: 'Tabel Segitiga JKW & Konversi Waktu',
          headers: ['Yang Dicari', 'Rumus', 'Contoh Soal Singkat'],
          rows: [
            ['Jarak (J)', 'K × W', '60 km/jam × 2,5 jam = 150 km'],
            ['Kecepatan (K)', 'J ÷ W', '180 km ÷ 3 jam = 60 km/jam'],
            ['Waktu (W)', 'J ÷ K', '200 km ÷ 50 km/jam = 4 jam'],
          ],
        },
      },
      {
        title: '3. Menghitung Contoh Gambar Balok & Satuan Kubik',
        explanation:
          'Amati contoh balok di bawah: panjang ke samping, lebar ke belakang, dan tinggi tegak ke atas. Perkalian ketiganya langsung memberi kapasitas ruang dalamnya dalam sentimeter kubik (cm³).',
        keyPoints: [
          '1 liter air setara dengan 1.000 cm³ (1 dm³)',
          'Pastikan satuan p, l, t sudah seragam sebelum mengalikan',
        ],
        visual: {
          kind: 'solid3d',
          shape: 'cuboid',
          mode: 'volume',
          length: 8,
          width: 5,
          height: 4,
          unit: 'cm',
          shapeName: 'Balok',
        },
        realLifeTip: 'Jika akuarium berukuran 50 cm × 30 cm × 40 cm (60.000 cm³), ia mampu menampung tepat 60.000 ÷ 1.000 = 60 liter air!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Volume & Luas Permukaan Balok',
        problem: 'Sebuah balok memiliki panjang 8 cm, lebar 5 cm, dan tinggi 4 cm. Hitunglah Volume serta Luas Permukaannya!',
        visual: {
          kind: 'solid3d',
          shape: 'cuboid',
          mode: 'surface_area',
          length: 8,
          width: 5,
          height: 4,
          unit: 'cm',
          shapeName: 'Balok',
        },
        steps: [
          'Volume = p × l × t = 8 × 5 × 4 = 160 cm³.',
          'Hitung luas 3 sisi berbeda: p×l = 40, p×t = 32, l×t = 20 → jumlah = 40 + 32 + 20 = 92.',
          'Kalikan 2 untuk semua 6 sisi: Luas Permukaan = 2 × 92 = 184 cm².',
        ],
        finalAnswer: 'Volume = 160 cm³, Luas Permukaan = 184 cm²',
      },
      {
        title: 'Contoh 2: Menghitung Jam Tiba dengan Rumus Waktu (JKW)',
        problem: 'Ayah mengendarai mobil berkecepatan 60 km/jam menuju kota Paman sejauh 150 km. Jika berangkat pukul 07:00, pukul berapa Ayah tiba?',
        steps: [
          'Hitung lama perjalanan (Waktu): W = Jarak ÷ Kecepatan = 150 ÷ 60 = 2,5 jam.',
          'Ubah 2,5 jam menjadi jam dan menit: 2 jam + (0,5 × 60 menit) = 2 jam 30 menit.',
          'Tambahkan ke jam berangkat: 07:00 + 2 jam 30 menit = pukul 09:30.',
        ],
        finalAnswer: 'Pukul 09:30',
      },
    ],
    checkQuestions: [
      {
        question: 'Sebuah kubus memiliki panjang rusuk 5 cm. Berapa cm³ volume kubus tersebut?',
        options: ['125 cm³', '25 cm³', '150 cm³', '15 cm³'],
        correctIndex: 0,
        explanation: 'Volume kubus = s × s × s = 5 × 5 × 5 = 125 cm³.',
      },
      {
        question: 'Kereta api menempuh jarak 240 km dalam waktu 3 jam. Kecepatan rata-rata kereta tersebut adalah ...',
        options: ['80 km/jam', '720 km/jam', '60 km/jam', '90 km/jam'],
        correctIndex: 0,
        explanation: 'Kecepatan = Jarak ÷ Waktu = 240 ÷ 3 = 80 km/jam.',
      },
      {
        question: 'Sebuah balok berukuran p = 6 cm, l = 4 cm, t = 3 cm. Luas permukaan balok tersebut adalah ...',
        options: ['108 cm²', '54 cm²', '72 cm²', '96 cm²'],
        correctIndex: 0,
        explanation: 'LP = 2 × ((6×4) + (6×3) + (4×3)) = 2 × (24 + 18 + 12) = 2 × 54 = 108 cm².',
      },
    ],
  },
  {
    id: 'kelas6_geometri',
    grade: 'kelas6',
    phase: 'Fase C',
    element: 'geometri',
    title: 'Konstruksi Bangun Ruang & Visualisasi Spasial',
    summary: 'Mengonstruksi/mengurai bangun ruang (jaring-jaring) serta memvisualisasikan tampak depan, atas, dan samping.',
    objectives: [
      'Memahami jaring-jaring (penguraian sisi) pada kubus, balok, dan tabung',
      'Mengonstruksi bangun ruang dari susunan kubus satuan bertingkat',
      'Membayangkan proyeksi spasial susunan balok dari arah tampak depan, tampak atas, dan tampak samping',
    ],
    formulaBox: {
      label: 'Trik Spasial 3 Arah Pandang',
      content: 'Tampak ATAS = peta denah alas terluar (panjang × lebar) • Tampak DEPAN = siluet tinggi tiap kolom dari muka • Tampak SAMPING = siluet tinggi tiap baris dari kanan/kiri!',
    },
    sections: [
      {
        title: '1. Mengurai & Mengonstruksi Bangun Ruang (Jaring-Jaring)',
        explanation:
          'Mengurai bangun ruang berarti membuka semua lipatan kardus di sepanjang rusuknya hingga terbentang datar menjadi JARING-JARING. Untuk menguji apakah sebuah jaring-jaring bisa dilipat menutup sempurna menjadi kubus: bayangkan 1 persegi jadi alas bawah, lalu lipat sisi kiri, kanan, depan, belakang ke atas, dan pastikan masih ada 1 sisi bebas sebagai tutup!',
        keyPoints: [
          'Jaring-jaring kubus selalu punya tepat 6 buah persegi (tidak boleh kurang atau saling bertumpuk saat dilipat)',
          'Dua sisi yang berhadapan (misal alas & tutup) terpisah tepat 1 petak persegi di antara mereka',
        ],
        visual: {
          kind: 'solid3d',
          shape: 'cube',
          mode: 'surface_area',
          length: 5,
          width: 5,
          height: 5,
          unit: 'cm',
          shapeName: 'Kubus',
        },
        comparisonTable: {
          title: 'Visualisasi Spasial 3 Arah Pandang',
          headers: ['Arah Pandang', 'Apa yang Terlihat?', 'Contoh Menara 3×2 alas, tinggi 2 di kiri'],
          rows: [
            ['Tampak Atas', 'Denah mendatar kotak alas', 'Terlihat persegi panjang petak 3 × 2'],
            ['Tampak Depan', 'Profil tinggi dari depan', 'Kolom kiri lebih tinggi (2 tingkat) dari kanan (1 tingkat)'],
            ['Tampak Samping', 'Profil tinggi dari samping', 'Terlihat bayangan tinggi maksimal tiap baris'],
          ],
        },
      },
      {
        title: '2. Visualisasi Spasial: Tampak Depan, Atas & Samping',
        explanation:
          'Susunan kubus mainan tampak berbeda saat difoto dari helikopter (Tampak Atas), dari pintu muka (Tampak Depan), atau dari sebelah kanan (Tampak Samping). Coba geser ukuran p, l, t balok 3D berikut dan bayangkan bentuk wajah depan, samping kanan, dan tutup atasnya!',
        keyPoints: [
          'Dari Tampak Atas, perbedaan ketinggian menara terlihat rata seperti peta kotak',
          'Menghitung banyak kubus satuan: hitung satu per satu per kolom alasnya lalu jumlahkan',
        ],
        interactiveDemo: 'cuboid_volume',
        commonMistake: {
          wrong: 'Saat menghitung jumlah kubus dalam tumpukan bertingkat, lupa menghitung kubus yang TERSEMBUNYI menopang di lapisan bawah belakang',
          right: 'Setiap kubus di tingkat ke-2 PASTI memiliki kubus penopang tepat di bawahnya pada tingkat ke-1!',
          why: 'Kubus mainan tidak bisa melayang di udara; kubus tersembunyi di bawah menara wajib ikut dihitung.',
        },
      },
      {
        title: '3. Lab Banding Bangun Datar (Wajah Proyeksi) & Ruang',
        explanation:
          'Ingat: wajah dari Tampak Depan/Atas/Samping sebuah bangun ruang berbentuk BANGUN DATAR (persegi, persegi panjang, atau lingkaran)! Klik tombol di bawah untuk membandingkan wajah bangun datar penyusun bangun ruang.',
        keyPoints: [
          'Tabung jika dilihat lurus dari atas berbentuk Lingkaran, dari samping berbentuk Persegi Panjang!',
          'Bola dilihat dari sudut mana pun selalu tampak seperti Lingkaran!',
        ],
        interactiveDemo: 'shape_explorer',
        realLifeTip: 'Desainer mainan balok susun, arsitek gedung, dan pembuat game 3D selalu menggambar Tampak Depan, Tampak Atas, dan Tampak Samping sebelum membangun bentuk aslinya!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Menghitung Kubus Satuan Bertingkat (Termasuk yang Tersembunyi)',
        problem: 'Sebuah bangun disusun dari lapis dasar berbentuk 3 × 2 kubus satuan. Di atas dua kotak pojok belakang diletakkan lagi masing-masing 1 kubus tambahan. Berapa total kubus satuan penyusunnya?',
        steps: [
          'Hitung penuh lapisan lantai paling bawah (tingkat 1): 3 × 2 = 6 kubus.',
          'Hitung tambahan kubus di lapisan atas (tingkat 2): ada 2 kubus (kubus bawah tetap dihitung menopang!).',
          'Total kubus satuan = 6 + 2 = 8 kubus.',
        ],
        finalAnswer: '8 kubus satuan',
      },
      {
        title: 'Contoh 2: Menentukan Bentuk Tampak Atas, Depan & Samping Tabung',
        problem: 'Sebuah kaleng susu berbentuk Tabung diletakkan berdiri tegak di atas meja. Seperti apakah bentuknya jika dilihat lurus dari ATAS dan dari DEPAN?',
        steps: [
          'Jika dilihat tegak lurus dari ATAS: yang terlihat hanya tutup lingkarannya → berbentuk Lingkaran.',
          'Jika dilihat sejajar dari DEPAN/SAMPING: tinggi tegak dan lebar diameter alas membentuk bingkai siku → tampak seperti Persegi Panjang.',
          'Jadi proyeksi spasialnya berbeda sesuai arah penglihatan!',
        ],
        finalAnswer: 'Tampak Atas = Lingkaran · Tampak Depan = Persegi Panjang',
      },
    ],
    checkQuestions: [
      {
        question: 'Jika jaring-jaring kubus dibuka membentang di lantai, banyak bangun persegi pembentuknya adalah ...',
        options: ['6 buah persegi', '4 buah persegi', '8 buah persegi', '12 buah persegi'],
        correctIndex: 0,
        explanation: 'Kubus terbentuk dari 6 sisi persegi yang sama besar.',
      },
      {
        question: 'Bila sebuah Bola dilihat lurus dari atas, depan, maupun samping, bentuk bayangannya selalu berupa ...',
        options: ['Lingkaran', 'Persegi', 'Segitiga', 'Persegi Panjang'],
        correctIndex: 0,
        explanation: 'Karena bola bulat sempurna ke segala arah, tampilannya selalu berupa lingkaran.',
      },
      {
        question: 'Jika melihat tumpukan kubus lurus dari ATAS, yang langsung terlihat oleh matamu adalah ...',
        options: ['Denah panjang dan lebar alas kotak bawahnya', 'Hanya tinggi menara', 'Lubang sisi kiri saja', 'Jumlah sudut dalam'],
        correctIndex: 0,
        explanation: 'Tampak atas memperlihatkan denah mendatar alasnya (kolom × baris).',
      },
    ],
  },
  {
    id: 'kelas6_data_peluang',
    grade: 'kelas6',
    phase: 'Fase C',
    element: 'data_peluang',
    title: 'Mean, Median, Modus & Skala Peluang',
    summary: 'Mengolah data (rata-rata/mean, median, modus) dan mengenal konsep skala peluang (pasti, mungkin, tidak mungkin).',
    objectives: [
      'Menghitung Mean (rata-rata), menentukan Median (nilai tengah), dan Modus (paling sering muncul)',
      'Membedakan kejadian Pasti, Mungkin, dan Tidak Mungkin pada skala peluang',
      'Membandingkan besar kecilnya peluang pengambilan benda secara acak',
    ],
    formulaBox: {
      label: 'Rumus 3M Statistik & Peluang',
      content: 'Mean = Jumlah Semua Nilai ÷ Banyak Data • Median = Nilai Tengah (WAJIB urutkan data dulu!) • Modus = Nilai Paling Sering Muncul • Peluang: 0 (Tidak Mungkin) → (Mungkin) → 1 (Pasti).',
    },
    sections: [
      {
        title: '1. Mengolah Data: Mean, Median, dan Modus (3M)',
        explanation:
          'Untuk meringkas sekumpulan data ulangan atau ukuran benda, kita menghitung tiga ukuran penting: MEAN (rata-rata pembagian sama rata), MEDIAN (angka yang berdiri tepat di tengah setelah data diurutkan dari terkecil), dan MODUS (angka yang muncul paling banyak). Uji coba ubah 5 nilai siswa di lab 3M ini!',
        keyPoints: [
          'Mean = total seluruh nilai ÷ banyaknya data',
          'Median: jika data ganjil (5 angka) ambil angka ke-3; jika genap (6 angka) rata-ratakan 2 angka tengah',
          'Modus adalah yang frekuensinya terbanyak (ingat "MO-dus = MO-st / paling banyak")',
        ],
        interactiveDemo: 'stats_3m',
        visual: {
          kind: 'chart',
          chartType: 'data_list',
          title: 'Daftar Nilai Ulangan Matematika',
          items: [],
          numbers: [70, 80, 80, 90, 80],
        },
        commonMistake: {
          wrong: 'Mencari Median dari data acak [90, 60, 80] langsung mengambil angka tengahnya (60) tanpa diurutkan',
          right: 'URUTKAN dulu dari terkecil: 60, 80, 90 → maka Median (nilai tengah) yang benar adalah 80!',
          why: 'Median adalah nilai tengah secara urutan besarnya, bukan urutan posisi tulis di soal.',
        },
      },
      {
        title: '2. Skala Peluang: Pasti, Mungkin & Tidak Mungkin',
        explanation:
          'Peluang menebak seberapa mungkin sesuatu terjadi ketika memilih satu benda secara acak dengan mata tertutup. Skala peluang membentang dari Tidak Mungkin (0%), Mungkin (lebih kecil / sama besar / lebih besar), sampai Pasti (100%).',
        keyPoints: [
          'TIDAK MUNGKIN: kejadian yang sama sekali mustahil terjadi (isi kantongnya tidak ada warna itu)',
          'PASTI: seluruh isi kantong berwarna sama dengan yang ditanya (100% pasti terambil)',
          'MUNGKIN: ada beberapa pilihan berbeda (jumlah lebih banyak = peluang lebih besar)',
        ],
        comparisonTable: {
          title: 'Skala Peluang dalam Kejadian Sehari-Hari',
          headers: ['Skala Peluang', 'Nilai Kemungkinan', 'Contoh Kejadian Nyata'],
          rows: [
            ['Tidak Mungkin', '0 (Mustahil)', 'Mengambil bola merah dari kotak yang hanya berisi bola biru'],
            ['Peluang Kecil', 'Di bawah setengah', 'Mengambil 1 bola merah dari 1 merah + 9 biru'],
            ['Sama Besar (50%)', 'Setengah-setengah', 'Melempar koin (Angka atau Gambar) atau 3 merah + 3 biru'],
            ['Pasti', '1 (100% Mutlak)', 'Mengambil bola biru dari kotak yang semua isinya biru'],
          ],
        },
      },
      {
        title: '3. Lab Kantong Peluang: Atur Kelerengmu!',
        explanation:
          'Tambah atau kurangi jumlah kelereng Merah dan Biru pada simulator kantong ini, lalu lihat kapan status peluang berubah menjadi PASTI, TIDAK MUNGKIN, atau MUNGKIN!',
        keyPoints: [
          'Kosongkan kelereng Biru hingga 0 untuk melihat kondisi PASTI terambil Merah',
          'Kosongkan kelereng Merah hingga 0 untuk melihat kondisi TIDAK MUNGKIN',
        ],
        interactiveDemo: 'probability_bag',
        realLifeTip: 'Prakiraan cuaca ("Besok kemungkinan besar hujan" vs "Pasti cerah") memakai bahasa skala peluang setiap hari!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Menghitung Mean, Median & Modus Sekaligus',
        problem: 'Dari data nilai [70, 80, 80, 90, 80], tentukan Modus, Median, dan Mean (rata-rata)!',
        visual: {
          kind: 'chart',
          chartType: 'data_list',
          title: 'Daftar Nilai Ulangan Matematika',
          items: [],
          numbers: [70, 80, 80, 90, 80],
        },
        steps: [
          'Urutkan data dulu dari terkecil: 70, 80, 80, 80, 90 (banyak data = 5).',
          'Modus: nilai 80 muncul paling sering (3 kali) → Modus = 80.',
          'Median: angka ke-3 tepat di tengah data terurut = 80 • Mean = (70+80+80+80+90) ÷ 5 = 400 ÷ 5 = 80.',
        ],
        finalAnswer: 'Modus = 80, Median = 80, Mean = 80',
      },
      {
        title: 'Contoh 2: Membandingkan Skala Peluang Kantong Kelereng',
        problem: 'Sebuah kantong berisi 7 kelereng Merah, 2 kelereng Biru, dan 0 kelereng Hijau. Tentukan peluang terambilnya kelereng Merah vs kelereng Hijau!',
        visual: {
          kind: 'chart',
          chartType: 'probability',
          title: 'Kantong Kelereng (7 Merah, 2 Biru)',
          items: [
            { label: 'Merah', value: 7, color: '#F43F5E' },
            { label: 'Biru', value: 2, color: '#1CB0F6' },
          ],
        },
        steps: [
          'Total kelereng dalam kantong = 7 + 2 = 9 butir.',
          'Karena kelereng Merah jumlahnya paling banyak (7 dari 9), terambil Merah adalah MUNGKIN dengan peluang LEBIH BESAR dibanding Biru.',
          'Karena kelereng Hijau jumlahnya 0 (tidak ada sama sekali), terambil Hijau adalah TIDAK MUNGKIN.',
        ],
        finalAnswer: 'Merah = Mungkin (peluang besar) · Hijau = Tidak Mungkin',
      },
    ],
    checkQuestions: [
      {
        question: 'Diberikan data berat badan (kg): 34, 30, 38, 32, 36. Median (nilai tengah) data tersebut adalah ...',
        options: ['34', '38', '30', '32'],
        correctIndex: 0,
        explanation: 'Urutkan dulu: 30, 32, 34, 36, 38. Angka tepat di tengah adalah 34.',
      },
      {
        question: 'Nilai IPA Andi berturut-turut: 80, 90, 75, 95, 80. Rata-rata (Mean) nilai Andi adalah ...',
        options: ['84', '80', '85', '82'],
        correctIndex: 0,
        explanation: 'Jumlah = 80 + 90 + 75 + 95 + 80 = 420. Rata-rata = 420 ÷ 5 = 84.',
      },
      {
        question: 'Kotak A berisi 10 bola kuning semua (tanpa warna lain). Peluang terambilnya bola kuning jika diambil 1 secara acak adalah ...',
        options: ['Pasti', 'Tidak mungkin', 'Sangat kecil', 'Setengah-setengah'],
        correctIndex: 0,
        explanation: 'Karena seluruh isi kotak adalah bola kuning, dipastikan (Pasti) yang terambil berwarna kuning.',
      },
    ],
  },
];
