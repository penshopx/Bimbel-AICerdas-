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
