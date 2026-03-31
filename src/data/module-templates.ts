import { ModulAjar, Jenjang } from "@/types";

// ============================================================
// MODULE TEMPLATES (Section 5)
// ============================================================

export function generateModulAjarTemplate(
  jenjang: Jenjang,
  topic: string,
  subject: string,
  durasiMenit: number
): ModulAjar {
  const config = getJenjangPedagogy(jenjang);

  return {
    identitas: {
      judul: topic,
      level: `${jenjang}`,
      jenjang,
      mapel: subject,
      durasi_menit: durasiMenit,
      prasyarat: [],
    },
    tujuan_pembelajaran: generateTujuan(jenjang, topic),
    materi_inti: `Materi inti tentang ${topic} sesuai level ${jenjang}.`,
    aktivitas: generateAktivitas(jenjang, durasiMenit, config),
    diferensiasi: generateDiferensiasi(jenjang),
    media_sumber: getMediaByJenjang(jenjang),
    asesmen: generateAsesmenTemplate(jenjang),
    bukti_belajar: generateBuktiBelajar(jenjang),
    catatan_guru: "",
  };
}

interface JenjangPedagogy {
  style: string;
  pembuka_pct: number;
  inti_pct: number;
  penutup_pct: number;
  aktivitas_inti_fase: ("eksplorasi" | "latihan" | "diskusi" | "praktik" | "proyek")[];
}

function getJenjangPedagogy(jenjang: Jenjang): JenjangPedagogy {
  const configs: Record<Jenjang, JenjangPedagogy> = {
    TK: {
      style: "bermain-sambil-belajar",
      pembuka_pct: 20,
      inti_pct: 60,
      penutup_pct: 20,
      aktivitas_inti_fase: ["eksplorasi", "praktik"],
    },
    SD: {
      style: "konkret-visual",
      pembuka_pct: 15,
      inti_pct: 70,
      penutup_pct: 15,
      aktivitas_inti_fase: ["eksplorasi", "latihan", "diskusi"],
    },
    SMP: {
      style: "transisi-abstrak",
      pembuka_pct: 10,
      inti_pct: 75,
      penutup_pct: 15,
      aktivitas_inti_fase: ["eksplorasi", "latihan", "diskusi"],
    },
    SMA: {
      style: "abstrak-mendalam",
      pembuka_pct: 10,
      inti_pct: 75,
      penutup_pct: 15,
      aktivitas_inti_fase: ["eksplorasi", "latihan", "diskusi", "praktik"],
    } as JenjangPedagogy,
    SMK: {
      style: "kompetensi-industri",
      pembuka_pct: 10,
      inti_pct: 75,
      penutup_pct: 15,
      aktivitas_inti_fase: ["eksplorasi", "praktik", "proyek"],
    },
  };
  return configs[jenjang];
}

function generateTujuan(jenjang: Jenjang, topic: string): string[] {
  const verbMap: Record<Jenjang, string[]> = {
    TK: ["mengenal", "menyebutkan", "menunjukkan", "melakukan"],
    SD: ["mengidentifikasi", "menjelaskan", "menyelesaikan", "menerapkan"],
    SMP: ["menganalisis", "menyelesaikan", "menerapkan", "membuktikan"],
    SMA: ["menganalisis", "mengevaluasi", "menerapkan", "membuktikan", "merancang"],
    SMK: ["mengidentifikasi", "menerapkan", "merancang", "menguji", "mengevaluasi"],
  };

  const verbs = verbMap[jenjang];
  return [
    `Siswa mampu ${verbs[0]} konsep ${topic}`,
    `Siswa mampu ${verbs[1]} langkah penyelesaian ${topic}`,
    `Siswa mampu ${verbs[2]} ${topic} pada konteks nyata`,
  ];
}

