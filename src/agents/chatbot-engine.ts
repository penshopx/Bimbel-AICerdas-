// ============================================================
// CHATBOT ENGINE - Interactive Learning Pattern
// ============================================================

export type JenjangChat = "TK" | "SD" | "SMP" | "SMA" | "SMK";
export type SessionMode = "konsep" | "PR" | "latihan" | "tryout";
export type SubjectIPA = "Fisika" | "Kimia" | "Biologi";
export type ChatStep = "onboarding" | "clarify" | "teach" | "practice" | "evaluate" | "review" | "tryout" | "done";

export interface StudentProfile {
  jenjang: JenjangChat;
  kelas: number;
  mapel: string;
  ipaChoice?: SubjectIPA;
  tujuan: SessionMode;
  soal?: string;
  gaya: "step-by-step" | "ringkas" | "banyak-contoh";
  jurusan?: string;
}

export interface ChatMessage {
  id: string;
  role: "bot" | "student" | "system";
  content: string;
  options?: string[];
  type: "text" | "options" | "key" | "reference" | "tryout-question" | "tryout-result";
  agent?: string;
  timestamp: string;
}

export interface TryoutQuestion {
  nomor: number;
  tipe: "PG" | "Uraian";
  pertanyaan: string;
  opsi?: { A: string; B: string; C: string; D: string };
  jawaban_benar: string;
  pembahasan_ringkas: string;
  pembahasan_lengkap: string[];
  rubrik?: string[];
  topik: string;
  tingkat: "dasar" | "sedang" | "sulit";
}

export interface TryoutConfig {
  mapel: string;
  kelas: number;
  kesulitan: "dasar" | "sedang" | "sulit";
  jumlah_soal: number;
  komposisi: { pg: number; uraian: number };
}

export interface StepResult {
  message: ChatMessage;
  nextStep: ChatStep;
  needsStudentInput: boolean;
}

// ============================================================
// AGENT NAMES (ramah + formal)
// ============================================================

export const AGENT_NAMES: Record<string, { ramah: string; formal: string; icon: string }> = {
  "ORCH-TK": { ramah: "Kak Belajar", formal: "Orchestrator TK", icon: "🧒" },
  "ORCH-SD": { ramah: "Kak Pintar", formal: "Orchestrator SD", icon: "📚" },
  "ORCH-SMP": { ramah: "Kak Cerdas", formal: "Orchestrator SMP", icon: "🔬" },
  "ORCH-SMA": { ramah: "Kak Ahli", formal: "Orchestrator SMA", icon: "🎓" },
  "ORCH-SMK": { ramah: "Kak Pro", formal: "Orchestrator SMK", icon: "🔧" },
  "MATH": { ramah: "Kak Math", formal: "Agen Matematika", icon: "📐" },
  "MATH-SD": { ramah: "Kak Hitung", formal: "Agen Matematika SD", icon: "🔢" },
  "IPA": { ramah: "Kak Sains", formal: "Agen IPA", icon: "🔬" },
  "FISIKA": { ramah: "Kak Fisika", formal: "Agen Fisika", icon: "⚡" },
  "KIMIA": { ramah: "Kak Kimia", formal: "Agen Kimia", icon: "🧪" },
  "BIOLOGI": { ramah: "Kak Bio", formal: "Agen Biologi", icon: "🧬" },
  "LITERASI": { ramah: "Kak Baca", formal: "Agen Literasi", icon: "📖" },
  "NUMERASI": { ramah: "Kak Angka", formal: "Agen Numerasi", icon: "🔢" },
  "TUTOR": { ramah: "Kak Tutor", formal: "Agen Tutor Step-by-step", icon: "👨‍🏫" },
  "EVALUATOR": { ramah: "Kak Cek", formal: "Agen Evaluator", icon: "✅" },
  "TRYOUT": { ramah: "Kak Ujian", formal: "Agen Tryout", icon: "📝" },
  "REFERENSI": { ramah: "Kak Referensi", formal: "Agen Referensi", icon: "📚" },
};

export function getOrchestratorName(jenjang: JenjangChat): { ramah: string; formal: string; icon: string } {
  return AGENT_NAMES[`ORCH-${jenjang}`] || AGENT_NAMES["ORCH-SD"];
}

