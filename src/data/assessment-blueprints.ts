import { AssessmentBlueprint, Rubric, Jenjang } from "@/types";

// ============================================================
// SECTION 6: BANK ASESMEN & RUBRIK
// ============================================================

export const assessmentBlueprints: AssessmentBlueprint[] = [
  // === SD Literasi Kelas 3 ===
  {
    blueprint_id: "BP-SD3-LIT-01",
    jenjang: "SD",
    level: "SD-3",
    mapel: "Literasi",
    kompetensi_diukur: ["Membaca nyaring", "Memahami bacaan", "Menulis kalimat"],
    bentuk: ["pilihan_ganda", "uraian", "praktik"],
    bobot: { formatif: 40, sumatif: 60 },
    jumlah_soal: { level_1: 8, level_2: 4, level_3: 2 },
    durasi_menit: 40,
  },
  // === SD Numerasi Kelas 3 ===
  {
    blueprint_id: "BP-SD3-NUM-01",
    jenjang: "SD",
    level: "SD-3",
    mapel: "Numerasi",
    kompetensi_diukur: ["Penjumlahan", "Pengurangan", "Perkalian dasar"],
    bentuk: ["pilihan_ganda", "uraian"],
    bobot: { formatif: 30, sumatif: 70 },
    jumlah_soal: { level_1: 10, level_2: 5, level_3: 2 },
    durasi_menit: 45,
  },
  // === SMP Matematika Kelas 8 ===
  {
    blueprint_id: "BP-SMP8-MAT-01",
    jenjang: "SMP",
    level: "SMP-8",
    mapel: "Matematika",
    kompetensi_diukur: ["MATH.SMP8.ALG.LINEQ2.01", "MATH.SMP8.ALG.FACTOR.01"],
    bentuk: ["pilihan_ganda", "uraian"],
    bobot: { formatif: 30, sumatif: 70 },
    jumlah_soal: { level_1: 10, level_2: 6, level_3: 4 },
    durasi_menit: 90,
  },
  // === SMA Fisika Kelas 10 ===
  {
    blueprint_id: "BP-SMA10-FIS-01",
    jenjang: "SMA",
    level: "SMA-10",
    mapel: "Fisika",
    kompetensi_diukur: ["PHYS.SMA10.KINEMATIC.01", "PHYS.SMA10.NEWTON.LAW2.01", "PHYS.SMA10.FRICTION.01"],
    bentuk: ["pilihan_ganda", "uraian"],
    bobot: { formatif: 30, sumatif: 70 },
    jumlah_soal: { level_1: 8, level_2: 6, level_3: 4 },
    durasi_menit: 90,
  },
  // === SMA Kimia Kelas 10 ===
  {
    blueprint_id: "BP-SMA10-KIM-01",
    jenjang: "SMA",
    level: "SMA-10",
    mapel: "Kimia",
    kompetensi_diukur: ["CHEM.SMA10.MOLE.CONCEPT.01", "CHEM.SMA10.STOICH.CALC.01", "CHEM.SMA10.STOICH.LIMIT.01"],
    bentuk: ["pilihan_ganda", "uraian"],
    bobot: { formatif: 30, sumatif: 70 },
    jumlah_soal: { level_1: 8, level_2: 6, level_3: 4 },
    durasi_menit: 90,
  },
  // === SMK Produktif Kelas 11 ===
  {
    blueprint_id: "BP-SMK11-PRD-01",
    jenjang: "SMK",
    level: "SMK-11",
    mapel: "Produktif",
    kompetensi_diukur: ["K3 dasar", "Rangkaian listrik", "Instalasi rumah tangga"],
    bentuk: ["pilihan_ganda", "praktik", "proyek"],
    bobot: { formatif: 40, sumatif: 60 },
    jumlah_soal: { level_1: 10, level_2: 5, level_3: 3 },
    durasi_menit: 120,
  },
  // === TK ===
  {
    blueprint_id: "BP-TK-A-01",
    jenjang: "TK",
    level: "TK-A",
    mapel: "Motorik & Kognitif",
    kompetensi_diukur: ["Motorik halus", "Pengenalan angka", "Pengenalan huruf"],
    bentuk: ["praktik"],
    bobot: { formatif: 60, sumatif: 40 },
    jumlah_soal: { level_1: 6, level_2: 3, level_3: 1 },
    durasi_menit: 30,
  },
];

// ============================================================
// RUBRIKS
// ============================================================