function generateAktivitas(
  jenjang: Jenjang,
  durasi: number,
  config: JenjangPedagogy
): ModulAjar["aktivitas"] {
  const pembukaDur = Math.round(durasi * (config.pembuka_pct / 100));
  const intiDur = Math.round(durasi * (config.inti_pct / 100));
  const penutupDur = durasi - pembukaDur - intiDur;

  const perFase = Math.floor(intiDur / config.aktivitas_inti_fase.length);

  return {
    pembuka: {
      durasi_menit: pembukaDur,
      kegiatan: [
        "Apersepsi: menghubungkan dengan pengetahuan sebelumnya",
        "Menyampaikan tujuan pembelajaran",
        "Pemantik: pertanyaan atau aktivitas singkat",
      ],
    },
    inti: {
      durasi_menit: intiDur,
      kegiatan: config.aktivitas_inti_fase.map((fase, i) => ({
        fase,
        nama: faseLabel(fase),
        durasi_menit: perFase,
        deskripsi: faseDescription(fase, jenjang),
        output: faseOutput(fase),
      })),
    },
    penutup: {
      durasi_menit: penutupDur,
      kegiatan: [
        "Refleksi: apa yang dipelajari hari ini?",
        "Rangkuman bersama",
        "Tugas lanjutan (jika ada)",
      ],
    },
  };
}

function faseLabel(fase: string): string {
  const labels: Record<string, string> = {
    eksplorasi: "Eksplorasi Konsep",
    latihan: "Latihan Bertingkat",
    diskusi: "Diskusi & Klarifikasi",
    praktik: "Praktik Langsung",
    proyek: "Pengerjaan Proyek",
  };
  return labels[fase] || fase;
}

function faseDescription(fase: string, jenjang: Jenjang): string {
  const descriptions: Record<string, Record<string, string>> = {
    eksplorasi: {
      TK: "Anak mengenal konsep melalui permainan dan benda konkret",
      SD: "Eksplorasi dengan contoh konkret dan visual",
      SMP: "Eksplorasi konsep melalui masalah kontekstual",
      SMA: "Eksplorasi mendalam melalui analisis dan pembuktian",
      SMK: "Eksplorasi melalui studi kasus industri",
    },
    latihan: {
      TK: "Aktivitas bimbingan dengan pendampingan guru",
      SD: "Latihan bertahap dari mudah ke sedang",
      SMP: "Latihan bertingkat: dasar → menengah → aplikasi",
      SMA: "Latihan kedalaman: pemahaman → aplikasi → HOTS",
      SMK: "Latihan praktik sesuai SOP",
    },
    diskusi: {
      TK: "Berbagi hasil aktivitas dengan teman",
      SD: "Diskusi kelompok kecil tentang hasil kerja",
      SMP: "Diskusi kelas: klarifikasi miskonsepsi",
      SMA: "Diskusi analitis: argumen dan counter-argumen",
      SMK: "Presentasi hasil dan peer review",
    },
    praktik: {
      TK: "Aktivitas motorik (menggunting, menempel, mewarnai)",
      SD: "Praktik sederhana dengan alat/media",
      SMP: "Praktikum atau eksperimen terpandu",
      SMA: "Praktikum mandiri dengan hipotesis",
      SMK: "Praktik sesuai standar industri",
    },
    proyek: {
      TK: "Karya seni sederhana",
      SD: "Proyek kelompok kecil",
      SMP: "Proyek mini berbasis masalah",
      SMA: "Proyek riset atau presentasi",
      SMK: "Proyek portofolio kompetensi",
    },
  };
  return descriptions[fase]?.[jenjang] || descriptions[fase]?.["SMP"] || "";
}

function faseOutput(fase: string): string {
  const outputs: Record<string, string> = {
    eksplorasi: "Catatan/peta konsep awal",
    latihan: "Lembar kerja yang sudah dikerjakan",
    diskusi: "Kesimpulan diskusi",
    praktik: "Hasil praktik / foto karya",
    proyek: "Dokumen proyek / presentasi",
  };
  return outputs[fase] || "Artefak pembelajaran";
}