export function getSubjectAgentName(mapel: string, ipaChoice?: SubjectIPA): { ramah: string; formal: string; icon: string } {
  if (mapel === "IPA" && ipaChoice) {
    return AGENT_NAMES[ipaChoice.toUpperCase()] || AGENT_NAMES["IPA"];
  }
  return AGENT_NAMES[mapel.toUpperCase()] || AGENT_NAMES["MATH"];
}

// ============================================================
// ONBOARDING QUESTIONS
// ============================================================

export function getOnboardingQuestions(jenjang: JenjangChat): string[] {
  const base = [
    `Halo! Aku ${getOrchestratorName(jenjang).ramah} ${getOrchestratorName(jenjang).icon}. Siap bantu belajar hari ini!`,
    `Kamu kelas berapa? (${jenjang} kelas ${jenjang === "TK" ? "A/B" : jenjang === "SD" ? "1-6" : jenjang === "SMP" ? "7-9" : "10-12"})`,
  ];

  if (jenjang === "SMK") {
    return [
      ...base,
      "Kamu jurusan apa?",
      "Mau belajar mapel umum atau produktif?",
    ];
  }

  return base;
}

export function getMapelOptions(jenjang: JenjangChat): string[] {
  switch (jenjang) {
    case "TK": return ["Literasi", "Numerasi", "Motorik", "Sosial"];
    case "SD": return ["Matematika", "IPA", "Bahasa Indonesia"];
    case "SMP": return ["Matematika", "IPA", "Bahasa Indonesia"];
    case "SMA": return ["Matematika", "IPA (Fisika/Kimia/Biologi)", "Bahasa Indonesia"];
    case "SMK": return ["Matematika", "Produktif", "Bahasa Indonesia"];
    default: return ["Matematika", "IPA"];
  }
}

export function getTujuanOptions(): string[] {
  return ["Paham konsep", "PR/tugas", "Latihan soal", "Persiapan ujian", "Simulasi tryout"];
}

export function getGayaOptions(): string[] {
  return [
    "Step-by-step (aku tanya 'sudah paham?' tiap langkah)",
    "Ringkas tapi banyak latihan",
    "Banyak contoh dan analogi",
  ];
}

// ============================================================
// INTERACTIVE LEARNING ENGINE
// ============================================================

export function createBotMessage(content: string, type: ChatMessage["type"] = "text", options?: string[], agent?: string): ChatMessage {
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role: "bot",
    content,
    options,
    type,
    agent: agent || "ORCH",
    timestamp: new Date().toISOString(),
  };
}

export function createStudentMessage(content: string): ChatMessage {
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role: "student",
    content,
    type: "text",
    timestamp: new Date().toISOString(),
  };
}