export const rubrics: Rubric[] = [
  {
    rubric_id: "RUBRIC-SD-LITERASI-01",
    nama: "Rubrik Membaca Nyaring SD",
    kompetensi: "Membaca nyaring",
    kriteria: [
      {
        nama_kriteria: "Lafal",
        level_4: "Semua kata dilafalkan dengan tepat",
        level_3: "Sebagian besar kata tepat, maksimal 2 kesalahan",
        level_2: "Beberapa kata salah, 3-5 kesalahan",
        level_1: "Banyak kata salah, >5 kesalahan",
      },
      {
        nama_kriteria: "Intonasi",
        level_4: "Intonasi alami dan ekspresif",
        level_3: "Intonasi cukup baik",
        level_2: "Intonasi datar/kurang tepat",
        level_1: "Tidak ada intonasi",
      },
      {
        nama_kriteria: "Kelancaran",
        level_4: "Membaca lancar tanpa terbata-bata",
        level_3: "Lancar dengan sedikit jeda",
        level_2: "Sering terbata-bata",
        level_1: "Sangat terbata-bata, sulit dipahami",
      },
    ],
  },
  {
    rubric_id: "RUBRIC-SMP-MATEMATIKA-01",
    nama: "Rubrik Penyelesaian SPLDV",
    kompetensi: "MATH.SMP8.ALG.LINEQ2.01",
    kriteria: [
      {
        nama_kriteria: "Pemodelan",
        level_4: "Memodelkan masalah jadi SPLDV dengan tepat",
        level_3: "Memodelkan dengan 1 kesalahan kecil",
        level_2: "Memodelkan dengan beberapa kesalahan",
        level_1: "Tidak dapat memodelkan",
      },
      {
        nama_kriteria: "Proses Eliminasi/Substitusi",
        level_4: "Langkah eliminasi/substitusi benar dan sistematis",
        level_3: "Langkah benar dengan 1 kesalahan kecil",
        level_2: "Langkah sebagian benar",
        level_1: "Langkah salah/tidak ada",
      },
      {
        nama_kriteria: "Verifikasi",
        level_4: "Melakukan cek jawaban dengan substitusi",
        level_3: "Cek dilakukan tapi tidak lengkap",
        level_2: "Tidak melakukan cek",
        level_1: "Tidak ada verifikasi",
      },
    ],
  },
  {
    rubric_id: "RUBRIC-SMA-FISIKA-01",
    nama: "Rubrik Soal Dinamika (Newton)",
    kompetensi: "PHYS.SMA10.NEWTON.LAW2.01",
    kriteria: [
      {
        nama_kriteria: "Free Body Diagram",
        level_4: "FBD lengkap dan benar, arah semua gaya tepat",
        level_3: "FBD hampir lengkap, 1 gaya kurang/salah arah",
        level_2: "FBD sebagian ada, beberapa gaya hilang",
        level_1: "Tidak ada FBD atau sangat salah",
      },
      {
        nama_kriteria: "Persamaan Fisika",
        level_4: "ΣFx dan ΣFy ditulis dengan benar",
        level_3: "Persamaan benar dengan 1 kesalahan kecil",
        level_2: "Persamaan sebagian benar",
        level_1: "Persamaan salah/tidak ada",
      },
      {
        nama_kriteria: "Perhitungan & Satuan",
        level_4: "Perhitungan benar, satuan konsisten",
        level_3: "Perhitungan benar, satuan kurang konsisten",
        level_2: "Perhitungan sebagian benar",
        level_1: "Perhitungan salah",
      },
    ],
  },
  {
    rubric_id: "RUBRIC-SMK-PRAKTIK-01",
    nama: "Rubrik Praktik Instalasi Listrik",
    kompetensi: "Instalasi rumah tangga",
    kriteria: [
      {
        nama_kriteria: "K3 & Prosedur Keselamatan",
        level_4: "Menerapkan K3 sempurna, APD lengkap",
        level_3: "K3 baik, APD hampir lengkap",
        level_2: "K3 sebagian, APD tidak lengkap",
        level_1: "K3 tidak diterapkan",
      },
      {
        nama_kriteria: "Ketepatan Teknis",
        level_4: "Semua koneksi benar, sesuai diagram",
        level_3: "Sebagian besar benar, 1-2 kesalahan minor",
        level_2: "Beberapa kesalahan teknis",
        level_1: "Banyak kesalahan, tidak sesuai diagram",
      },
      {
        nama_kriteria: "Pengujian & Dokumentasi",
        level_4: "Pengujian lengkap, dokumentasi rapi",
        level_3: "Pengujian dilakukan, dokumentasi cukup",
        level_2: "Pengujian sebagian, dokumentasi kurang",
        level_1: "Tidak ada pengujian/dokumentasi",
      },
    ],
  },
  {
    rubric_id: "RUBRIC-TK-OBSERVASI-01",
    nama: "Rubrik Observasi TK",
    kompetensi: "Motorik halus & kognitif",
    kriteria: [
      {
        nama_kriteria: "Motorik Halus",
        level_4: "Menggunting/mewarnai dengan sangat baik dan mandiri",
        level_3: "Melakukan dengan baik dengan sedikit bantuan",
        level_2: "Melakukan dengan bantuan guru",
        level_1: "Belum mampu meskipun dibantu",
      },
      {
        nama_kriteria: "Pengenalan Angka",
        level_4: "Mengenal dan menyebutkan angka 1-10 dengan tepat",
        level_3: "Mengenal sebagian besar angka",
        level_2: "Mengenal beberapa angka",
        level_1: "Belum mengenal angka",
      },
      {
        nama_kriteria: "Sosial-Emosional",
        level_4: "Bermain bersama, berbagi, dan bergiliran dengan baik",
        level_3: "Mampu bermain bersama dengan bimbingan",
        level_2: "Kadang mau berbagi/bergiliran",
        level_1: "Sulit bermain bersama",
      },
    ],
  },
];

// ============================================================
// QUERY FUNCTIONS
// ============================================================

export function getBlueprintByJenjang(jenjang: Jenjang): AssessmentBlueprint[] {
  return assessmentBlueprints.filter((b) => b.jenjang === jenjang);
}

export function getRubricById(id: string): Rubric | undefined {
  return rubrics.find((r) => r.rubric_id === id);
}

export function getRubricsByJenjang(jenjang: Jenjang): Rubric[] {
  const jenjangMap: Record<Jenjang, string[]> = {
    TK: ["RUBRIC-TK-OBSERVASI-01"],
    SD: ["RUBRIC-SD-LITERASI-01"],
    SMP: ["RUBRIC-SMP-MATEMATIKA-01"],
    SMA: ["RUBRIC-SMA-FISIKA-01"],
    SMK: ["RUBRIC-SMK-PRAKTIK-01"],
  };
  const ids = jenjangMap[jenjang] || [];
  return rubrics.filter((r) => ids.includes(r.rubric_id));
}
