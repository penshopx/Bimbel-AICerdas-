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

  if ((mapel === "Fisika" || mapel === "IPA") && topicLower.includes("tekanan")) {
    return [
      "Identifikasi jenis zat: padat, cair, atau gas",
      "Tentukan rumus yang tepat (P=F/A atau P=rho.g.h)",
      "Substitusi nilai yang diketahui",
      "Hitung hasil dengan satuan yang benar (Pa atau N/m2)",
      "Cek kewajaran jawaban",
    ];
  }

  if (mapel === "Matematika" && (topicLower.includes("pecahan") || topicLower.includes("operasi pecahan"))) {
    return [
      "Tentukan operasi yang diminta: tambah, kurang, kali, atau bagi",
      "Jika tambah/kurang: samakan penyebut dulu",
      "Jika kali: kalikan pembilang x pembilang, penyebut x penyebut",
      "Jika bagi: balik pecahan kedua, lalu kalikan",
      "Sederhanakan hasil jika memungkinkan",
      "Cek jawaban dengan cara terbalik",
    ];
  }

  if (mapel === "Matematika" && topicLower.includes("pythagoras")) {
    return [
      "Pastikan segitiga siku-siku",
      "Identifikasi sisi tegak (a, b) dan sisi miring (c)",
      "Gunakan a2 + b2 = c2",
      "Jika cari sisi miring: c = akar(a2+b2)",
      "Jika cari sisi tegak: a = akar(c2-b2)",
      "Cek: kuadrat hasil harus positif dan masuk akal",
    ];
  }

  if (mapel === "Matematika" && (topicLower.includes("persamaan linear") || topicLower.includes("plsv"))) {
    return [
      "Tulis persamaan dalam bentuk ax + b = c",
      "Pindahkan konstanta ke ruas lain (ubah tanda)",
      "Bagi kedua ruas dengan koefisien x",
      "Cek jawaban dengan substitusi ke persamaan awal",
    ];
  }

  if (mapel === "Matematika" && topicLower.includes("bangun datar")) {
    return [
      "Identifikasi jenis bangun datar (persegi, segitiga, lingkaran, dll)",
      "Tentukan yang ditanya: keliling atau luas",
      "Gunakan rumus yang tepat",
      "Substitusi nilai yang diketahui",
      "Hitung dan tuliskan satuan yang benar",
    ];
  }

  if (mapel === "Matematika" && (topicLower.includes("volume") || topicLower.includes("bangun ruang"))) {
    return [
      "Identifikasi jenis bangun ruang (kubus, balok, tabung, kerucut, bola)",
      "Tentukan yang ditanya: volume atau luas permukaan",
      "Gunakan rumus yang tepat",
      "Substitusi nilai yang diketahui",
      "Hitung dan tuliskan satuan kubik (cm3, m3)",
    ];
  }

  if (mapel === "Biologi" && topicLower.includes("sel")) {
    return [
      "Bedakan sel prokariotik dan eukariotik",
      "Sebutkan organel sel beserta fungsinya",
      "Bedakan sel hewan dan sel tumbuhan",
      "Pahami fungsi setiap organel (mitokondria, kloroplas, dll)",
      "Gambar dan beri label jika diminta",
    ];
  }

  if (mapel === "Biologi" && topicLower.includes("ekosistem")) {
    return [
      "Pahami komponen biotik dan abiotik",
      "Kenali rantai makanan dan jaring-jaring makanan",
      "Pahami aliran energi dalam ekosistem",
      "Kenali peran produsen, konsumen, dekomposer",
      "Pahami daur biogeokimia (air, karbon, nitrogen)",
    ];
  }

  if (mapel === "Kimia" && (topicLower.includes("asam") || topicLower.includes("basa") || topicLower.includes("ph"))) {
    return [
      "Identifikasi apakah larutan asam atau basa",
      "Tentukan konsentrasi [H+] atau [OH-]",
      "Gunakan pH = -log[H+] atau pOH = -log[OH-]",
      "Ingat: pH + pOH = 14",
      "Cek: pH < 7 = asam, pH = 7 = netral, pH > 7 = basa",
    ];
  }

  if (mapel === "Kimia" && topicLower.includes("mol")) {
    return [
      "Tentukan apa yang diketahui: massa, mol, atau jumlah partikel",
      "Gunakan rumus: n = massa/Mr atau n = N/NA",
      "Jika cari massa: massa = n x Mr",
      "Jika cari jumlah partikel: N = n x NA",
      "Cek satuan dan kewajaran jawaban",
    ];
  }

  if (mapel === "IPA" && topicLower.includes("energi")) {
    return [
      "Identifikasi jenis energi yang terlibat (kinetik, potensial, listrik, dll)",
      "Pahami hukum kekekalan energi: energi tidak hilang, hanya berubah bentuk",
      "Tuliskan energi awal dan energi akhir",
      "Selesaikan persamaan energi",
      "Cek satuan (Joule)",
    ];
  }

  if (mapel === "IPA" && topicLower.includes("listrik")) {
    return [
      "Identifikasi jenis rangkaian: seri atau paralel",
      "Tulis Hukum Ohm: V = I x R",
      "Untuk seri: I sama, V total = V1+V2+V3, R total = R1+R2+R3",
      "Untuk paralel: V sama, I total = I1+I2+I3, 1/R total = 1/R1+1/R2",
      "Hitung dan cek satuan (Volt, Ampere, Ohm)",
    ];
  }

  // Default fallback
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

  // Matematika - Pecahan
  if (mapel === "Matematika" && topic.toLowerCase().includes("pecahan")) {
    return {
      question: "Untuk menjumlahkan 1/3 + 1/4, langkah pertama yang benar adalah...",
      options: [
        "Langsung tambahkan pembilang: 1+1=2, penyebut tetap",
        "Samakan penyebut dulu (cari KPK dari 3 dan 4)",
        "Kalikan semua angka",
        "Bagi penyebut dengan pembilang",
      ],
      correct: 1,
    };
  }

  // Matematika - Pythagoras
  if (mapel === "Matematika" && topic.toLowerCase().includes("pythagoras")) {
    return {
      question: "Pada segitiga siku-siku dengan sisi tegak 3 dan 4, sisi miringnya adalah...",
      options: [
        "5 (karena 3+4=7, dibagi 2)",
        "5 (karena 3²+4²=9+16=25, akar 25=5)",
        "7 (karena 3+4=7)",
        "12 (karena 3×4=12)",
      ],
      correct: 1,
    };
  }

  // Fisika - Newton
  if ((mapel === "Fisika" || mapel === "IPA") && topic.toLowerCase().includes("newton")) {
    return {
      question: "Langkah pertama mengerjakan soal Hukum Newton adalah...",
      options: [
        "Langsung tulis F=ma",
        "Gambar Free Body Diagram (FBD) dulu",
        "Cari massa benda",
        "Tentukan percepatan",
      ],
      correct: 1,
    };
  }

  // Kimia - Pereaksi Pembatas
  if ((mapel === "Kimia" || mapel === "IPA") && topic.toLowerCase().includes("pereaksi")) {
    return {
      question: "Untuk menentukan pereaksi pembatas, langkah pertama adalah...",
      options: [
        "Langsung bandingkan massa pereaksi",
        "Setarakan reaksi, lalu ubah semua ke mol",
        "Lihat mana pereaksi yang paling banyak",
        "Kalikan semua koefisien",
      ],
      correct: 1,
    };
  }

  // Biologi - Mendel
  if ((mapel === "Biologi" || mapel === "IPA") && topic.toLowerCase().includes("mendel")) {
    return {
      question: "Pada persilangan AaBb x AaBb, berapa jenis gamet yang mungkin dari satu induk?",
      options: [
        "2 jenis (AB dan ab saja)",
        "4 jenis (AB, Ab, aB, ab)",
        "8 jenis",
        "16 jenis",
      ],
      correct: 1,
    };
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
    "pecahan": {
      key: "Untuk tambah/kurang: samakan penyebut dulu. Untuk kali: kalikan pembilang x pembilang, penyebut x penyebut. Untuk bagi: balik pecahan kedua, lalu kalikan.",
      steps: [
        "Tentukan operasi (tambah/kurang/kali/bagi)",
        "Jika tambah/kurang: cari KPK penyebut, samakan",
        "Jika kali: kalikan langsung",
        "Jika bagi: balik yang kedua, lalu kalikan",
        "Sederhanakan hasil",
      ],
      mistakes: [
        "Langsung tambah penyebut (salah! harus samakan dulu)",
        "Salah mengalikan pecahan (pembilang × penyebut yang salah)",
        "Lupa menyederhanakan hasil",
      ],
      practice: "Hitung: 2/3 + 1/6 - 1/4 = ?",
    },
    "pythagoras": {
      key: "Pada segitiga siku-siku: a² + b² = c² (a dan b = sisi tegak, c = sisi miring)",
      steps: [
        "Pastikan segitiga siku-siku",
        "Identifikasi sisi tegak dan sisi miring",
        "Substitusi ke a² + b² = c²",
        "Akar kuadrat untuk dapat hasil",
        "Cek jawaban masuk akal",
      ],
      mistakes: [
        "Tidak memastikan segitiga siku-siku",
        "Salah menentukan mana sisi miring",
        "Salah menghitung akar kuadrat",
      ],
      practice: "Segitiga siku-siku dengan sisi tegak 5 dan 12. Berapa sisi miringnya?",
    },
    "newton": {
      key: "ΣF = m·a. Pecah ke sumbu x dan y. Gambar FBD dulu sebelum menulis persamaan.",
      steps: [
        "Gambar Free Body Diagram (FBD)",
        "Tentukan semua gaya yang bekerja",
        "Pilih sumbu koordinat",
        "Tulis ΣFx = m·ax dan ΣFy = m·ay",
        "Substitusi nilai, selesaikan untuk a",
        "Cek satuan dan kewajaran",
      ],
      mistakes: [
        "Tidak menggambar FBD",
        "Salah arah gaya gesek",
        "Menganggap N=mg pada bidang miring (harus mg·cosθ)",
      ],
      practice: "Balok 3 kg ditarik 15 N, μk=0,1, g=10. Hitung percepatan.",
    },
    "pereaksi": {
      key: "Pereaksi pembatas = pereaksi yang habis duluan. Hitung rasio mol/koefisien, yang terkecil = pembatas.",
      steps: [
        "Setarakan reaksi",
        "Ubah semua pereaksi ke mol",
        "Hitung rasio n/koefisien tiap pereaksi",
        "Rasio terkecil = pereaksi pembatas",
        "Hitung produk dari pereaksi pembatas",
      ],
      mistakes: [
        "Langsung pakai massa tanpa ubah ke mol",
        "Reaksi belum setara",
        "Salah koefisien stoikiometri",
      ],
      practice: "2H₂ + O₂ → 2H₂O. 4 mol H₂ + 3 mol O₂. Tentukan pembatas dan mol H₂O.",
    },
    "mendel": {
      key: "Dihibrid = pecah jadi 2 monohibrid, kalikan peluang. Rasio fenotipe F2 = 9:3:3:1.",
      steps: [
        "Tentukan genotipe induk",
        "Pecah jadi 2 monohibrid (Aa×Aa dan Bb×Bb)",
        "Hitung peluang tiap kombinasi",
        "Kalikan untuk gabungan",
        "Tentukan rasio fenotipe",
      ],
      mistakes: [
        "Gamet AaBb bukan cuma AB dan ab (ada 4: AB, Ab, aB, ab)",
        "Rasio 9:3:3:1 hanya untuk asortasi bebas",
      ],
      practice: "AaBb × AaBb. Berapa peluang aabb (resesif kedua sifat)?",
    },
  };

  // Topic matching
  const topicLower = topic.toLowerCase();
  let keyData: { key: string; steps: string[]; mistakes: string[]; practice: string };

  if (topicLower.includes("spldv") || topicLower.includes("eliminasi")) {
    keyData = keys["spldv"];
  } else if (topicLower.includes("kuadrat")) {
    keyData = keys["kuadrat"];
  } else if (topicLower.includes("pecahan")) {
    keyData = keys["pecahan"];
  } else if (topicLower.includes("pythagoras")) {
    keyData = keys["pythagoras"];
  } else if (topicLower.includes("newton") || topicLower.includes("dinamika")) {
    keyData = keys["newton"];
  } else if (topicLower.includes("pereaksi") || topicLower.includes("limiting")) {
    keyData = keys["pereaksi"];
  } else if (topicLower.includes("mendel") || topicLower.includes("genetika")) {
    keyData = keys["mendel"];
  } else {
    keyData = {
      key: `Konsep inti ${topic} sesuai kurikulum ${jenjang}`,
      steps: ["Pahami konsep dasar", "Identifikasi diketahui-ditanya", "Kerjakan langkah demi langkah", "Cek jawaban"],
      mistakes: ["Tidak membaca soal dengan teliti", "Langsung menjawab tanpa langkah"],
      practice: `Coba latihan soal ${topic} lainnya di menu Materi.`,
    };
  }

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
