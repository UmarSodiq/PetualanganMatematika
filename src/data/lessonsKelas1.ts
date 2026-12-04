import type { LearningLesson } from '../types/game';

export const LESSONS_KELAS_1: LearningLesson[] = [
  {
    id: 'kelas1_bilangan',
    grade: 'kelas1',
    phase: 'Fase A',
    element: 'bilangan',
    title: 'Membilang 1–20, Nilai Tempat & Hitung Dasar',
    summary: 'Mengenal angka 1–20, puluhan & satuan, perbandingan < > =, serta penjumlahan & pengurangan hingga 20.',
    objectives: [
      'Membilang dan mengurutkan benda dari 1 sampai dengan 20 dengan tepat',
      'Menguraikan bilangan 11–20 menjadi puluhan dan satuan',
      'Membandingkan dua bilangan menggunakan simbol <, >, dan =',
      'Menghitung penjumlahan dan pengurangan sampai dengan 20',
    ],
    formulaBox: {
      label: 'Kunci Penting Kelas 1',
      content: 'Angka di depan = Puluhan (bernilai 10) • Angka di belakang = Satuan • Mulut buaya (< atau >) selalu terbuka ke angka yang lebih BESAR!',
    },
    sections: [
      {
        title: '1. Membilang Benda 1–20 & Mengenal Nilai Tempat',
        explanation:
          'Saat menghitung banyak benda lebih dari 10, kelompokkan 10 benda menjadi 1 ikat PULUHAN agar cepat dihitung! Sisa benda yang belum genap 10 disebut SATUAN. Misalnya 16 terdiri atas 1 puluhan (10) dan 6 satuan (6).',
        keyPoints: [
          '10 = 1 puluhan dan 0 satuan',
          '11 sampai 19 memiliki 1 puluhan di depan dan satuan 1–9 di belakang',
          '20 = 2 puluhan dan 0 satuan (dua ikat sepuluh)',
        ],
        interactiveDemo: 'place_value',
        comparisonTable: {
          title: 'Contoh Penguraian Puluhan & Satuan',
          headers: ['Bilangan', 'Dibaca', 'Puluhan', 'Satuan'],
          rows: [
            ['12', 'Dua belas', '1 (bernilai 10)', '2'],
            ['15', 'Lima belas', '1 (bernilai 10)', '5'],
            ['19', 'Sembilan belas', '1 (bernilai 10)', '9'],
            ['20', 'Dua puluh', '2 (bernilai 20)', '0'],
          ],
        },
        realLifeTip: 'Di rumah, coba ikat 10 batang sedotan dengan karet gelang sebagai 1 puluhan, lalu hitung sedotan sisanya sebagai satuan!',
      },
      {
        title: '2. Membandingkan Bilangan dengan <, >, dan =',
        explanation:
          'Kita membandingkan dua bilangan untuk tahu mana yang lebih sedikit, lebih banyak, atau sama banyak. Ingat gambar mulut buaya: mulut yang lebar selalu menghadap dan memakan angka yang lebih besar.',
        keyPoints: [
          'Tanda < dibaca "lebih kecil dari" (contoh: 11 < 17)',
          'Tanda > dibaca "lebih besar dari" (contoh: 18 > 13)',
          'Tanda = dibaca "sama dengan" (contoh: 15 = 15)',
        ],
        visual: {
          kind: 'pattern',
          mode: 'compare',
          title: 'Bandingkan Dua Bilangan Ini',
          leftVal: 14,
          rightVal: 19,
        },
        commonMistake: {
          wrong: 'Mengira angka 19 < 14 karena tertukar arah tanda < dan >',
          right: '19 > 14 (mulut lebar terbuka menghadap angka besar 19)',
          why: 'Selalu arahkan bagian ujung lancip ke angka kecil dan bagian mulut terbuka lebar ke angka besar.',
        },
      },
      {
        title: '3. Penjumlahan & Pengurangan sampai dengan 20',
        explanation:
          'Menjumlah (+) artinya menggabung dua kelompok benda sehingga menjadi lebih banyak (hitung maju). Mengurangi (−) artinya mengambil sebagian benda sehingga tersisa lebih sedikit (hitung mundur). Strategi pintar: lengkapi dulu menjadi 10!',
        keyPoints: [
          'Pasangan 10: (1+9), (2+8), (3+7), (4+6), (5+5)',
          'Hitung maju dari angka terbesar agar lebih cepat (misal 4 + 9 → mulai dari 9 lalu +4)',
          'Pada pengurangan, cek kembali hasil dengan menjumlahkan balik',
        ],
        visual: {
          kind: 'pattern',
          mode: 'place_value',
          title: 'Visual Nilai Tempat Angka 16',
          tens: 1,
          ones: 6,
        },
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Penjumlahan Strategi Pasangan 10',
        problem: 'Di keranjang ada 8 buah jeruk. Ibu menambah 7 buah jeruk lagi. Berapa jumlah semua jeruk?',
        steps: [
          'Tulis kalimat matematikanya: 8 + 7 = ?',
          'Pecah 7 menjadi 2 + 5 supaya 8 bisa genap 10 (8 + 2 = 10).',
          'Tambahkan sisanya: 10 + 5 = 15 jeruk.',
        ],
        finalAnswer: '15 buah jeruk (1 puluhan dan 5 satuan)',
      },
      {
        title: 'Contoh 2: Pengurangan Cerita',
        problem: 'Budi memiliki 17 kelereng. Saat bermain, 5 kelereng dipinjam adiknya. Berapa sisa kelereng Budi?',
        steps: [
          'Tulis kalimat pengurangannya: 17 − 5 = ?',
          'Pisahkan 17 menjadi 1 puluhan (10) dan 7 satuan. Kurangi satuannya: 7 − 5 = 2.',
          'Gabungkan lagi dengan 1 puluhan: 10 + 2 = 12 kelereng.',
        ],
        finalAnswer: '12 kelereng',
      },
    ],
    checkQuestions: [
      {
        question: 'Bilangan 18 terdiri dari nilai tempat ...',
        options: [
          '1 puluhan dan 8 satuan',
          '8 puluhan dan 1 satuan',
          '10 puluhan dan 8 satuan',
          '1 puluhan dan 18 satuan',
        ],
        correctIndex: 0,
        explanation: 'Angka 1 di depan adalah puluhan (10) dan angka 8 di belakang adalah satuan (8).',
      },
      {
        question: 'Tanda perbandingan yang tepat untuk 13 ... 19 adalah ...',
        options: ['< (lebih kecil)', '> (lebih besar)', '= (sama dengan)'],
        correctIndex: 0,
        explanation: '13 lebih kecil daripada 19, sehingga ditulis 13 < 19.',
      },
      {
        question: 'Ani mempunyai 9 pita dan membeli 6 pita lagi. Jumlah pita Ani sekarang adalah ...',
        options: ['15 pita', '14 pita', '16 pita', '13 pita'],
        correctIndex: 0,
        explanation: '9 + 6 = 9 + 1 + 5 = 10 + 5 = 15 pita.',
      },
    ],
  },
  {
    id: 'kelas1_aljabar',
    grade: 'kelas1',
    phase: 'Fase A',
    element: 'aljabar',
    title: 'Pola Gambar & Pola Bilangan Sederhana',
    summary: 'Mengenal aturan berulang pada warna, bentuk benda, ukuran, serta pola bilangan loncat sederhana.',
    objectives: [
      'Menemukan kelompok bentuk atau warna yang berulang pada pola gambar',
      'Melengkapi bagian pola gambar atau warna yang kosong',
      'Melanjutkan pola bilangan loncat 1, loncat 2, dan loncat 5',
    ],
    formulaBox: {
      label: 'Langkah Menebak Pola',
      content: '1) Amati urutan dari kiri ke kanan • 2) Lingkari bagian yang BERULANG atau hitung loncatannya • 3) Isi kotak kosong sesuai aturan yang sama!',
    },
    sections: [
      {
        title: '1. Pola Warna dan Pola Bentuk (ABAB & ABC)',
        explanation:
          'Pola gambar adalah susunan gambar atau warna yang tertata teratur dan terus berulang. Polanya bisa bergantian 2 benda (Merah – Biru – Merah – Biru) atau 3 benda (Lingkaran – Segitiga – Persegi).',
        keyPoints: [
          'Pola ABAB: Merah, Biru, Merah, Biru → berikutnya pasti Merah',
          'Pola AABB: Kuning, Kuning, Hijau, Hijau → berikutnya Kuning, Kuning',
          'Pola ukuran juga ada: Besar, Kecil, Besar, Kecil',
        ],
        visual: {
          kind: 'pattern',
          mode: 'shapes',
          title: 'Lengkapi Pola Warna ABAB Berikut',
          tokens: [
            { label: 'M', color: '#F43F5E' },
            { label: 'B', color: '#1CB0F6' },
            { label: 'M', color: '#F43F5E' },
            { label: 'B', color: '#1CB0F6' },
            { label: 'M', color: '#F43F5E' },
            { label: '?', color: '#F59E0B' },
          ],
        },
        comparisonTable: {
          title: 'Jenis-Jenis Pola Sederhana',
          headers: ['Nama Pola', 'Contoh Urutan', 'Aturan Pengulangan'],
          rows: [
            ['Pola 2 warna', 'Merah, Biru, Merah, Biru', 'Bergantian tiap 1 langkah'],
            ['Pola 3 bentuk', '● ▲ ■ ● ▲ ■', 'Mengulang 3 bentuk sekaligus'],
            ['Pola angka +2', '2, 4, 6, 8, 10', 'Selalu bertambah 2'],
            ['Pola angka +5', '5, 10, 15, 20', 'Selalu bertambah 5'],
          ],
        },
      },
      {
        title: '2. Pola Bilangan Loncat Sederhana',
        explanation:
          'Pola tidak hanya memakai gambar, tetapi juga deretan angka! Setiap angka melompat maju atau mundur dengan jarak yang sama. Coba ubah loncatan (+2, +3, +5, −2) pada papan interaktif berikut.',
        keyPoints: [
          'Loncat +1: 11, 12, 13, 14, 15',
          'Loncat +2 (bilangan genap): 2, 4, 6, 8, 10',
          'Hitung mundur −1: 10, 9, 8, 7, 6',
        ],
        interactiveDemo: 'number_pattern',
        commonMistake: {
          wrong: 'Melihat deret 3, 6, 9, ... lalu langsung menebak 10 karena hanya menambah 1',
          right: 'Cek dulu jarak 3 ke 6 (+3) dan 6 ke 9 (+3), jadi setelah 9 adalah 9 + 3 = 12',
          why: 'Pola bilangan bisa meloncat lebih dari 1 angka. Selalu cek minimal dua jarak berurutan!',
        },
      },
      {
        title: '3. Pola Gambar Bertambah Banyak',
        explanation:
          'Selain pola yang diulang persis sama, ada pola gambar yang jumlah bendanya terus bertambah teratur di setiap langkah, misalnya 1 bintang, 2 bintang, 3 bintang, lalu 4 bintang.',
        keyPoints: [
          'Hitung jumlah benda pada kotak 1, kotak 2, dan kotak 3',
          'Temukan berapa benda yang ditambahkan tiap berpindah kotak',
        ],
        realLifeTip: 'Perhatikan keramik lantai atau manik-manik gelang di rumahmu — hampir semua memakai pola warna atau bentuk yang berulang teratur!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Melanjutkan Pola Bilangan',
        problem: 'Tentukan angka yang tepat untuk mengisi tanda tanya: 4, 7, 10, 13, ?',
        visual: {
          kind: 'pattern',
          mode: 'numbers',
          title: 'Pola Loncat Sama: 4, 7, 10, 13, ?',
          tokens: [
            { label: '4', color: '#58CC02' },
            { label: '7', color: '#58CC02' },
            { label: '10', color: '#58CC02' },
            { label: '13', color: '#58CC02' },
            { label: '?', color: '#F59E0B' },
          ],
        },
        steps: [
          'Hitung loncatan pertama: dari 4 ke 7 bertambah +3.',
          'Uji loncatan berikutnya: 7 + 3 = 10 dan 10 + 3 = 13 (aturan +3 benar!).',
          'Tambahkan +3 ke angka terakhir: 13 + 3 = 16.',
        ],
        finalAnswer: '16',
      },
      {
        title: 'Contoh 2: Menebak Gambar di Tengah Pola',
        problem: 'Kalung manik-manik berpola: Ungu, Kuning, Hijau, Ungu, [ ? ], Hijau. Apa warna manik-manik yang hilang?',
        steps: [
          'Amati kelompok yang berulang: ada 3 warna berurutan yaitu Ungu → Kuning → Hijau.',
          'Kelompok kedua dimulai dengan Ungu, diikuti [ ? ], lalu Hijau.',
          'Melihat urutan kelompok pertama, di antara Ungu dan Hijau adalah warna Kuning.',
        ],
        finalAnswer: 'Kuning',
      },
    ],
    checkQuestions: [
      {
        question: 'Lanjutkan pola warna: Merah, Biru, Biru, Merah, Biru, Biru, Merah, ...',
        options: ['Biru', 'Merah', 'Kuning', 'Hijau'],
        correctIndex: 0,
        explanation: 'Setiap satu Merah selalu diikuti dua Biru (M, B, B). Setelah Merah berikutnya adalah Biru.',
      },
      {
        question: 'Bilangan setelah pola 5, 10, 15, ... adalah ...',
        options: ['20', '16', '18', '25'],
        correctIndex: 0,
        explanation: 'Aturan pola adalah selalu +5, maka 15 + 5 = 20.',
      },
      {
        question: 'Lani menyusun balok: 2 balok, 4 balok, 6 balok. Tumpukan ke-4 seharusnya berisi ...',
        options: ['8 balok', '7 balok', '9 balok', '10 balok'],
        correctIndex: 0,
        explanation: 'Banyak balok selalu bertambah +2 (2, 4, 6, 8).',
      },
    ],
  },
  {
    id: 'kelas1_pengukuran',
    grade: 'kelas1',
    phase: 'Fase A',
    element: 'pengukuran',
    title: 'Satuan Tidak Baku & Mengenal Waktu',
    summary: 'Mengukur panjang dengan jengkal, langkah kaki, pensil/kotak, serta mengenal waktu pagi–malam & hari.',
    objectives: [
      'Mengukur dan membandingkan panjang benda dengan satuan tidak baku (jengkal, depa, langkah, pensil)',
      'Mengenal pembagian waktu pagi, siang, sore, dan malam dalam aktivitas harian',
      'Mengenal urutan 7 hari dalam seminggu dan membiasakan baca waktu',
    ],
    formulaBox: {
      label: 'Ingat Aturan Ukur & Hari',
      content: 'Cara mengukur benar: mulai dari tepi ujung benda, susun rapat lurus tanpa celah! • 1 minggu = 7 hari (Senin → Selasa → Rabu → Kamis → Jumat → Sabtu → Minggu).',
    },
    sections: [
      {
        title: '1. Mengukur Panjang dengan Satuan Tidak Baku',
        explanation:
          'Satuan tidak baku artinya alat ukur yang diambil dari benda sehari-hari atau anggota tubuh, seperti jengkal tangan, langkah kaki, depa, batang korek api, atau kotak satuan. Hasil ukur dengan jengkal anak dan jengkal orang dewasa bisa berbeda karena ukuran tangan berbeda.',
        keyPoints: [
          'Jengkal: jarak ujung ibu jari sampai ujung kelingking saat tangan direntangkan',
          'Langkah kaki: cocok mengukur jarak lebar ruang kelas atau halaman',
          'Depa: rentangan kedua lengan tangan dari kiri ke kanan',
        ],
        visual: {
          kind: 'measurement',
          tool: 'ruler',
          mode: 'read',
          objectName: 'Pensil Warna',
          value: 7,
          unit: 'kotak',
          targetUnit: 'kotak',
          maxScale: 10,
        },
        comparisonTable: {
          title: 'Alat Ukur Tidak Baku & Kegunaannya',
          headers: ['Satuan Tidak Baku', 'Cara Mengukur', 'Cocok Mengukur'],
          rows: [
            ['Jengkal tangan', 'Dari ujung jempol ke kelingking', 'Lebar buku, meja belajar'],
            ['Langkah kaki', 'Melangkah biasa rapat lurus', 'Panjang ruang kelas, teras'],
            ['Depa', 'Rentangan kedua tangan kiri–kanan', 'Lebar papan tulis'],
            ['Klip kertas / Kotak', 'Berjajar rapat tanpa celah', 'Panjang pensil, penghapus'],
          ],
        },
        commonMistake: {
          wrong: 'Menyusun batang korek api renggang berjauhan atau miring saat mengukur buku',
          right: 'Susun alat ukur lurus menempel rapat dari pangkal sampai ujung benda',
          why: 'Jika ada celah kosong atau tumpang tindih, hitungan jumlah satuannya menjadi tidak akurat.',
        },
      },
      {
        title: '2. Konsep Waktu: Pagi, Siang, Sore & Malam',
        explanation:
          'Dalam satu hari kita mengalami 4 waktu utama yang berkaitan dengan posisi matahari. Pagi hari udara sejuk dan matahari terbit; siang hari matahari tepat tinggi di atas kepala; sore hari matahari mulai condong terbenam; malam hari langit gelap.',
        keyPoints: [
          'Pagi: bangun tidur, sarapan, berangkat ke sekolah',
          'Siang: matahari terik, makan siang dan pulang sekolah',
          'Sore & Malam: bermain/mandi sore, makan malam, belajar, lalu tidur',
        ],
        realLifeTip: 'Coba amati bayangan tubuhmu saat berdiri di halaman pada pagi hari (panjang), siang hari (pendek di bawah kaki), dan sore hari!',
      },
      {
        title: '3. Mengenal Nama 7 Hari & Pengenalan Jam',
        explanation:
          'Satu minggu selalu terdiri dari 7 hari yang berputar terus-menerus: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, dan Minggu. Kita juga mulai mengenal jarum jam sebagai penunjuk waktu kegiatan.',
        keyPoints: [
          'Hari sebelum Jumat adalah Kamis; hari sesudah Jumat adalah Sabtu',
          'Jika sekarang hari Minggu, besok adalah hari Senin lagi',
          'Coba putar tombol jam di bawah untuk melihat gerakan jarum jam!',
        ],
        interactiveDemo: 'clock',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Membandingkan Panjang Benda',
        problem: 'Panjang pita merah sama dengan 8 klip kertas, sedangkan pita biru 5 klip kertas. Pita mana yang lebih panjang dan berapa selisihnya?',
        steps: [
          'Kedua pita sudah diukur memakai satuan yang sama (klip kertas).',
          'Bandingkan 8 dan 5: 8 lebih besar dari 5, jadi pita merah lebih panjang.',
          'Hitung selisihnya: 8 − 5 = 3 klip kertas.',
        ],
        finalAnswer: 'Pita merah lebih panjang, selisih 3 klip kertas',
      },
      {
        title: 'Contoh 2: Menghitung Urutan Hari',
        problem: 'Hari ini adalah hari Selasa. Dua hari lagi adalah jadwal senam pagi. Hari apakah jadwal senam pagi?',
        steps: [
          'Mulai dari hari Selasa dan hitung maju 2 hari.',
          '1 hari setelah Selasa adalah hari Rabu.',
          '2 hari setelah Selasa (1 hari lagi) adalah hari Kamis.',
        ],
        finalAnswer: 'Hari Kamis',
      },
    ],
    checkQuestions: [
      {
        question: 'Untuk mengukur panjang ruang kelas memakai anggota tubuh, paling cocok menggunakan ...',
        options: ['Langkah kaki', 'Kelingking jari', 'Mata', 'Telinga'],
        correctIndex: 0,
        explanation: 'Ruang kelas cukup panjang sehingga paling mudah diukur menggunakan langkah kaki.',
      },
      {
        question: 'Sebelum hari Senin adalah hari ...',
        options: ['Minggu', 'Selasa', 'Sabtu', 'Rabu'],
        correctIndex: 0,
        explanation: 'Urutan hari berakhir di Minggu lalu kembali ke Senin. Jadi sebelum Senin adalah Minggu.',
      },
      {
        question: 'Kegiatan yang biasa dilakukan pada malam hari adalah ...',
        options: ['Tidur malam di kamar', 'Upacara bendera pagi', 'Berangkat ke sekolah', 'Bermain layangan siang'],
        correctIndex: 0,
        explanation: 'Tidur malam dilakukan saat langit gelap di malam hari.',
      },
    ],
  },
  {
    id: 'kelas1_geometri',
    grade: 'kelas1',
    phase: 'Fase A',
    element: 'geometri',
    title: 'Mengenal Bangun Datar & Bangun Ruang',
    summary: 'Mengenal segitiga, segiempat, lingkaran, serta bangun ruang kubus, balok, bola, dan tabung di sekitar kita.',
    objectives: [
      'Membedakan bentuk bangun datar segitiga, segiempat (persegi & persegi panjang), dan lingkaran',
      'Mengenal bentuk bangun ruang kubus, balok, bola, dan tabung',
      'Mengelompokkan benda-benda di rumah dan sekolah sesuai bentuk geometrinya',
    ],
    formulaBox: {
      label: 'Pembeda Datar vs Ruang',
      content: 'Bangun DATAR = rata dan tipis seperti gambar di kertas (Segitiga, Segiempat, Lingkaran) • Bangun RUANG = bervolume dan bisa diisi benda (Kubus, Balok, Bola, Tabung).',
    },
    sections: [
      {
        title: '1. Bangun Datar Sederhana: Segitiga, Segiempat & Lingkaran',
        explanation:
          'Jika kamu menjiplak sisi bawah kotak pensil atau uang koin di atas buku gambar, kamu akan mendapat gambar Bangun Datar. Ada tiga bentuk dasar utama: Segitiga (3 sisi lurus), Segiempat (4 sisi lurus), dan Lingkaran (1 tepi melengkung bulat).',
        keyPoints: [
          'Segitiga memiliki 3 sisi lurus dan 3 titik pojok',
          'Segiempat (seperti persegi & persegi panjang) memiliki 4 sisi lurus',
          'Lingkaran tepinya melengkung bulat sempurna dan tidak bersudut',
        ],
        visual: {
          kind: 'geometry',
          shape: 'circle',
          metric: 'identify',
          width: 4,
          shapeName: 'Lingkaran',
          hideShapeName: false,
        },
        commonMistake: {
          wrong: 'Menyebut bola sepak sebagai bangun datar Lingkaran',
          right: 'Lingkaran adalah gambar datar (seperti koin tipis), sedangkan bola sepak yang bulat penuh 3D disebut Bola',
          why: 'Bola memiliki isi ruang di dalamnya (bangun ruang), sedangkan lingkaran hanya bidang permukaan datar.',
        },
      },
      {
        title: '2. Bangun Ruang di Lingkungan Sekitar',
        explanation:
          'Benda nyata di sekitarmu punya bentuk bangun ruang 3D: Dadu berbentuk Kubus, kotak pasta gigi berbentuk Balok, kaleng susu berbentuk Tabung, dan kelereng berbentuk Bola.',
        keyPoints: [
          'Kubus & Balok punya permukaan datar sehingga kokoh ditumpuk',
          'Bola punya permukaan melengkung sehingga mudah menggelinding ke semua arah',
          'Tabung bisa berdiri tegak di alas lingkarannya, dan bisa menggelinding bila direbahkan',
        ],
        visual: {
          kind: 'solid3d',
          shape: 'cube',
          mode: 'identify',
          shapeName: 'Kubus',
          hideShapeName: false,
        },
        realLifeTip: 'Saat membereskan lemari mainan, perhatikan bahwa kotak berbentuk Balok dan Kubus lebih rapi ditumpuk dibanding Bola!',
      },
      {
        title: '3. Lab Bentuk: Bandingkan Bangun Datar & Ruang',
        explanation:
          'Klik tombol bentuk di bawah ini untuk membandingkan ciri sisi, sudut, serta contoh benda sehari-hari dari bangun datar dan bangun ruang.',
        keyPoints: [
          'Amati perbedaan Persegi (4 sisi sama) dengan Persegi Panjang',
          'Amati perbedaan Kubus (6 persegi sama) dengan Balok',
        ],
        interactiveDemo: 'shape_explorer',
        comparisonTable: {
          title: 'Contoh Benda Nyata & Bentuk Bangunnya',
          headers: ['Kelompok', 'Nama Bangun', 'Contoh Benda Nyata'],
          rows: [
            ['Bangun Datar', 'Segitiga', 'Rambu jalan, gantungan baju, irisan pizza'],
            ['Bangun Datar', 'Segiempat', 'Permukaan buku, ubin lantai, layar TV'],
            ['Bangun Datar', 'Lingkaran', 'Uang koin, tutup gelas, permukaan jam'],
            ['Bangun Ruang', 'Kubus / Balok', 'Dadu, kotak susu, lemari, penghapus'],
            ['Bangun Ruang', 'Tabung / Bola', 'Kaleng susu, kelereng, jeruk'],
          ],
        },
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Mengidentifikasi Bangun Ruang Kaleng',
        problem: 'Ibu mempunyai kaleng biskuit yang tutup atas dan alas bawahnya berbentuk lingkaran datar, sedangkan dinding sampingnya melengkung. Bangun ruang apakah kaleng tersebut?',
        visual: {
          kind: 'solid3d',
          shape: 'cylinder',
          mode: 'identify',
          shapeName: 'Tabung',
          hideShapeName: false,
        },
        steps: [
          'Amati bagian alas dan tutup: keduanya datar dan berbentuk lingkaran.',
          'Amati dinding sampingnya: melengkung bulat menghubungkan alas dan tutup.',
          'Bangun ruang dengan alas dan tutup lingkaran adalah Tabung.',
        ],
        finalAnswer: 'Tabung',
      },
      {
        title: 'Contoh 2: Memilih Bangun Datar yang Tepat',
        problem: 'Papan tulis kelas berbentuk rata, memiliki 4 sisi lurus (atas-bawah lebih panjang dari kiri-kanan) dan 4 pojok siku. Termasuk bangun apakah permukaan papan tulis?',
        steps: [
          'Permukaannya datar rata dan tipis → termasuk Bangun Datar.',
          'Memiliki 4 sisi lurus → termasuk kelompok Segiempat.',
          'Karena panjang dan lebar berbeda dengan 4 pojok siku-siku → Persegi Panjang.',
        ],
        finalAnswer: 'Bangun Datar Segiempat (Persegi Panjang)',
      },
    ],
    checkQuestions: [
      {
        question: 'Benda di bawah ini yang menyerupai bangun ruang Bola adalah ...',
        options: ['Kelereng', 'Dadu', 'Kotak tisu', 'Penggaris segitiga'],
        correctIndex: 0,
        explanation: 'Kelereng berbentuk bulat penuh ke segala arah sehingga menyerupai bangun ruang Bola.',
      },
      {
        question: 'Bangun datar yang tidak memiliki pojok atau titik sudut adalah ...',
        options: ['Lingkaran', 'Segitiga', 'Persegi', 'Persegi Panjang'],
        correctIndex: 0,
        explanation: 'Lingkaran memiliki tepi melengkung terus tanpa garis patah dan tanpa titik sudut.',
      },
      {
        question: 'Dadu permainan ular tangga berbentuk bangun ruang ...',
        options: ['Kubus', 'Tabung', 'Bola', 'Lingkaran'],
        correctIndex: 0,
        explanation: 'Dadu mempunyai 6 sisi persegi yang sama besar, yaitu bentuk Kubus.',
      },
    ],
  },
  {
    id: 'kelas1_data_peluang',
    grade: 'kelas1',
    phase: 'Fase A',
    element: 'data_peluang',
    title: 'Mengelompokkan Benda & Piktogram Sederhana',
    summary: 'Mengelompokkan benda sejenis lalu membaca dan menyusun diagram gambar (piktogram) sederhana.',
    objectives: [
      'Mengelompokkan benda menurut kesamaan warna, bentuk, atau jenisnya',
      'Membaca banyaknya data tiap kategori dari diagram gambar (piktogram)',
      'Menentukan kategori paling banyak, paling sedikit, jumlah total, dan selisihnya',
    ],
    formulaBox: {
      label: 'Rumus Baca Piktogram',
      content: 'Paling BANYAK = baris dengan gambar terpanjang • Total = jumlahkan semua gambar dari seluruh baris • Selisih = banyak dikurangi sedikit.',
    },
    sections: [
      {
        title: '1. Mengelompokkan Benda Agar Mudah Dihitung',
        explanation:
          'Bayangkan meja penuh mainan yang bercampur: bola merah, mobil biru, dan balok kuning. Jika dikelompokkan berdasarkan jenis atau warnanya, kita bisa langsung menghitung jumlah tiap kelompok dengan cepat dan rapi.',
        keyPoints: [
          'Benda dapat dikelompokkan menurut warna, bentuk, ukuran, atau kegunaannya',
          'Susun tiap kelompok dalam satu baris yang sejajar lurus ke kanan',
        ],
        realLifeTip: 'Saat merapikan kotak pensil, pisahkan pensil warna, spidol, dan penghapus ke kantong terpisah agar langsung tahu jika ada yang hilang!',
      },
      {
        title: '2. Membaca Diagram Gambar (Piktogram)',
        explanation:
          'Diagram gambar atau piktogram menggunakan gambar lucu (seperti apel, bintang, atau buku) untuk menunjukkan banyak benda. Di Kelas 1, satu gambar umumnya mewakili 1 benda.',
        keyPoints: [
          'Hitung gambar pada satu baris satu per satu secara berurutan',
          'Perhatikan judul piktogram untuk tahu apa yang sedang dicatat',
          'Bandingkan jumlah antarbaris untuk mencari paling banyak & paling sedikit',
        ],
        visual: {
          kind: 'chart',
          chartType: 'pictogram',
          title: 'Buah Kesukaan Siswa Kelas 1',
          iconSymbol: 'apple',
          items: [
            { label: 'Apel', value: 5, color: '#F43F5E' },
            { label: 'Jeruk', value: 3, color: '#F59E0B' },
            { label: 'Mangga', value: 6, color: '#58CC02' },
          ],
        },
        comparisonTable: {
          title: 'Kata Kunci Membaca Piktogram',
          headers: ['Pertanyaan', 'Artinya / Cara Hitung'],
          rows: [
            ['Paling banyak / Terfavorit', 'Baris yang jumlah gambarnya paling besar'],
            ['Paling sedikit', 'Baris yang jumlah gambarnya paling kecil'],
            ['Jumlah seluruhnya', 'Tambahkan angka dari semua baris'],
            ['Selisih antara A dan B', 'Angka yang besar dikurangi yang kecil'],
          ],
        },
      },
      {
        title: '3. Lab Grafik: Coba Tambah & Kurangi Gambar!',
        explanation:
          'Ayo coba ubah jumlah buah dengan tombol − dan + pada papan di bawah! Perhatikan bagaimana Total dan Selisih otomatis berubah setiap kali gambarnya bertambah.',
        keyPoints: [
          'Klik tombol + atau − untuk melihat perubahan Piktogram',
          'Cobalah juga mengganti tampilan menjadi Batang',
        ],
        interactiveDemo: 'data_chart_builder',
        commonMistake: {
          wrong: 'Langsung mengira baris yang paling panjang di layar pasti nilainya jauh lebih besar tanpa menghitung ulang',
          right: 'Hitung selalu jumlah gambarnya satu per satu dengan cermat',
          why: 'Menghitung satu per satu mencegah kesalahan mata saat membandingkan selisih 1 atau 2 benda.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Mencari Terbanyak & Selisih Piktogram',
        problem: 'Pada piktogram Buah Kesukaan Kelas 1: Apel = 5, Jeruk = 3, Mangga = 6. Buah apakah yang paling banyak disukai dan berapa selisihnya dengan Jeruk?',
        steps: [
          'Hitung tiap baris: Apel = 5 anak, Jeruk = 3 anak, Mangga = 6 anak.',
          'Angka paling besar adalah 6, yaitu Mangga.',
          'Selisih Mangga dan Jeruk = 6 − 3 = 3 anak.',
        ],
        finalAnswer: 'Mangga paling banyak, selisih 3 anak dari Jeruk',
      },
      {
        title: 'Contoh 2: Menghitung Total Benda dari Piktogram',
        problem: 'Dalam kotak mainan Siti terdapat 4 boneka, 5 mobil mainan, dan 3 bola. Berapa jumlah seluruh mainan Siti?',
        steps: [
          'Catat banyak tiap kelompok mainan: 4, 5, dan 3.',
          'Jumlahkan dua kelompok pertama: 4 + 5 = 9.',
          'Tambahkan kelompok terakhir: 9 + 3 = 12 mainan.',
        ],
        finalAnswer: '12 mainan',
      },
    ],
    checkQuestions: [
      {
        question: 'Pada piktogram hewan peliharaan: Kucing = 7, Ikan = 9, Kelinci = 4. Hewan yang paling SEDIKIT dipelihara adalah ...',
        options: ['Kelinci', 'Kucing', 'Ikan', 'Burung'],
        correctIndex: 0,
        explanation: 'Angka paling kecil adalah 4 untuk Kelinci.',
      },
      {
        question: 'Jika ada 6 siswa suka stroberi dan 4 siswa suka melon, selisih keduanya adalah ...',
        options: ['2 siswa', '10 siswa', '3 siswa', '4 siswa'],
        correctIndex: 0,
        explanation: 'Selisih = 6 − 4 = 2 siswa.',
      },
      {
        question: 'Jumlah seluruh buah pada piktogram Apel = 5, Jeruk = 3, Mangga = 6 adalah ...',
        options: ['14 buah', '11 buah', '8 buah', '15 buah'],
        correctIndex: 0,
        explanation: '5 + 3 + 6 = 14 buah.',
      },
    ],
  },
];
