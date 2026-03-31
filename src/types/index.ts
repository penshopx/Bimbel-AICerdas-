// ============================================================
// CORE IDENTITY
// ============================================================

export type Jenjang = "TK" | "SD" | "SMP" | "SMA" | "SMK";
export type GradeLevel = Jenjang;
export type GradeClass = string; // e.g., "TK-A", "SD-4", "SMP-8", "SMA-10", "SMK-11"

export type Subject =
  | "Matematika"
  | "Fisika"
  | "Kimia"
  | "Biologi"
  | "IPA"
  | "Bahasa Indonesia"
  | "Bahasa Inggris"
  | "IPS"
  | "TIK"
  | "Literasi"
  | "Numerasi"
  | "Motorik"
  | "Sosial-Emosional"
  | "Produktif";

export type LearningMode =
  | "DailyTutor"
  | "ExamSprint"
  | "HomeworkCoach"
  | "Remedial";

export type MasteryState =
  | "unknown"
  | "learning"
  | "stable"
  | "mastered"
  | "decayed";

export type IntegrityMode =
  | "hint_only"
  | "step_required"
  | "answer_allowed";

// ============================================================
// SECTION 2: PARAMETER JENJANG
// ============================================================

export interface JenjangParameter {
  jenjang: Jenjang;
  satuan_pendidikan: string;
  tahun_ajaran: string;
  semester: "Ganjil" | "Genap";
  mapel_area: string[];
  target_akhir: {
    kompetensi_inti: string[];
    karakter_lulusan: string[];
  };
  batasan: {
    durasi_per_sesi_menit: number;
    frekuensi_per_minggu: number;
    rasio_guru: string;
    mode: "Tatap Muka" | "Blended" | "Online";
  };
}

// Jenjang-specific configurations
export const JENJANG_CONFIG: Record<Jenjang, {
  label: string;
  classes: string[];
  default_subjects: string[];
  session_duration: number;
  max_session_duration: number;
  pedagogy_style: string;
}> = {
  TK: {
    label: "Taman Kanak-Kanak",
    classes: ["TK-A", "TK-B"],
    default_subjects: ["Motorik", "Sosial-Emosional", "Literasi", "Numerasi"],
    session_duration: 7,
    max_session_duration: 15,
    pedagogy_style: "bermain-sambil-belajar",
  },
  SD: {
    label: "Sekolah Dasar",
    classes: ["SD-1", "SD-2", "SD-3", "SD-4", "SD-5", "SD-6"],
    default_subjects: ["Matematika", "IPA", "Bahasa Indonesia", "Bahasa Inggris", "Literasi", "Numerasi"],
    session_duration: 35,
    max_session_duration: 40,
    pedagogy_style: "konkret-visual",
  },
  SMP: {
    label: "Sekolah Menengah Pertama",
    classes: ["SMP-7", "SMP-8", "SMP-9"],
    default_subjects: ["Matematika", "Fisika", "Kimia", "Biologi", "IPA", "Bahasa Indonesia", "Bahasa Inggris", "IPS"],
    session_duration: 40,
    max_session_duration: 45,
    pedagogy_style: "transisi-abstrak",
  },
  SMA: {
    label: "Sekolah Menengah Atas",
    classes: ["SMA-10", "SMA-11", "SMA-12"],
    default_subjects: ["Matematika", "Fisika", "Kimia", "Biologi", "Bahasa Indonesia", "Bahasa Inggris", "IPS"],
    session_duration: 45,
    max_session_duration: 90,
    pedagogy_style: "abstrak-mendalam",
  },
  SMK: {
    label: "Sekolah Menengah Kejuruan",
    classes: ["SMK-10", "SMK-11", "SMK-12"],
    default_subjects: ["Matematika", "Fisika", "Kimia", "Produktif", "Bahasa Indonesia", "Bahasa Inggris"],
    session_duration: 45,
    max_session_duration: 90,
    pedagogy_style: "kompetensi-industri",
  },
};

// ============================================================
// SECTION 3: MODEL LEVELING
// ============================================================

