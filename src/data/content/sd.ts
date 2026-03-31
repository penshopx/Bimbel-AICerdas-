import { ModulAjar } from "@/types";

export const sdContentModules: Partial<ModulAjar>[] = [
  // === SD KELAS 1: BILANGAN 1-20 ===
  {
    identitas: {
      judul: "Mengenal Bilangan 1-20",
      level: "SD-1",
      jenjang: "SD",
      mapel: "Matematika",
      durasi_menit: 35,
      prasyarat: ["Mampu menghitung benda 1-10"],
    },
    tujuan_pembelajaran: [
      "Siswa mampu menyebutkan bilangan 1-20 dengan urut",
      "Siswa mampu menulis bilangan 1-20",
      "Siswa mampu membandingkan dua bilangan (lebih besar/lebih kecil)",
    ],
    materi_inti: [
      "## Bilangan 1 sampai 20",
      "",
      "Setelah angka 9, kita tambah angka 1 di depan: 10 (sepuluh), 11 (sebelas), 12 (dua belas), dst sampai 20 (dua puluh).",
      "",
      "### Pola Bilangan",
      "Bilangan 1-20 tersusun dari angka satuan (1-9) dan puluhan (10, 20).",
      "",
      "### Contoh Soal",
      "1. Tuliskan bilangan setelah 15: **16**",
      "2. Tuliskan bilangan sebelum 12: **11**",
      "3. Manakah yang lebih besar: 14 atau 17? **17 lebih besar**",
      "4. Urutkan dari kecil ke besar: 8, 3, 15, 11 → **3, 8, 11, 15**",
      "",
      "### Langkah Mengerjakan",
      "1. Baca soal dengan teliti",
      "2. Ingat urutan bilangan",
      "3. Untuk membandingkan, lihat angka puluhan dulu, baru satuan",
    ].join("\n"),
  },

  // === SD KELAS 2: PENJUMLAHAN ===
  {
    identitas: {
      judul: "Penjumlahan Bilangan sampai 100",
      level: "SD-2",
      jenjang: "SD",
      mapel: "Matematika",
      durasi_menit: 35,
      prasyarat: ["Mengenal bilangan 1-100", "Hafal penjumlahan 1 digit"],
    },
    tujuan_pembelajaran: [
      "Siswa mampu menjumlahkan dua bilangan tanpa menyimpan",
      "Siswa mampu menjumlahkan dua bilangan dengan menyimpan",
      "Siswa mampu menyelesaikan masalah penjumlahan",
    ],
    materi_inti: [
      "## Penjumlahan Bilangan sampai 100",
      "",
      "### 1. Penjumlahan Tanpa Menyimpan (hasil satuan kurang dari 10)",
      "Contoh: 23 + 14",
      "Satuan: 3 + 4 = 7",
      "Puluhan: 2 + 1 = 3",
      "Hasil: **37**",
      "",
      "### 2. Penjumlahan Dengan Menyimpan (hasil satuan >= 10)",
      "Contoh: 47 + 28",
      "Satuan: 7 + 8 = 15 → tulis 5, simpan 1",
      "Puluhan: 4 + 2 + 1 (simpanan) = 7",
      "Hasil: **75**",
      "",
      "### Sifat Penjumlahan",
      "- Komutatif: a + b = b + a (urutan bisa ditukar). Contoh: 15 + 8 = 8 + 15 = 23",
      "- Identitas: a + 0 = a. Contoh: 25 + 0 = 25",
      "",
      "### Contoh Soal",
      "1. 35 + 24 = **59** (tanpa menyimpan)",
      "2. 56 + 37 = **93** (dengan menyimpan: 6+7=13, tulis 3 simpan 1, 5+3+1=9)",
      "3. Ayah membeli 28 apel dan 35 jeruk. Semua buah = 28+35 = **63 buah**",
    ].join("\n"),
  },

  // === SD KELAS 3: PERKALIAN DASAR ===
  {
    identitas: {
      judul: "Perkalian Dasar (2, 3, 4, 5)",
      level: "SD-3",
      jenjang: "SD",
      mapel: "Matematika",
      durasi_menit: 40,
      prasyarat: ["Mampu menjumlahkan bilangan sampai 100"],
    },
    tujuan_pembelajaran: [
      "Siswa memahami perkalian sebagai penjumlahan berulang",
      "Siswa mampu menghafal perkalian 2, 3, 4, 5",
      "Siswa mampu menyelesaikan soal cerita perkalian",
    ],
    materi_inti: [
      "## Perkalian Dasar",
      "",
      "Perkalian adalah penjumlahan berulang. Contoh: 3 x 4 = 4+4+4 = 12",
      "",
      "### Perkalian 2",
      "2x1=2, 2x2=4, 2x3=6, 2x4=8, 2x5=10, 2x6=12, 2x7=14, 2x8=16, 2x9=18, 2x10=20",
      "",
      "### Perkalian 3",
      "3x1=3, 3x2=6, 3x3=9, 3x4=12, 3x5=15, 3x6=18, 3x7=21, 3x8=24, 3x9=27, 3x10=30",
      "",
      "### Perkalian 4 dan 5",
      "4x1=4, 4x2=8, 4x3=12, 4x4=16, 4x5=20",
      "5x1=5, 5x2=10, 5x3=15, 5x4=20, 5x5=25",
      "",
      "### Trik Menghafal",
      "- Perkalian 5: hasil selalu berakhiran 0 atau 5",
      "- Perkalian 2: hasil selalu bilangan genap",
      "- Perkalian 4: sama dengan 2x2. Contoh: 4x6 = 2x12 = 24",
      "",
      "### Contoh Soal",
      "1. 3 x 7 = **21**",
      "2. 5 x 8 = **40**",
      "3. Rak buku ada 4 baris, tiap baris 5 buku. Semua = 4x5 = **20 buku**",
    ].join("\n"),
  },

  // === SD KELAS 4: PECAHAN ===
  {
    identitas: {
      judul: "Pecahan: Pengertian dan Perbandingan",
      level: "SD-4",
      jenjang: "SD",
      mapel: "Matematika",
      durasi_menit: 40,
      prasyarat: ["Mampu melakukan perkalian dan pembagian"],
    },
    tujuan_pembelajaran: [
      "Siswa memahami pembilang dan penyebut",
      "Siswa mampu mengonversi pecahan ke desimal dan persen",
      "Siswa mampu membandingkan dua pecahan",
    ],
    materi_inti: [
      "## Pecahan",
      "",
      "Pecahan adalah bagian dari keseluruhan. Ditulis: pembilang/penyebut.",
      "Penyebut (bawah): menjadi berapa bagian. Pembilang (atas): diambil berapa bagian.",
      "Contoh: 3/4 → dibagi 4, diambil 3.",
      "",
      "### Jenis Pecahan",
      "- Pecahan biasa: 1/2, 3/4, 1/5",
      "- Desimal: 0,5 ; 0,75 ; 0,2",
      "- Persen: 50% ; 75% ; 20%",
      "",
      "### Konversi",
      "1/2 = 0,5 = 50%",
      "1/4 = 0,25 = 25%",
      "3/4 = 0,75 = 75%",
      "",
      "### Membandingkan Pecahan",
      "Samakan penyebut, bandingkan pembilang.",
      "Contoh: 3/4 dan 2/5 → 3/4=15/20, 2/5=8/20 → 3/4 lebih besar",
      "",
      "### Contoh Soal",
      "1. Pizza dipotong 8, Budi makan 3. Jawaban: **3/8**",
      "2. 60% jadi pecahan biasa: 60/100 = **3/5**",
    ].join("\n"),
  },

  // === SD KELAS 5: LUAS DAN KELILING ===
  {
    identitas: {
      judul: "Luas dan Keliling Persegi & Persegi Panjang",
      level: "SD-5",
      jenjang: "SD",
      mapel: "Matematika",
      durasi_menit: 40,
      prasyarat: ["Mampu melakukan perkalian", "Memahami satuan panjang"],
    },
    tujuan_pembelajaran: [
      "Siswa mampu menghitung keliling dan luas persegi",
      "Siswa mampu menghitung keliling dan luas persegi panjang",
      "Siswa mampu menerapkan pada soal cerita",
    ],
    materi_inti: [
      "## Luas dan Keliling",
      "",
      "### Persegi (sisi = s)",
      "Keliling K = 4 x s",
      "Luas L = s x s = s kuadrat",
      "Contoh: s=6 cm → K=24 cm, L=36 cm persegi",
      "",
      "### Persegi Panjang (panjang=p, lebar=l)",
      "Keliling K = 2 x (p + l)",
      "Luas L = p x l",
      "Contoh: p=10 cm, l=4 cm → K=28 cm, L=40 cm persegi",
      "",
      "### Contoh Soal",
      "1. Kebun persegi sisi 12 m: K=48 m, L=144 m persegi",
      "2. Lapangan p=26 m, l=14 m: L=364 m persegi",
      "3. Keliling persegi = 36 cm. Sisi = 36/4 = 9 cm",
      "",
      "### Ingat!",
      "Luas = cm persegi, m persegi. Keliling = cm, m. Jangan tertukar!",
    ].join("\n"),
  },

  // === SD KELAS 6: VOLUME ===
  {
    identitas: {
      judul: "Volume Kubus dan Balok",
      level: "SD-6",
      jenjang: "SD",
      mapel: "Matematika",
      durasi_menit: 40,
      prasyarat: ["Mampu menghitung luas persegi/persegi panjang"],
    },
    tujuan_pembelajaran: [
      "Siswa mampu menghitung volume kubus",
      "Siswa mampu menghitung volume balok",
      "Siswa mampu menerapkan pada masalah kontekstual",
    ],
    materi_inti: [
      "## Volume Kubus dan Balok",
      "",
      "Volume adalah ruang yang ditempati benda. Satuan: cm kubik, m kubik.",
      "",
      "### Kubus (semua sisi sama = s)",
      "Volume V = s x s x s = s pangkat 3",
      "Contoh: s=5 cm → V=125 cm kubik",
      "",
      "### Balok (p x l x t)",
      "Volume V = p x l x t",
      "Contoh: p=8, l=5, t=3 cm → V=120 cm kubik",
      "",
      "### Contoh Soal",
      "1. Kotak kado kubus rusuk 10 cm: V=1000 cm kubik",
      "2. Aquarium p=50, l=30, t=40 cm: V=60000 cm kubik = 60 liter",
      "3. Balok volume 360 cm kubik, p=12, l=5. Tinggi = 360/(12x5) = 6 cm",
    ].join("\n"),
  },

  // === SD: IPA INDRAMANUSIA ===
  {
    identitas: {
      judul: "5 Indra Manusia dan Fungsinya",
      level: "SD-3",
      jenjang: "SD",
      mapel: "IPA",
      durasi_menit: 35,
      prasyarat: [],
    },
    tujuan_pembelajaran: [
      "Siswa mampu menyebutkan 5 indra dan fungsinya",
      "Siswa mampu mengidentifikasi organ indra",
      "Siswa mampu menjaga kesehatan indra",
    ],
    materi_inti: [
      "## 5 Indra Manusia",
      "",
      "### 1. Mata (Penglihatan)",
      "Fungsi: Melihat benda, warna, cahaya. Jaga: jangan nonton terlalu dekat, makan wortel.",
      "",
      "### 2. Telinga (Pendengaran)",
      "Fungsi: Mendengar suara. Jaga: jangan masukkan benda ke telinga.",
      "",
      "### 3. Hidung (Penciuman)",
      "Fungsi: Mencium bau. Jaga: bersihkan dengan tisu.",
      "",
      "### 4. Kulit (Peraba)",
      "Fungsi: Meraba, merasakan suhu. Jaga: mandi teratur.",
      "",
      "### 5. Lidah (Pengecap)",
      "Fungsi: Merasakan manis, asam, asin, pahit. Jaga: jangan minum terlalu panas.",
      "",
      "### Contoh Soal",
      "1. Indra untuk melihat warna bunga? **Mata**",
      "2. 4 rasa yang bisa dicicipi? **Manis, asam, asin, pahit**",
    ].join("\n"),
  },

  // === SD: IPA TUMBUHAN ===
  {
    identitas: {
      judul: "Bagian-Bagian Tumbuhan",
      level: "SD-4",
      jenjang: "SD",
      mapel: "IPA",
      durasi_menit: 35,
      prasyarat: [],
    },
    tujuan_pembelajaran: [
      "Siswa mampu menyebutkan bagian utama tumbuhan",
      "Siswa mampu menjelaskan fungsi tiap bagian",
      "Siswa mampu mengamati tumbuhan di sekitar",
    ],
    materi_inti: [
      "## Bagian-Bagian Tumbuhan",
      "",
      "### 1. Akar",
      "Fungsi: Menyerap air dan mineral dari tanah, menancapkan tumbuhan.",
      "Jenis: akar tunggang (mangga), akar serabut (padi).",
      "",
      "### 2. Batang",
      "Fungsi: Menyalurkan air dan mineral ke daun, menopang tumbuhan.",
      "Bagian: kulit kayu, kambium, kayu, empulur.",
      "",
      "### 3. Daun",
      "Fungsi: Fotosintesis (membuat makanan dari cahaya matahari).",
      "Bagian: tangkai, pelepah, helai daun, tulang daun.",
      "",
      "### 4. Bunga",
      "Fungsi: Alat reproduksi (menghasilkan buah dan biji).",
      "Bagian: kelopak, mahkota, benang sari, putik.",
      "",
      "### 5. Buah dan Biji",
      "Buah: melindungi biji. Biji: calon tumbuhan baru.",
      "",
      "### Contoh Soal",
      "1. Bagian tumbuhan yang berfungsi fotosintesis? **Daun**",
      "2. Mengapa akar penting? **Menyerap air dan menancapkan tumbuhan**",
    ].join("\n"),
  },
];

export function getSDContent(kelas: string, subject: string, topic?: string): Partial<ModulAjar> | undefined {
  const classNum = kelas.replace("SD-", "").replace("SD", "");

  if (topic) {
    return sdContentModules.find(
      (m) =>
        m.identitas?.judul?.toLowerCase().includes(topic.toLowerCase()) ||
        (m.identitas?.level?.includes(classNum) && m.identitas?.mapel?.toLowerCase() === subject.toLowerCase())
    );
  }
  return sdContentModules.find(
    (m) => m.identitas?.level?.includes(classNum) && m.identitas?.mapel?.toLowerCase() === subject.toLowerCase()
  );
}
