import { CurriculumMap, Jenjang } from "@/types";

// ============================================================
// CURRICULUM MAPS PER LEVEL
// ============================================================

export const curriculumMaps: CurriculumMap[] = [
  // === SD KELAS 3 (Literasi) ===
  {
    level: "SD-3",
    jenjang: "SD",
    tujuan_level: [
      "Siswa dapat membaca nyaring dengan lafal dan intonasi yang tepat",
      "Siswa dapat menulis paragraf sederhana dengan ejaan yang benar",
      "Siswa dapat menemukan ide pokok dalam bacaan pendek",
      "Siswa dapat menjawab pertanyaan tentang isi bacaan",
    ],
    capaian_kunci: [
      "Membaca nyaring teks pendek",
      "Memahami isi bacaan naratif dan informatif",
      "Menulis kalimat dengan ejaan benar",
      "Menulis paragraf pendek",
      "Menemukan ide pokok",
      "Menjawab pertanyaan literal dan inferensial",
    ],
    topik_besar: [
      { unit_id: "SD3-LIT-U01", nama: "Membaca Nyaring", semester: 1, minggu_ke: [1, 2, 3], kompetensi: ["Membaca nyaring teks pendek"], topik_detail: ["Lafal", "Intonasi", "Jeda"] },
      { unit_id: "SD3-LIT-U02", nama: "Memahami Teks Naratif", semester: 1, minggu_ke: [4, 5, 6, 7], kompetensi: ["Memahami isi bacaan naratif"], topik_detail: ["Tokoh", "Setting", "Alur", "Ide Pokok"] },
      { unit_id: "SD3-LIT-U03", nama: "Menulis Kalimat", semester: 1, minggu_ke: [8, 9, 10], kompetensi: ["Menulis kalimat dengan ejaan benar"], topik_detail: ["Huruf kapital", "Tanda baca", "Ejaan"] },
      { unit_id: "SD3-LIT-U04", nama: "Memahami Teks Informatif", semester: 2, minggu_ke: [1, 2, 3, 4], kompetensi: ["Memahami isi bacaan informatif"], topik_detail: ["Informasi faktual", "Ide Pokok", "Simpulan"] },
      { unit_id: "SD3-LIT-U05", nama: "Menulis Paragraf", semester: 2, minggu_ke: [5, 6, 7], kompetensi: ["Menulis paragraf pendek"], topik_detail: ["Kalimat utama", "Kalimat penjelas", "Kohesi"] },
    ],
    alokasi_waktu: { minggu: 16, jpl: 4 },
    sumber_belajar: ["Buku teks Literasi Kelas 3", "Kartu baca", "Lembar kerja", "Buku cerita anak"],
    kriteria_tuntas: ["Skor >= 70 pada asesmen membaca", "Skor >= 70 pada asesmen menulis"],
    checklist_validasi: { konsisten_target_akhir: true, topik_mengalir: true, kriteria_terukur: true, ada_remedial_enrichment: true },
  },

  // === SD KELAS 3 (Numerasi) ===
  {
    level: "SD-3",
    jenjang: "SD",
    tujuan_level: [
      "Siswa dapat melakukan operasi hitung penjumlahan dan pengurangan sampai 1.000",
      "Siswa dapat mengenal konsep perkalian dasar",
      "Siswa dapat menyelesaikan masalah sehari-hari yang melibatkan penjumlahan dan pengurangan",
    ],
    capaian_kunci: [
      "Penjumlahan sampai 1.000",
      "Pengurangan sampai 1.000",
      "Perkalian dasar (2, 3, 4, 5)",
      "Pengukuran panjang (cm, m)",
      "Pengukuran waktu (jam, menit)",
      "Penyelesaian masalah kontekstual",
    ],
    topik_besar: [
      { unit_id: "SD3-NUM-U01", nama: "Penjumlahan & Pengurangan", semester: 1, minggu_ke: [1, 2, 3, 4], kompetensi: ["Operasi hitung sampai 1.000"], topik_detail: ["Tanpa menyimpan", "Menyimpan", "Memeriksa hasil"] },
      { unit_id: "SD3-NUM-U02", nama: "Perkalian Dasar", semester: 1, minggu_ke: [5, 6, 7, 8], kompetensi: ["Perkalian 2, 3, 4, 5"], topik_detail: ["Konsep pengulangan", "Tabel perkalian", "Latihan"] },
      { unit_id: "SD3-NUM-U03", nama: "Pengukuran", semester: 2, minggu_ke: [1, 2, 3], kompetensi: ["Pengukuran panjang dan waktu"], topik_detail: ["cm, m", "Jam, menit"] },
      { unit_id: "SD3-NUM-U04", nama: "Penyelesaian Masalah", semester: 2, minggu_ke: [4, 5, 6], kompetensi: ["Masalah kontekstual"], topik_detail: ["Memahami soal", "Menentukan operasi", "Menjawab"] },
    ],
    alokasi_waktu: { minggu: 16, jpl: 4 },
    sumber_belajar: ["Buku teks Matematika Kelas 3", "Alat peraga", "Lembar kerja"],
    kriteria_tuntas: ["Skor >= 70 pada asesmen hitung", "Skor >= 70 pada asesmen masalah"],
    checklist_validasi: { konsisten_target_akhir: true, topik_mengalir: true, kriteria_terukur: true, ada_remedial_enrichment: true },
  },

  // === SMP KELAS 8 (Matematika) ===
  {
    level: "SMP-8",
    jenjang: "SMP",
    tujuan_level: [
      "Siswa mampu menyelesaikan SPLDV dengan berbagai metode",
      "Siswa memahami konsep fungsi dan relasi",
      "Siswa mampu menggambar dan menganalisis grafik garis lurus",
      "Siswa mampu menerapkan teorema Pythagoras",
    ],
    capaian_kunci: [
      "SPLDV (eliminasi, substitusi, grafik)",
      "Faktorisasi bentuk aljabar",
      "Relasi dan fungsi",
      "Grafik garis lurus",
      "Teorema Pythagoras",
      "Statistik dasar",
    ],
    topik_besar: [
      { unit_id: "SMP8-MAT-U01", nama: "Faktorisasi Aljabar", semester: 1, minggu_ke: [1, 2, 3], kompetensi: ["MATH.SMP8.ALG.FACTOR.01"], topik_detail: ["FPB", "Selisih kuadrat", "Trinomial"] },
      { unit_id: "SMP8-MAT-U02", nama: "SPLDV", semester: 1, minggu_ke: [4, 5, 6, 7], kompetensi: ["MATH.SMP8.ALG.LINEQ2.01"], topik_detail: ["Eliminasi", "Substitusi", "Grafik", "Aplikasi"] },
      { unit_id: "SMP8-MAT-U03", nama: "Relasi & Fungsi", semester: 2, minggu_ke: [1, 2, 3], kompetensi: ["MATH.SMP8.FUNC.REL.01"], topik_detail: ["Domain", "Range", "Notasi fungsi"] },
      { unit_id: "SMP8-MAT-U04", nama: "Grafik Garis Lurus", semester: 2, minggu_ke: [4, 5, 6], kompetensi: ["MATH.SMP8.GRAPH.LINEAR.01"], topik_detail: ["Gradien", "Titik potong", "Persamaan garis"] },
      { unit_id: "SMP8-MAT-U05", nama: "Pythagoras", semester: 2, minggu_ke: [7, 8, 9], kompetensi: ["MATH.SMP8.GEO.PYTH.01"], topik_detail: ["Teorema", "Aplikasi", "Jarak"] },
    ],
    alokasi_waktu: { minggu: 16, jpl: 4 },
    sumber_belajar: ["Buku teks Matematika SMP Kelas 8", "GeoGebra", "Video pembelajaran"],
    kriteria_tuntas: ["Mastery >= 70% pada setiap kompetensi inti"],
    checklist_validasi: { konsisten_target_akhir: true, topik_mengalir: true, kriteria_terukur: true, ada_remedial_enrichment: true },
  },

  // === SMA KELAS 10 (Fisika) ===
  {
    level: "SMA-10",
    jenjang: "SMA",
    tujuan_level: [
      "Siswa mampu menerapkan konsep kinematika pada GLB dan GLBB",
      "Siswa mampu menganalisis dinamika dengan Hukum Newton",
      "Siswa mampu menggambar dan menganalisis Free Body Diagram",
    ],
    capaian_kunci: [
      "GLB & GLBB",
      "Jenis-jenis gaya",
      "Free Body Diagram",
      "Hukum Newton I, II, III",
      "Gesek statis dan kinetik",
      "Bidang miring",
    ],
    topik_besar: [
      { unit_id: "SMA10-FIS-U01", nama: "Kinematika", semester: 1, minggu_ke: [1, 2, 3, 4], kompetensi: ["PHYS.SMA10.KINEMATIC.01"], topik_detail: ["GLB", "GLBB", "Grafik v-t, s-t"] },
      { unit_id: "SMA10-FIS-U02", nama: "Dinamika", semester: 1, minggu_ke: [5, 6, 7, 8, 9], kompetensi: ["PHYS.SMA10.FORCE.BASIC.01", "PHYS.SMA10.FORCE.FBD.01", "PHYS.SMA10.NEWTON.LAW2.01"], topik_detail: ["Gaya", "FBD", "Hukum Newton", "Gesek"] },
      { unit_id: "SMA10-FIS-U03", nama: "Bidang Miring & Aplikasi", semester: 2, minggu_ke: [1, 2, 3], kompetensi: ["PHYS.SMA10.FRICTION.01", "PHYS.SMA10.VECTOR.COMP.01"], topik_detail: ["Komponen gaya", "Bidang miring", "Katrol sederhana"] },
    ],
    alokasi_waktu: { minggu: 16, jpl: 4 },
    sumber_belajar: ["Buku teks Fisika SMA Kelas 10", "Simulasi PhET", "Video praktikum"],
    kriteria_tuntas: ["Mastery >= 65% pada setiap kompetensi inti"],
    checklist_validasi: { konsisten_target_akhir: true, topik_mengalir: true, kriteria_terukur: true, ada_remedial_enrichment: true },
  },

  // === SMK KELAS 11 (Produktif - Instalasi Listrik) ===
  {
    level: "SMK-11",
    jenjang: "SMK",
    tujuan_level: [
      "Siswa mampu merancang instalasi listrik rumah tangga",
      "Siswa mampu menghitung beban dan memilih komponen proteksi",
      "Siswa menerapkan K3 dalam setiap pekerjaan instalasi",
    ],
    capaian_kunci: [
      "Keselamatan dan Kesehatan Kerja (K3)",
      "Rangkaian listrik dasar",
      "Pengukuran dengan multimeter",
      "Perancangan instalasi rumah tangga",
      "Komponen proteksi (MCB, ELCB)",
      "Pengkabelan dan grounding",
    ],
    topik_besar: [
      { unit_id: "SMK11-PRD-U01", nama: "K3 Dasar", semester: 1, minggu_ke: [1, 2], kompetensi: ["K3 dasar instalasi"], topik_detail: ["APD", "Prosedur aman", "P3K listrik"] },
      { unit_id: "SMK11-PRD-U02", nama: "Rangkaian & Pengukuran", semester: 1, minggu_ke: [3, 4, 5], kompetensi: ["Rangkaian seri/paralel", "Multimeter"], topik_detail: ["Seri", "Paralel", "Pengukuran V, I, R"] },
      { unit_id: "SMK11-PRD-U03", nama: "Instalasi Rumah Tangga", semester: 1, minggu_ke: [6, 7, 8, 9], kompetensi: ["Perancangan instalasi"], topik_detail: ["Diagram", "Beban", "MCB", "Grounding"] },
      { unit_id: "SMK11-PRD-U04", nama: "Praktik & Uji Coba", semester: 2, minggu_ke: [1, 2, 3, 4], kompetensi: ["Implementasi dan pengujian"], topik_detail: ["Pemasangan", "Pengujian", "Troubleshooting"] },
    ],
    alokasi_waktu: { minggu: 16, jpl: 6 },
    sumber_belajar: ["Modul praktik instalasi", "Peralatan praktik", "SOP industri"],
    kriteria_tuntas: ["Lulus uji praktik K3", "Skor >= 75 pada perancangan", "Skor >= 80 pada praktik"],
    checklist_validasi: { konsisten_target_akhir: true, topik_mengalir: true, kriteria_terukur: true, ada_remedial_enrichment: true },
  },

  // === TK (Motorik & Kognitif) ===
  {
    level: "TK-A",
    jenjang: "TK",
    tujuan_level: [
      "Anak mampu menggunting dengan baik",
      "Anak mampu menghitung 1-20",
      "Anak mampu mengenal huruf vokal dan konsonan awal",
      "Anak mampu bermain bersama dan berbagi",
    ],
    capaian_kunci: [
      "Motorik halus (menggunting, menempel, mewarnai)",
      "Motorik kasar (lompat, berlari, keseimbangan)",
      "Pengenalan angka 1-20",
      "Pengenalan huruf A-Z",
      "Warna dan bentuk",
      "Sosial-emosional (berbagi, bergiliran)",
    ],
    topik_besar: [
      { unit_id: "TK-A-MTR-U01", nama: "Motorik Halus", semester: 1, minggu_ke: [1, 2, 3, 4], kompetensi: ["Menggunting, menempel, mewarnai"], topik_detail: ["Menggunting garis lurus", "Menempel", "Mewarnai dalam garis"] },
      { unit_id: "TK-A-NUM-U01", nama: "Angka 1-10", semester: 1, minggu_ke: [5, 6, 7, 8], kompetensi: ["Mengenal angka 1-10"], topik_detail: ["Menyebutkan", "Menulis", "Mengelompokkan"] },
      { unit_id: "TK-A-LIT-U01", nama: "Huruf Vokal", semester: 1, minggu_ke: [9, 10, 11], kompetensi: ["Mengenal huruf vokal"], topik_detail: ["A, I, U, E, O", "Bunyi", "Kata yang mengandung"] },
      { unit_id: "TK-A-SOS-U01", nama: "Bermain Bersama", semester: 2, minggu_ke: [1, 2, 3], kompetensi: ["Bergiliran dan berbagi"], topik_detail: ["Permainan kelompok", "Berbagi mainan", "Bergiliran"] },
    ],
    alokasi_waktu: { minggu: 16, jpl: 2 },
    sumber_belajar: ["Buku aktivitas TK", "Alat peraga warna/bentuk", "Mainan edukatif"],
    kriteria_tuntas: ["Observasi guru: mampu dalam >= 80% aktivitas"],
    checklist_validasi: { konsisten_target_akhir: true, topik_mengalir: true, kriteria_terukur: true, ada_remedial_enrichment: true },
  },
];

// ============================================================
// QUERY FUNCTIONS
// ============================================================

export function getCurriculumMap(jenjang: Jenjang, level?: string): CurriculumMap | undefined {
  return curriculumMaps.find((m) => {
    if (level) return m.jenjang === jenjang && m.level === level;
    return m.jenjang === jenjang;
  });
}

export function getCurriculumMapsByJenjang(jenjang: Jenjang): CurriculumMap[] {
  return curriculumMaps.filter((m) => m.jenjang === jenjang);
}
