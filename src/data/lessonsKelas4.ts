import type { LearningLesson } from '../types/game';

export const LESSONS_KELAS_4: LearningLesson[] = [
  {
    id: 'kelas4_bilangan',
    grade: 'kelas4',
    phase: 'Fase B',
    element: 'bilangan',
    title: 'Bilangan 10.000, Faktor, Pecahan Senilai & Persen',
    summary: 'Bilangan cacah hingga 10.000, kelipatan & faktor, pecahan senilai, desimal persepuluhan/perseratusan, dan persen.',
    objectives: [
      'Membaca dan menguraikan bilangan cacah hingga 10.000 (ribuan, ratusan, puluhan, satuan)',
      'Menentukan kelipatan dan faktor pembagi habis dari suatu bilangan',
      'Mengubah pecahan senilai ke bentuk desimal (0,1; 0,01) dan persen (%)',
    ],
    formulaBox: {
      label: 'Konversi Pecahan – Desimal – Persen',
      content: '1/2 = 50/100 = 0,5 = 50% • 1/4 = 25/100 = 0,25 = 25% • 3/4 = 75/100 = 0,75 = 75% • 1/10 = 0,1 = 10%.',
    },
    sections: [
      {
        title: '1. Bilangan Cacah hingga 10.000, Kelipatan & Faktor',
        explanation:
          'Bilangan 4 angka seperti 4.520 memiliki nilai tempat Ribuan (4.000), Ratusan (500), Puluhan (20), dan Satuan (0). Kelipatan didapat dari perkalian berurutan (6, 12, 18...), sedangkan Faktor adalah semua bilangan yang bisa membagi habis angka tersebut.',
        keyPoints: [
          'Kelipatan selalu lebih besar atau sama dengan bilangan aslinya (contoh kelipatan 5: 5, 10, 15, 20)',
          'Faktor selalu lebih kecil atau sama dengan bilangan aslinya (contoh faktor 12: 1, 2, 3, 4, 6, 12)',
          'Coba lihat perbandingan kelipatan dan faktor di simulator ini!',
        ],
        interactiveDemo: 'kpk_fpb',
        comparisonTable: {
          title: 'Tabel Konversi Pecahan Penting',
          headers: ['Pecahan', 'Per Seratus', 'Desimal', 'Persen'],
          rows: [
            ['1/10', '10/100', '0,1', '10%'],
            ['1/4', '25/100', '0,25', '25%'],
            ['1/2', '50/100', '0,5', '50%'],
            ['3/4', '75/100', '0,75', '75%'],
          ],
        },
      },
      {
        title: '2. Pecahan Senilai, Desimal Persepuluhan & Perseratusan',
        explanation:
          'Pecahan senilai mempunyai ukuran yang sama meski angkanya berbeda (dikali atau dibagi bilangan yang sama, misal 1/2 = 2/4 = 5/10). Bilangan persepuluhan (penyebut 10) punya 1 angka di belakang koma (0,3 = 3/10), sedangkan perseratusan punya 2 angka di belakang koma (0,07 = 7/100).',
        keyPoints: [
          'Mengubah pecahan menjadi senilai: kalikan pembilang dan penyebut dengan angka yang sama',
          'Desimal 0,4 dibaca nol koma empat = 4/10; 0,25 dibaca nol koma dua lima = 25/100',
          'Persen (%) artinya per seratus → jadikan penyebutnya 100!',
        ],
        interactiveDemo: 'fraction',
        commonMistake: {
          wrong: 'Mengira 3/100 ditulis desimal 0,3 (terlupa angka nol puluhan di belakang koma)',
          right: '3/100 memiliki dua tempat di belakang koma, sehingga ditulis 0,03 (sedangkan 0,3 = 30/100)',
          why: '1 angka belakang koma = persepuluhan (/10). 2 angka belakang koma = perseratusan (/100).',
        },
      },
      {
        title: '3. Konsep Persen (%) dalam Diskon & Belanja',
        explanation:
          'Persen (%) sangat sering kamu lihat di toko buku atau supermarket saat ada potongan harga (diskon) atau komposisi bahan makanan!',
        keyPoints: [
          '50% artinya setengah dari harga atau jumlah keseluruhan',
          '25% artinya seperempat bagian dari keseluruhan',
          '100% berarti satu penuh utuh tanpa sisa',
        ],
        visual: {
          kind: 'rupiah',
          banknotes: [
            { denom: 5000, count: 1 },
            { denom: 2000, count: 2 },
            { denom: 1000, count: 1 },
          ],
          mode: 'total',
          itemLabel: 'Rp10.000 (100%)',
        },
        realLifeTip: 'Jika tas harga Rp100.000 bertuliskan "Diskon 25%", artinya potongan harganya adalah 25/100 × 100.000 = Rp25.000!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Mengubah Pecahan Menjadi Persen',
        problem: 'Ubahlah pecahan 3/4 menjadi bentuk desimal dan persen (%)!',
        visual: {
          kind: 'fraction',
          shape: 'pizza',
          numerator: 3,
          denominator: 4,
        },
        steps: [
          'Untuk menjadi persen, penyebut 4 harus dikali berapa agar menjadi 100? 4 × 25 = 100.',
          'Kalikan pembilang dengan angka yang sama (×25): 3 × 25 = 75 → pecahan senilainya 75/100.',
          'Tulis sebagai desimal (2 angka belakang koma): 0,75, dan dalam persen: 75%.',
        ],
        finalAnswer: '0,75 dan 75%',
      },
      {
        title: 'Contoh 2: Mencari Semua Faktor Bilangan',
        problem: 'Tentukan semua faktor (pembagi habis) dari bilangan 18!',
        steps: [
          'Cari pasangan perkalian yang hasilnya tepat 18 dimulai dari angka 1.',
          'Pasangan perkalian: 1 × 18 = 18, lalu 2 × 9 = 18, lalu 3 × 6 = 18 (angka 4 dan 5 tidak bisa membagi habis 18).',
          'Susun semua angka penyusunnya dari kecil ke besar: 1, 2, 3, 6, 9, 18.',
        ],
        finalAnswer: '1, 2, 3, 6, 9, dan 18',
      },
    ],
    checkQuestions: [
      {
        question: 'Semua faktor bilangan 12 yang benar adalah ...',
        options: ['1, 2, 3, 4, 6, 12', '1, 2, 4, 6, 12', '2, 3, 4, 6, 12', '12, 24, 36, 48'],
        correctIndex: 0,
        explanation: '12 habis dibagi oleh 1, 2, 3, 4, 6, dan 12 (1×12, 2×6, 3×4).',
      },
      {
        question: 'Pecahan yang SENILAI dengan 2/3 adalah ...',
        options: ['4/6', '4/3', '3/2', '6/8'],
        correctIndex: 0,
        explanation: 'Pembilang dan penyebut sama-sama dikali 2: (2×2)/(3×2) = 4/6.',
      },
      {
        question: 'Bentuk desimal dan persen dari 1/2 adalah ...',
        options: ['0,5 dan 50%', '0,2 dan 20%', '0,05 dan 5%', '1,2 dan 12%'],
        correctIndex: 0,
        explanation: '1/2 = 5/10 = 50/100, jadi desimalnya 0,5 dan persennya 50%.',
      },
    ],
  },
  {
    id: 'kelas4_aljabar',
    grade: 'kelas4',
    phase: 'Fase B',
    element: 'aljabar',
    title: 'Pola Gambar & Pola Bilangan Membesar/Mengecil',
    summary: 'Mengidentifikasi serta mengembangkan pola gambar dan pola bilangan yang membesar maupun mengecil.',
    objectives: [
      'Membedakan pola bilangan membesar (+ atau ×) dan pola mengecil (− atau ÷)',
      'Menentukan aturan perubahan pada pola gambar berurutan',
      'Melanjutkan beberapa suku berikutnya dari pola bilangan yang diberikan',
    ],
    formulaBox: {
      label: 'Cara Analisis Pola Kelas 4',
      content: 'Cek arah urutan dari kiri ke kanan: jika angka NAIK → pola MEMBESAR (+ atau ×) • Jika TURUN → pola MENGECIL (− atau ÷)!',
    },
    sections: [
      {
        title: '1. Pola Bilangan Membesar (+ dan ×)',
        explanation:
          'Pola membesar terjadi saat suku di sebelah kanan nilainya semakin bertambah. Penambahannya bisa konstan (misalnya selalu +7 tiap langkah) atau menggunakan perkalian (misal selalu ×2).',
        keyPoints: [
          'Membesar konstan (+7): 5, 12, 19, 26, 33',
          'Membesar kelipatan (×2): 3, 6, 12, 24, 48',
          'Ubah aturan pada lab pola di bawah untuk melihat perbedaan laju pertumbuhannya!',
        ],
        interactiveDemo: 'number_pattern',
        comparisonTable: {
          title: 'Perbandingan Pola Membesar vs Mengecil',
          headers: ['Jenis Pola', 'Operasi', 'Contoh Urutan', 'Aturan'],
          rows: [
            ['Membesar tetap', '+', '8, 14, 20, 26, 32', 'Selalu +6'],
            ['Mengecil tetap', '−', '50, 42, 34, 26, 18', 'Selalu −8'],
            ['Membesar bertingkat', '+1, +2, +3', '1, 2, 4, 7, 11', 'Selisih naik +1'],
            ['Membesar ganda', '×', '2, 4, 8, 16, 32', 'Selalu ×2'],
          ],
        },
      },
      {
        title: '2. Pola Bilangan Mengecil (−)',
        explanation:
          'Pola mengecil adalah barisan bilangan yang nilainya semakin menurun menuju angka lebih kecil. Perhatikan selisih berkurangnya dari satu kotak ke kotak berikutnya!',
        keyPoints: [
          'Hitung selisih: angka kiri dikurangi angka di kanannya (misal 45 − 39 = 6)',
          'Jika pengurangannya sama terus (−6), maka aturan polanya tetap dikurangi 6',
        ],
        visual: {
          kind: 'pattern',
          mode: 'numbers',
          title: 'Amati Pola Bilangan Mengecil Ini',
          tokens: [
            { label: '45', color: '#8B5CF6' },
            { label: '39', color: '#8B5CF6' },
            { label: '33', color: '#8B5CF6' },
            { label: '27', color: '#8B5CF6' },
            { label: '?', color: '#F59E0B' },
          ],
        },
        commonMistake: {
          wrong: 'Pada pola mengecil 60, 52, 44, 36, lupa tanda kurang sehingga menulis +8 → 44',
          right: 'Karena nilainya turun dari 60 ke 52 (−8), lanjutkan berkurang: 36 − 8 = 28',
          why: 'Selalu cek apakah deretnya bergerak naik atau turun sebelum menentukan jawaban akhir.',
        },
      },
      {
        title: '3. Mengembangkan Pola Gambar Membesar (Tumpukan Benda)',
        explanation:
          'Pada pola gambar tingkat Kelas 4, kita menghitung banyak kelereng/kursi/kotak pada tiap susunan lalu mengubahnya menjadi deret angka supaya gampang ditebak lanjutannya!',
        keyPoints: [
          'Langkah 1: Hitung banyak benda di gambar ke-1, ke-2, ke-3',
          'Langkah 2: Ubah jadi deret angka dan temukan selisihnya',
        ],
        realLifeTip: 'Susunan gelas piramida atau kursi baris bioskop yang makin ke belakang makin banyak menggunakan pola bilangan membesar!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Pola Bilangan Mengecil Tetap',
        problem: 'Lanjutkan 2 suku berikutnya dari pola bilangan: 64, 56, 48, 40, ..., ...',
        steps: [
          'Amati arah angkanya: dari 64 turun ke 56, lalu 48, lalu 40 (pola mengecil).',
          'Hitung selisih penurunannya: 64 − 56 = 8, 56 − 48 = 8, 48 − 40 = 8 (aturan −8).',
          'Suku ke-5: 40 − 8 = 32 • Suku ke-6: 32 − 8 = 24.',
        ],
        finalAnswer: '32 dan 24',
      },
      {
        title: 'Contoh 2: Pola Gambar Tumpukan Kursi',
        problem: 'Baris ke-1 di aula berisi 10 kursi, baris ke-2 berisi 14 kursi, baris ke-3 berisi 18 kursi. Berapa kursi di baris ke-5?',
        steps: [
          'Ubah menjadi deret bilangan: 10, 14, 18, ...',
          'Temukan selisih pertambahannya: 14 − 10 = +4 dan 18 − 14 = +4.',
          'Lanjutkan hingga baris ke-5: baris ke-4 = 18 + 4 = 22, baris ke-5 = 22 + 4 = 26 kursi.',
        ],
        finalAnswer: '26 kursi',
      },
    ],
    checkQuestions: [
      {
        question: 'Lanjutkan pola bilangan membesar: 12, 19, 26, 33, ...',
        options: ['40', '39', '41', '38'],
        correctIndex: 0,
        explanation: 'Aturan pola adalah selalu +7 (12+7=19, 19+7=26, 26+7=33, 33+7=40).',
      },
      {
        question: 'Dua bilangan berikutnya dari pola mengecil 80, 71, 62, 53, ... adalah ...',
        options: ['44 dan 35', '45 dan 36', '43 dan 33', '62 dan 71'],
        correctIndex: 0,
        explanation: 'Setiap langkah dikurangi 9 (−9): 53 − 9 = 44, lalu 44 − 9 = 35.',
      },
      {
        question: 'Pola gambar segitiga korek api membutuhkan 3, 6, 9, 12 batang. Gambar ke-5 membutuhkan ...',
        options: ['15 batang', '14 batang', '16 batang', '18 batang'],
        correctIndex: 0,
        explanation: 'Pola bertambah +3 setiap langkah, sehingga 12 + 3 = 15 batang.',
      },
    ],
  },
  {
    id: 'kelas4_pengukuran',
    grade: 'kelas4',
    phase: 'Fase B',
    element: 'pengukuran',
    title: 'Luas (cm², m²) & Volume (liter, ml)',
    summary: 'Mengukur serta menghitung luas bangun memakai satuan baku/tidak baku (cm², m²) dan volume cair (liter, ml).',
    objectives: [
      'Menghitung luas persegi dan persegi panjang menggunakan petak satuan serta cm² / m²',
      'Membedakan luas (permukaan dalam) dan keliling (panjang garis tepi luar)',
      'Mengubah dan menghitung volume zat cair memakai satuan tidak baku maupun baku (liter, ml)',
    ],
    formulaBox: {
      label: 'Rumus Luas & Volume Cair',
      content: 'Luas Persegi Panjang = p × l (cm²/m²) • Luas Persegi = s × s • 1 liter = 1.000 mililiter (ml) • 1/2 liter = 500 ml.',
    },
    sections: [
      {
        title: '1. Menghitung Luas dengan Petak Satuan & cm² / m²',
        explanation:
          'Luas adalah besar area permukaan yang tertutup penuh di bagian dalam sebuah bangun. Jika kita menaruh petak-petak persegi kecil berukuran 1 cm × 1 cm (disebut 1 cm²) hingga penuh tanpa celah, total petaknya = Panjang × Lebar!',
        keyPoints: [
          'Satuan baku luas selalu memakai pangkat dua: cm² (sentimeter persegi) atau m² (meter persegi)',
          'Petak berukuran 1 satuan luas bisa disusun di atas permukaan untuk menghitung luas tak baku',
          'Geser panjang (p) dan lebar (l) di simulator berikut untuk melihat petak luasnya!',
        ],
        interactiveDemo: 'rectangle_area',
        commonMistake: {
          wrong: 'Tertukar antara Luas (6 × 4 = 24) dan Keliling (2 × (6 + 4) = 20)',
          right: 'Luas mengalikan Panjang × Lebar (cm²), sedangkan Keliling menjumlahkan 4 sisi luar (cm)',
          why: 'Luas mengukur isi area bidang dalamnya (memakai persegi pangkat 2), Keliling hanya mengukur garis pagar tepinya.',
        },
      },
      {
        title: '2. Mengukur & Mengubah Volume Cair (liter & ml)',
        explanation:
          'Banyak air dalam gelas, botol, atau ember dapat diukur dengan gelas takar satuan tidak baku maupun satuan baku yaitu LITER (L) dan MILILITER (ml). Setiap 1 liter setara tepat 1.000 mililiter!',
        keyPoints: [
          '1 liter = 1.000 ml (liter → ml dikali 1.000; ml → liter dibagi 1.000)',
          '2 liter 350 ml = 2.000 ml + 350 ml = 2.350 ml',
          'Gunakan slider volume di kalkulator konversi di bawah ini!',
        ],
        interactiveDemo: 'unit_converter',
        comparisonTable: {
          title: 'Perbandingan Satuan Luas & Volume Kelas 4',
          headers: ['Besaran', 'Satuan Tidak Baku', 'Satuan Baku', 'Contoh Penggunaan'],
          rows: [
            ['Luas Bidang', 'Petak ubin / kertas persegi', 'cm², m²', 'Luas buku (cm²), luas lantai kelas (m²)'],
            ['Volume Cair', 'Cangkir, gayung, gelas', 'liter (L), mililiter (ml)', 'Botol minum (600 ml), galon (19 L)'],
          ],
        },
      },
      {
        title: '3. Menghitung Soal Gabungan Luas & Volume Nyata',
        explanation:
          'Lihat contoh visual ubin petak satuan di bawah untuk memahami mengapa panjang 6 dan lebar 4 menghasilkan tepat 24 petak luas.',
        keyPoints: [
          'Ada 4 baris yang masing-masing berisi 6 petak = 6 + 6 + 6 + 6 = 24 petak',
          'Dengan rumus langsung: 6 × 4 = 24 satuan persegi',
        ],
        visual: {
          kind: 'geometry',
          shape: 'rectangle',
          metric: 'area',
          width: 6,
          height: 4,
          unit: 'cm',
          showUnitGrid: true,
          shapeName: 'Persegi Panjang',
        },
        realLifeTip: 'Jika botol air minum ukuran 1 liter dituang habis ke gelas takar kecil berukuran 250 ml, dibutuhkan tepat 4 gelas!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Menghitung Luas Kebun Sekolah',
        problem: 'Kebun toga sekolah berbentuk persegi panjang dengan panjang 12 m dan lebar 7 m. Berapa m² luas kebun toga itu?',
        steps: [
          'Catat ukuran: panjang (p) = 12 m dan lebar (l) = 7 m.',
          'Gunakan rumus Luas Persegi Panjang = p × l.',
          'Hitung: 12 × 7 = 84 m².',
        ],
        finalAnswer: '84 m²',
      },
      {
        title: 'Contoh 2: Menghitung Sisa Volume Air (liter & ml)',
        problem: 'Sebuah teko berisi 2 liter jus jeruk. Sebanyak 750 ml dituangkan ke gelas tamu. Berapa ml sisa jus dalam teko?',
        visual: {
          kind: 'measurement',
          tool: 'scale',
          mode: 'convert',
          objectName: 'Konversi Liter ke ml',
          value: 2,
          unit: 'liter',
          targetUnit: 'ml',
        },
        steps: [
          'Samakan satuan liter menjadi mililiter (ml): 2 liter = 2 × 1.000 = 2.000 ml.',
          'Kurangi jumlah jus yang dituang: 2.000 ml − 750 ml.',
          'Hitung pengurangannya: 2.000 − 750 = 1.250 ml.',
        ],
        finalAnswer: '1.250 ml',
      },
    ],
    checkQuestions: [
      {
        question: 'Sebuah kertas lipat berbentuk persegi panjang sisi 9 cm. Luas kertas lipat itu adalah ...',
        options: ['81 cm²', '36 cm²', '18 cm²', '72 cm²'],
        correctIndex: 0,
        explanation: 'Luas persegi = s × s = 9 × 9 = 81 cm².',
      },
      {
        question: '3 liter 250 ml air sama dengan ... ml.',
        options: ['3.250 ml', '325 ml', '30.250 ml', '550 ml'],
        correctIndex: 0,
        explanation: '3 liter = 3.000 ml, lalu + 250 ml = 3.250 ml.',
      },
      {
        question: 'Sebuah kamar mandi luasnya 6 m², dengan panjang 3 m. Lebar kamar mandi adalah ...',
        options: ['2 m', '3 m', '18 m', '9 m'],
        correctIndex: 0,
        explanation: 'Karena Luas = p × l, maka lebar = Luas ÷ p = 6 ÷ 3 = 2 m.',
      },
    ],
  },
  {
    id: 'kelas4_geometri',
    grade: 'kelas4',
    phase: 'Fase B',
    element: 'geometri',
    title: 'Klasifikasi Segitiga, Segiempat & Komposisi Bangun',
    summary: 'Mengklasifikasikan jenis segitiga & segiempat serta menyusun (komposisi) dan mengurai (dekomposisi) bangun datar.',
    objectives: [
      'Mengklasifikasikan segitiga menurut panjang sisi & besar sudutnya',
      'Membedakan sifat bangun segiempat (persegi, persegi panjang, jajar genjang, trapesium)',
      'Menyusun (komposisi) dan mengurai (dekomposisi) bangun datar gabungan',
    ],
    formulaBox: {
      label: 'Komposisi & Dekomposisi Bangun',
      content: 'KOMPOSISI = menggabungkan 2 atau lebih bangun kecil menjadi bentuk baru • DEKOMPOSISI = memotong bangun rumit menjadi beberapa bangun sederhana.',
    },
    sections: [
      {
        title: '1. Klasifikasi Jenis Segitiga & Segiempat',
        explanation:
          'Walaupun semua segiempat punya 4 sisi, sifat kesejajaran sisi dan besar sudutnya berbeda-beda! Misalnya Jajar Genjang punya 2 pasang sisi sejajar dengan sudut miring, sedangkan Trapesium hanya punya tepat 1 pasang sisi sejajar.',
        keyPoints: [
          'Segitiga Sama Sisi: 3 sisi sama panjang, 3 sudut sama besar (60°)',
          'Segitiga Sama Kaki: 2 sisi sama panjang, 2 sudut alas sama besar',
          'Segitiga Siku-Siku: salah satu sudutnya tepat 90°',
          'Trapesium: tepat 1 pasang sisi sejajar; Jajar Genjang: 2 pasang sisi sejajar',
        ],
        visual: {
          kind: 'geometry',
          shape: 'trapezoid',
          metric: 'identify',
          width: 6,
          height: 3,
          topBase: 4,
          shapeName: 'Trapesium',
          hideShapeName: false,
        },
        comparisonTable: {
          title: 'Klasifikasi Segitiga & Segiempat',
          headers: ['Bangun', 'Sisi Sejajar / Sama', 'Ciri Sudut'],
          rows: [
            ['Segitiga Sama Sisi', 'Ketiga sisi sama panjang', 'Ketiga sudut 60° (lancip)'],
            ['Persegi Panjang', '2 pasang sisi sejajar sama', 'Keempat sudut 90° (siku-siku)'],
            ['Jajar Genjang', '2 pasang sisi sejajar sama', 'Sudut berhadapan sama (lancip & tumpul)'],
            ['Trapesium', 'Hanya 1 pasang sisi sejajar', 'Sudut tidak semuanya sama'],
          ],
        },
      },
      {
        title: '2. Lab Klasifikasi Bangun Datar',
        explanation:
          'Gunakan tombol pilihan bangun di bawah ini (Persegi, Persegi Panjang, Jajar Genjang, Trapesium, Segitiga) untuk melihat perbandingan sifat dan gambarnya.',
        keyPoints: [
          'Bandingkan Trapesium (1 pasang sejajar) dengan Jajar Genjang (2 pasang sejajar)',
          'Periksa jumlah sudut 90° pada tiap bangun segiempat',
        ],
        interactiveDemo: 'shape_explorer',
        commonMistake: {
          wrong: 'Mengira Trapesium dan Jajar Genjang adalah bangun yang sama karena sama-sama punya sisi miring',
          right: 'Jajar Genjang sisi kiri-kanannya ikut sejajar (2 pasang sejajar), sedangkan Trapesium hanya atas-bawah yang sejajar (1 pasang)',
          why: 'Jika sisi miring Trapesium diperpanjang ke atas, kedua garisnya akan berpotongan, sedangkan pada Jajar Genjang selalu sejajar.',
        },
      },
      {
        title: '3. Komposisi & Dekomposisi Bangun Datar',
        explanation:
          'Seperti puzzle tangram! Kita dapat MENYUSUN (komposisi) 2 segitiga siku-siku yang sama besar menjadi 1 persegi panjang atau jajar genjang. Sebaliknya, sebuah bangun huruf L atau trapesium dapat DIURAI (dekomposisi) menjadi persegi panjang dan segitiga.',
        keyPoints: [
          'Komposisi: 2 segitiga siku-siku identik → 1 persegi panjang',
          'Dekomposisi: memecah bangun huruf L → 2 persegi panjang kecil agar mudah dihitung luasnya',
        ],
        visual: {
          kind: 'geometry',
          shape: 'parallelogram',
          metric: 'identify',
          width: 6,
          height: 3,
          shapeName: 'Jajar Genjang',
          hideShapeName: false,
        },
        realLifeTip: 'Saat melipat kertas persegi tepat secara diagonal menjadi dua bagian, kamu baru saja melakukan DEKOMPOSISI persegi menjadi 2 segitiga siku-siku!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Mengklasifikasi Bangun Segiempat',
        problem: 'Sebuah bangun datar memiliki 4 sisi, 2 pasang sisi yang berhadapan sama panjang dan sejajar, tetapi sudut-sudutnya tidak tegak lurus 90° (miring). Bangun apakah itu?',
        steps: [
          'Banyak sisi = 4 → bangun segiempat.',
          'Punya 2 pasang sisi sejajar → bukan Trapesium (yang hanya 1 pasang sejajar).',
          'Sudutnya tidak 90° → bukan Persegi atau Persegi Panjang, melainkan Jajar Genjang.',
        ],
        finalAnswer: 'Jajar Genjang',
      },
      {
        title: 'Contoh 2: Dekomposisi Trapesium Siku-Siku',
        problem: 'Jika sebuah trapesium memiliki alas 8 cm, sisi atas sejajar 5 cm, dan dipotong tegak lurus dari ujung sisi atas ke alas bawah, terbentuk dua bangun apa?',
        steps: [
          'Gambar garis potong tegak lurus dari pojok atas ke garis alas bawah.',
          'Bagian kiri memiliki lebar tetap 5 cm dengan 4 sudut siku-siku → terbentuk Persegi Panjang.',
          'Bagian sisa di kanan alasnya sepanjang 8 − 5 = 3 cm bersisi miring → terbentuk Segitiga Siku-Siku.',
        ],
        finalAnswer: '1 Persegi Panjang dan 1 Segitiga Siku-Siku',
      },
    ],
    checkQuestions: [
      {
        question: 'Segitiga yang ketiga sisinya memiliki panjang yang sama persis dan ketiga sudutnya 60° disebut ...',
        options: ['Segitiga sama sisi', 'Segitiga sama kaki', 'Segitiga siku-siku', 'Segitiga sembarang'],
        correctIndex: 0,
        explanation: 'Karena ketiga sisinya sama panjang, namanya adalah segitiga sama sisi.',
      },
      {
        question: 'Bangun segiempat yang hanya mempunyai TEPAT SATU pasang sisi sejajar adalah ...',
        options: ['Trapesium', 'Jajar Genjang', 'Persegi', 'Persegi Panjang'],
        correctIndex: 0,
        explanation: 'Trapesium dicirikan oleh tepat 1 pasang sisi berhadapan yang sejajar.',
      },
      {
        question: 'Menggabungkan 2 bangun segitiga yang sama besar menjadi 1 jajar genjang disebut proses ...',
        options: ['Komposisi bangun datar', 'Dekomposisi bangun datar', 'Pembagian pecahan', 'Konversi satuan'],
        correctIndex: 0,
        explanation: 'Menyusun beberapa bangun menjadi bentuk baru yang lebih besar disebut komposisi.',
      },
    ],
  },
  {
    id: 'kelas4_data_peluang',
    grade: 'kelas4',
    phase: 'Fase B',
    element: 'data_peluang',
    title: 'Piktogram Berskala & Diagram Batang',
    summary: 'Menyajikan serta menganalisis data piktogram berskala dan diagram batang untuk mengambil kesimpulan.',
    objectives: [
      'Membaca piktogram berskala (1 simbol mewakili 2, 5, atau 10 benda)',
      'Membaca tinggi nilai pada diagram batang vertikal maupun horizontal',
      'Menganalisis total, selisih, dan perbandingan data pada diagram batang',
    ],
    formulaBox: {
      label: 'Rumus Piktogram Berskala',
      content: 'Nilai Sebenarnya = Banyak Gambar × Skala Keterangan! (Misal 1 ★ mewakili 5 anak, maka 4 ★ = 4 × 5 = 20 anak).',
    },
    sections: [
      {
        title: '1. Piktogram Berskala (1 Gambar > 1 Data)',
        explanation:
          'Di Kelas 4, data sudah makin banyak sehingga tidak mungkin menggambar 50 gambar di buku. Oleh sebab itu, piktogram memakai SKALA: misalnya 1 gambar apel mewakili 5 buah apel, atau 1 gambar buku mewakili 10 buku.',
        keyPoints: [
          'SELALU baca keterangan skala di bawah/samping piktogram lebih dulu!',
          'Jika muncul gambar setengah (1/2 simbol), nilainya setengah dari skala (misal 1/2 dari 10 = 5)',
        ],
        comparisonTable: {
          title: 'Contoh Membaca Piktogram Skala 1 Gambar = 5 Siswa',
          headers: ['Ekstrakurikuler', 'Banyak Gambar ★', 'Hitungan', 'Jumlah Sebenarnya'],
          rows: [
            ['Pramuka', '6 gambar ★', '6 × 5', '30 siswa'],
            ['Tari', '3 gambar ★', '3 × 5', '15 siswa'],
            ['Robotik', '4 gambar ★', '4 × 5', '20 siswa'],
          ],
        },
        commonMistake: {
          wrong: 'Menjawab Pramuka ada 6 siswa padahal keterangan menulis 1 ★ = 5 siswa',
          right: 'Kalikan banyak gambar dengan skalanya: 6 × 5 = 30 siswa',
          why: 'Piktogram berskala meringkas banyak angka ke dalam sedikit simbol. Melupakan skala membuat nilainya meleset jauh.',
        },
      },
      {
        title: '2. Membaca & Menganalisis Diagram Batang',
        explanation:
          'Diagram batang menyajikan data memakai batang persegi panjang dengan tinggi sesuai nilainya. Untuk membacanya, lihat garis puncak batang lalu sejajarkan lurus ke angka skala pada sumbu kiri.',
        keyPoints: [
          'Periksa loncatan angka di sumbu kiri (bisa loncat 2, 5, atau 10)',
          'Jika tinggi batang berada tepat di tengah antara angka 8 dan 10, nilainya = 9',
          'Batang paling tinggi = kategori terfavorit; batang paling pendek = paling sedikit',
        ],
        visual: {
          kind: 'chart',
          chartType: 'bar',
          title: 'Olahraga Favorit Siswa Kelas 4',
          items: [
            { label: 'Futsal', value: 14, color: '#58CC02' },
            { label: 'Renang', value: 10, color: '#1CB0F6' },
            { label: 'Basket', value: 8, color: '#F59E0B' },
            { label: 'Voli', value: 6, color: '#8B5CF6' },
          ],
        },
      },
      {
        title: '3. Lab Diagram Batang & Piktogram',
        explanation:
          'Coba pilih tampilan Piktogram dan Batang secara bergantian pada data yang sama di bawah ini, lalu ubah-ubah angkanya!',
        keyPoints: [
          'Bandingkan betapa mudahnya melihat kategori tertinggi pada Diagram Batang',
          'Periksa jumlah total serta selisih Terbanyak dan Tersedikit secara langsung',
        ],
        interactiveDemo: 'data_chart_builder',
        realLifeTip: 'Grafik batang sering dipakai di kelas dan puskesmas untuk memantau jumlah pengunjung atau tinggi badan anak tiap semester!',
      },
    ],
    workedExamples: [
      {
        title: 'Contoh 1: Menghitung dari Diagram Batang Kelas 4',
        problem: 'Berdasarkan diagram Olahraga Favorit Kelas 4 (Futsal 14, Renang 10, Basket 8, Voli 6), berapa jumlah seluruh siswa yang didata dan selisih Futsal dengan Voli?',
        steps: [
          'Catat keempat nilai batang: Futsal = 14, Renang = 10, Basket = 8, Voli = 6.',
          'Jumlah seluruh siswa = 14 + 10 + 8 + 6 = 38 siswa.',
          'Selisih penggemar Futsal dan Voli = 14 − 6 = 8 siswa.',
        ],
        finalAnswer: 'Total 38 siswa; selisih Futsal dan Voli = 8 siswa',
      },
      {
        title: 'Contoh 2: Menghitung Piktogram Berskala 10',
        problem: 'Pada piktogram penjualan buku koperasi (1 gambar buku = 10 buah), hari Senin tergambar 5 buku dan hari Selasa tergambar 3 buku. Berapa total buku terjual dua hari itu?',
        steps: [
          'Hitung buku hari Senin: 5 gambar × 10 = 50 buku.',
          'Hitung buku hari Selasa: 3 gambar × 10 = 30 buku.',
          'Jumlahkan keduanya: 50 + 30 = 80 buku.',
        ],
        finalAnswer: '80 buku',
      },
    ],
    checkQuestions: [
      {
        question: 'Jika 1 gambar mobil pada piktogram mewakili 4 mobil, maka 6 gambar mobil berarti ada ...',
        options: ['24 mobil', '10 mobil', '6 mobil', '18 mobil'],
        correctIndex: 0,
        explanation: '6 gambar × 4 mobil = 24 mobil.',
      },
      {
        question: 'Pada diagram olahraga (Futsal 14, Renang 10, Basket 8, Voli 6), jumlah penggemar Renang dan Basket adalah ...',
        options: ['18 siswa', '2 siswa', '24 siswa', '20 siswa'],
        correctIndex: 0,
        explanation: '10 + 8 = 18 siswa.',
      },
      {
        question: 'Jika pada sumbu vertikal diagram batang tertulis angka 0, 5, 10, 15, 20, puncak batang yang berada tepat di tengah antara 10 dan 15 bernilai ...',
        options: ['12,5 (atau di antara 12–13)', '5', '15', '25'],
        correctIndex: 0,
        explanation: 'Nilai tepat di tengah antara 10 dan 15 adalah 12,5.',
      },
    ],
  },
];
