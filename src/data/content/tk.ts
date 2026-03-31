import { ModulAjar } from "@/types";

// ============================================================
// TK/PAUD LEARNING CONTENT
// ============================================================

export const tkContentModules: Partial<ModulAjar>[] = [
  // === MOTORIK HALUS: MENGGUNTING ===
  {
    identitas: {
      judul: "Menggunting Garis Lurus",
      level: "TK-A",
      jenjang: "TK",
      mapel: "Motorik",
      durasi_menit: 15,
      prasyarat: ["Mampu memegang gunting dengan benar"],
    },
    tujuan_pembelajaran: [
      "Anak mampu memegang gunting dengan posisi ibu jari di atas",
      "Anak mampu menggunting mengikuti garis lurus",
      "Anak mampu menggunting kertas tanpa bantuan guru",
    ],
    materi_inti: `
## Ayo Menggunting! ✂️

### Cara Memegang Gunting yang Benar
1. Ibu jari masuk ke lubang kecil
2. Jari telunjuk dan jari tengah masuk lubang besar
3. Tangan satunya memegang kertas

### Menggunting Garis Lurus
1. Lihat garis putus-putus pada kertas
2. Letakkan gunting di ujung garis
3. Gunting perlahan sambil maju
4. Jangan terburu-buru, pelan-pelan saja

### Ingat Ya! ⭐
- Gunting hanya untuk kertas, bukan untuk baju atau rambut
- Jangan gunting sambil jalan
- Simpan gunting setelah selesai
    `.trim(),
  },

  // === NUMERASI: ANGKA 1-5 ===
  {
    identitas: {
      judul: "Mengenal Angka 1-5",
      level: "TK-A",
      jenjang: "TK",
      mapel: "Numerasi",
      durasi_menit: 15,
      prasyarat: ["Mampu mengucapkan angka 1-5"],
    },
    tujuan_pembelajaran: [
      "Anak mampu menyebutkan angka 1-5 dengan urut",
      "Anak mampu menunjukkan jumlah benda sesuai angka",
      "Anak mampu menulis angka 1-5 dengan bimbingan",
    ],
    materi_inti: `
## Ayo Belajar Angka! 🔢

### Angka 1
Satu = 1
Contoh: 1 bola 🟡, 1 buku 📕, 1 pensil ✏️
Cara menulis: garis lurus ke bawah → 1

### Angka 2
Dua = 2
Contoh: 2 mata 👀, 2 tangan 🤲, 2 kaki 🦶
Cara menulis: lengkung ke bawah, lalu garis miring → 2

### Angka 3
Tiga = 3
Contoh: 3 roda sepeda roda tiga, 3 bintang ⭐⭐⭐
Cara menulis: dua lengkung menghadap kanan → 3

### Angka 4
Empat = 4
Contoh: 4 kaki meja, 4 roda mobil 🚗
Cara menulis: garis atas, garis bawah, garis tengah → 4

### Angka 5
Lima = 5
Contoh: 5 jari tangan ✋, 5 jari kaki 🦶
Cara menulis: garis atas, lengkung ke bawah → 5

### Lagu Angka 🎵
"Satu dua tiga empat lima,
Ayo hitung bersama-sama,
Satu bola, dua kucing,
Tiga bintang, empat kupu-kupu,
Lima jari di tangan kita!"
    `.trim(),
  },

  // === LITERASI: HURUF VOKAL ===
  {
    identitas: {
      judul: "Mengenal Huruf Vokal A I U E O",
      level: "TK-A",
      jenjang: "TK",
      mapel: "Literasi",
      durasi_menit: 15,
      prasyarat: [],
    },
    tujuan_pembelajaran: [
      "Anak mampu menyebutkan 5 huruf vokal dengan tepat",
      "Anak mampu menunjukkan huruf vokal yang disebutkan guru",
      "Anak mampu mengaitkan huruf vokal dengan benda di sekitar",
    ],
    materi_inti: `
## Huruf Vokal 📝

Huruf vokal ada 5: **A I U E O**

### Huruf A
Bunyi: /a/ seperti "Aaaa"
Kata: Apel 🍎, Ayam 🐔, Air 💧
Cara menulis: garis miring kiri, garis miring kanan, garis tengah

### Huruf I
Bunyi: /i/ seperti "Iiii"
Kata: Ikan 🐟, Ibu 👩, Irisan
Cara menulis: garis lurus ke bawah, titik di atas

### Huruf U
Bunyi: /u/ seperti "Uuuu"
Kata: Ular 🐍, Udang 🦐, Ungu 💜
Cara menulis: garis kiri ke bawah, garis kanan ke bawah, lengkung bawah

### Huruf E
Bunyi: /e/ seperti "Eeee"
Kata: Enak, Elang 🦅, Es 🧊
Cara menulis: garis kiri, garis tengah, lengkung kanan

### Huruf O
Bunyi: /o/ seperti "Oooo"
Kata: Orang 🧑, Obat 💊, Oven
Cara menulis: lingkaran sempurna

### Lagu Vokal 🎵
"A-I-U-E-O, lima huruf vokalku,
A untuk apel, I untuk ikan,
U untuk ular, E untuk elang,
O untuk orang, hafal semua!"
    `.trim(),
  },

  // === SOSIAL-EMOSIONAL: BERBAGI ===
  {
    identitas: {
      judul: "Belajar Berbagi dengan Teman",
      level: "TK-A",
      jenjang: "TK",
      mapel: "Sosial-Emosional",
      durasi_menit: 15,
      prasyarat: [],
    },
    tujuan_pembelajaran: [
      "Anak memahami arti berbagi",
      "Anak mau berbagi mainan/snack dengan teman",
      "Anak bisa mengucapkan kata-kata saat berbagi",
    ],
    materi_inti: `
## Ayo Belajar Berbagi! 🤝

### Apa itu Berbagi?
Berbagi artinya **memberikan sebagian** milik kita kepada orang lain.
Contoh:
- Berbagi snack dengan teman 🍪
- Berbagi mainan dengan adik 🧸
- Berbagi tempat duduk di angkot 🚌

### Kata-kata yang Baik Saat Berbagi
- "Silakan, kita main bersama ya!"
- "Ini untuk kamu, ambil ya!"
- "Ayo kita makan bersama!"
- "Boleh pinjam, hati-hati ya!"

### Cerita: Budi dan Ani
Budi punya 4 biskuit. Ani tidak punya apa-apa.
Budi bilang: "Ani, sini kita makan bersama!"
Budi memberikan 2 biskuit ke Ani.
Ani senang sekali. "Terima kasih, Budi!"
Mereka makan biskuit sambil tersenyum. 😊

### Ingat Ya! ⭐
- Berbagi membuat kita punya teman lebih banyak
- Berbagi membuat hati senang
- Kalau kita berbagi, orang lain juga mau berbagi dengan kita
    `.trim(),
  },

  // === MOTORIK KASAR: KESEIMBANGAN ===
  {
    identitas: {
      judul: "Berjalan di Atas Garis",
      level: "TK-B",
      jenjang: "TK",
      mapel: "Motorik",
      durasi_menit: 15,
      prasyarat: ["Mampu berjalan dengan stabil"],
    },
    tujuan_pembelajaran: [
      "Anak mampu berjalan di atas garis tanpa keluar garis",
      "Anak mampu menjaga keseimbangan tubuh",
      "Anak mampu berjalan mundur di atas garis",
    ],
    materi_inti: `
## Ayo Jalan di Atas Garis! 🚶

### Persiapan
1. Buat garis di lantai dengan lakban/pita (lurus, lengkung, zigzag)
2. Anak berbaris satu per satu
3. Lepas sepatu agar tidak licin

### Cara Berjalan di Atas Garis
1. Pandangan lurus ke depan, bukan ke kaki
2. Langkah kecil dan pelan
3. Tangan direntangkan ke samping untuk keseimbangan
4. Fokus pada garis

### Variasi Gerak
- **Tahap 1**: Jalan maju di garis lurus
- **Tahap 2**: Jalan di garis lengkung
- **Tahap 3**: Jalan mundur di garis lurus
- **Tahap 4**: Jalan di garis sambil membawa benda di kepala

### Permainan "Jalan di Jembatan"
Bayangkan garis itu jembatan di atas sungai!
Kalau jatuh dari jembatan (keluar garis), harus mulai dari awal.
Siapa yang sampai ujung tanpa jatuh, dapat bintang! ⭐
    `.trim(),
  },

  // === NUMERASI: MENGHITUNG 1-10 ===
  {
    identitas: {
      judul: "Menghitung Benda 1-10",
      level: "TK-B",
      jenjang: "TK",
      mapel: "Numerasi",
      durasi_menit: 15,
      prasyarat: ["Mampu menyebutkan angka 1-10"],
    },
    tujuan_pembelajaran: [
      "Anak mampu menghitung benda dari 1 sampai 10",
      "Anak mampu mengelompokkan benda berdasarkan jumlah",
      "Anak mampu menyebutkan berapa jumlahnya dengan tepat",
    ],
    materi_inti: `
## Menghitung Benda 🔢

### Cara Menghitung yang Benar
1. Ambil benda-benda (bola, kancing, balok)
2. Sentuh satu per satu sambil menyebut angka
3. Angka terakhir yang disebut = jumlah benda

### Mari Berhitung!
- 🟡 1 bola → "Satu!"
- 🟡🟡 2 bola → "Satu, dua! Ada dua bola!"
- 🟡🟡🟡 3 bola → "Satu, dua, tiga! Ada tiga bola!"
- ...dan seterusnya sampai 10

### Permainan "Hitung dan Letakkan"
1. Guru bilang: "Ambil 5 kancing merah!"
2. Anak menghitung dan mengambil 5 kancing
3. Letakkan di nampan
4. Hitung bersama: "1, 2, 3, 4, 5! Benar!"

### Permainan "Lebih Banyak atau Lebih Sedikit?"
- Tumpukan A: 3 balok
- Tumpukan B: 7 balok
- Pertanyaan: "Mana yang lebih banyak?"
- Jawaban: "Tumpukan B lebih banyak!"

### Angka 6-10
- 6 = Enam (seperti 6 sisi kubus)
- 7 = Tujuh (seperti 7 hari dalam seminggu)
- 8 = Delapan (seperti 8 kaki laba-laba 🕷️)
- 9 = Sembilan
- 10 = Sepuluh (seperti 10 jari tangan kita ✋✋)
    `.trim(),
  },

  // === MOTORIK HALUS: MENEMPEL ===
  {
    identitas: {
      judul: "Menempel Potongan Kertas (Kolase Sederhana)",
      level: "TK-A",
      jenjang: "TK",
      mapel: "Motorik",
      durasi_menit: 15,
      prasyarat: ["Mampu memegang lem", "Mampu merobek kertas"],
    },
    tujuan_pembelajaran: [
      "Anak mampu merobek kertas kecil-kecil",
      "Anak mampu mengoles lem pada kertas",
      "Anak mampu menempel potongan kertas membentuk gambar",
    ],
    materi_inti: `
## Ayo Menempel!

### Alat dan Bahan
- Kertas warna-warni (merah, kuning, hijau, biru)
- Lem kayu atau lem stick
- Kertas gambar (untuk tempel)
- Gambar polos (bentuk bunga, pohon, rumah)

### Langkah Menempel
1. Pilih kertas warna yang kamu suka
2. Robek kecil-kecil (ukuran 1-2 cm)
3. Oles lem di area gambar yang mau ditempel
4. Tempel potongan kertas satu per satu
5. Tekan pelan supaya menempel
6. Tunggu sampai kering

### Aktivitas Hari Ini
- Tempel warna merah di bagian bunga
- Tempel warna hijau di bagian daun
- Tempel warna biru di bagian langit

### Ingat Ya!
- Lem jangan terkena mata
- Jangan makan lem
- Cuci tangan setelah selesai
    `.trim(),
  },

  // === MOTORIK HALUS: MEWARNAI ===
  {
    identitas: {
      judul: "Mewarnai dalam Garis",
      level: "TK-A",
      jenjang: "TK",
      mapel: "Motorik",
      durasi_menit: 15,
      prasyarat: ["Mampu memegang crayon dengan benar"],
    },
    tujuan_pembelajaran: [
      "Anak mampu memegang crayon dengan posisi yang benar",
      "Anak mampu mewarnai tanpa keluar dari garis",
      "Anak mampu memilih warna yang sesuai",
    ],
    materi_inti: `
## Ayo Mewarnai!

### Cara Memegang Crayon
1. Pegang crayon dengan 3 jari (ibu jari, telunjuk, tengah)
2. Jangan terlalu kuat, pegang dengan santai
3. Ujung crayon menghadap ke kertas

### Cara Mewarnai yang Baik
1. Mulai dari pinggir gambar (dari garis ke tengah)
2. Gosok crayon ke kiri-kanan atau atas-bawah
3. Isi semua bagian putih
4. Jangan keluar dari garis
5. Kalau capek, istirahat dulu, lalu lanjutkan

### Tips Agar Warnanya Bagus
- Tekan sedang, jangan terlalu keras atau terlalu ringan
- Arah gosokan sama semua (misal semua ke kanan)
- Kalau mau ganti warna, bersihkan ujung crayon dulu

### Aktivitas Hari Ini
Warnai gambar buah-buahan:
- Apel: warna merah
- Pisang: warna kuning
- Semangka: warna merah dan hijau
    `.trim(),
  },

  // === MOTORIK KASAR: MELOMPAT ===
  {
    identitas: {
      judul: "Melompat dengan Dua Kaki",
      level: "TK-A",
      jenjang: "TK",
      mapel: "Motorik",
      durasi_menit: 15,
      prasyarat: ["Mampu berdiri dengan satu kaki sesaat"],
    },
    tujuan_pembelajaran: [
      "Anak mampu melompat dengan dua kaki secara bersamaan",
      "Anak mampu mendarat dengan aman (lutut ditekuk)",
      "Anak mampu melompat melewati halangan rendah",
    ],
    materi_inti: `
## Ayo Melompat!

### Cara Melompat yang Benar
1. Berdiri tegak, kaki rapat
2. Tekuk lutut sedikit
3. Ayunkan tangan ke belakang
4. Lompat ke depan dengan kedua kaki bersamaan
5. Mendarat dengan lutut ditekuk

### Variasi Lompatan
- Lompat di tempat (kedua kaki)
- Lompat maju (kedua kaki)
- Lompat ke samping (kiri dan kanan)
- Lompat melewati garis
- Lompat melewati tali rendah (10-15 cm dari tanah)

### Permainan "Katak Loncat"
Bayangkan kamu jadi katak!
1. Jongkok seperti katak
2. Lompat sejauh mungkin
3. Mendarat seperti katak (jongkok)
4. Siapa yang paling jauh, dapat bintang!

### Aman Saat Melompat
- Pastikan lantai tidak licin
- Jangan melompat dari tempat tinggi
- Mendarat dengan ujung kaki dulu, lalu tumit
    `.trim(),
  },

  // === KOGNITIF: MENGGENAL WARNA ===
  {
    identitas: {
      judul: "Mengenal 6 Warna Dasar",
      level: "TK-A",
      jenjang: "TK",
      mapel: "Kognitif",
      durasi_menit: 15,
      prasyarat: [],
    },
    tujuan_pembelajaran: [
      "Anak mampu menyebutkan 6 warna dasar",
      "Anak mampu mengelompokkan benda berdasarkan warna",
      "Anak mampu mencocokkan warna dengan benda di sekitar",
    ],
    materi_inti: `
## Mengenal Warna Dasar

### 6 Warna Dasar
1. Merah (seperti bunga mawar, apel)
2. Kuning (seperti matahari, pisang)
3. Biru (seperti langit, laut)
4. Hijau (seperti daun, rumput)
5. Oranye (seperti jeruk, wortel)
6. Ungu (seperti terong, anggur)

### Permainan "Cari Warna"
Guru bilang: "Cari benda yang warnanya merah!"
Anak mencari: bunga merah, pensil merah, baju merah.

### Permainan "Kelompokkan Warna"
1. Siapkan kancing/mainan warna-warni
2. Siapkan nampan dengan label warna
3. Kelompokkan sesuai warna

### Lagu Warna
"Merah kuning hijau biru, warna-warni indah terlihat,
Merah seperti bunga mawar, Kuning seperti matahari,
Hijau seperti daun-daun, Biru seperti langit kita!"
    `.trim(),
  },

  // === KOGNITIF: MENGGENAL BENTUK ===
  {
    identitas: {
      judul: "Mengenal Bentuk Dasar",
      level: "TK-B",
      jenjang: "TK",
      mapel: "Kognitif",
      durasi_menit: 15,
      prasyarat: ["Mampu menggambar garis lurus dan lengkung"],
    },
    tujuan_pembelajaran: [
      "Anak mampu menyebutkan dan mengenal 4 bentuk dasar",
      "Anak mampu menggambar bentuk dasar",
      "Anak mampu menemukan bentuk di benda sehari-hari",
    ],
    materi_inti: `
## Mengenal Bentuk Dasar

### 4 Bentuk Dasar
1. Lingkaran: bulat sempurna, tidak punya sudut. Contoh: bola, roda, koin
2. Persegi: 4 sisi sama panjang, 4 sudut. Contoh: bingkai foto, jendela
3. Segitiga: 3 sisi, 3 sudut. Contoh: atap rumah, gunung
4. Persegi panjang: 4 sisi, 2 panjang 2 pendek. Contoh: pintu, buku, TV

### Cara Menggambar
- Lingkaran: putar kertas sambil gambar
- Persegi: garis ke bawah, ke kanan, ke atas, ke kiri
- Segitiga: garis miring, garis ke bawah, garis miring ke atas
- Persegi panjang: seperti persegi tapi sisi panjang lebih panjang

### Permainan "Bentuk di Sekitarku"
Keliling kelas, cari benda yang bentuknya lingkaran, persegi, segitiga, atau persegi panjang.
    `.trim(),
  },

  // === LITERASI: HURUF KONSONAN ===
  {
    identitas: {
      judul: "Mengenal Huruf Konsonan B, M, S, K, T",
      level: "TK-B",
      jenjang: "TK",
      mapel: "Literasi",
      durasi_menit: 15,
      prasyarat: ["Mampu menyebutkan huruf vokal A I U E O"],
    },
    tujuan_pembelajaran: [
      "Anak mampu menyebutkan huruf konsonan B, M, S, K, T",
      "Anak mampu mengaitkan huruf konsonan dengan kata",
      "Anak mampu menyusun suku kata dari vokal dan konsonan",
    ],
    materi_inti: `
## Huruf Konsonan B, M, S, K, T

### Huruf B - Bunyi /b/
Kata: Bola, Buku, Baju, Burung
Suku kata: Ba, Bi, Bu, Be, Bo

### Huruf M - Bunyi /m/
Kata: Mama, Meja, Minum, Mobil
Suku kata: Ma, Mi, Mu, Me, Mo

### Huruf S - Bunyi /s/
Kata: Sapu, Sapi, Sepatu, Sayur
Suku kata: Sa, Si, Su, Se, So

### Huruf K - Bunyi /k/
Kata: Kucing, Kaki, Kapal, Kacamata
Suku kata: Ka, Ki, Ku, Ke, Ko

### Huruf T - Bunyi /t/
Kata: Tangan, Topi, Tas, Telur
Suku kata: Ta, Ti, Tu, Te, To

### Menyusun Suku Kata
- B + A = BA, M + I = MI, S + U = SU, K + O = KO, T + E = TE

### Permainan "Cocokkan Huruf"
Tunjukkan gambar bola, anak tunjukkan huruf B.
Tunjukkan gambar kucing, anak tunjukkan huruf K.
    `.trim(),
  },

  // === SOSIAL-EMOSIONAL: MENGELOLA EMOSI ===
  {
    identitas: {
      judul: "Mengelola Emosi Marah dan Sedih",
      level: "TK-B",
      jenjang: "TK",
      mapel: "Sosial-Emosional",
      durasi_menit: 15,
      prasyarat: [],
    },
    tujuan_pembelajaran: [
      "Anak mampu mengenali perasaan marah dan sedih",
      "Anak mampu menyebutkan cara menenangkan diri",
      "Anak mampu memilih cara yang tepat saat marah atau sedih",
    ],
    materi_inti: `
## Mengelola Emosi Kita

### Semua Perasaan Itu Wajar
- Senang: saat main, dapat hadiah
- Sedih: saat kehilangan, dimarahi
- Marah: saat mainan direbut, tidak didengar
- Takut: saat gelap, suara keras

### Saat Marah, Apa yang Bisa Dilakukan?
1. Tarik napas dalam-dalam (hitung sampai 5)
2. Pergi ke tempat tenang sebentar
3. Bilang ke guru "Saya marah karena..."
4. Genggam benda empuk (boneka, bantal kecil)
5. Gambar perasaan di kertas

### Saat Sedih, Apa yang Bisa Dilakukan?
1. Peluk orang yang kita sayang
2. Ceritakan ke teman atau guru
3. Menangis boleh, tidak apa-apa
4. Main dengan teman

### Yang TIDAK Boleh Dilakukan
- Memukul atau mendorong teman
- Melempar barang
- Meneriaki orang

### Cerita: Ani Marah
Ani sedang main puzzle. Budi mengambil potongan puzzle-nya.
Ani marah sekali. Tapi Ani ingat: "Tarik napas dalam-dalam..."
Ani bilang ke Budi: "Budi, itu puzzle-ku. Tolong dikembalikan ya."
Budi minta maaf dan mengembalikan. Ani senang lagi.
    `.trim(),
  },

  // === SOSIAL-EMOSIONAL: BEKERJA SAMA ===
  {
    identitas: {
      judul: "Bekerja Sama dalam Kelompok",
      level: "TK-B",
      jenjang: "TK",
      mapel: "Sosial-Emosional",
      durasi_menit: 15,
      prasyarat: ["Mampu berbagi dengan teman"],
    },
    tujuan_pembelajaran: [
      "Anak memahami arti bekerja sama",
      "Anak mampu bekerja sama dalam aktivitas kelompok",
      "Anak mampu menyelesaikan tugas bersama teman",
    ],
    materi_inti: `
## Bekerja Sama

### Apa Itu Bekerja Sama?
Bekerja sama artinya mengerjakan sesuatu BERSAMA-SAMA.
Setiap orang punya tugas masing-masing, tapi hasilnya untuk SEMUA.

### Contoh Bekerja Sama di Kelas
- Membereskan kelas bersama
- Membuat menara balok bersama
- Bernyanyi bersama

### Kata-kata Saat Bekerja Sama
- "Ayo kita kerjakan bersama!"
- "Kamu pegang ini, aku pegang itu"
- "Bagus! Kita berhasil!"
- "Terima kasih sudah membantu"

### Cerita: Semut yang Bekerja Sama
Ada biji buah besar jatuh. Seekor semut tidak bisa mengangkat sendiri.
Semut itu memanggil teman-temannya. 10 semut datang.
Mereka mengangkat biji bersama-sama. Biji bisa terangkat!
Pelajaran: bersama-sama kita lebih kuat!
    `.trim(),
  },

  // === SAINS: MENGGENAL CUACA ===
  {
    identitas: {
      judul: "Mengenal Cuaca: Panas, Hujan, Mendung",
      level: "TK-B",
      jenjang: "TK",
      mapel: "Sains",
      durasi_menit: 15,
      prasyarat: [],
    },
    tujuan_pembelajaran: [
      "Anak mampu menyebutkan 3 jenis cuaca",
      "Anak mampu menunjukkan tanda-tanda cuaca",
      "Anak mampu menentukan kegiatan yang sesuai dengan cuaca",
    ],
    materi_inti: `
## Mengenal Cuaca

### 3 Jenis Cuaca
1. Panas/Cerah: matahari bersinar terang, langit biru
2. Hujan: air turun dari langit, langit gelap
3. Mendung: banyak awan gelap, matahari tertutup

### Kegiatan Sesuai Cuaca
- Cuaca panas: main di luar, jemur baju
- Cuaca hujan: main di dalam, baca buku
- Cuaca mendung: siapkan payung, hati-hati kalau di luar

### Permainan "Tebak Cuaca"
Guru tunjukkan gambar matahari, hujan, atau awan gelap.
Anak tebak: "Cerah!", "Hujan!", atau "Mendung!"

### Observasi Cuaca Setiap Pagi
Setiap pagi, lihat ke luar jendela dan catat cuaca di papan cuaca kelas!
    `.trim(),
  },

  // === SAINS: MENGGENAL HEWAN ===
  {
    identitas: {
      judul: "Mengenal Hewan: Darat, Air, dan Udara",
      level: "TK-B",
      jenjang: "TK",
      mapel: "Sains",
      durasi_menit: 15,
      prasyarat: [],
    },
    tujuan_pembelajaran: [
      "Anak mampu mengelompokkan hewan berdasarkan tempat hidup",
      "Anak mampu menyebutkan ciri-ciri hewan",
      "Anak mampu menirukan suara hewan",
    ],
    materi_inti: `
## Hewan di Sekitar Kita

### Hewan Darat
- Kucing: 4 kaki, suka susu, suara: "meong"
- Anjing: 4 kaki, setia, suara: "guk guk"
- Kelinci: telinga panjang, suka wortel

### Hewan Air
- Ikan: punya sirip, bisa berenang
- Katak: bisa hidup di air dan darat
- Udang: kulit keras, kaki banyak

### Hewan Udara (bisa terbang)
- Burung: punya sayap dan bulu
- Kupu-kupu: sayap warna-warni
- Lebah: membuat madu

### Permainan "Tebak Hewan"
Guru menirukan suara atau gerak hewan, anak tebak nama hewan dan tempat hidupnya.

### Lagu Hewan
"Kucing di rumah, meong meong meong,
Ikan di sungai, bloop bloop bloop,
Burung di langit, cuit cuit cuit!"

### Cara Menjaga Hewan
- Jangan melempar hewan
- Beri makan hewan peliharaan
- Jaga kebersihan kandang
    `.trim(),
  },

  // === SOSIAL: SOPAN SANTUN ===
  {
    identitas: {
      judul: "Sopan Santun Sehari-hari",
      level: "TK-A",
      jenjang: "TK",
      mapel: "Sosial-Emosional",
      durasi_menit: 15,
      prasyarat: [],
    },
    tujuan_pembelajaran: [
      "Anak mampu mengucapkan kata sopan (tolong, maaf, terima kasih)",
      "Anak mampu bersikap sopan kepada guru dan teman",
      "Anak mampu menunjukkan perilaku sopan di berbagai situasi",
    ],
    materi_inti: `
## Sopan Santun

### 3 Kata Ajaib
1. Tolong (saat minta bantuan): "Tolong ambilkan pensil ya"
2. Terima Kasih (saat menerima): "Terima kasih sudah diberi snack"
3. Maaf (saat salah): "Maaf ya, tidak sengaja"

### Sopan Santun ke Guru
- Menyapa: "Selamat pagi, Bu/Pak"
- Mendengarkan guru menjelaskan
- Angkat tangan kalau mau bicara

### Sopan Santun ke Orang Tua
- Cium tangan saat pamit/pulang
- Mengucapkan selamat pagi/malam
- Minta izin sebelum mengambil sesuatu

### Sopan Santun ke Teman
- Menyapa: "Halo!"
- Tidak merebut mainan
- Minta izin kalau mau pinjam

### Permainan "Praktik Sopan Santun"
Guru buat skenario, anak praktikkan kata tolong, terima kasih, dan maaf.
    `.trim(),
  },
];

export function getTKContent(subject: string, topic?: string): Partial<ModulAjar> | undefined {
  if (topic) {
    return tkContentModules.find(
      (m) =>
        m.identitas?.judul?.toLowerCase().includes(topic.toLowerCase()) ||
        m.identitas?.mapel?.toLowerCase() === subject.toLowerCase()
    );
  }
  return tkContentModules.find(
    (m) => m.identitas?.mapel?.toLowerCase() === subject.toLowerCase()
  );
}