export type LevelDecision = "normal" | "reinforcement" | "intensive" | "enrichment" | "acceleration";

export interface LevelingInput {
  administrasi: {
    usia: number;
    riwayat_kelas: string;
    rapor_sebelumnya?: string;
  };
  asesmen_diagnostik: {
    literasi_score: number;
    numerasi_score: number;
    minat_gaya?: string;
  };
  observasi_guru?: string;
}

export interface LevelingRule {
  condition: string;
  decision: LevelDecision;
  program: string;
  durasi_minggu?: number;
  monitoring?: string;
}

export interface LevelingOutput {
  student_id: string;
  jenjang: Jenjang;
  assigned_level: string;
  decision: LevelDecision;
  reasoning: string;
  rencana_intervensi: string;
  durasi_minggu: number;
  catatan_kebutuhan: string[];
}

export function getLevelingRules(jenjang: Jenjang): LevelingRule[] {
  const baseRules: LevelingRule[] = [
    {
      condition: "Skor diagnostik >= ambang_tuntas DAN rapor 'tuntas'",
      decision: "normal",
      program: "Pembelajaran reguler",
      durasi_minggu: 0,
    },
    {
      condition: "Skor diagnostik < ambang_tuntas TAPI >= ambang_minimum",
      decision: "reinforcement",
      program: "Reguler + program penguatan 15-30 menit/hari",
      durasi_minggu: 4,
      monitoring: "Mingguan",
    },
    {
      condition: "Skor diagnostik < ambang_minimum",
      decision: "intensive",
      program: "Intervensi intensif 4 minggu + monitoring ketat",
      durasi_minggu: 4,
      monitoring: "Harian/Mingguan",
    },
    {
      condition: "Skor diagnostik sangat tinggi (>= P90)",
      decision: "enrichment",
      program: "Enrichment/akselerasi terbatas",
      durasi_minggu: 8,
      monitoring: "Bulanan",
    },
  ];

  // Jenjang-specific thresholds
  const thresholds: Record<Jenjang, { tuntas: number; minimum: number; tinggi: number }> = {
    TK: { tuntas: 60, minimum: 40, tinggi: 85 },
    SD: { tuntas: 70, minimum: 50, tinggi: 90 },
    SMP: { tuntas: 65, minimum: 45, tinggi: 85 },
    SMA: { tuntas: 60, minimum: 40, tinggi: 85 },
    SMK: { tuntas: 60, minimum: 40, tinggi: 85 },
  };

  return baseRules.map((rule) => ({
    ...rule,
    condition: rule.condition
      .replace("ambang_tuntas", String(thresholds[jenjang].tuntas))
      .replace("ambang_minimum", String(thresholds[jenjang].minimum))
      .replace("P90", `P${thresholds[jenjang].tinggi}`),
  }));
}

