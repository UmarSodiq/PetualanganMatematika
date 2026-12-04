import type { LearningLesson } from '../types/game';

export const LESSONS_KELAS_2: LearningLesson[] = [
  {
    id: 'kelas2_bilangan',
    grade: 'kelas2',
    phase: 'Fase A',
    element: 'bilangan',
    title: 'Bilangan 100, Perkalian-Pembagian & Pecahan',
    summary: 'Bilangan cacah hingga 100, hitung bersusun, konsep dasar perkalian & pembagian, serta pecahan 1/2 dan 1/4.',
    objectives: [
      'Menghitung penjumlahan dan pengurangan bersusun hingga 100 (menyimpan & meminjam)',
      'Memahami perkalian sebagai penjumlahan berulang dan pembagian sebagai bagi rata',
      'Mengenal nilai pecahan sederhana 1/2 dan 1/4 dari benda utuh',
    ],
    formulaBox: {
      label: 'Rumus Inti Kelas 2',
      content: 'a × b = b dijumlahkan sebanyak a kali • Pembagian = membagi sama rata atau mengurangi berulang hingga 0 • Pecahan 1/2 = 1 dari 2 potong SAMA besar.',
    },
    sections: [
      {
        title: '1. Bilangan 1–100 & Hitung Bersusun Menyimpan/Meminjam',
        explanation:
          'Pada penjumlahan dan pengurangan bersusun, susunlah puluhan lurus di bawah puluhan, dan satuan lurus di bawah satuan. Selalu kerjakan dari sisi kanan (SATUAN) terlebih dahulu!',
        keyPoints: [
          'Teknik Menyimpan: jika satuan ≥ 10 (misal 8 + 6 = 14), tulis 4 dan simpan 1 ke kolom puluhan',
          'Teknik Meminjam: jika satuan atas < bawah, pinjam 1 puluhan (= 10) dari angka di sebelah kiri',
          'Eksplorasi balok puluhan & satuan pada simulasi di bawah!',
        ],
        interactiveDemo: 'place_value',
        commonMistake: {
          wrong: 'Menghitung bersusun dari kiri (puluhan) terlebih dahulu sehingga lupa ada simpanan',
          right: 'Selalu hitung dari kolom SATUAN paling kanan, baru pindah ke puluhan',
          why: 'Simpanan dari satuan menambah nilai puluhan. Menghitung dari kiri membuat simpanan tertinggal.',
        },
      },
      {
        title: '2. Konsep Dasar Perkalian & Pembagian',
        explanation:
          'Perkalian adalah penjumlahan berulang untuk kelompok yang isinya sama banyak. Pembagian adalah kebalikannya: membagi seluruh benda ke beberapa tempat hingga tiap tempat sama banyak.',
        keyPoints: [
          '3 × 4 artinya 3 kotak berisi masing-masing 4: 4 + 4 + 4 = 12',
          '2 × 6 sama hasilnya dengan 6 × 2 = 12, tetapi gambar kelompoknya berbeda',
          '15 ÷ 3 berarti membagi 15 ke 3 anak sama rata → tiap anak dapat 5',
        ],
        comparisonTable: {
          title: 'Perbandingan × (Kali) vs ÷ (Bagi)',
          headers: ['Operasi', 'Artinya', 'Contoh Cerita', 'Kalimat Matematika'],
          rows: [
            ['Perkalian (×)', 'Penjumlahan berulang', '4 piring isi 5 kue', '4 × 5 = 20'],
            ['Pembagian (÷)', 'Bagi rata / kurang berulang', '20 kue dibagi ke 4 piring', '20 ÷ 4 = 5'],
          ],
        },
        realLifeTip: 'Saat makan permen bersama 3 temanmu, kamu sedang mempraktikkan pembagian sama rata!',
      },
      {
        title: '3. Mengenal Pecahan Sederhana (1/2 dan 1/4)',
        explanation:
          'Jika 1 pizza atau 1 lembar kertas dipotong menjadi bagian-bagian yang SAMA BESAR, setiap potongan disebut pecahan. Setengah (1/2) berarti 1 dari 2 potong sama besar; seperempat (1/4) berarti 1 dari 4 potong sama besar.',
        keyPoints: [
          'Angka atas = Pembilang (bagian yang diambil/diwarnai)',
          'Angka bawah = Penyebut (jumlah semua potongan sama besar)',
          'Jika potongannya tidak sama besar, bukan disebut 1/2!',
        ],
        interactiveDemo: 'fraction',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Perkalian sebagai Penjumlahan Berulang',
        problem: 'Ibu membeli 4 kantong kue. Setiap kantong berisi 5 kue. Berapa jumlah seluruh kue Ibu?',
        visual: {
          kind: 'pattern',
          mode: 'numbers',
          title: '4 Kantong × 5 Kue',
          tokens: [
            { label: '5', color: '#F59E0B' },
            { label: '5', color: '#F59E0B' },
            { label: '5', color: '#F59E0B' },
            { label: '5', color: '#F59E0B' },
          ],
        },
        steps: [
          'Tulis penjumlahan berulangnya: 5 + 5 + 5 + 5.',
          'Ubah ke perkalian: ada 4 kali angka 5 → 4 × 5.',
          'Hitung hasilnya: 5 + 5 = 10, + 5 = 15, + 5 = 20 kue.',
        ],
        finalAnswer: '20 kue',
      },
      {
        title: 'Contoh 2: Penjumlahan Bersusun Menyimpan',
        problem: 'Hitunglah hasil penjumlahan bersusun dari 38 + 25!',
        steps: [
          'Susun lurus ke bawah: 38 di atas, 25 di bawah.',
          'Jumlahkan satuan (kanan): 8 + 5 = 13 → tulis 3 di bawah satuan, simpan 1 ke puluhan.',
          'Jumlahkan puluhan (kiri) + simpanan: 1 + 3 + 2 = 6 → gabung menjadi 63.',
        ],
        finalAnswer: '63',
      },
    ],
    checkQuestions: [
      {
        question: 'Bentuk perkalian yang tepat untuk 7 + 7 + 7 adalah ...',
        options: ['3 × 7 = 21', '7 × 7 = 49', '4 × 7 = 28', '3 + 7 = 10'],
        correctIndex: 0,
        explanation: 'Bilangan 7 dijumlahkan sebanyak 3 kali, sehingga ditulis 3 × 7 = 21.',
      },
      {
        question: '18 pensil dibagikan sama rata kepada 3 anak. Setiap anak memperoleh ...',
        options: ['6 pensil', '5 pensil', '15 pensil', '9 pensil'],
        correctIndex: 0,
        explanation: '18 ÷ 3 = 6 pensil tiap anak (cek: 6 + 6 + 6 = 18).',
      },
      {
        question: 'Satu buah apel utuh dibelah menjadi 2 bagian sama besar. Satu belahan bernilai ...',
        options: ['1/2', '1/4', '2/1', '1/3'],
        correctIndex: 0,
        explanation: '1 bagian dari 2 belahan sama besar adalah pecahan 1/2 (setengah).',
      },
    ],
  },
  {
    id: 'kelas2_aljabar',
    grade: 'kelas2',
    phase: 'Fase A',
    element: 'aljabar',
    title: 'Mencari Nilai Belum Diketahui (Kotak □)',
    summary: 'Menentukan nilai yang belum diketahui (□) pada kalimat matematika penjumlahan dan pengurangan sederhana.',
    objectives: [
      'Menemukan bilangan di dalam kotak kosong pada penjumlahan (a + □ = b atau □ + a = b)',
      'Menemukan bilangan di dalam kotak kosong pada pengurangan (□ − a = b atau a − □ = b)',
      'Menguji kebenaran jawaban dengan memasukkannya kembali ke kalimat matematika',
    ],
    formulaBox: {
      label: 'Trik Neraca Seimbang □',
      content: 'Jika a + □ = b → □ = b − a • Jika a − □ = b → □ = a − b • Jika □ − a = b → □ = b + a.',
    },
    sections: [
      {
        title: '1. Makna Tanda Sama Dengan (=) dan Kotak □',
        explanation:
          'Tanda sama dengan (=) berarti sisi kiri dan sisi kanan mempunyai nilai yang sama berat seperti timbangan seimbang. Kotak kosong (□) melambangkan bilangan tersembunyi yang membuat kedua sisi seimbang.',
        keyPoints: [
          'Contoh: 12 + □ = 20 berarti 12 ditambah berapa supaya seimbang dengan 20',
          'Penjumlahan mencari total keseluruhan, pengurangan mencari selisih atau sisa',
        ],
        visual: {
          kind: 'pattern',
          mode: 'numbers',
          title: 'Temukan Angka Rahasia: 18 + □ = 25',
          tokens: [
            { label: '18', color: '#1CB0F6' },
            { label: '+', color: '#64748B' },
            { label: '?', color: '#F59E0B' },
            { label: '=', color: '#64748B' },
            { label: '25', color: '#58CC02' },
          ],
        },
        comparisonTable: {
          title: 'Rumus Cepat Kotak Kosong □',
          headers: ['Bentuk Soal', 'Cara Mencari □', 'Contoh Nyata'],
          rows: [
            ['a + □ = b', '□ = b − a', '15 + □ = 23 → □ = 23 − 15 = 8'],
            ['□ + a = b', '□ = b − a', '□ + 9 = 20 → □ = 20 − 9 = 11'],
            ['a − □ = b', '□ = a − b', '30 − □ = 12 → □ = 30 − 12 = 18'],
            ['□ − a = b', '□ = b + a', '□ − 7 = 14 → □ = 14 + 7 = 21'],
          ],
        },
      },
      {
        title: '2. Lab Neraca: Uji Berbagai Kalimat □',
        explanation:
          'Gunakan papan interaktif ini untuk mencoba pola penambahan dan pengurangan dengan □. Perhatikan bagaimana operasi kebalikan selalu menemukan nilai □ dengan cepat!',
        keyPoints: [
          'Jika yang dicari bagian penjumlahan → gunakan pengurangan',
          'Jika yang dicari bilangan paling depan sebelum dikurangi (□ − a = b) → jumlahkan!',
        ],
        interactiveDemo: 'missing_box',
        commonMistake: {
          wrong: 'Pada soal □ − 8 = 15, langsung mengurangi 15 − 8 = 7',
          right: '□ adalah angka sebelum dikurangi 8, jadi □ pasti lebih besar: 15 + 8 = 23',
          why: 'Selalu cek hasil ke soal: 7 − 8 tidak bisa 15, sedangkan 23 − 8 = 15 (Benar!).',
        },
      },
      {
        title: '3. Mengubah Soal Cerita Menjadi Kalimat □',
        explanation:
          'Banyak teka-teki harian berbentuk mencari bilangan yang belum diketahui. Baca pelan kalimatnya, tandai mana angka awal, apa yang bertambah/berkurang, dan angka akhirnya.',
        keyPoints: [
          '"Diberikan lagi / bertambah" → tanda (+)',
          '"Dimakan / pecah / diambil" → tanda (−)',
          'Taruh □ di bagian yang ditanyakan soal',
        ],
        realLifeTip: 'Jika di dompetmu tadinya ada Rp10.000, lalu diberi Ayah sehingga sekarang jadi Rp25.000, kamu otomatis menghitung 10.000 + □ = 25.000!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Mencari Bagian yang Hilang (a + □ = b)',
        problem: 'Di kelas sudah ada 19 kursi. Agar cukup untuk 28 siswa, berapa kursi tambahan (□) yang harus dibawa ke kelas?',
        steps: [
          'Tulis kalimat matematikanya: 19 + □ = 28.',
          'Karena diketahui penjumlahan, cari selisihnya dengan mengurangi: □ = 28 − 19.',
          'Hitung 28 − 19 = 9. Cek: 19 + 9 = 28 (tepat!).',
        ],
        finalAnswer: '9 kursi tambahan',
      },
      {
        title: 'Contoh 2: Mencari Jumlah Mula-Mula (□ − a = b)',
        problem: 'Ibu menggoreng beberapa pastel. Setelah 12 pastel dimakan keluarga, masih tersisa 14 pastel di piring. Berapa pastel gorengan Ibu mula-mula?',
        steps: [
          'Tulis kalimat matematikanya: □ − 12 = 14.',
          'Bilangan awal sebelum dimakan pasti paling banyak, jadi tambahkan: □ = 14 + 12.',
          'Hitung 14 + 12 = 26. Cek: 26 − 12 = 14 (cocok!).',
        ],
        finalAnswer: '26 pastel',
      },
    ],
    checkQuestions: [
      {
        question: 'Nilai □ pada kalimat 16 + □ = 30 adalah ...',
        options: ['14', '46', '16', '24'],
        correctIndex: 0,
        explanation: '□ = 30 − 16 = 14.',
      },
      {
        question: 'Nilai □ pada kalimat 50 − □ = 32 adalah ...',
        options: ['18', '82', '28', '22'],
        correctIndex: 0,
        explanation: '□ = 50 − 32 = 18 (cek: 50 − 18 = 32).',
      },
      {
        question: 'Jika □ − 9 = 21, maka nilai □ adalah ...',
        options: ['30', '12', '29', '19'],
        correctIndex: 0,
        explanation: '□ = 21 + 9 = 30 (cek: 30 − 9 = 21).',
      },
    ],
  },
  {
    id: 'kelas2_pengukuran',
    grade: 'kelas2',
    phase: 'Fase A',
    element: 'pengukuran',
    title: 'Satuan Baku (cm, m, g, kg) & Jam Analog/Digital',
    summary: 'Mengukur panjang dan berat dengan satuan baku (cm, m, gram, kg) serta membaca jam analog dan digital.',
    objectives: [
      'Membaca alat ukur panjang baku (penggaris cm, meteran m) dari titik nol',
      'Membaca ukuran berat baku dalam kilogram (kg) dan gram (g)',
      'Membaca dan menyamakan penulisan jam analog dengan jam digital',
    ],
    formulaBox: {
      label: 'Satuan Baku & Jam',
      content: '1 m = 100 cm • 1 kg = 1.000 gram • Jarum pendek = Jam, Jarum panjang = Menit (lompat 1 angka = +5 menit; angka 12 = :00, angka 6 = :30).',
    },
    sections: [
      {
        title: '1. Mengukur Panjang & Berat dengan Alat Ukur Baku',
        explanation:
          'Alat ukur baku memberi hasil yang selalu sama di mana saja. Gunakan penggaris (cm) untuk benda kecil seperti pensil, meteran (m) untuk pintu/kain, dan timbangan (kg atau gram) untuk berat gula dan buah.',
        keyPoints: [
          'Selalu mulai pengukuran penggaris dari garis angka 0, bukan dari tepi plastik penggaris!',
          'Jika benda diletakkan dari angka 2 ke angka 9, panjangnya = 9 − 2 = 7 cm',
          'Gram (g) untuk benda ringan (cabai, kue); Kilogram (kg) untuk benda berat (beras, semangka)',
        ],
        visual: {
          kind: 'measurement',
          tool: 'ruler',
          mode: 'read',
          objectName: 'Pensil Tulis',
          value: 9,
          unit: 'cm',
          targetUnit: 'cm',
          maxScale: 12,
        },
        commonMistake: {
          wrong: 'Meletakkan ujung penghapus di angka 1 penggaris lalu membaca ujung kanannya sebagai panjang penuh',
          right: 'Mulai dari angka 0! Atau kurangi angka akhir dengan angka awal',
          why: 'Angka 0 ke 1 sudah dihitung 1 cm, jadi memulai di angka 1 membuat bacaan kelebihan 1 cm.',
        },
      },
      {
        title: '2. Membaca Jam Analog & Jam Digital',
        explanation:
          'Jam analog memakai dua jarum penunjuk yang berputar. Jarum pendek menunjuk angka JAM, sedangkan jarum panjang menunjuk MENIT (angka 12 = menit :00, angka 3 = :15, angka 6 = :30, angka 9 = :45). Coba putar jarum jam di bawah!',
        keyPoints: [
          'Jika jarum panjang di angka 6, jarum pendek berada di tengah-tengah antara dua angka jam',
          'Contoh: tengah antara 4 dan 5 + jarum panjang di 6 → 04:30',
          'Jam digital langsung menuliskan angka jam : menit (contoh 07:15)',
        ],
        interactiveDemo: 'clock',
        comparisonTable: {
          title: 'Pasangan Posisi Jarum Panjang & Menit',
          headers: ['Posisi Jarum Panjang', 'Menitnya', 'Contoh Jam 8 Lebih...'],
          rows: [
            ['Menunjuk angka 12', ':00 (Tepat)', '08:00 (Pukul delapan tepat)'],
            ['Menunjuk angka 3', ':15 (Seperempat)', '08:15'],
            ['Menunjuk angka 6', ':30 (Setengah)', '08:30'],
            ['Menunjuk angka 9', ':45', '08:45'],
          ],
        },
      },
      {
        title: '3. Memilih Satuan Ukur yang Tepat',
        explanation:
          'Kita harus pintar memilih satuan yang sesuai ukuran bendanya supaya angkanya mudah dibaca.',
        keyPoints: [
          'Tinggi badan dan panjang lemari → meter (m) atau sentimeter (cm)',
          'Berat telur, tepung, dan badan kita → gram (g) dan kilogram (kg)',
        ],
        realLifeTip: 'Lihat label kemasan susu atau mi di dapurmu: berat bersih ditulis memakai g (gram), sedangkan isi minumannya ditulis ml atau liter!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Membaca Jam Analog Sore Hari',
        problem: 'Jarum pendek menunjuk di antara angka 4 dan 5, sedangkan jarum panjang tepat di angka 6. Pukul berapakah yang ditunjukkan jam tersebut?',
        visual: {
          kind: 'clock',
          hour: 4,
          minute: 30,
          activityLabel: 'Waktu Belajar Sore',
        },
        steps: [
          'Perhatikan jarum pendek: sudah melewati angka 4 tapi belum sampai ke 5 → jam 04.',
          'Perhatikan jarum panjang di angka 6: kalikan dengan 5 menit → 6 × 5 = 30 menit.',
          'Gabungkan jam dan menit menjadi 04:30.',
        ],
        finalAnswer: 'Pukul 04:30 (setengah lima)',
      },
      {
        title: 'Contoh 2: Membaca Penggaris Tidak Mulai dari Nol',
        problem: 'Seutas tali diukur pada penggaris patah: ujung kiri di angka 3 cm dan ujung kanan di angka 11 cm. Berapa cm panjang tali sebenarnya?',
        steps: [
          'Catat posisi awal tali = 3 cm dan posisi akhir = 11 cm.',
          'Karena tidak dimulai dari 0, kurangi angka akhir dengan angka awal.',
          'Hitung: 11 − 3 = 8 cm.',
        ],
        finalAnswer: '8 cm',
      },
    ],
    checkQuestions: [
      {
        question: 'Jika jarum pendek menunjuk angka 9 dan jarum panjang di angka 12, penulisan jam digitalnya adalah ...',
        options: ['09:00', '12:09', '09:12', '09:30'],
        correctIndex: 0,
        explanation: 'Jarum pendek di 9 berarti jam 09, dan jarum panjang di 12 berarti menit ke-00 → 09:00.',
      },
      {
        question: 'Alat dan satuan yang paling pas untuk menimbang 2 kantong beras adalah ...',
        options: ['Timbangan dengan satuan kilogram (kg)', 'Penggaris dengan satuan cm', 'Jam dengan satuan menit', 'Jengkal tangan'],
        correctIndex: 0,
        explanation: 'Berat beras cukup berat sehingga diukur memakai timbangan bersatuan kilogram (kg).',
      },
      {
        question: 'Jarum panjang berada di angka 3 dan jarum pendek lewat sedikit dari angka 7. Jam menunjukkan pukul ...',
        options: ['07:15', '07:03', '03:35', '07:30'],
        correctIndex: 0,
        explanation: 'Angka 3 pada jarum panjang artinya 3 × 5 = 15 menit, sehingga pukul 07:15.',
      },
    ],
  },
  {
    id: 'kelas2_geometri',
    grade: 'kelas2',
    phase: 'Fase A',
    element: 'geometri',
    title: 'Ciri Bangun Datar/Ruang & Posisi Benda',
    summary: 'Mengidentifikasi ciri sisi dan sudut bangun datar/ruang serta menentukan posisi benda (kanan, kiri, depan, belakang).',
    objectives: [
      'Menghitung jumlah sisi, titik sudut, dan mengenal ciri bangun datar',
      'Mengenal ciri permukaan datar vs lengkung pada bangun ruang',
      'Menentukan posisi benda memakai kata kanan, kiri, depan, dan belakang',
    ],
    formulaBox: {
      label: 'Ciri Bangun & Arah Posisi',
      content: 'Sisi = garis pembatas tepi • Titik sudut = pojok pertemuan 2 sisi • Arah (kanan/kiri/depan/belakang) selalu dilihat dari arah hadap pengamat.',
    },
    sections: [
      {
        title: '1. Menghitung Ciri-Ciri Bangun Datar & Bangun Ruang',
        explanation:
          'Bangun datar memiliki garis pembatas (sisi) dan pojok tajam (titik sudut). Segitiga punya 3 sisi & 3 titik sudut, sedangkan segiempat punya 4 sisi & 4 titik sudut. Pada bangun ruang kubus/balok ada sisi datar, sedangkan bola dan tabung berselimut lengkung.',
        keyPoints: [
          'Persegi: 4 sisi SAMA panjang dan 4 titik sudut',
          'Persegi panjang: 4 sisi, 2 pasang sisi berhadapan sama panjang',
          'Segitiga: selalu 3 sisi dan 3 titik sudut',
        ],
        visual: {
          kind: 'geometry',
          shape: 'triangle',
          metric: 'sides',
          width: 4,
          sides: [5, 5, 5],
          unit: 'cm',
          shapeName: 'Segitiga',
        },
        comparisonTable: {
          title: 'Tabel Ciri Bangun Datar',
          headers: ['Bangun Datar', 'Banyak Sisi', 'Titik Sudut', 'Ciri Khusus'],
          rows: [
            ['Segitiga', '3 sisi', '3 titik sudut', 'Dibentuk 3 garis lurus tertutup'],
            ['Persegi', '4 sisi', '4 titik sudut', 'Semua 4 sisi sama panjang'],
            ['Persegi Panjang', '4 sisi', '4 titik sudut', 'Sisi berhadapan sama panjang'],
            ['Lingkaran', '1 sisi lengkung', '0 titik sudut', 'Tidak bersudut, bulat penuh'],
          ],
        },
      },
      {
        title: '2. Menentukan Posisi Benda (Kanan, Kiri, Depan, Belakang)',
        explanation:
          'Untuk menjelaskan posisi suatu benda, tentukan dulu siapa yang menjadi patokan dan ke mana ia menghadap. Arah hadap = DEPAN; punggung = BELAKANG; tangan menulis umumnya KANAN, lawannya KIRI.',
        keyPoints: [
          'Jika menghadap ke papan tulis: papan tulis di DEPAN, tembok belakang kelas di BELAKANG',
          'Jika posisi A ada di sebelah kanan B, maka dari titik pandang A, benda B ada di sebelah KIRINYA!',
        ],
        realLifeTip: 'Saat berbaris upacara di halaman sekolah, teman di sebelah tangan kananmu berada di posisi KANAN, dan barisan di hadapanmu di posisi DEPAN!',
        commonMistake: {
          wrong: 'Menganggap arah "kanan" milik boneka yang menghadap ke kita sama dengan tangan kanan kita sendiri',
          right: 'Putar posisi mengikuti arah hadap si pengamat/bendanya, atau nyatakan sudut pandang ("dari arah pengamat")',
          why: 'Jika seseorang berhadapan dengan kita, tangan kanan dia berhadapan dengan tangan kiri kita.',
        },
      },
      {
        title: '3. Lab Eksplorasi Ciri Bangun',
        explanation:
          'Klik berbagai tombol bangun datar dan bangun ruang di bawah untuk membandingkan sifat serta contoh nyatanya!',
        keyPoints: [
          'Cek Kubus dan Balok: keduanya punya 6 sisi datar dan 8 pojok',
          'Cek Tabung dan Bola: punya sisi lengkung agar bisa menggelinding',
        ],
        interactiveDemo: 'shape_explorer',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Mengurutkan Posisi Kanan–Kiri di Meja',
        problem: 'Di meja belajar dari pandanganmu: lampu duduk di paling kiri, buku di tengah, dan kotak pensil di paling kanan. Di sebelah manakah letak buku jika dilihat dari lampu duduk?',
        steps: [
          'Gambarkan urutan benda dari kiri ke kanan: [Lampu] — [Buku] — [Kotak Pensil].',
          'Berdirilah seolah di posisi Lampu dan lihat ke arah Buku.',
          'Karena Buku berada setelah Lampu ke arah kanan, Buku ada di sebelah KANAN lampu duduk.',
        ],
        finalAnswer: 'Di sebelah kanan lampu duduk',
      },
      {
        title: 'Contoh 2: Membedakan Persegi dan Persegi Panjang',
        problem: 'Sebuah bingkai foto memiliki 4 sisi yang ukurannya semua sama panjang yaitu 15 cm dan 4 pojok siku-siku. Apa nama bangun datar bingkai itu?',
        steps: [
          'Hitung banyak sisinya: ada 4 sisi → kelompok segiempat.',
          'Periksa panjang sisinya: keempat sisinya sama panjang (15 cm).',
          'Segiempat dengan keempat sisi sama panjang adalah Persegi.',
        ],
        finalAnswer: 'Persegi',
      },
    ],
    checkQuestions: [
      {
        question: 'Bangun datar yang memiliki 4 sisi tetapi panjang keempat sisinya TIDAK semuanya sama (ada 2 panjang dan 2 lebar) adalah ...',
        options: ['Persegi Panjang', 'Persegi', 'Segitiga', 'Lingkaran'],
        correctIndex: 0,
        explanation: 'Persegi panjang memiliki 2 pasang sisi berhadapan yang panjang dan lebarnya berbeda.',
      },
      {
        question: 'Di rak buku: Kamus berada di sebelah kanan Novel. Berarti Novel berada di sebelah ... Kamus.',
        options: ['Kiri', 'Depan', 'Atas', 'Kanan'],
        correctIndex: 0,
        explanation: 'Jika Kamus di kanan Novel, maka kebalikannya Novel ada di sebelah kiri Kamus.',
      },
      {
        question: 'Bangun ruang berikut yang seluruh permukaannya berbentuk lengkung dan punya 0 titik sudut adalah ...',
        options: ['Bola', 'Kubus', 'Balok', 'Tabung'],
        correctIndex: 0,
        explanation: 'Bola hanya punya 1 sisi melengkung sempurna tanpa rusuk maupun titik sudut.',
      },
    ],
  },
  {
    id: 'kelas2_data_peluang',
    grade: 'kelas2',
    phase: 'Fase A',
    element: 'data_peluang',
    title: 'Tabel Turus (Tally) & Piktogram',
    summary: 'Mengumpulkan data hasil survei sederhana ke dalam tabel turus (||||/) dan piktogram.',
    objectives: [
      'Membaca dan menulis catatan turus berkelompok lima (||||/)',
      'Mengubah catatan turus menjadi tabel angka dan piktogram',
      'Menafsirkan total data, terbanyak, tersedikit, dan selisih dari tabel/piktogram',
    ],
    formulaBox: {
      label: 'Aturan Hitung Turus',
      content: 'Garis 1 s.d. 4 dibuat tegak (| || ||| ||||) • Garis ke-5 dibuat miring memotong 4 garis (||||/) = TEPAT 5!',
    },
    sections: [
      {
        title: '1. Mengenal Catatan Turus (Ikat Lima)',
        explanation:
          'Saat mencatat suara pemilihan ketua kelas satu per satu, menulis angka langsung sering tercoret saat suara baru masuk. Jadi kita memakai TURUS: satu coretan tegak untuk 1 suara, lalu coretan miring di hitungan ke-5 agar cepat dihitung kelipatan lima.',
        keyPoints: [
          '||||/ = 5 suara',
          '||||/  ||| = 5 + 3 = 8 suara',
          '||||/  ||||/  || = 5 + 5 + 2 = 12 suara',
        ],
        comparisonTable: {
          title: 'Contoh Membaca Turus ke Angka',
          headers: ['Warna Favorit', 'Catatan Turus', 'Jumlah (Frekuensi)'],
          rows: [
            ['Biru', '||||/  ||', '7 siswa'],
            ['Merah', '||||', '4 siswa'],
            ['Hijau', '||||/  ||||/', '10 siswa'],
          ],
        },
        commonMistake: {
          wrong: 'Menghitung satu ikat penuh ||||/ sebagai 4 atau 6 garis',
          right: 'Setiap ikat yang tercoret garis miring selalu bernilai TEPAT 5',
          why: 'Ada 4 garis tegak + 1 garis miring pengikat = total 5 garis.',
        },
      },
      {
        title: '2. Menyajikan Data ke Piktogram',
        explanation:
          'Setelah total dari turus didapat, data dapat digambar menjadi piktogram yang menarik seperti koleksi buku perpustakaan kelas di bawah ini.',
        keyPoints: [
          'Pastikan jumlah gambar tiap baris sama persis dengan jumlah pada tabel turus',
          'Tambahkan judul yang jelas agar pembaca mengerti isi datanya',
        ],
        visual: {
          kind: 'chart',
          chartType: 'pictogram',
          title: 'Koleksi Buku Cerita Kelas 2',
          iconSymbol: 'book',
          items: [
            { label: 'Fabel', value: 7, color: '#1CB0F6' },
            { label: 'Komik', value: 5, color: '#8B5CF6' },
            { label: 'Sains', value: 4, color: '#58CC02' },
          ],
        },
      },
      {
        title: '3. Lab Turus & Piktogram Otomatis',
        explanation:
          'Klik tab "Turus" pada simulator di bawah, lalu tambah atau kurangi angka buahnya untuk melihat garis turus ikat-lima muncul otomatis!',
        keyPoints: [
          'Perhatikan bagaimana hitungan ke-5 langsung mengikat garis menjadi ||||/',
          'Bandingkan tampilan Piktogram, Turus, dan Batang untuk data yang sama',
        ],
        interactiveDemo: 'data_chart_builder',
        realLifeTip: 'Pada saat pemilihan ketua kelas di sekolah, papan tulis selalu memakai catatan turus ||||/ saat penghitungan suara!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Menghitung Total dari Piktogram',
        problem: 'Pada piktogram Koleksi Buku Cerita Kelas 2: Fabel = 7, Komik = 5, Sains = 4. Berapa jumlah seluruh buku yang didata?',
        steps: [
          'Baca nilai tiap jenis buku: Fabel 7, Komik 5, Sains 4.',
          'Tambahkan dua yang pertama: 7 + 5 = 12 buku.',
          'Tambahkan kelompok terakhir: 12 + 4 = 16 buku.',
        ],
        finalAnswer: '16 buku',
      },
      {
        title: 'Contoh 2: Membaca Tabel Turus Kelas',
        problem: 'Catatan suara piket bersih: Hari Rabu tertulis ||||/  ||||/  | dan Hari Kamis tertulis ||||/  |||. Berapa selisih suaranya?',
        steps: [
          'Ubah turus Rabu ke angka: 5 + 5 + 1 = 11 suara.',
          'Ubah turus Kamis ke angka: 5 + 3 = 8 suara.',
          'Hitung selisih: 11 − 8 = 3 suara.',
        ],
        finalAnswer: '3 suara',
      },
    ],
    checkQuestions: [
      {
        question: 'Nilai angka dari catatan turus ||||/  ||||/  |||| adalah ...',
        options: ['14', '15', '12', '10'],
        correctIndex: 0,
        explanation: '2 ikat penuh (5 + 5 = 10) ditambah 4 garis tegak = 14.',
      },
      {
        question: 'Tujuan garis miring ke-5 pada catatan turus adalah ...',
        options: [
          'Mengikat kelompok 5 agar mudah dihitung kelipatan 5',
          'Mencoret jawaban yang salah',
          'Mengurangi hasil survei sebanyak 1',
          'Menandai akhir permainan',
        ],
        correctIndex: 0,
        explanation: 'Kelompok 5 (||||/) membuat penghitungan banyak suara jauh lebih cepat dan tidak tertukar.',
      },
      {
        question: 'Dari data Fabel 7, Komik 5, dan Sains 4, buku yang paling sedikit jumlahnya adalah ...',
        options: ['Sains (4 buku)', 'Komik (5 buku)', 'Fabel (7 buku)'],
        correctIndex: 0,
        explanation: '4 adalah bilangan terkecil dibandingkan 5 dan 7, yaitu buku Sains.',
      },
    ],
  },
];