export function processOnboardingStep(
  profile: Partial<StudentProfile>,
  input: string,
  jenjang: JenjangChat
): { messages: ChatMessage[]; updatedProfile: Partial<StudentProfile>; complete: boolean } {
  const messages: ChatMessage[] = [];
  let updated = { ...profile };
  let complete = false;

  if (!profile.kelas) {
    const kelasNum = parseInt(input);
    if (isNaN(kelasNum)) {
      messages.push(createBotMessage(`Coba ketik angka kelasnya ya. Misal: ${jenjang === "TK" ? "A atau B" : jenjang === "SD" ? "4" : jenjang === "SMP" ? "8" : "11"}`, "text"));
    } else {
      updated.kelas = kelasNum;
      messages.push(createBotMessage("Oke! Mau belajar mapel apa?", "options", getMapelOptions(jenjang)));
    }
    return { messages, updatedProfile: updated, complete };
  }

  if (!profile.mapel) {
    updated.mapel = input;
    if (input.toLowerCase().includes("ipa") && (jenjang === "SMP" || jenjang === "SMA")) {
      messages.push(createBotMessage("IPA-nya yang mana: Fisika, Kimia, atau Biologi?", "options", ["Fisika", "Kimia", "Biologi"]));
    } else {
      messages.push(createBotMessage("Targetmu hari ini apa?", "options", getTujuanOptions()));
    }
    return { messages, updatedProfile: updated, complete };
  }

  if (input.toLowerCase().includes("fisika") || input.toLowerCase().includes("kimia") || input.toLowerCase().includes("biologi")) {
    updated.ipaChoice = input as SubjectIPA;
    messages.push(createBotMessage("Targetmu hari ini apa?", "options", getTujuanOptions()));
    return { messages, updatedProfile: updated, complete };
  }

  if (!profile.tujuan) {
    const tujuanMap: Record<string, SessionMode> = {
      "paham konsep": "konsep",
      "pr/tugas": "PR",
      "latihan soal": "latihan",
      "persiapan ujian": "latihan",
      "simulasi tryout": "tryout",
    };
    updated.tujuan = tujuanMap[input.toLowerCase()] || "konsep";

    if (updated.tujuan === "PR" || updated.tujuan === "latihan" || updated.tujuan === "tryout") {
      messages.push(createBotMessage("Soalnya ada? Ketik soalnya atau bilang 'belum ada' kalau minta dibuatkan.", "text"));
    } else {
      messages.push(createBotMessage("Topik spesifik apa yang mau dibahas?", "text"));
    }
    return { messages, updatedProfile: updated, complete };
  }

  if (!profile.soal && (profile.tujuan === "PR" || profile.tujuan === "latihan")) {
    if (input.toLowerCase() === "belum ada" || input.toLowerCase() === "belum") {
      updated.soal = "";
      messages.push(createBotMessage("Oke, nanti aku buatkan soal latihan. Mau dibimbing seperti apa?", "options", getGayaOptions()));
    } else {
      updated.soal = input;
      messages.push(createBotMessage("Oke, soal sudah aku catat. Mau dibimbing seperti apa?", "options", getGayaOptions()));
    }
    return { messages, updatedProfile: updated, complete };
  }

  if (!profile.gaya) {
    if (input.includes("step") || input.includes("langkah")) {
      updated.gaya = "step-by-step";
    } else if (input.includes("ringkas") || input.includes("cepat")) {
      updated.gaya = "ringkas";
    } else {
      updated.gaya = "banyak-contoh";
    }
    complete = true;
    const orchName = getOrchestratorName(jenjang);
    messages.push(createBotMessage(
      `Sip! Profil lengkap. Aku ${orchName.ramah} siap bimbing kamu.\n\n` +
      `Mapel: ${updated.mapel}${updated.ipaChoice ? ` (${updated.ipaChoice})` : ""}\n` +
      `Kelas: ${jenjang} ${updated.kelas}\n` +
      `Mode: ${updated.tujuan}\n` +
      `Gaya: ${updated.gaya}\n\n` +
      `Mari kita mulai! Apa yang bisa aku bantu hari ini?`,
      "text"
    ));
  }

  return { messages, updatedProfile: updated, complete };
}

// ============================================================
// TEACHING PATTERN (Step-by-step + Check + Options + Key)
// ============================================================

export function generateStepByStep(
  topic: string,
  mapel: string,
  jenjang: JenjangChat,
  stepNumber: number
): ChatMessage {
  const agent = getSubjectAgentName(mapel);
  const steps = getStepsForTopic(topic, mapel, jenjang);

  if (stepNumber <= 0) {
    return createBotMessage(
      `Oke, kita bahas ${topic} ya. Sebelum mulai, kamu sudah punya ide atau langkah awal? Coba tulis 1 langkah pertama menurut kamu.`,
      "text",
      undefined,
      agent.ramah
    );
  }

  if (stepNumber <= steps.length) {
    const step = steps[stepNumber - 1];
    return createBotMessage(
      `**Langkah ${stepNumber}:** ${step}\n\nSampai sini sudah paham?`,
      "options",
      ["Sudah paham, lanjut!", "Belum paham, jelaskan lagi", "Belum paham, pakai contoh lain"],
      agent.ramah
    );
  }

  return createBotMessage(
    "Semua langkah sudah selesai! Sekarang coba 1 soal mirip ya.",
    "text",
    undefined,
    agent.ramah
  );
}