export function evaluateLeveling(
  input: LevelingInput,
  jenjang: Jenjang
): LevelingOutput {
  const thresholds: Record<Jenjang, { tuntas: number; minimum: number; tinggi: number }> = {
    TK: { tuntas: 60, minimum: 40, tinggi: 85 },
    SD: { tuntas: 70, minimum: 50, tinggi: 90 },
    SMP: { tuntas: 65, minimum: 45, tinggi: 85 },
    SMA: { tuntas: 60, minimum: 40, tinggi: 85 },
    SMK: { tuntas: 60, minimum: 40, tinggi: 85 },
  };

  const t = thresholds[jenjang];
  const avgScore = (input.asesmen_diagnostik.literasi_score + input.asesmen_diagnostik.numerasi_score) / 2;
  const isTuntas = input.administrasi.rapor_sebelumnya === "tuntas" || !input.administrasi.rapor_sebelumnya;

  let decision: LevelDecision;
  let program: string;
  let durasi = 0;
  let catatan: string[] = [];

  if (avgScore >= t.tinggi) {
    decision = "enrichment";
    program = "Enrichment/akselerasi terbatas";
    durasi = 8;
    catatan.push("Siswa menunjukkan kemampuan di atas rata-rata");
  } else if (avgScore >= t.tuntas && isTuntas) {
    decision = "normal";
    program = "Pembelajaran reguler";
    catatan.push("Siswa siap mengikuti pembelajaran reguler");
  } else if (avgScore >= t.minimum) {
    decision = "reinforcement";
    program = "Reguler + program penguatan";
    durasi = 4;
    catatan.push("Perlu penguatan di area tertentu");
  } else {
    decision = "intensive";
    program = "Intervensi intensif 4 minggu";
    durasi = 4;
    catatan.push("Perlu intervensi intensif dan monitoring ketat");
  }

  if (input.asesmen_diagnostik.literasi_score < t.minimum) {
    catatan.push("Literasi perlu perhatian khusus");
  }
  if (input.asesmen_diagnostik.numerasi_score < t.minimum) {
    catatan.push("Numerasi perlu perhatian khusus");
  }

  return {
    student_id: "",
    jenjang,
    assigned_level: `${jenjang}-${jenjang === "TK" ? "A" : jenjang === "SD" ? "1" : jenjang === "SMP" ? "7" : "10"}`,
    decision,
    reasoning: `Rata-rata skor diagnostik: ${Math.round(avgScore)}. Rapor: ${input.administrasi.rapor_sebelumnya || "N/A"}`,
    rencana_intervensi: program,
    durasi_minggu: durasi,
    catatan_kebutuhan: catatan,
  };
}

// ============================================================
// SECTION 4: PETA KURIKULUM PER LEVEL
// ============================================================

export interface CurriculumMap {
  level: string;
  jenjang: Jenjang;
  tujuan_level: string[];
  capaian_kunci: string[];
  topik_besar: CurriculumUnit[];
  alokasi_waktu: {
    minggu: number;
    jpl: number; // Jam Pelajaran
  };
  sumber_belajar: string[];
  kriteria_tuntas: string[];
  checklist_validasi: {
    konsisten_target_akhir: boolean;
    topik_mengalir: boolean;
    kriteria_terukur: boolean;
    ada_remedial_enrichment: boolean;
  };
}

export interface CurriculumUnit {
  unit_id: string;
  nama: string;
  semester: 1 | 2;
  minggu_ke: number[];
  kompetensi: string[];
  topik_detail: string[];
}

// ============================================================
// SECTION 5: MODUL AJAR (TEMPLATE)
// ============================================================

export interface ModulAjar {
  identitas: {
    judul: string;
    level: string;
    jenjang: Jenjang;
    mapel: string;
    durasi_menit: number;
    prasyarat: string[];
  };
  tujuan_pembelajaran: string[];
  materi_inti: string;
  aktivitas: AktivitasPembelajaran;
  diferensiasi: Diferensiasi;
  media_sumber: string[];
  asesmen: ModulAsesmen;
  bukti_belajar: string[];
  catatan_guru: string;
}

export interface AktivitasPembelajaran {
  pembuka: {
    durasi_menit: number;
    kegiatan: string[];
  };
  inti: {
    durasi_menit: number;
    kegiatan: AktivitasInti[];
  };
  penutup: {
    durasi_menit: number;
    kegiatan: string[];
  };
}

export interface AktivitasInti {
  fase: "eksplorasi" | "latihan" | "diskusi" | "praktik" | "proyek";
  nama: string;
  durasi_menit: number;
  deskripsi: string;
  output: string;
}

export interface Diferensiasi {
  remedial: {
    strategi: string;
    latihan: string;
  };
  reguler: {
    strategi: string;
  };
  enrichment: {
    strategi: string;
    tantangan: string;
  };
}

export interface ModulAsesmen {
  diagnostik?: {
    deskripsi: string;
    jumlah_soal: number;
  };
  formatif: {
    bentuk: string;
    rubrik_id?: string;
  };
  sumatif: {
    bentuk: string;
    bobot: number;
  };
}

// ============================================================
// SECTION 6: BANK ASESMEN & RUBRIK
// ============================================================

