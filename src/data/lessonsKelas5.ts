import type { LearningLesson } from '../types/game';

export const LESSONS_KELAS_5: LearningLesson[] = [
  {
    id: 'kelas5_bilangan',
    grade: 'kelas5',
    phase: 'Fase C',
    element: 'bilangan',
    title: 'Bilangan 500.000, KPK–FPB, Pecahan & Desimal',
    summary: 'Bilangan cacah hingga 500.000, KPK dan FPB, operasi pecahan beda penyebut, serta perkalian dan pembagian desimal.',
    objectives: [
      'Menyelesaikan soal cerita KPK (kejadian bersamaan lagi) dan FPB (pembagian paket sama banyak)',
      'Menghitung penjumlahan dan pengurangan pecahan berbeda penyebut memakai KPK',
      'Menghitung perkalian dan pembagian bilangan desimal secara teliti',
    ],
    formulaBox: {
      label: 'Rumus Emas Kelas 5',
      content: 'KPK = ambil kelipatan sama terkecil (jadwal bersama lagi) • FPB = ambil faktor pembagi terbesar (bagi paket sama banyak) • Tambah/Kurang Pecahan = WAJIB samakan penyebut dulu!',
    },
    sections: [
      {
        title: '1. KPK dan FPB serta Pembeda Soal Ceritanya',
        explanation:
          'Banyak soal cerita di Kelas 5 menguji apakah kamu bisa membedakan kapan memakai KPK dan kapan memakai FPB! KPK dipakai untuk jadwal yang berulang bersama lagi (lampu berkedip, les renang), sedangkan FPB dipakai saat membagi sejumlah benda ke beberapa kantong sama rata.',
        keyPoints: [
          'KPK(4, 6): kelipatan 4 (4, 8, 12...) & 6 (6, 12...) → ketemu di 12',
          'FPB(12, 18): faktor 12 (1,2,3,4,6,12) & 18 (1,2,3,6,9,18) → sama terbesar adalah 6',
          'Coba pencari KPK & FPB di bawah ini untuk membandingkannya!',
        ],
        interactiveDemo: 'kpk_fpb',
        comparisonTable: {
          title: 'Cara Membedakan Soal Cerita KPK vs FPB',
          headers: ['Ciri Kata Kunci Soal', 'Pakai Apa?', 'Contoh'],
          rows: [
            ['Bersamaan lagi, setiap ... hari sekali, jadwal bertemu', 'KPK', 'Renang tiap 4 hari & 6 hari → bersamaan tiap 12 hari'],
            ['Membagi sama banyak, bingkisan terbanyak, sama rata', 'FPB', '12 apel & 18 jeruk ke kantong → maksimal 6 kantong'],
          ],
        },
      },
      {
        title: '2. Penjumlahan & Pengurangan Pecahan Beda Penyebut',
        explanation:
          'Pecahan yang penyebutnya belum sama TIDAK BOLEH langsung ditambah atau dikurangi! Samakan terlebih dahulu kedua penyebutnya menggunakan KPK, sesuaikan pembilangnya secara adil, baru hitung pembilangnya.',
        keyPoints: [
          '1/2 + 1/3 → KPK(2,3) = 6 → ubah menjadi 3/6 + 2/6 = 5/6',
          '3/4 − 1/2 → ubah 1/2 = 2/4 → 3/4 − 2/4 = 1/4',
          'Penyebut akhir TIDAK ikut dijumlahkan atau dikurangkan!',
        ],
        interactiveDemo: 'fraction',
        commonMistake: {
          wrong: 'Menjumlahkan lurus pembilang dan penyebut: 1/2 + 1/3 = 2/5',
          right: 'Samakan dulu penyebut ke KPK(2, 3) = 6 → 3/6 + 2/6 = 5/6',
          why: 'Pecahan harus memiliki ukuran potongan (penyebut) yang sama sebelum digabung atau diambil.',
        },
      },
      {
        title: '3. Perkalian & Pembagian Bilangan Desimal',
        explanation:
          'Untuk mengalikan desimal, kalikan saja angkanya seperti bilangan bulat biasa, lalu hitung total seluruh angka di belakang koma dari kedua bilangan untuk menaruh tanda koma di hasil akhir.',
        keyPoints: [
          '0,4 × 0,2 → 4 × 2 = 8; total ada 2 angka belakang koma → 0,08',
          '1,5 × 4 → 15 × 4 = 60; ada 1 angka belakang koma → 6,0 = 6',
          'Pembagian desimal (misal 1,2 ÷ 0,3): kalikan keduanya dengan 10 menjadi 12 ÷ 3 = 4!',
        ],
        realLifeTip: 'Jika berat 1 bungkus mie adalah 0,25 kg dan kamu membeli 4 bungkus, total beratnya 0,25 × 4 = 1 kg!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Penjumlahan Pecahan Beda Penyebut',
        problem: 'Hitunglah hasil dari 1/2 + 1/4!',
        visual: {
          kind: 'fraction',
          shape: 'chocolate',
          numerator: 1,
          denominator: 4,
          secondNumerator: 2,
          operator: '+',
        },
        steps: [
          'Penyebutnya berbeda (2 dan 4). Cari KPK(2, 4) = 4.',
          'Ubah 1/2 ke penyebut 4: (1×2)/(2×2) = 2/4.',
          'Jumlahkan pembilangnya: 2/4 + 1/4 = 3/4.',
        ],
        finalAnswer: '3/4',
      },
      {
        title: 'Contoh 2: Soal Cerita KPK (Jadwal Bersamaan)',
        problem: 'Lampu merah berkedip tiap 6 detik dan lampu hijau berkedip tiap 8 detik. Setiap berapa detik keduanya berkedip bersama lagi?',
        steps: [
          'Kata kunci "berkedip bersama lagi" → cari KPK dari 6 dan 8.',
          'Kelipatan 6: 6, 12, 18, 24, 30... • Kelipatan 8: 8, 16, 24, 32...',
          'Kelipatan persekutuan terkecilnya adalah 24 detik.',
        ],
        finalAnswer: 'Setiap 24 detik',
      },
    ],
    checkQuestions: [
      {
        question: 'Hasil dari 1/2 + 1/3 adalah ...',
        options: ['5/6', '2/5', '2/6', '3/5'],
        correctIndex: 0,
        explanation: 'Samakan penyebut ke 6: 3/6 + 2/6 = 5/6.',
      },
      {
        question: 'Ani les piano tiap 4 hari sekali dan Budi tiap 6 hari sekali. Jika hari ini les bersama, mereka bertemu lagi setelah ... hari.',
        options: ['12 hari', '10 hari', '24 hari', '2 hari'],
        correctIndex: 0,
        explanation: 'KPK(4, 6) = 12 hari.',
      },
      {
        question: 'Hasil dari 0,3 × 0,4 adalah ...',
        options: ['0,12', '1,2', '0,7', '0,012'],
        correctIndex: 0,
        explanation: '3 × 4 = 12, dengan total 2 angka di belakang koma → 0,12.',
      },
    ],
  },
  {
    id: 'kelas5_aljabar',
    grade: 'kelas5',
    phase: 'Fase C',
    element: 'aljabar',
    title: 'Variabel Simbol/Huruf (x) & Pola Bilangan',
    summary: 'Menggunakan simbol atau huruf (x, y, n) untuk nilai belum diketahui serta menyelesaikan masalah pola bilangan.',
    objectives: [
      'Menyatakan bilangan yang belum diketahui memakai simbol atau huruf seperti x, y, atau n',
      'Menyelesaikan kalimat aljabar satu maupun dua langkah memakai operasi kebalikan',
      'Menemukan suku berikutnya atau suku ke-n pada pola bilangan lanjutan',
    ],
    formulaBox: {
      label: 'Operasi Kebalikan Variabel x',
      content: 'x + a = b → x = b − a • a × x = b → x = b ÷ a • x ÷ a = b → x = b × a (Uji selalu nilai x balik ke soal!).',
    },
    sections: [
      {
        title: '1. Dari Kotak Kosong □ Menjadi Huruf Variabel (x)',
        explanation:
          'Di Kelas 5, kotak kosong □ diganti huruf kecil seperti x, y, atau n supaya lebih praktis ditulis. Misalnya: "harga 4 pensil sama dengan Rp20.000" cukup ditulis ringkas menjadi 4 × x = 20.000.',
        keyPoints: [
          'Huruf x hanyalah wadah/simbol pengganti angka yang sedang dicari',
          'Untuk mencari x dalam 4 × x = 36, bagi kedua sisi dengan 4 → x = 36 ÷ 4 = 9',
          'Coba ubah-ubah bentuk persamaannya di lab aljabar ini!',
        ],
        interactiveDemo: 'missing_box',
        comparisonTable: {
          title: 'Contoh Penulisan Kalimat Aljabar Kelas 5',
          headers: ['Kalimat Soal', 'Persamaan Huruf', 'Penyelesaian'],
          rows: [
            ['x ditambah 18 hasilnya 45', 'x + 18 = 45', 'x = 45 − 18 = 27'],
            ['7 dikali n hasilnya 63', '7 × n = 63', 'n = 63 ÷ 7 = 9'],
            ['y dibagi 5 hasilnya 8', 'y ÷ 5 = 8', 'y = 8 × 5 = 40'],
          ],
        },
      },
      {
        title: '2. Pola Bilangan Penjumlahan & Perkalian Lanjutan',
        explanation:
          'Pola bilangan di Kelas 5 tidak hanya bertambah/berkurang sama rata, tetapi juga bisa dikali tetap (misalnya ×2 setiap langkah) atau selisih bertingkat. Coba pilih aturan ×2 pada papan pola di bawah!',
        keyPoints: [
          'Selalu periksa perbandingan dua pasang suku awal',
          'Jika aturan (+), cari selisih; jika melompat cepat sekali, cek apakah polanya (×)',
        ],
        interactiveDemo: 'number_pattern',
        commonMistake: {
          wrong: 'Pada 3 × x = 24, malah mengurangi 24 − 3 = 21',
          right: 'Kebalikan perkalian (×) adalah PEMBAGIAN (÷), jadi x = 24 ÷ 3 = 8',
          why: 'Periksa tandanya: jika 3 ditambah x pakailah (−), tapi jika 3 dikali x pakailah (÷).',
        },
      },
      {
        title: '3. Menyelesaikan Persamaan Aljabar Dua Langkah',
        explanation:
          'Kadang ada dua operasi sekaligus, seperti 3 × x + 4 = 25. Urutan menyelesaikannya: singkirkan (+4) terlebih dahulu dengan mengurangkan 25 − 4 = 21, baru bagi dengan 3 untuk memperoleh x = 7!',
        keyPoints: [
          'Langkah 1: Selesaikan penjumlahan atau pengurangan terlebih dahulu',
          'Langkah 2: Baru bagi atau kalikan untuk menemukan nilai 1 x',
        ],
        visual: {
          kind: 'pattern',
          mode: 'numbers',
          title: 'Cari Nilai x pada 4 × x = 36',
          tokens: [
            { label: '4', color: '#1CB0F6' },
            { label: '×', color: '#64748B' },
            { label: '?', color: '#F59E0B' },
            { label: '=', color: '#64748B' },
            { label: '36', color: '#58CC02' },
          ],
        },
        realLifeTip: 'Jika kamu membayar Rp20.000 untuk 3 buku gambar dan mendapat kembalian Rp2.000, berarti harga 1 buku (x) dihitung dari 3×x + 2.000 = 20.000 → x = Rp6.000!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Persamaan Dua Langkah',
        problem: 'Diketahui kalimat matematika: 3 × x + 4 = 25. Tentukan nilai x!',
        steps: [
          'Pisahkan suku (+ 4) dengan mengurangi kedua ruas: 3 × x = 25 − 4.',
          'Diperoleh persamaan sederhana: 3 × x = 21.',
          'Bagi dengan 3: x = 21 ÷ 3 = 7. (Uji: 3 × 7 + 4 = 21 + 4 = 25, benar!).',
        ],
        finalAnswer: 'x = 7',
      },
      {
        title: 'Contoh 2: Soal Pola Tabungan Mingguan',
        problem: 'Setiap minggu tabungan Rina bertambah teratur: Minggu ke-1 Rp10.000, ke-2 Rp15.000, ke-3 Rp20.000. Berapa tabungan Rina di minggu ke-6?',
        steps: [
          'Catat pola bilangannya (dalam ribuan): 10, 15, 20, ...',
          'Temukan aturan kenaikan tiap minggu: selalu +5 (Rp5.000).',
          'Lanjutkan ke minggu ke-4 (25), ke-5 (30), dan ke-6 = 35 → Rp35.000.',
        ],
        finalAnswer: 'Rp35.000',
      },
    ],
    checkQuestions: [
      {
        question: 'Jika 6 × x = 54, maka nilai x adalah ...',
        options: ['9', '8', '7', '48'],
        correctIndex: 0,
        explanation: 'x = 54 ÷ 6 = 9.',
      },
      {
        question: 'Nilai n yang memenuhi kalimat 2 × n + 5 = 19 adalah ...',
        options: ['7', '12', '14', '6'],
        correctIndex: 0,
        explanation: '2 × n = 19 − 5 = 14 → n = 14 ÷ 2 = 7.',
      },
      {
        question: 'Suku berikutnya pada pola perkalian 2, 6, 18, 54, ... adalah ...',
        options: ['162', '108', '72', '90'],
        correctIndex: 0,
        explanation: 'Setiap suku selalu dikali 3 (×3): 54 × 3 = 162.',
      },
    ],
  },
  {
    id: 'kelas5_pengukuran',
    grade: 'kelas5',
    phase: 'Fase C',
    element: 'pengukuran',
    title: 'Keliling–Luas Bangun Gabungan & Busur Derajat',
    summary: 'Menghitung keliling & luas segitiga, segiempat, bangun gabungan serta mengukur sudut memakai busur derajat.',
    objectives: [
      'Menghitung luas dan keliling segitiga, jajar genjang, trapesium, dan bangun gabungan',
      'Menguraikan bangun gabungan menjadi 2 bangun sederhana sebelum menjumlahkan luasnya',
      'Membaca ukuran sudut menggunakan skala 0°–180° pada busur derajat',
    ],
    formulaBox: {
      label: 'Rumus Luas & Sudut Kelas 5',
      content: 'Luas Segitiga = 1/2 × alas × tinggi • Luas Jajar Genjang = alas × tinggi • Luas Trapesium = 1/2 × (atas + bawah) × tinggi • Selalu baca skala busur dimulai dari angka 0°!',
    },
    sections: [
      {
        title: '1. Luas Segitiga, Segiempat & Bangun Gabungan',
        explanation:
          'Luas segitiga adalah tepat setengah dari luas persegi panjang ber-alas dan tinggi yang sama (1/2 × a × t). Untuk menghitung luas bangun gabungan (misal bentuk rumah atau huruf L), pecah terlebih dulu bangunnya memakai garis bantu menjadi persegi/persegi panjang dan segitiga!',
        keyPoints: [
          'Tinggi selalu garis tegak lurus (90°) ke alas, BUKAN sisi miring!',
          'Luas Bangun Gabungan = Luas Bangun 1 + Luas Bangun 2',
          'Keliling Bangun Gabungan hanya menjumlahkan sisi terluarnya (garis potong dalam TIDAK ikut dijumlahkan)',
        ],
        interactiveDemo: 'rectangle_area',
        comparisonTable: {
          title: 'Ringkasan Rumus Luas Bangun Datar Kelas 5',
          headers: ['Bangun Datar', 'Rumus Luas', 'Catatan Penting'],
          rows: [
            ['Persegi Panjang', 'p × l', 'Sisi berhadapan sama'],
            ['Segitiga', '1/2 × alas × tinggi', 'Tinggi tegak lurus alas'],
            ['Jajar Genjang', 'alas × tinggi', 'Pakai tinggi tegak lurus, bukan sisi miring'],
            ['Trapesium', '1/2 × (a + b) × t', 'a & b adalah sepasang sisi sejajar'],
          ],
        },
      },
      {
        title: '2. Mengukur Besar Sudut Menggunakan Busur Derajat',
        explanation:
          'Busur derajat memakai skala 0° s.d. 180°. Pastikan titik tengah busur tepat menempel pada titik sudut, garis dasar berimpit di 0°, lalu ikuti angka skala yang terus bertambah dari 0° sampai garis kedua!',
        keyPoints: [
          'Sudut Lancip: 1° – 89° • Sudut Siku-Siku: 90° • Sudut Tumpul: 91° – 179°',
          'Perhatikan skala dalam/luar dimulai dari 0° di kaki sudut dasar agar tidak terbaca skala lawannya!',
        ],
        interactiveDemo: 'angle',
        commonMistake: {
          wrong: 'Membaca angka 120° padahal sudut terlihat sempit/lancip hanya karena membaca deretan angka busur dari ujung 180°',
          right: 'Cek bentuk visual sudutnya dulu! Jika lancip (< 90°), angka yang benar adalah 60°, bukan 120°',
          why: 'Busur punya dua deret skala (kiri-ke-kanan dan kanan-ke-kiri). Selalu mulai menghitung dari garis yang menunjuk angka 0°.',
        },
      },
      {
        title: '3. Menghitung Contoh Gambar Segitiga & Busur',
        explanation:
          'Perhatikan letak angka skala 0° di garis dasar kanan pada gambar busur derajat berikut. Angka naik berlawanan arah jarum jam menuju garis merah.',
        keyPoints: [
          'Garis hitam mendatar = 0°; garis merah miring menunjuk besar sudutnya',
          'Satu putaran lingkaran penuh = 360°; setengah lingkaran busur = 180°',
        ],
        visual: {
          kind: 'angle',
          degrees: 65,
          showProtractor: true,
          mode: 'measure',
        },
        realLifeTip: 'Arsitek dan tukang kayu memakai busur siku dan pengukur derajat agar sudut atap dan lemari berdiri presisi!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Menghitung Luas Segitiga',
        problem: 'Sebuah bendera hias berbentuk segitiga mempunyai alas 12 cm dan tinggi 8 cm. Berapa cm² luas bendera tersebut?',
        visual: {
          kind: 'geometry',
          shape: 'triangle',
          metric: 'area',
          width: 12,
          height: 8,
          unit: 'cm',
          shapeName: 'Segitiga',
        },
        steps: [
          'Catat ukuran: alas (a) = 12 cm dan tinggi (t) = 8 cm.',
          'Gunakan rumus Luas Segitiga = 1/2 × a × t.',
          'Hitung: 1/2 × 12 × 8 = 6 × 8 = 48 cm².',
        ],
        finalAnswer: '48 cm²',
      },
      {
        title: 'Contoh 2: Luas Bangun Gabungan (Persegi + Persegi Panjang)',
        problem: 'Sebuah denah taman gabungan terdiri dari Persegi bersisi 4 m yang menempel pada Persegi Panjang berukuran 8 m × 5 m. Berapa total luas taman itu?',
        steps: [
          'Pecah menjadi dua bangun sederhana: Bangun 1 (Persegi) dan Bangun 2 (Persegi Panjang).',
          'Hitung Luas 1 (Persegi) = s × s = 4 × 4 = 16 m².',
          'Hitung Luas 2 (Persegi Panjang) = p × l = 8 × 5 = 40 m². Jumlahkan: 16 + 40 = 56 m².',
        ],
        finalAnswer: '56 m²',
      },
    ],
    checkQuestions: [
      {
        question: 'Berapa luas segitiga dengan alas 14 cm dan tinggi 6 cm?',
        options: ['42 cm²', '84 cm²', '20 cm²', '48 cm²'],
        correctIndex: 0,
        explanation: 'Luas segitiga = 1/2 × 14 × 6 = 7 × 6 = 42 cm².',
      },
      {
        question: 'Jika hasil pembacaan sudut pada busur derajat menunjuk 135°, sudut itu termasuk ...',
        options: ['Sudut tumpul', 'Sudut lancip', 'Sudut siku-siku', 'Sudut nol'],
        correctIndex: 0,
        explanation: 'Karena 135° > 90° dan < 180°, disebut sudut tumpul.',
      },
      {
        question: 'Sebuah jajar genjang alasnya 10 cm dan tingginya 5 cm (panjang sisi miring 6 cm). Luasnya adalah ...',
        options: ['50 cm²', '60 cm²', '30 cm²', '15 cm²'],
        correctIndex: 0,
        explanation: 'Luas jajar genjang = alas × tinggi tegak lurus = 10 × 5 = 50 cm².',
      },
    ],
  },
  {
    id: 'kelas5_geometri',
    grade: 'kelas5',
    phase: 'Fase C',
    element: 'geometri',
    title: 'Ciri Kubus–Balok & Peta Berpetak (Koordinat)',
    summary: 'Mengenal ciri kubus & balok (sisi, rusuk, titik sudut) serta menentukan lokasi pada peta berpetak (koordinat).',
    objectives: [
      'Menjelaskan ciri kubus dan balok (6 sisi, 12 rusuk, 8 titik sudut)',
      'Membedakan panjang rusuk dan bentuk sisi pada kubus dibanding balok',
      'Membaca dan menentukan koordinat lokasi di peta berpetak (Kolom, Baris)',
    ],
    formulaBox: {
      label: 'Hafalan Cepat Kubus–Balok & Peta',
      content: 'Kubus & Balok sama-sama punya: 6 Sisi, 12 Rusuk, 8 Titik Sudut • Koordinat peta SELALU ditulis: (Huruf Bawah/Kolom , Angka Kiri/Baris).',
    },
    sections: [
      {
        title: '1. Ciri-Ciri Kubus dan Balok',
        explanation:
          'Kubus dan Balok sama-sama memiliki kerangka 6 sisi bidang, 12 rusuk garis tepi, dan 8 titik sudut di pojok-pojoknya. Bedanya: seluruh 12 rusuk Kubus sama panjang (semua sisinya persegi identik), sedangkan Balok punya panjang, lebar, dan tinggi yang berbeda.',
        keyPoints: [
          '12 rusuk terdiri dari: 4 rusuk bawah + 4 rusuk tegak + 4 rusuk atas',
          '6 sisi terdiri dari: depan, belakang, kiri, kanan, atas, bawah',
          '8 titik sudut terdiri dari: 4 pojok bawah + 4 pojok atas',
        ],
        visual: {
          kind: 'solid3d',
          shape: 'cuboid',
          mode: 'properties',
          shapeName: 'Balok',
        },
        comparisonTable: {
          title: 'Perbandingan Ciri Kubus vs Balok',
          headers: ['Ciri Bangun Ruang', 'Kubus', 'Balok'],
          rows: [
            ['Banyak Sisi', '6 buah (semua persegi sama besar)', '6 buah (3 pasang sama berhadapan)'],
            ['Banyak Rusuk', '12 buah (semua sama panjang)', '12 buah (3 kelompok: 4p, 4l, 4t)'],
            ['Titik Sudut', '8 titik sudut siku-siku', '8 titik sudut siku-siku'],
          ],
        },
      },
      {
        title: '2. Menentukan Lokasi pada Peta Berpetak (Koordinat)',
        explanation:
          'Peta berpetak membagi area menjadi kotak-kotak dengan huruf mendatar di BAWAH (kolom A–E) dan angka tegak di SAMPING KIRI (baris 1–5). Aturannya: baca KOLOM mendatar lebih dulu, baru BARIS tegak!',
        keyPoints: [
          'Format penulisan koordinat: (Kolom, Baris), misalnya (C, 4)',
          'Urutan terbalik seperti (4, C) adalah salah secara konvensi matematika',
        ],
        visual: {
          kind: 'grid_map',
          title: 'Contoh Peta Lokasi Sekolah',
          targetName: 'Sekolah',
          points: [
            { name: 'Sekolah', col: 2, row: 4, color: '#1CB0F6', highlight: true },
            { name: 'Taman', col: 0, row: 2, color: '#58CC02' },
            { name: 'Rumah', col: 4, row: 1, color: '#F59E0B' },
          ],
        },
        commonMistake: {
          wrong: 'Membaca baris angka lebih dulu sebelum huruf kolom, misalnya (4, C)',
          right: 'Selalu baca huruf sumbu mendatar/bawah dulu, lalu angka tegak di samping: (C, 4)',
          why: 'Dalam sistem koordinat, sumbu mendatar (X/Kolom) selalu ditulis pertama sebelum sumbu tegak (Y/Baris).',
        },
      },
      {
        title: '3. Lab Peta Berpetak: Klik & Eksplorasi Koordinat!',
        explanation:
          'Klik kotak mana saja pada peta 5×5 di bawah ini untuk memindahkan bintang dan lihat bagaimana koordinat serta arah pergeserannya berubah!',
        keyPoints: [
          'Cobalah klik kolom E baris 2 untuk melihat koordinat (E, 2)',
          'Bergeser ke kanan mengubah huruf kolom; bergeser ke atas mengubah angka baris',
        ],
        interactiveDemo: 'coordinate_map',
        realLifeTip: 'Permainan catur dan sistem GPS di ponselmu memakai konsep peta koordinat kolom dan baris seperti ini!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Membaca Koordinat Lokasi di Peta Berpetak',
        problem: 'Pada Peta Lokasi Sekolah berikut, tentukan koordinat letak Sekolah, Taman, dan Rumah!',
        visual: {
          kind: 'grid_map',
          title: 'Contoh Peta Lokasi Sekolah',
          targetName: 'Sekolah',
          points: [
            { name: 'Sekolah', col: 2, row: 4, color: '#1CB0F6', highlight: true },
            { name: 'Taman', col: 0, row: 2, color: '#58CC02' },
            { name: 'Rumah', col: 4, row: 1, color: '#F59E0B' },
          ],
        },
        steps: [
          'Ingat aturan: baca huruf KOLOM bawah dulu, lalu angka BARIS kiri.',
          'Titik Sekolah lurus ke kolom C dan baris 4 → koordinat Sekolah = (C, 4).',
          'Titik Taman lurus ke kolom A baris 2 → (A, 2) • Titik Rumah di kolom E baris 1 → (E, 1).',
        ],
        finalAnswer: 'Sekolah (C, 4), Taman (A, 2), Rumah (E, 1)',
      },
      {
        title: 'Contoh 2: Menghitung Total Panjang Kawat Rangka Balok',
        problem: 'Dito ingin membuat kerangka Balok dari kawat berukuran p = 10 cm, l = 6 cm, dan t = 4 cm. Berapa panjang kawat minimal yang dibutuhkan?',
        steps: [
          'Balok mempunyai 12 rusuk: 4 rusuk panjang, 4 rusuk lebar, dan 4 rusuk tinggi.',
          'Hitung total masing-masing: (4 × 10) + (4 × 6) + (4 × 4).',
          'Jumlahkan: 40 + 24 + 16 = 80 cm kawat.',
        ],
        finalAnswer: '80 cm',
      },
    ],
    checkQuestions: [
      {
        question: 'Jumlah rusuk, sisi, dan titik sudut pada Kubus berturut-turut adalah ...',
        options: ['12 rusuk, 6 sisi, 8 titik sudut', '6 rusuk, 12 sisi, 8 titik sudut', '8 rusuk, 6 sisi, 12 titik sudut', '12 rusuk, 8 sisi, 6 titik sudut'],
        correctIndex: 0,
        explanation: 'Kubus maupun Balok memiliki 12 rusuk, 6 bidang sisi, dan 8 titik sudut.',
      },
      {
        question: 'Apotek terletak di kolom D baris 5 pada peta berpetak. Penulisan koordinat yang benar adalah ...',
        options: ['(D, 5)', '(5, D)', '(D, 4)', '(E, 5)'],
        correctIndex: 0,
        explanation: 'Koordinat selalu ditulis (Kolom, Baris) → (D, 5).',
      },
      {
        question: 'Jika dari titik (B, 2) kamu berjalan 2 petak ke kanan dan 1 petak ke atas, kamu sampai di ...',
        options: ['(D, 3)', '(C, 4)', '(A, 3)', '(D, 1)'],
        correctIndex: 0,
        explanation: 'Dari kolom B maju 2 langkah ke kanan → D; dari baris 2 naik 1 langkah → 3. Jadi (D, 3).',
      },
    ],
  },
  {
    id: 'kelas5_data_peluang',
    grade: 'kelas5',
    phase: 'Fase C',
    element: 'data_peluang',
    title: 'Diagram Batang Ganda & Diagram Garis',
    summary: 'Mengumpulkan, menyajikan diagram batang ganda serta diagram garis, dan menafsirkan tren data antarwaktu.',
    objectives: [
      'Membaca dan membandingkan data dua kelompok pada diagram batang ganda',
      'Menafsirkan tren naik, turun, atau tetap pada diagram garis',
      'Menghitung besar kenaikan/penurunan serta total data dari grafik',
    ],
    formulaBox: {
      label: 'Membaca Diagram Garis & Ganda',
      content: 'Garis NAIK = bertambah (+) • Garis TURUN = berkurang (−) • Selisih Kenaikan = Nilai Baru − Nilai Sebelumnya • Batang ganda = membandingkan 2 seri kategori yang sama.',
    },
    sections: [
      {
        title: '1. Membaca Tren Data pada Diagram Garis',
        explanation:
          'Diagram garis digunakan khusus untuk menunjukkan perubahan suatu hal dari waktu ke waktu (misalnya hasil panen per bulan, suhu tubuh per jam, atau tinggi tanaman tiap pekan). Kemiringan garis langsung memperlihatkan kenaikan atau penurunannya!',
        keyPoints: [
          'Garis miring naik paling curam = kenaikan terbesar',
          'Garis miring turun ke bawah = terjadi penurunan angka',
          'Garis mendatar lurus = tidak ada perubahan nilai',
        ],
        visual: {
          kind: 'chart',
          chartType: 'line',
          title: 'Hasil Panen Jagung (kg)',
          items: [
            { label: 'Jan', value: 20 },
            { label: 'Feb', value: 28 },
            { label: 'Mar', value: 24 },
            { label: 'Apr', value: 36 },
            { label: 'Mei', value: 40 },
          ],
        },
        commonMistake: {
          wrong: 'Saat melihat garis turun dari Feb (28) ke Mar (24), menyangka angka terendah sepanjang grafik ada di Maret',
          right: 'Turun dari 28 ke 24 bukan berarti paling rendah! Nilai terendah keseluruhan justru ada di Januari (20 kg)',
          why: 'Penurunan menunjukkan selisih berkurang dari periode sebelumnya, sedangkan nilai terendah adalah titik paling bawah di seluruh grafik.',
        },
      },
      {
        title: '2. Diagram Batang Ganda (Membandingkan 2 Kelompok)',
        explanation:
          'Diagram batang ganda menempatkan dua batang berdampingan pada setiap kategori — misalnya membandingkan nilai Siswa Putra dan Siswa Putri di Kelas 5, atau Penjualan Buku vs Pensil tiap hari.',
        keyPoints: [
          'Periksa kotak LEGENDA warna untuk tahu arti batang kiri dan batang kanan',
          'Untuk mencari selisih antar-kelompok pada bulan tertentu, kurangi dua batang yang berdampingan itu',
        ],
        comparisonTable: {
          title: 'Contoh Data Diagram Batang Ganda: Peserta Lomba',
          headers: ['Cabang Lomba', 'Siswa Putra', 'Siswa Putri', 'Selisih / Total'],
          rows: [
            ['Matematika', '14 anak', '16 anak', 'Selisih 2 · Total 30'],
            ['IPA', '10 anak', '12 anak', 'Selisih 2 · Total 22'],
            ['Melukis', '8 anak', '15 anak', 'Selisih 7 · Total 23'],
          ],
        },
      },
      {
        title: '3. Lab Analisis Angka Data Sederhana',
        explanation:
          'Gunakan papan nilai di bawah untuk melihat bagaimana perubahan 1 angka saja ikut menggeser nilai rata-rata (mean) pada sekumpulan data pengamatan.',
        keyPoints: [
          'Ubah nilai dengan tombol + dan − untuk melihat perhitungan rata-ratanya',
        ],
        interactiveDemo: 'stats_3m',
        realLifeTip: 'Laporan cuaca mingguan dan grafik pertumbuhan berat badan balita di Posyandu (KMS) memakai Diagram Garis!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Menganalisis Penurunan & Kenaikan Diagram Garis',
        problem: 'Berdasarkan Diagram Garis Panen Jagung di bawah, kapan terjadi penurunan panen dan berapa besar kenaikan terbesar dalam 1 bulan?',
        visual: {
          kind: 'chart',
          chartType: 'line',
          title: 'Hasil Panen Jagung (kg)',
          items: [
            { label: 'Jan', value: 20 },
            { label: 'Feb', value: 28 },
            { label: 'Mar', value: 24 },
            { label: 'Apr', value: 36 },
            { label: 'Mei', value: 40 },
          ],
        },
        steps: [
          'Amati kemiringan antar-titik: Jan→Feb (+8), Feb→Mar (−4), Mar→Apr (+12), Apr→Mei (+4).',
          'Penurunan satu-satunya terjadi dari bulan Februari (28 kg) ke Maret (24 kg).',
          'Garis naik paling curam terjadi dari Maret (24 kg) ke April (36 kg), yaitu naik 36 − 24 = 12 kg.',
        ],
        finalAnswer: 'Turun pada Feb→Mar; kenaikan terbesar terjadi Mar→Apr (+12 kg)',
      },
      {
        title: 'Contoh 2: Membaca Diagram Batang Ganda Peserta Lomba',
        problem: 'Pada tabel Peserta Lomba di atas (Matematika: 14 Putra & 16 Putri; IPA: 10 Putra & 12 Putri; Melukis: 8 Putra & 15 Putri), berapa jumlah seluruh Siswa Putri yang ikut lomba?',
        steps: [
          'Fokus hanya membaca angka kelompok Siswa Putri pada tiap cabang.',
          'Catat nilainya: Matematika = 16, IPA = 12, Melukis = 15.',
          'Jumlahkan: 16 + 12 + 15 = 43 siswa putri.',
        ],
        finalAnswer: '43 siswa putri',
      },
    ],
    checkQuestions: [
      {
        question: 'Dari data panen Jan 20, Feb 28, Mar 24, Apr 36, Mei 40, panen paling sedikit tercatat pada bulan ...',
        options: ['Januari (20 kg)', 'Maret (24 kg)', 'Februari (28 kg)', 'Mei (40 kg)'],
        correctIndex: 0,
        explanation: 'Nilai terendah adalah 20 kg pada bulan Januari.',
      },
      {
        question: 'Garis pada diagram garis yang menghubungkan bulan April (30°) ke Mei (30°) berbentuk datar mendatar. Artinya ...',
        options: ['Nilainya tetap tidak berubah', 'Terjadi penurunan tajam', 'Terjadi kenaikan tinggi', 'Data hilang'],
        correctIndex: 0,
        explanation: 'Garis mendatar menunjukkan angka pada periode berikutnya sama persis (tetap 30°).',
      },
      {
        question: 'Pada diagram batang ganda penjualan toko: Senin terjual 20 buku dan 15 pensil. Selisih penjualan buku dan pensil hari Senin adalah ...',
        options: ['5 barang', '35 barang', '20 barang', '10 barang'],
        correctIndex: 0,
        explanation: '20 − 15 = 5 barang.',
      },
    ],
  },
];