function getStepsForTopic(topic: string, mapel: string, jenjang: JenjangChat): string[] {
  const topicLower = topic.toLowerCase();

  if (mapel === "Matematika" && topicLower.includes("spldv")) {
    return [
      "Tulis kedua persamaan yang diberikan",
      "Pilih variabel yang mau dieliminasi (x atau y)",
      "Samakan koefisien variabel itu (kalikan persamaan jika perlu)",
      "Jumlahkan atau kurangkan kedua persamaan",
      "Selesaikan variabel yang tersisa",
      "Substitusi balik untuk cari variabel lain",
      "Cek jawaban dengan substitusi ke kedua persamaan awal",
    ];
  }

  if (mapel === "Matematika" && topicLower.includes("kuadrat")) {
    return [
      "Tulis persamaan dalam bentuk ax+bx+c = 0",
      "Tentukan a, b, c",
      "Hitung diskriminan D = b-4ac",
      "Tentukan jenis akar dari D",
      "Gunakan rumus ABC: x = (-b +- akar(D)) / 2a",
      "Cek jawaban dengan substitusi",
    ];
  }

  if ((mapel === "Fisika" || mapel === "IPA") && topicLower.includes("newton")) {
    return [
      "Identifikasi semua gaya yang bekerja pada benda",
      "Gambar Free Body Diagram (FBD)",
      "Pilih sumbu koordinat (x dan y)",
      "Tulis persamaan Fx = m.ax dan Fy = m.ay",
      "Substitusi nilai yang diketahui",
      "Selesaikan untuk variabel yang ditanya",
      "Cek satuan dan kewajaran jawaban",
    ];
  }

  if ((mapel === "Kimia" || mapel === "IPA") && topicLower.includes("pereaksi")) {
    return [
      "Setarakan reaksi kimia",
      "Ubah semua pereaksi ke mol (n = massa/Mr)",
      "Hitung rasio mol/koefisien untuk tiap pereaksi",
      "Rasio terkecil = pereaksi pembatas",
      "Hitung mol produk dari pereaksi pembatas",
      "(Opsional) hitung sisa pereaksi berlebih",
    ];
  }

  if ((mapel === "Biologi" || mapel === "IPA") && topicLower.includes("mendel")) {
    return [
      "Tentukan genotipe induk",
      "Tentukan semua kemungkinan gamet",
      "Buat Punnett square atau gunakan metode perkalian",
      "Hitung rasio genotipe F2",
      "Hitung rasio fenotipe F2",
      "Tentukan peluang fenotipe yang ditanya",
    ];
  }

  return [
    "Pahami dulu konsep inti dari topik ini",
    "Identifikasi apa yang diketahui dan apa yang ditanya",
    "Tentukan strategi/pendekatan yang tepat",
    "Kerjakan langkah demi langkah",
    "Cek hasil dan pastikan jawaban masuk akal",
  ];
}

// ============================================================
// OPTIONS GENERATOR
// ============================================================

export function generateOptions(
  topic: string,
  mapel: string,
  stepNumber: number
): { question: string; options: string[]; correct: number } {
  if (mapel === "Matematika" && topic.toLowerCase().includes("spldv")) {
    if (stepNumber === 1) {
      return {
        question: "Menurut kamu, langkah pertama menyelesaikan SPLDV itu apa?",
        options: [
          "Langsung substitusi angka",
          "Tulis kedua persamaan dan pilih variabel yang mau dieliminasi",
          "Kalikan kedua persamaan",
          "Jumlahkan semua koefisien",
        ],
        correct: 1,
      };
    }
    if (stepNumber === 3) {
      return {
        question: "Untuk mengeliminasi y dari 2x+y=13 dan x+y=8, kamu harus...",
        options: [
          "Menjumlahkan kedua persamaan",
          "Mengurangkan persamaan 1 - persamaan 2",
          "Mengalikan persamaan 1 dengan 2",
          "Membagi persamaan 2 dengan 2",
        ],
        correct: 1,
      };
    }
  }

  return {
    question: "Menurut kamu, langkah berikutnya yang benar yang mana?",
    options: [
      "Identifikasi apa yang diketahui dan ditanya",
      "Langsung cari rumus dan substitusi",
      "Tulis angka yang paling besar dulu",
      "Tebak jawaban dari pilihan yang ada",
    ],
    correct: 0,
  };
}

// ============================================================
// KEY + EXPLANATION + REFERENCES
// ============================================================