export interface AssessmentBlueprint {
  blueprint_id: string;
  jenjang: Jenjang;
  level: string;
  mapel: string;
  kompetensi_diukur: string[];
  bentuk: ("pilihan_ganda" | "uraian" | "praktik" | "proyek")[];
  bobot: {
    formatif: number; // percentage
    sumatif: number; // percentage
  };
  jumlah_soal: {
    level_1: number; // dasar/pemahaman
    level_2: number; // menengah/aplikasi
    level_3: number; // tinggi/HOTS
  };
  durasi_menit: number;
}

export interface Rubric {
  rubric_id: string;
  nama: string;
  kompetensi: string;
  kriteria: RubricCriteria[];
}

export interface RubricCriteria {
  nama_kriteria: string;
  level_4: string; // Sangat baik
  level_3: string; // Baik
  level_2: string; // Cukup
  level_1: string; // Perlu bimbingan
}

export interface AssessmentItem {
  item_id: string;
  blueprint_id: string;
  kompetensi_id: string;
  level: 1 | 2 | 3;
  bentuk: "pilihan_ganda" | "uraian" | "praktik" | "proyek";
  stem: string;
  options?: string[];
  kunci: string;
  rubrik_penilaian?: string[];
  estimasi_waktu_detik: number;
}

// ============================================================
// SECTION 7: MONITORING
// ============================================================

export interface MonitoringMingguan {
  minggu_ke: number;
  tanggal: string;
  level: string;
  kehadiran: {
    total: number;
    hadir: number;
    izin: number;
    sakit: number;
    alpha: number;
  };
  capaian_tujuan: string[];
  peserta_perlu_dukungan: {
    student_id: string;
    alasan: string;
    intervensi: string;
  }[];
  intervensi_dilakukan: string[];
  catatan_ortu: string;
}

export interface MonitoringBulanan {
  bulan: string;
  level: string;
  progres_ketuntasan: {
    kompetensi_id: string;
    persentase_tuntas: number;
  }[];
  persentase_remedial: number;
  hasil_remedial: string;
  persentase_enrichment: number;
  hasil_enrichment: string;
  isu_operasional: string[];
}

// ============================================================
// SECTION 8: RAPOR RINGKAS
// ============================================================

export interface RaporRingkas {
  student_id: string;
  nama_peserta: string;
  level: string;
  jenjang: Jenjang;
  periode: string;
  ringkasan_capaian: string[];
  kompetensi_tuntas: {
    kompetensi_id: string;
    nama: string;
    skor: number;
  }[];
  kompetensi_perlu_penguatan: {
    kompetensi_id: string;
    nama: string;
    skor: number;
    rekomendasi: string;
  }[];
  rekomendasi_4_minggu: string[];
  bukti_pendukung: string[];
  tanggal: string;
}

// ============================================================
// SECTION 9: SOP END-TO-END
// ============================================================

export interface EndToEndSOP {
  steps: {
    nomor: number;
    nama: string;
    deskripsi: string;
    bagian_ref: number; // Reference to which section of the framework
    status: "pending" | "in_progress" | "completed";
  }[];
}

export function getDefaultSOP(): EndToEndSOP {
  return {
    steps: [
      { nomor: 1, nama: "Siapkan Parameter Jenjang", deskripsi: "Isi Bagian 2: jenjang, satuan pendidikan, tahun ajaran, dll.", bagian_ref: 2, status: "pending" },
      { nomor: 2, nama: "Susun Peta Kurikulum per Level", deskripsi: "Buat kurikulum/ATP per level (Bagian 4)", bagian_ref: 4, status: "pending" },
      { nomor: 3, nama: "Siapkan Asesmen Diagnostik + Rubrik", deskripsi: "Buat blueprint asesmen dan rubrik (Bagian 6)", bagian_ref: 6, status: "pending" },
      { nomor: 4, nama: "Asesmen Awal & Leveling", deskripsi: "Lakukan asesmen dan tentukan level siswa (Bagian 3)", bagian_ref: 3, status: "pending" },
      { nomor: 5, nama: "Jalankan Pembelajaran", deskripsi: "Gunakan modul ajar per topik/pertemuan (Bagian 5)", bagian_ref: 5, status: "pending" },
      { nomor: 6, nama: "Monitoring Mingguan & Bulanan", deskripsi: "Pantau progres dan lakukan intervensi (Bagian 7)", bagian_ref: 7, status: "pending" },
      { nomor: 7, nama: "Evaluasi Sumatif + Rapor", deskripsi: "Buat rapor ringkas per siswa (Bagian 8)", bagian_ref: 8, status: "pending" },
      { nomor: 8, nama: "Rapat Perbaikan (PDCA)", deskripsi: "Revisi modul, intervensi, atau aturan leveling", bagian_ref: 0, status: "pending" },
    ],
  };
}