function generateDiferensiasi(jenjang: Jenjang): ModulAjar["diferensiasi"] {
  return {
    remedial: {
      strategi: jenjang === "TK"
        ? "Pendampingan individual dengan contoh lebih konkret"
        : "Penjelasan ulang dengan pendekatan berbeda + latihan tambahan",
      latihan: "Soal level 1 (dasar) tambahan dengan pembahasan langkah",
    },
    reguler: {
      strategi: "Mengikuti alur pembelajaran standar",
    },
    enrichment: {
      strategi: jenjang === "TK"
        ? "Aktivitas tantangan tambahan"
        : "Masalah kompleks / HOTS / proyek mandiri",
      tantangan: jenjang === "TK"
        ? "Aktivitas lebih sulit dengan bimbingan"
        : "Soal level 3 (aplikasi/HOTS) atau proyek kreatif",
    },
  };
}

function getMediaByJenjang(jenjang: Jenjang): string[] {
  const media: Record<Jenjang, string[]> = {
    TK: ["Buku aktivitas", "Alat peraga warna/bentuk", "Mainan edukatif", "Lagu & gerakan"],
    SD: ["Buku teks", "Kartu belajar", "Video pendek", "Alat peraga", "Lembar kerja"],
    SMP: ["Buku teks", "Video pembelajaran", "Simulasi digital", "Alat praktikum", "Lembar kerja"],
    SMA: ["Buku teks", "Jurnal/artikel", "Simulasi", "Video", "LKS"],
    SMK: ["Modul praktik", "Peralatan praktik", "SOP industri", "Video tutorial", "Studi kasus"],
  };
  return media[jenjang];
}

function generateAsesmenTemplate(jenjang: Jenjang): ModulAjar["asesmen"] {
  return {
    diagnostik: {
      deskripsi: "Asesmen awal untuk mengukur pengetahuan prasyarat",
      jumlah_soal: jenjang === "TK" ? 3 : jenjang === "SD" ? 5 : 5,
    },
    formatif: {
      bentuk: jenjang === "TK"
        ? "Observasi checklist"
        : jenjang === "SMK"
          ? "Rubrik praktik"
          : "Kuis / Lembar kerja / Observasi",
    },
    sumatif: {
      bentuk: jenjang === "TK"
        ? "Observasi akhir + portofolio"
        : jenjang === "SMK"
          ? "Uji praktik + portofolio"
          : "Tes tertulis / Proyek",
      bobot: jenjang === "TK" ? 100 : 70,
    },
  };
}

function generateBuktiBelajar(jenjang: Jenjang): string[] {
  const bukti: Record<Jenjang, string[]> = {
    TK: ["Foto karya anak", "Checklist observasi guru", "Catatan perkembangan"],
    SD: ["Lembar kerja", "Foto karya", "Nilai kuis", "Catatan guru"],
    SMP: ["Lembar kerja", "Nilai kuis", "Hasil praktikum", "Presentasi"],
    SMA: ["LKS", "Nilai tes", "Laporan praktikum", "Presentasi"],
    SMK: ["Hasil praktik", "Portofolio", "Rubrik penilaian", "Laporan proyek"],
  };
  return bukti[jenjang];
}

// ============================================================
// INSTANTIATION HELPERS (Section 10 examples)
// ============================================================

export function getSDLiterasiLevelingExample() {
  return {
    jenjang: "SD" as Jenjang,
    level: "Kelas 2",
    durasi_sesi: 40,
    frekuensi: "4x/minggu",
    diagnostik: "Membaca nyaring 1 menit + 5 pertanyaan pemahaman",
    keputusan: [
      { skor: ">= 4/5", keputusan: "reguler" },
      { skor: "2-3/5", keputusan: "reguler + penguatan 15 menit/hari" },
      { skor: "0-1/5", keputusan: "intervensi intensif 4 minggu + monitoring ketat" },
    ],
  };
}

export function getSMKProduktifLevelingExample() {
  return {
    jenjang: "SMK" as Jenjang,
    level: "Kelas 11",
    mapel: "Produktif (Instalasi Listrik Dasar)",
    diagnostik: "Praktik keselamatan kerja + pengukuran multimeter",
    keputusan: [
      { kondisi: "Lulus K3 dasar + praktik benar", keputusan: "Boleh lanjut modul praktik" },
      { kondisi: "Belum lulus", keputusan: "Wajib modul penguatan K3 + pendampingan" },
    ],
  };
}