export function generateKeyAndExplanation(
  topic: string,
  mapel: string,
  jenjang: JenjangChat
): ChatMessage[] {
  const agent = getSubjectAgentName(mapel);
  const messages: ChatMessage[] = [];

  const keys: Record<string, { key: string; steps: string[]; mistakes: string[]; practice: string }> = {
    "spldv": {
      key: "Eliminasi = samakan koefisien 1 variabel, lalu jumlahkan/kurangkan untuk hilangkan variabel itu",
      steps: [
        "Tulis kedua persamaan",
        "Pilih variabel yang dieliminasi",
        "Samakan koefisien (kalikan jika perlu)",
        "Jumlahkan/kurangkan → dapat 1 variabel",
        "Substitusi balik → dapat variabel lain",
        "Cek ke kedua persamaan awal",
      ],
      mistakes: [
        "Salah tanda saat mengurangkan persamaan",
        "Tidak mengalikan kedua ruas",
        "Lupa mengecek jawaban",
      ],
      practice: "Coba selesaikan: 3x + 2y = 18 dan 3x - y = 9. Tentukan x dan y.",
    },
    "kuadrat": {
      key: "Rumus ABC: x = (-b +/- akar(b-4ac)) / 2a. Diskriminan D = b-4ac menentukan jenis akar.",
      steps: [
        "Tulis bentuk ax+bx+c = 0",
        "Identifikasi a, b, c",
        "Hitung D = b-4ac",
        "Substitusi ke rumus ABC",
        "Cek jawaban",
      ],
      mistakes: [
        "Salah tanda pada -b",
        "Tidak mengecek diskriminan dulu",
        "Salah faktorisasi",
      ],
      practice: "Selesaikan: x - 7x + 12 = 0 dengan rumus ABC.",
    },
  };

  const keyData = keys[topic.toLowerCase().includes("spldv") ? "spldv" : topic.toLowerCase().includes("kuadrat") ? "kuadrat" : "spldv"];

  messages.push(createBotMessage(
    `**Kunci Jawaban:**\n${keyData.key}\n\n**Langkah Pengerjaan:**\n${keyData.steps.map((s, i) => `${i+1}. ${s}`).join("\n")}`,
    "key",
    undefined,
    agent.ramah
  ));

  messages.push(createBotMessage(
    `**Kesalahan Umum:**\n${keyData.mistakes.map((m, i) => `${i+1}. ${m}`).join("\n")}`,
    "text",
    undefined,
    agent.ramah
  ));

  messages.push(createBotMessage(
    `**1 Latihan Mirip:**\n${keyData.practice}\n\nCoba kerjakan ya!`,
    "text",
    undefined,
    agent.ramah
  ));

  messages.push(createBotMessage(
    `**Referensi:**\n1. Buku ${mapel} ${jenjang} Kurikulum Merdeka. Kemdikbud. 2024.\n2. Materi ${topic}. Rumah Belajar Kemdikbud. https://belajar.kemdikbud.go.id`,
    "reference",
    undefined,
    "Kak Referensi"
  ));

  return messages;
}

// ============================================================
// TRYOUT SYSTEM
// ============================================================

export function generateTryoutQuestions(config: TryoutConfig): TryoutQuestion[] {
  const questions: TryoutQuestion[] = [];
  const { mapel, kelas, kesulitan, jumlah_soal, komposisi } = config;

  const pgTopics = getPGTopics(mapel, kelas);
  const uraianTopics = getUraianTopics(mapel, kelas);

  for (let i = 0; i < komposisi.pg && i < jumlah_soal; i++) {
    const topic = pgTopics[i % pgTopics.length];
    questions.push(generatePGQuestion(i + 1, topic, kesulitan, mapel));
  }

  for (let i = 0; i < komposisi.uraian && (komposisi.pg + i) < jumlah_soal; i++) {
    const topic = uraianTopics[i % uraianTopics.length];
    questions.push(generateUraianQuestion(komposisi.pg + i + 1, topic, kesulitan, mapel));
  }

  return questions;
}

function getPGTopics(mapel: string, kelas: number): string[] {
  if (mapel === "Matematika") {
    if (kelas <= 6) return ["Penjumlahan", "Pengurangan", "Perkalian", "Pecahan", "Pengukuran", "Bangun Datar"];
    if (kelas <= 9) return ["Aljabar", "Persamaan Linear", "SPLDV", "Pythagoras", "Statistika"];
    return ["Fungsi", "Trigonometri", "Limit", "Turunan", "Barisan"];
  }
  if (mapel === "IPA" || mapel === "Fisika") {
    if (kelas <= 6) return ["Makhluk Hidup", "Energi", "Benda", "Cuaca"];
    if (kelas <= 9) return ["Gaya", "Tekanan", "Listrik", "Kalor", "Zat"];
    return ["GLB/GLBB", "Newton", "Gesek", "Tekanan", "Kalor"];
  }
  return ["Topik 1", "Topik 2", "Topik 3"];
}