// ============================================================
// EXISTING TYPES (updated for jenjang support)
// ============================================================

export interface StudentProfile {
  student_id: string;
  nama_panggilan?: string;
  jenjang: Jenjang;
  grade_level: GradeLevel;
  grade_class: GradeClass;
  curriculum: string;
  leveling_decision?: LevelDecision;
  preferences: {
    bahasa: string;
    gaya: string;
    durasi_sesi_default: number;
  };
  constraints: {
    max_session_minutes: number;
  };
  mastery_map: Record<string, number>;
  misconception_tags: Record<string, { count: number; last_seen: string }>;
  history: string[];
}

export interface LearningRequest {
  mode: LearningMode;
  subject: Subject;
  topic: string;
  time_budget_minutes: number;
  deadline?: string;
  context?: string;
  student_message: string;
}

export interface Competency {
  competency_id: string;
  subject: string;
  grade_band: string;
  title: string;
  description: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  prerequisites: string[];
  tags: string[];
}

export interface LearningPlan {
  goal_statement: string;
  assumptions: string[];
  target_competencies: string[];
  session_outline: SessionStep[];
  agents_to_call: AgentCall[];
  integrity_policy: IntegrityMode;
  modul_ajar?: Partial<ModulAjar>;
}

export interface SessionStep {
  order: number;
  name: string;
  duration_minutes: number;
  description: string;
  fase?: "pembuka" | "inti-eksplorasi" | "inti-latihan" | "inti-diskusi" | "inti-praktik" | "inti-proyek" | "penutup";
}

export interface AgentCall {
  agent_name: string;
  reason: string;
  order: number;
}

export interface ConceptKernel {
  definisi: string;
  metode: string[];
  rumus?: string[];
  syarat_pemakaian?: string[];
  worked_examples: WorkedExample[];
  common_mistakes: string[];
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
  verification?: string;
}

export interface Question {
  id: string;
  competency_id: string;
  level: 1 | 2 | 3;
  difficulty: number;
  stem: string;
  options?: string[];
  correct_answer: string;
  solution_steps: string[];
  estimated_time_sec: number;
  misconception_traps: string[];
}

export interface PracticeSet {
  questions: Question[];
  quick_check: Question[];
}

export interface EvaluationReport {
  score_total: number;
  score_by_competency: Record<string, number>;
  error_patterns: ErrorPattern[];
  feedback: string;
  recommended_next: string;
}

export interface ErrorPattern {
  pattern: string;
  description: string;
  competency_id: string;
  severity: "low" | "medium" | "high";
}

export interface RemedialPackage {
  micro_lesson: string;
  micro_drills: Question[];
  re_check: Question;
  alternative_approach: string;
}

export interface AgentMessage {
  role: "system" | "user" | "assistant" | "agent";
  agent_name: string;
  content: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface SessionResult {
  session_id: string;
  student_id: string;
  learning_plan: LearningPlan;
  concept_kernel: ConceptKernel;
  practice_set: PracticeSet;
  messages: AgentMessage[];
  evaluation?: EvaluationReport;
  remedial?: RemedialPackage;
  quality_gate: {
    fact_check: "PASS" | "REVISE";
    safeguard: "PASS" | "REVISE";
  };
}
