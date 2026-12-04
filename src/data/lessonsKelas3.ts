import type { LearningLesson } from '../types/game';

export const LESSONS_KELAS_3: LearningLesson[] = [
  {
    id: 'kelas3_bilangan',
    grade: 'kelas3',
    phase: 'Fase B',
    element: 'bilangan',
    title: 'Bilangan 1.000, Operasi Hitung & Pecahan',
    summary: 'Bilangan cacah hingga 1.000, operasi +, −, ×, ÷, serta membandingkan pecahan berpenyebut sama atau pembilang satu.',
    objectives: [
      'Membaca, mengurutkan, dan menguraikan bilangan cacah hingga 1.000 (ratusan–puluhan–satuan)',
      'Menguasai penjumlahan, pengurangan, perkalian, dan pembagian bilangan cacah',
      'Membandingkan dua pecahan berpenyebut sama atau berpenyebut beda dengan pembilang 1',
    ],
    formulaBox: {
      label: 'Rumus Inti Kelas 3',
      content: 'Penyebut SAMA (contoh 3/6 vs 5/6): pembilang besar → lebih BESAR • Pembilang SATU (contoh 1/3 vs 1/6): penyebut KECIL → potongan lebih BESAR!',
    },
    sections: [
      {
        title: '1. Bilangan Cacah hingga 1.000 & Nilai Tempat Ratusan',
        explanation:
          'Di Kelas 3, bilangan meluas hingga ratusan dan 1.000 (seribu). Setiap bilangan tiga angka tersusun atas Ratusan (100), Puluhan (10), dan Satuan (1). Misalnya 475 berarti 400 + 70 + 5.',
        keyPoints: [
          '10 puluhan = 1 ratusan (100); 10 ratusan = 1 ribuan (1.000)',
          'Saat membandingkan 648 dan 652: ratusan sama (6), bandingkan puluhan (4 < 5) → 648 < 652',
          'Uang kertas Indonesia juga memakai ratusan hingga ribuan seperti Rp1.000 dan Rp2.000',
        ],
        visual: {
          kind: 'rupiah',
          banknotes: [
            { denom: 2000, count: 1 },
            { denom: 1000, count: 1 },
          ],
          mode: 'total',
          itemLabel: 'Total Rp3.000',
        },
        comparisonTable: {
          title: 'Aturan Membandingkan Pecahan',
          headers: ['Kondisi Pecahan', 'Contoh Soal', 'Cara Tepat Menjawab'],
          rows: [
            ['Penyebut sama', '2/5 dan 4/5', 'Bandingkan pembilangnya: 2 < 4, jadi 2/5 < 4/5'],
            ['Pembilang sama-sama 1', '1/3 dan 1/6', 'Makin KECIL penyebut, makin BESAR bagian: 1/3 > 1/6'],
          ],
        },
      },
      {
        title: '2. Operasi Hitung +, −, ×, ÷ Bilangan Cacah',
        explanation:
          'Perkalian dan pembagian saling berkebalikan. Jika kamu hafal 7 × 8 = 56, kamu otomatis tahu bahwa 56 ÷ 7 = 8 dan 56 ÷ 8 = 7! Bilangan berapa pun dikali 1 tetap sama, dikali 0 selalu 0.',
        keyPoints: [
          'Pembagian bersisa atau bersusun: bagi dari ratusan/puluhan lebih dulu',
          'Perkalian bersusun: kalikan satuan dulu, lalu puluhan, terakhir ratusan',
          'Sifat pertukaran perkalian: 8 × 4 = 4 × 8 = 32',
        ],
        realLifeTip: 'Saat kamu menabung Rp500 setiap hari selama 6 hari, total tabunganmu bisa dihitung cepat dengan 6 × 500 = Rp3.000!',
      },
      {
        title: '3. Lab Pecahan: Buktikan 1/2 > 1/4 > 1/8',
        explanation:
          'Banyak siswa keliru mengira 1/8 lebih besar dari 1/2 karena angka 8 lebih besar dari 2. Coba ubah penyebut di bawah dari 2 ke 4 lalu 8 (dengan pembilang tetap 1) dan lihat ukuran potongan pizzanya mengecil!',
        keyPoints: [
          'Pizza dibagi 2 orang mendapat potong jauh lebih besar daripada dibagi 8 orang',
          'Jika penyebut sama-sama 6, maka 5/6 pasti lebih besar dari 2/6',
        ],
        interactiveDemo: 'fraction',
        commonMistake: {
          wrong: 'Menjawab 1/5 > 1/2 hanya karena melihat angka 5 lebih besar dari angka 2',
          right: '1/5 < 1/2 karena benda yang sama dibagi menjadi 5 potongan pasti lebih kecil daripada dibagi 2',
          why: 'Penyebut menunjukkan berapa banyak bagian yang dibagi rata — makin banyak pembaginya, tiap potong makin kecil!',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Membandingkan Pecahan Pembilang Satu',
        problem: 'Lani mendapat 1/3 bagian kue bolu dan Edo mendapat 1/6 bagian kue yang sama besar. Siapa yang mendapat potongan lebih besar?',
        visual: {
          kind: 'fraction',
          shape: 'pizza',
          numerator: 1,
          denominator: 3,
        },
        steps: [
          'Bandingkan kedua pecahan: 1/3 dan 1/6 memiliki pembilang yang sama yaitu 1.',
          'Kue 1/3 hanya dibagi untuk 3 bagian, sedangkan kue 1/6 dibagi menjadi 6 potongan kecil.',
          'Karena 3 < 6, potongan 1/3 lebih besar dari 1/6 (1/3 > 1/6).',
        ],
        finalAnswer: 'Lani (1/3 > 1/6)',
      },
      {
        title: 'Contoh 2: Pembagian Bersusun Bilangan Cacah',
        problem: 'Sebanyak 96 bibit bunga ditanam rata dalam 4 pot besar. Berapa bibit bunga dalam setiap pot?',
        steps: [
          'Tulis kalimat matematikanya: 96 ÷ 4 = ?',
          'Bagi puluhannya dulu: 9 puluhan ÷ 4 = 2 puluhan (2 × 4 = 8), sisa 1 puluhan.',
          'Gabung sisa 1 puluhan (10) + 6 satuan = 16, lalu bagi 4 → 16 ÷ 4 = 4. Total = 24.',
        ],
        finalAnswer: '24 bibit bunga per pot',
      },
    ],
    checkQuestions: [
      {
        question: 'Pada bilangan 749, angka 7 menempati nilai tempat ...',
        options: ['Ratusan (700)', 'Puluhan (70)', 'Satuan (7)', 'Ribuan (7.000)'],
        correctIndex: 0,
        explanation: 'Angka pertama di posisi tiga digit adalah ratusan, sehingga 7 bernilai 700.',
      },
      {
        question: 'Jika 9 × 6 = 54, maka hasil dari 54 ÷ 9 adalah ...',
        options: ['6', '9', '7', '5'],
        correctIndex: 0,
        explanation: 'Pembagian adalah kebalikan perkalian: 54 ÷ 9 = 6.',
      },
      {
        question: 'Tanda yang tepat untuk membandingkan 1/4 ... 1/2 adalah ...',
        options: ['< (lebih kecil)', '> (lebih besar)', '= (sama dengan)'],
        correctIndex: 0,
        explanation: 'Dibagi 4 potong (1/4) hasilnya lebih kecil daripada dibagi 2 potong (1/2), jadi 1/4 < 1/2.',
      },
    ],
  },
  {
    id: 'kelas3_aljabar',
    grade: 'kelas3',
    phase: 'Fase B',
    element: 'aljabar',
    title: 'Kalimat Matematika (+ dan −) Bilangan Cacah',
    summary: 'Menyelesaikan kalimat matematika penjumlahan dan pengurangan bilangan ratusan serta keluarga bilangannya.',
    objectives: [
      'Membuat keluarga kalimat matematika (fact family) dari 3 bilangan',
      'Menentukan nilai □ pada kalimat penjumlahan dan pengurangan bilangan ratusan',
      'Memeriksa keseimbangan sisi kiri dan sisi kanan tanda =',
    ],
    formulaBox: {
      label: 'Keluarga Bilangan (Fact Family)',
      content: 'Dari A + B = C berlaku: B + A = C • C − A = B • C − B = A! Gunakan sifat ini untuk mengisi kotak kosong pada bilangan ratusan.',
    },
    sections: [
      {
        title: '1. Kalimat Matematika Ratusan yang Hilang (□)',
        explanation:
          'Di Kelas 3, angka dalam kalimat matematika meningkat menjadi ratusan (sampai 1.000). Prinsipnya tetap sama persis dengan Kelas 2: pakai operasi kebalikan antara (+) dan (−) untuk mencari nilai kotak □.',
        keyPoints: [
          '150 + □ = 400 → □ = 400 − 150 = 250',
          '□ − 125 = 275 → □ = 275 + 125 = 400',
          'Selalu pastikan ruas kiri dan kanan sama besar setelah diisi',
        ],
        visual: {
          kind: 'pattern',
          mode: 'numbers',
          title: 'Kalimat Matematika: 120 + □ = 185',
          tokens: [
            { label: '120', color: '#1CB0F6' },
            { label: '+', color: '#64748B' },
            { label: '?', color: '#F59E0B' },
            { label: '=', color: '#64748B' },
            { label: '185', color: '#58CC02' },
          ],
        },
        comparisonTable: {
          title: 'Keluarga Kalimat dari 120, 80, dan 200',
          headers: ['Bentuk Operasi', 'Kalimat Matematika'],
          rows: [
            ['Penjumlahan 1', '120 + 80 = 200'],
            ['Penjumlahan 2', '80 + 120 = 200'],
            ['Pengurangan 1', '200 − 120 = 80'],
            ['Pengurangan 2', '200 − 80 = 120'],
          ],
        },
      },
      {
        title: '2. Menyeimbangkan Kedua Sisi (=) dengan Ekspresi Setara',
        explanation:
          'Kadang tanda (=) berada di tengah dua operasi hitung, misalnya 100 + 50 = 200 − □. Caranya: hitung dulu sisi yang lengkap (100 + 50 = 150), baru cari kotak supaya sisi satunya juga jadi 150!',
        keyPoints: [
          'Langkah 1: Hitung sisi yang sudah penuh angkanya',
          'Langkah 2: Selesaikan sisi yang masih punya □ agar hasilnya sama',
        ],
        interactiveDemo: 'missing_box',
        commonMistake: {
          wrong: 'Pada 40 + 20 = □ + 15, langsung menuliskan □ = 60 tanpa melihat + 15 di kanan',
          right: 'Hitung kiri dulu: 40 + 20 = 60, lalu samakan ke kanan: 60 = □ + 15 → □ = 45',
          why: 'Tanda = bukan sekadar "jawabannya adalah", melainkan tanda timbangan bahwa ruas kiri dan kanan sama persis nilainya.',
        },
      },
      {
        title: '3. Menerapkan pada Masalah Persediaan & Jual Beli',
        explanation:
          'Kalimat matematika banyak dipakai penjaga toko, perpustakaan, dan petani untuk mengetahui jumlah barang yang terjual atau ditambahkan.',
        keyPoints: [
          'Stok awal + kiriman baru = stok akhir',
          'Stok awal − terjual = sisa stok',
        ],
        realLifeTip: 'Jika di celengan tadinya ada Rp15.000 lalu sekarang isinya Rp23.000, berarti uang yang baru kamu masukkan adalah 23.000 − 15.000 = Rp8.000!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Penjumlahan Ratusan Tidak Diketahui',
        problem: 'Perpustakaan memiliki 250 buku cerita. Setelah datang kiriman buku baru (□), total buku menjadi 415. Berapa banyak buku baru yang datang?',
        steps: [
          'Tulis kalimat matematikanya: 250 + □ = 415.',
          'Gunakan operasi kebalikan: □ = 415 − 250.',
          'Hitung pengurangan bersusun: 415 − 250 = 165 buku baru.',
        ],
        finalAnswer: '165 buku baru',
      },
      {
        title: 'Contoh 2: Kalimat Setara Dua Operasi',
        problem: 'Tentukan nilai □ agar kalimat 120 + 80 = 350 − □ menjadi seimbang benar!',
        steps: [
          'Hitung dulu sisi kiri yang lengkap: 120 + 80 = 200.',
          'Tulis ulang menjadi 200 = 350 − □.',
          'Cari □ = 350 − 200 = 150. Cek: 350 − 150 = 200 (seimbang!).',
        ],
        finalAnswer: '150',
      },
    ],
    checkQuestions: [
      {
        question: 'Nilai □ pada kalimat 240 + □ = 500 adalah ...',
        options: ['260', '740', '240', '360'],
        correctIndex: 0,
        explanation: '□ = 500 − 240 = 260.',
      },
      {
        question: 'Jika □ − 125 = 275, maka nilai □ adalah ...',
        options: ['400', '150', '390', '425'],
        correctIndex: 0,
        explanation: '□ = 275 + 125 = 400.',
      },
      {
        question: 'Agar kalimat 70 + 30 = □ + 45 benar, maka nilai □ adalah ...',
        options: ['55', '100', '145', '65'],
        correctIndex: 0,
        explanation: 'Kiri = 100, maka □ + 45 = 100 → □ = 100 − 45 = 55.',
      },
    ],
  },
  {
    id: 'kelas3_pengukuran',
    grade: 'kelas3',
    phase: 'Fase B',
    element: 'pengukuran',
    title: 'Konversi Satuan (m–cm, kg–g), Waktu & Sudut',
    summary: 'Hubungan antarsatuan panjang (m, cm), berat (kg, gram), waktu, serta mengenal konsep sudut.',
    objectives: [
      'Mengubah satuan meter (m) ke sentimeter (cm) dan sebaliknya',
      'Mengubah satuan kilogram (kg) ke gram (g) dan sebaliknya',
      'Menghitung durasi waktu serta membedakan sudut lancip, siku-siku, dan tumpul',
    ],
    formulaBox: {
      label: 'Konversi Inti Kelas 3',
      content: '1 m = 100 cm • 1 kg = 1.000 gram • 1 jam = 60 menit • 1 menit = 60 detik • Siku-siku = 90°, Lancip < 90°, Tumpul > 90°.',
    },
    sections: [
      {
        title: '1. Hubungan Antarsatuan Panjang, Berat & Waktu',
        explanation:
          'Untuk mengubah meter ke cm kalikan 100, dan sebaliknya bagi 100. Untuk mengubah kilogram ke gram kalikan 1.000, dan sebaliknya bagi 1.000. Gunakan kalkulator geser di bawah ini untuk melatih konversi!',
        keyPoints: [
          '3 m = 300 cm • 450 cm = 4 m 50 cm',
          '2 kg 500 g = 2.000 g + 500 g = 2.500 g',
          '1 jam 30 menit = 60 + 30 = 90 menit',
        ],
        interactiveDemo: 'unit_converter',
        comparisonTable: {
          title: 'Tabel Hubungan Antarsatuan Kelas 3',
          headers: ['Besaran', 'Kesetaraan Baku', 'Contoh Konversi'],
          rows: [
            ['Panjang', '1 m = 100 cm', '5 m = 500 cm | 250 cm = 2 m 50 cm'],
            ['Berat', '1 kg = 1.000 gram', '3 kg = 3.000 g | 1.500 g = 1,5 kg'],
            ['Waktu', '1 jam = 60 menit', '2 jam = 120 menit'],
          ],
        },
        commonMistake: {
          wrong: 'Menyamakan tangga panjang dan berat: mengira 1 kg = 100 gram',
          right: '1 m = 100 cm (×100), sedangkan 1 kg = 1.000 gram (×1.000)',
          why: 'Kata "kilo" selalu berarti seribu (1.000), sedangkan "senti" berarti seperseratus (100 dalam 1 meter).',
        },
      },
      {
        title: '2. Menghitung Durasi Waktu Kegiatan',
        explanation:
          'Lama suatu kegiatan (durasi) dihitung dari waktu selesai dikurangi waktu mulai. Hati-hati! Satu jam berisi 60 menit (bukan 100 menit).',
        keyPoints: [
          'Mulai pukul 08:00 selesai pukul 10:30 → lamanya 2 jam 30 menit',
          'Jika melewati jam utuh, hitung dulu sisa menit ke jam bulat terdekat',
        ],
        visual: {
          kind: 'measurement',
          tool: 'scale',
          mode: 'convert',
          objectName: 'Konversi Berat ke Gram',
          value: 2,
          unit: 'kg',
          targetUnit: 'g',
        },
      },
      {
        title: '3. Mengenal Konsep & Jenis Sudut',
        explanation:
          'Sudut terbentuk saat dua garis lurus (kaki sudut) bertemu di satu titik pangkal (titik sudut). Sudut bisa diukur dengan satuan derajat (°). Geser sudut pada busur interaktif di bawah ini!',
        keyPoints: [
          'Sudut Siku-Siku: tepat 90°, tegak lurus seperti pojok kertas',
          'Sudut Lancip: lebih kecil/sempit dari siku-siku (< 90°)',
          'Sudut Tumpul: lebih terbuka/lebar dari siku-siku (91° s.d. 179°)',
        ],
        interactiveDemo: 'angle',
        realLifeTip: 'Saat jam menunjuk pukul 03:00 tepat, jarum pendek dan jarum panjang membentuk sudut SIKU-SIKU (90°)!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Menggabung Dua Satuan Berat Berbeda',
        problem: 'Ibu membeli 3 kg beras dan 450 gram gula merah. Berapa gram total berat belanjaan Ibu?',
        steps: [
          'Satuan yang diminta adalah gram (g), maka ubah dulu kilogram ke gram.',
          '3 kg = 3 × 1.000 = 3.000 gram.',
          'Jumlahkan dengan gula merah: 3.000 + 450 = 3.450 gram.',
        ],
        finalAnswer: '3.450 gram',
      },
      {
        title: 'Contoh 2: Mengklasifikasi Sudut',
        problem: 'Pintu dibuka agak sempit membentuk sudut 45°. Termasuk jenis sudut apakah bukaan pintu tersebut?',
        visual: {
          kind: 'angle',
          degrees: 45,
          showProtractor: false,
          mode: 'classify',
        },
        steps: [
          'Bandingkan besar sudut 45° dengan patokan sudut siku-siku (90°).',
          'Karena 45° < 90°, bentuknya lebih sempit/runcing daripada pojok siku-siku.',
          'Sudut yang kurang dari 90° disebut Sudut Lancip.',
        ],
        finalAnswer: 'Sudut Lancip',
      },
    ],
    checkQuestions: [
      {
        question: 'Panjang pita 6 meter sama dengan ... sentimeter.',
        options: ['600 cm', '60 cm', '6.000 cm', '160 cm'],
        correctIndex: 0,
        explanation: '1 m = 100 cm, maka 6 × 100 = 600 cm.',
      },
      {
        question: 'Rudi belajar mulai pukul 19:00 dan selesai pukul 20:15. Lama Rudi belajar adalah ...',
        options: ['1 jam 15 menit', '2 jam 15 menit', '45 menit', '1 jam 45 menit'],
        correctIndex: 0,
        explanation: 'Dari 19:00 ke 20:00 adalah 1 jam, lalu tambah 15 menit → 1 jam 15 menit.',
      },
      {
        question: 'Sudut yang ukurannya lebih besar dari 90° (lebih lebar dari sudut siku-siku) disebut sudut ...',
        options: ['Tumpul', 'Lancip', 'Siku-siku', 'Nol'],
        correctIndex: 0,
        explanation: 'Sudut tumpul ukurannya antara 90° dan 180°.',
      },
    ],
  },
  {
    id: 'kelas3_geometri',
    grade: 'kelas3',
    phase: 'Fase B',
    element: 'geometri',
    title: 'Unsur Bangun Datar (Sisi, Sudut & Titik Sudut)',
    summary: 'Mengidentifikasi unsur pembentuk bangun datar: ruas garis sisi, daerah sudut, dan titik sudut pojok.',
    objectives: [
      'Membedakan arti sisi, sudut, dan titik sudut pada bangun datar',
      'Menghitung banyak sisi, sudut, dan titik sudut berbagai segi-N (segitiga s.d. segienam)',
      'Mengenal konsep panjang keliling dengan menjumlahkan semua sisi bangun datar',
    ],
    formulaBox: {
      label: 'Tiga Unsur & Rumus Keliling',
      content: 'Sisi = garis tepi lurus • Titik sudut = pojok pertemuan • Sudut = ruang bukaan di pojok dalam • Pada bangun datar beraturan: Banyak Sisi = Banyak Sudut = Banyak Titik Sudut!',
    },
    sections: [
      {
        title: '1. Membedakan Sisi, Sudut, dan Titik Sudut',
        explanation:
          'Bayangkan sebuah bingkai foto: kayu tepi pembatasnya adalah SISI; paku lancip di pojok tempat dua kayu bertemu adalah TITIK SUDUT; dan bagian pojok di dalam antara dua sisi adalah SUDUT.',
        keyPoints: [
          'Garis lurus yang membatasi luar bangun = SISI',
          'Titik ujung tempat bertemunya dua sisi = TITIK SUDUT',
          'Segilima punya 5 sisi, 5 sudut, dan 5 titik sudut',
        ],
        visual: {
          kind: 'geometry',
          shape: 'pentagon',
          metric: 'corners',
          width: 5,
          shapeName: 'Segilima',
        },
        comparisonTable: {
          title: 'Daftar Unsur Bangun Datar',
          headers: ['Nama Bangun', 'Banyak Sisi', 'Banyak Sudut', 'Titik Sudut'],
          rows: [
            ['Segitiga', '3', '3', '3'],
            ['Persegi & Persegi Panjang', '4', '4 (semua 90°)', '4'],
            ['Segilima (Pentagon)', '5', '5', '5'],
            ['Segienam (Hexagon)', '6', '6', '6'],
          ],
        },
      },
      {
        title: '2. Jenis Sudut di Dalam Bangun Datar',
        explanation:
          'Tidak semua sudut bangun datar besarnya sama! Pada persegi dan persegi panjang, keempat sudutnya siku-siku (90°). Pada segitiga, sudutnya bisa lancip semua, ada yang siku-siku, atau tumpul.',
        keyPoints: [
          'Keempat sudut pada persegi dan persegi panjang selalu siku-siku 90°',
          'Jajar genjang punya 2 sudut lancip dan 2 sudut tumpul berhadapan',
        ],
        interactiveDemo: 'shape_explorer',
        commonMistake: {
          wrong: 'Tertukar menghitung Titik Sudut (pojok) dengan Sisi (garis lurus)',
          right: 'Sisi adalah GARIS tepinya, sedangkan Titik Sudut adalah POJOK lancipnya',
          why: 'Meskipun pada segibanyak jumlahnya kebetulan sama, arti keduanya berbeda: ruas garis vs titik pojok.',
        },
      },
      {
        title: '3. Menghitung Keliling dari Jumlah Panjang Sisi',
        explanation:
          'Jika kamu berjalan mengelilingi tepi lapangan satu putaran penuh, panjang seluruh lintasanmu disebut KELILING. Jadi, Keliling = jumlahkan semua panjang sisinya!',
        keyPoints: [
          'Keliling Persegi dengan sisi s = s + s + s + s = 4 × s',
          'Keliling Segitiga = sisi 1 + sisi 2 + sisi 3',
        ],
        visual: {
          kind: 'geometry',
          shape: 'hexagon',
          metric: 'sides',
          width: 4,
          shapeName: 'Segienam',
        },
        realLifeTip: 'Jika Ayah ingin memasang pagar mengelilingi taman, ukuran panjang pagar yang dibeli adalah KELILING taman tersebut!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Mengidentifikasi Unsur Segienam',
        problem: 'Sebuah tanda lantai di taman bermain berbentuk Segienam (Hexagon). Berapakah jumlah sisi, sudut, dan titik sudutnya?',
        steps: [
          'Hitung garis lurus yang membentuk tepi bangun: ada 6 sisi.',
          'Hitung titik pertemuan pojoknya: ada 6 titik sudut.',
          'Karena setiap pojok membentuk sudut dalam, jumlah sudutnya juga ada 6.',
        ],
        finalAnswer: '6 sisi, 6 sudut, dan 6 titik sudut',
      },
      {
        title: 'Contoh 2: Keliling Segitiga dari Jumlah Sisi',
        problem: 'Sebuah taman kecil berbentuk segitiga mempunyai panjang sisi 5 m, 6 m, dan 7 m. Berapa meter keliling taman tersebut?',
        steps: [
          'Identifikasi panjang ketiga sisi segitiga: 5 m, 6 m, dan 7 m.',
          'Keliling adalah jumlah panjang seluruh sisi luarnya: 5 + 6 + 7.',
          'Hitung: 5 + 6 = 11, lalu 11 + 7 = 18 meter.',
        ],
        finalAnswer: '18 meter',
      },
    ],
    checkQuestions: [
      {
        question: 'Bagian yang merupakan pertemuan antara dua garis sisi di pojok bangun datar disebut ...',
        options: ['Titik sudut', 'Sisi luar', 'Keliling', 'Lingkaran'],
        correctIndex: 0,
        explanation: 'Titik tempat bertemunya dua garis sisi pembentuk sudut disebut titik sudut.',
      },
      {
        question: 'Sebuah Segilima (Pentagon) mempunyai unsur sebanyak ...',
        options: ['5 sisi, 5 sudut, 5 titik sudut', '4 sisi, 5 sudut, 4 titik sudut', '5 sisi, 4 sudut, 5 titik sudut', '6 sisi, 6 sudut, 6 titik sudut'],
        correctIndex: 0,
        explanation: 'Bangun segilima selalu dibentuk oleh 5 sisi, 5 sudut, dan 5 titik sudut.',
      },
      {
        question: 'Sebuah lapangan persegi mempunyai panjang setiap sisinya 8 m. Keliling lapangan itu adalah ...',
        options: ['32 m', '16 m', '64 m', '24 m'],
        correctIndex: 0,
        explanation: 'Keliling persegi = 4 × 8 = 32 m (8 + 8 + 8 + 8).',
      },
    ],
  },
  {
    id: 'kelas3_data_peluang',
    grade: 'kelas3',
    phase: 'Fase B',
    element: 'data_peluang',
    title: 'Menyajikan & Menafsirkan Data dalam Tabel',
    summary: 'Menyajikan dan menafsirkan data bilangan cacah dalam bentuk tabel serta grafik perbandingan.',
    objectives: [
      'Menyusun data mentah berjumlah puluhan ke dalam tabel frekuensi yang rapi',
      'Menafsirkan nilai tertinggi, terendah, jumlah total, dan selisih dari tabel',
      'Menghubungkan data tabel dengan tampilan diagram',
    ],
    formulaBox: {
      label: 'Checklist Baca Tabel Data',
      content: '1) Baca judul kolom & satuannya • 2) Temukan nilai tertinggi & terendah • 3) Total = jumlah semua baris • 4) Selisih = besar − kecil.',
    },
    sections: [
      {
        title: '1. Menyajikan Data Mentah ke dalam Tabel',
        explanation:
          'Ketika data sudah berupa puluhan atau ratusan (misalnya 25 pengunjung pada Senin, 18 pada Selasa), menggambar puluhan gambar satu per satu menjadi terlalu penuh. Oleh karena itu, kita menyajikan angkanya rapi ke dalam TABEL!',
        keyPoints: [
          'Tabel selalu mempunyai judul kolom di baris atas (misal: Hari | Banyak Pengunjung)',
          'Data diurutkan rapi sehingga mudah dibandingkan sekilas',
        ],
        comparisonTable: {
          title: 'Tabel Pengunjung Perpustakaan Sekolah',
          headers: ['Hari', 'Banyak Siswa', 'Keterangan'],
          rows: [
            ['Senin', '25 siswa', 'Awal pekan cukup ramai'],
            ['Selasa', '18 siswa', 'Paling sedikit (tersepi)'],
            ['Rabu', '32 siswa', 'Paling banyak (teramai)'],
            ['Kamis', '21 siswa', 'Total Senin–Kamis = 96 siswa'],
          ],
        },
        commonMistake: {
          wrong: 'Saat ditanya "selisih hari Senin dan Rabu", malah menjumlahkan 25 + 32',
          right: 'Kata "selisih" SELALU berarti dikurangi (nilai besar − nilai kecil): 32 − 25 = 7',
          why: 'Jumlah/total memakai penjumlahan (+), sedangkan selisih/perbedaan memakai pengurangan (−).',
        },
      },
      {
        title: '2. Menafsirkan Data Tabel Lewat Diagram',
        explanation:
          'Agar perbandingan tinggi angka dari tabel langsung terlihat jelas oleh mata, angka di dalam tabel bisa digambarkan tingginya menjadi batang tegak seperti contoh ini.',
        keyPoints: [
          'Lihat puncak batang dan baca garis angka skala di sebelah kiri',
          'Selisih dua kategori = tinggi batang lebih tinggi − lebih rendah',
        ],
        visual: {
          kind: 'chart',
          chartType: 'bar',
          title: 'Pengunjung Perpustakaan (Senin–Kamis)',
          items: [
            { label: 'Senin', value: 25, color: '#1CB0F6' },
            { label: 'Selasa', value: 18, color: '#58CC02' },
            { label: 'Rabu', value: 32, color: '#F59E0B' },
            { label: 'Kamis', value: 21, color: '#8B5CF6' },
          ],
        },
      },
      {
        title: '3. Lab Sajikan Data: Ubah Data Jadi Batang & Tabel',
        explanation:
          'Gunakan papan di bawah untuk mengubah angka buah dan melihat bagaimana perbandingan grafik dan ringkasan selisihnya diperbarui otomatis.',
        keyPoints: [
          'Pilih mode "Batang" untuk melihat perbandingan nilai secara cepat',
          'Perhatikan selisih Max–Min berubah setiap kali tombol + atau − ditekan',
        ],
        interactiveDemo: 'data_chart_builder',
        realLifeTip: 'Jadwal piket dan tabel nilai poin kebersihan kelas di papan pengumuman sekolah adalah bentuk tabel data nyata!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Mencari Selisih Terbanyak dan Tersedikit',
        problem: 'Dari Tabel Pengunjung Perpustakaan (Senin 25, Selasa 18, Rabu 32, Kamis 21), berapa selisih hari teramai dan hari tersepi?',
        steps: [
          'Cari angka paling besar di tabel: Rabu = 32 siswa.',
          'Cari angka paling kecil di tabel: Selasa = 18 siswa.',
          'Kurangi keduanya: 32 − 18 = 14 siswa.',
        ],
        finalAnswer: '14 siswa',
      },
      {
        title: 'Contoh 2: Menghitung Jumlah Total dari Tabel',
        problem: 'Berapakah total seluruh siswa yang berkunjung pada hari Senin, Selasa, Rabu, dan Kamis?',
        steps: [
          'Tuliskan angka keempat hari: 25 + 18 + 32 + 21.',
          'Kelompokkan angka yang pas ke puluhan: (18 + 32 = 50).',
          'Jumlahkan sisanya: 50 + 25 + 21 = 96 siswa.',
        ],
        finalAnswer: '96 siswa',
      },
    ],
    checkQuestions: [
      {
        question: 'Berdasarkan data Senin 25, Selasa 18, Rabu 32, Kamis 21, hari apa pengunjung mencapai jumlah terbanyak?',
        options: ['Rabu', 'Senin', 'Kamis', 'Selasa'],
        correctIndex: 0,
        explanation: 'Rabu mencatat 32 siswa, paling tinggi di antara keempat hari tersebut.',
      },
      {
        question: 'Berapa jumlah pengunjung hari Senin (25) dan Kamis (21)?',
        options: ['46 siswa', '4 siswa', '56 siswa', '44 siswa'],
        correctIndex: 0,
        explanation: '25 + 21 = 46 siswa.',
      },
      {
        question: 'Jika hasil panen tomat 40 kg dan cabai 15 kg, selisih kedua hasil panen adalah ...',
        options: ['25 kg', '55 kg', '35 kg', '15 kg'],
        correctIndex: 0,
        explanation: 'Selisih = 40 − 15 = 25 kg.',
      },
    ],
  },
];