function getUraianTopics(mapel: string, kelas: number): string[] {
  if (mapel === "Matematika") return ["Soal Cerita", "Aplikasi Konsep"];
  if (mapel === "IPA" || mapel === "Fisika") return ["Penjelasan Proses", "Perhitungan"];
  return ["Analisis", "Penjelasan"];
}

function generatePGQuestion(nomor: number, topic: string, kesulitan: string, mapel: string): TryoutQuestion {
  return {
    nomor,
    tipe: "PG",
    pertanyaan: `Soal ${nomor} (${topic}): Selesaikan soal berikut sesuai konsep ${topic}.`,
    opsi: { A: "Pilihan A", B: "Pilihan B", C: "Pilihan C", D: "Pilihan D" },
    jawaban_benar: "A",
    pembahasan_ringkas: `Pembahasan singkat untuk soal ${nomor} tentang ${topic}.`,
    pembahasan_lengkap: [
      `Langkah 1: Identifikasi konsep ${topic}`,
      "Langkah 2: Terapkan rumus/metode yang tepat",
      "Langkah 3: Hitung dan dapatkan jawaban",
    ],
    topik: topic,
    tingkat: kesulitan as "dasar" | "sedang" | "sulit",
  };
}

function generateUraianQuestion(nomor: number, topic: string, kesulitan: string, mapel: string): TryoutQuestion {
  return {
    nomor,
    tipe: "Uraian",
    pertanyaan: `Soal ${nomor}: Jelaskan/kerjakan soal berikut tentang ${topic}. Tuliskan langkah-langkah pengerjaan.`,
    jawaban_benar: "Jawaban ideal sesuai rubrik",
    pembahasan_ringkas: `Pembahasan untuk soal uraian ${nomor} tentang ${topic}.`,
    pembahasan_lengkap: [
      "Langkah 1: Pahami soal",
      "Langkah 2: Tentukan strategi",
      "Langkah 3: Kerjakan langkah demi langkah",
      "Langkah 4: Tulis kesimpulan",
    ],
    rubrik: [
      "Pemahaman konsep (0-1): Konsep inti benar/salah",
      "Prosedur/langkah (0-1): Langkah runtut/tidak",
      "Ketelitian (0-1): Perhitungan benar/salah",
      "Kesimpulan (0-1): Jawaban akhir tepat/tidak",
    ],
    topik: topic,
    tingkat: kesulitan as "dasar" | "sedang" | "sulit",
  };
}

export function evaluateTryoutResult(
  answers: Record<number, string>,
  questions: TryoutQuestion[]
): {
  skor: number;
  benar: number;
  salah: number;
  kuat: string[];
  lemah: string[];
  review: string;
} {
  let benar = 0;
  const topicCorrect: Record<string, number> = {};
  const topicTotal: Record<string, number> = {};

  for (const q of questions) {
    topicTotal[q.topik] = (topicTotal[q.topik] || 0) + 1;
    if (answers[q.nomor]?.toLowerCase() === q.jawaban_benar.toLowerCase()) {
      benar++;
      topicCorrect[q.topik] = (topicCorrect[q.topik] || 0) + 1;
    }
  }

  const skor = Math.round((benar / questions.length) * 100);
  const kuat: string[] = [];
  const lemah: string[] = [];

  for (const [topic, total] of Object.entries(topicTotal)) {
    const correct = topicCorrect[topic] || 0;
    if (correct / total >= 0.7) kuat.push(topic);
    else lemah.push(topic);
  }

  let review = `Skor: ${skor}% (${benar}/${questions.length} benar)\n\n`;
  if (kuat.length > 0) review += `Kuat di: ${kuat.join(", ")}\n`;
  if (lemah.length > 0) review += `Perlu perbaikan: ${lemah.join(", ")}\n`;

  return { skor, benar, salah: questions.length - benar, kuat, lemah, review };
}
