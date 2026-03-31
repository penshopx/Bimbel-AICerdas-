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

  // === FISIKA: KINEMATIKA / GLB / GLBB ===
  if ((mapel === "Fisika" || mapel === "IPA") && (topicLower.includes("kinematika") || topicLower.includes("glb") || topicLower.includes("gerak lurus"))) {
    if (topicLower.includes("glbb") || topicLower.includes("berubah beraturan")) {
      return [
        "Identifikasi besaran yang diketahui: v₀, v, a, t, s",
        "Gunakan rumus GLBB: v = v₀ + at",
        "Gunakan: s = v₀t + ½at² untuk jarak",
        "Gunakan: v² = v₀² + 2as jika waktu tidak diketahui",
        "Perhatikan tanda: percepatan searah gerakan (+), berlawanan (-)",
        "Cek satuan dan kewajaran jawaban (s ≥ 0, v dalam m/s)",
      ];
    }
    return [
      "Bedakan GLB (kecepatan tetap, a=0) dan GLBB (percepatan tetap, a≠0)",
      "Untuk GLB: s = v × t (lurus, sederhana)",
      "Untuk GLBB: gunakan 4 persamaan kinematika (v, s, t, a)",
      "Gambar diagram perjalanan atau grafik v-t jika perlu",
      "Identifikasi titik awal dan arah positif koordinat",
      "Cek: dimensi persamaan harus konsisten (satuan m, s, m/s, m/s²)",
    ];
  }

  // === FISIKA: MOMENTUM & IMPULS ===
  if ((mapel === "Fisika") && (topicLower.includes("momentum") || topicLower.includes("impuls") || topicLower.includes("tumbukan"))) {
    return [
      "Tulis: p = m × v (momentum = massa × kecepatan)",
      "Impuls: J = F × Δt = Δp (perubahan momentum)",
      "Untuk tumbukan: identifikasi jenis (elastik sempurna / tidak elastik / lenting sebagian)",
      "Gunakan hukum kekekalan momentum: p_awal = p_akhir → m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'",
      "Untuk tumbukan tidak elastik sempurna: benda menyatu → (m₁+m₂)v'",
      "Cek: kecepatan dengan tanda (+/-) sesuai arah, satuan kg·m/s",
    ];
  }

  // === FISIKA: ENERGI MEKANIK ===
  if ((mapel === "Fisika" || mapel === "IPA") && (topicLower.includes("energi mekanik") || topicLower.includes("energi kinetik") || topicLower.includes("energi potensial"))) {
    return [
      "Energi Kinetik: Ek = ½mv² (bergantung kecepatan)",
      "Energi Potensial Gravitasi: Ep = mgh (bergantung ketinggian)",
      "Energi Mekanik total: Em = Ek + Ep",
      "Hukum Kekekalan Energi Mekanik (tanpa gesekan): Em awal = Em akhir",
      "Dengan gesekan: Ek + Ep berkurang oleh kerja gesekan (W_gesek = f × s)",
      "Cek: h diukur dari titik referensi yang sama, satuan Joule",
    ];
  }

  // === FISIKA: GELOMBANG & BUNYI ===
  if ((mapel === "Fisika") && (topicLower.includes("gelombang") || topicLower.includes("bunyi") || topicLower.includes("frekuensi"))) {
    return [
      "Identifikasi jenis gelombang: transversal atau longitudinal",
      "Rumus dasar: v = λ × f (v=cepat rambat, λ=panjang gelombang, f=frekuensi)",
      "Periode: T = 1/f",
      "Untuk bunyi: intensitas berbanding terbalik dengan kuadrat jarak (I ∝ 1/r²)",
      "Efek Doppler: f' = f × (v ± v_pendengar)/(v ∓ v_sumber)",
      "Cek satuan: f dalam Hz, λ dalam m, v dalam m/s",
    ];
  }

  // === MATEMATIKA: TRIGONOMETRI ===
  if (mapel === "Matematika" && (topicLower.includes("trigonometri") || topicLower.includes("sin") || topicLower.includes("cos") || topicLower.includes("tan"))) {
    return [
      "Hafalkan nilai sin/cos/tan untuk sudut istimewa: 0°, 30°, 45°, 60°, 90°",
      "Ingat relasi kuadran: ASTC (All, Sin, Tan, Cos positif di kuadran I, II, III, IV)",
      "Gunakan identitas Pythagoras: sin²θ + cos²θ = 1",
      "Untuk aturan sinus: a/sin A = b/sin B = c/sin C",
      "Untuk aturan cosinus: a² = b² + c² - 2bc·cos A",
      "Cek sudut ada di kuadran berapa untuk menentukan tanda (+/-)",
    ];
  }

  // === MATEMATIKA: LOGARITMA ===
  if (mapel === "Matematika" && (topicLower.includes("logaritma") || topicLower.includes("log"))) {
    return [
      "Definisi: alog b = c artinya aᶜ = b",
      "Sifat 1 — penjumlahan: alog(m×n) = alog m + alog n",
      "Sifat 2 — pengurangan: alog(m/n) = alog m - alog n",
      "Sifat 3 — pangkat: alog mⁿ = n × alog m",
      "Perpindahan basis: alog b = log b / log a",
      "Cek: basis harus positif dan ≠1, argumen harus positif",
    ];
  }

  // === MATEMATIKA: TURUNAN (DIFERENSIAL) ===
  if (mapel === "Matematika" && (topicLower.includes("turunan") || topicLower.includes("diferensial") || topicLower.includes("derivatif"))) {
    return [
      "Aturan dasar: d/dx (xⁿ) = n·xⁿ⁻¹",
      "Turunan konstanta = 0, turunan fungsi linear f(x)=ax → f'(x)=a",
      "Aturan rantai: d/dx [f(g(x))] = f'(g(x)) × g'(x)",
      "Aturan kali: d/dx [u·v] = u'v + uv'",
      "Aturan bagi: d/dx [u/v] = (u'v - uv')/v²",
      "Aplikasi: nilai stasioner (f'(x)=0), uji naik/turun, nilai maks/min",
    ];
  }

  // === MATEMATIKA: INTEGRAL ===
  if (mapel === "Matematika" && (topicLower.includes("integral") || topicLower.includes("antiturunan"))) {
    return [
      "Integral tak tentu: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ -1)",
      "Selalu tambahkan konstanta C pada integral tak tentu",
      "Integral tentu: ∫[a,b] f(x) dx = F(b) - F(a) (teorema FTC)",
      "Teknik substitusi: u = g(x), ubah dx → du = g'(x) dx",
      "Luas daerah: |∫[a,b] f(x) dx| — perhatikan tanda jika kurva di bawah sumbu x",
      "Cek jawaban dengan menurunkan hasil (harusnya kembali ke fungsi asal)",
    ];
  }

  // === MATEMATIKA: BARISAN & DERET ===
  if (mapel === "Matematika" && (topicLower.includes("barisan") || topicLower.includes("deret") || topicLower.includes("aritmatika") || topicLower.includes("geometri"))) {
    if (topicLower.includes("geometri")) {
      return [
        "Barisan Geometri: rasio tetap r = U₂/U₁ = U₃/U₂",
        "Suku ke-n: Uₙ = a × rⁿ⁻¹ (a = suku pertama)",
        "Deret geometri: Sₙ = a(rⁿ-1)/(r-1) untuk r ≠ 1",
        "Deret geometri tak hingga (|r|<1): S∞ = a/(1-r)",
        "Cek apakah r konsisten di antara semua suku",
      ];
    }
    return [
      "Barisan Aritmatika: beda tetap b = U₂-U₁ = U₃-U₂",
      "Suku ke-n: Uₙ = a + (n-1)b (a = suku pertama)",
      "Deret aritmatika: Sₙ = n/2 × (2a + (n-1)b) = n/2 × (U₁ + Uₙ)",
      "Jika soal beri Sₙ, cari Uₙ = Sₙ - Sₙ₋₁",
      "Cek tanda beda: b > 0 naik, b < 0 turun",
    ];
  }

  // === MATEMATIKA: FUNGSI & KOMPOSISI ===
  if (mapel === "Matematika" && (topicLower.includes("fungsi") || topicLower.includes("komposisi") || topicLower.includes("invers"))) {
    return [
      "Fungsi: setiap x di domain dipetakan ke tepat satu y di kodomain",
      "Komposisi (f∘g)(x) = f(g(x)) — substitusi g(x) ke dalam f",
      "Invers: tukar posisi x dan y, lalu selesaikan untuk y baru",
      "Domain invers = Range fungsi asal",
      "Cek: (f∘f⁻¹)(x) = x sebagai verifikasi",
    ];
  }

  // === KIMIA: STOIKIOMETRI ===
  if ((mapel === "Kimia") && (topicLower.includes("stoikiometri") || topicLower.includes("rumus kimia") || topicLower.includes("massa molar"))) {
    return [
      "Setarakan persamaan reaksi (jumlah atom kiri = kanan)",
      "Ubah semua ke mol: n = massa/Mr atau n = V/22,4 (STP)",
      "Gunakan koefisien untuk menentukan perbandingan mol",
      "Hitung mol produk dari mol pereaksi pembatas",
      "Ubah mol produk ke satuan yang diminta (gram/liter/partikel)",
      "Cek: Mr harus pakai massa atom relatif (tabel periodik)",
    ];
  }

  // === KIMIA: TERMOKIMIA ===
  if ((mapel === "Kimia") && (topicLower.includes("termokimia") || topicLower.includes("entalpi") || topicLower.includes("kalor reaksi"))) {
    return [
      "Pahami tanda: ΔH < 0 = eksoterm (panas dilepas), ΔH > 0 = endoterm (panas diserap)",
      "Hukum Hess: ΔH total = jumlah ΔH langkah-langkah (jalur tidak penting, hanya kondisi awal-akhir)",
      "Dari data energi ikatan: ΔH = Σ Eirk diputus - Σ Eikatan terbentuk",
      "Dari data pembentukan standar: ΔH° = ΣΔHf°(produk) - ΣΔHf°(reaktan)",
      "Kalorimeter: q = m × c × ΔT (q = kalor, c = kalor jenis)",
      "Perhatikan koefisien reaksi — jika mol gandakan, ΔH pun gandakan",
    ];
  }

  // === KIMIA: REDOKS ===
  if ((mapel === "Kimia") && (topicLower.includes("redoks") || topicLower.includes("oksidasi") || topicLower.includes("reduksi") || topicLower.includes("bilangan oksidasi"))) {
    return [
      "Aturan bilangan oksidasi: unsur bebas = 0, ion monoatom = muatannya",
      "Dalam senyawa: H = +1 (kecuali hidrida logam = -1), O = -2 (kecuali peroksida = -1)",
      "Jumlah biloks × koefisien dalam senyawa = muatan ion/molekul",
      "Oksidasi = biloks naik (melepas elektron), Reduksi = biloks turun (menangkap elektron)",
      "Oksidator = zat yang biloksnya turun (mengalami reduksi)",
      "Setarakan dengan metode setengah reaksi atau metode biloks",
    ];
  }

  // === KIMIA: LARUTAN & KESETIMBANGAN ===
  if ((mapel === "Kimia") && (topicLower.includes("larutan buffer") || topicLower.includes("kesetimbangan") || topicLower.includes("ksp") || topicLower.includes("hidrolisis"))) {
    return [
      "Buffer = campuran asam lemah + garamnya (atau basa lemah + garamnya)",
      "pH buffer asam: pH = pKa + log([garam]/[asam])",
      "Kesetimbangan: Kc = [produk]ᵖ/[reaktan]ʳ (hanya larutan/gas, bukan padat/cair murni)",
      "Ksp = hasil kali kelarutan — senyawa mengendap jika Qc > Ksp",
      "Hidrolisis garam: tentukan ion mana yang bereaksi dengan air",
      "Cek: satuan konsentrasi dalam M (mol/L)",
    ];
  }

  // === BIOLOGI: FOTOSINTESIS ===
  if ((mapel === "Biologi" || mapel === "IPA") && (topicLower.includes("fotosintesis"))) {
    return [
      "Reaksi terang: di tilakoid — menyerap cahaya → ATP + NADPH + O₂",
      "Reaksi gelap (Siklus Calvin): di stroma — menggunakan ATP+NADPH → glukosa",
      "Input fotosintesis: 6CO₂ + 6H₂O + cahaya → C₆H₁₂O₆ + 6O₂",
      "Faktor yang mempengaruhi: intensitas cahaya, konsentrasi CO₂, suhu",
      "Pigmen: klorofil a (hijau) dan klorofil b, karotenoid (oranye/kuning)",
      "Cek: O₂ dihasilkan dari fotolisis air, bukan dari CO₂",
    ];
  }

  // === BIOLOGI: RESPIRASI SEL ===
  if ((mapel === "Biologi" || mapel === "IPA") && (topicLower.includes("respirasi") || topicLower.includes("glikolisis") || topicLower.includes("atp"))) {
    return [
      "Tahap 1 — Glikolisis: di sitoplasma, 1 glukosa → 2 piruvat + 2 ATP + 2 NADH",
      "Tahap 2 — Siklus Krebs: di matriks mitokondria, piruvat → CO₂ + ATP + NADH + FADH₂",
      "Tahap 3 — Rantai Transpor Elektron: di membran dalam mitokondria, NADH+FADH₂ → ~34 ATP",
      "Total: 1 glukosa → ±38 ATP (aerob) vs 2 ATP (anaerob)",
      "Respirasi anaerob: fermentasi alkohol (ragi) atau asam laktat (otot)",
      "Cek: CO₂ dihasilkan di dekarboksilasi piruvat + Siklus Krebs",
    ];
  }

  // === BIOLOGI: DNA, RNA, SINTESIS PROTEIN ===
  if ((mapel === "Biologi") && (topicLower.includes("dna") || topicLower.includes("rna") || topicLower.includes("sintesis protein") || topicLower.includes("transkripsi") || topicLower.includes("translasi"))) {
    return [
      "DNA: double helix, basa A-T, G-C. RNA: single strand, basa A-U, G-C",
      "Transkripsi: DNA → mRNA (di inti), menggunakan enzim RNA polimerase",
      "Processing mRNA: intron dibuang, ekson disambung (splicing) sebelum ke ribosom",
      "Translasi: mRNA + tRNA + ribosom → rantai polipeptida (di sitoplasma)",
      "Kodon = triplet basa di mRNA, antikodon = triplet basa di tRNA",
      "Perhatikan tabel kodon: 4³ = 64 kodon untuk 20 asam amino + kodon stop",
    ];
  }

  // === BIOLOGI: SISTEM PENCERNAAN ===
  if ((mapel === "Biologi") && (topicLower.includes("pencernaan") || topicLower.includes("enzim pencernaan") || topicLower.includes("usus"))) {
    return [
      "Mulut: amilase (ptialin) memecah pati → maltosa",
      "Lambung: pepsin memecah protein → pepton, HCl membunuh kuman",
      "Pankreas: amilase, lipase, tripsin, kimotripsin (semua enzim utama)",
      "Usus halus: absorpsi nutrisi — vili & mikrovili memperluas permukaan",
      "Usus besar: absorpsi air, garam mineral, pembentukan feses",
      "Hati: empedu memecah lemak (emulsifikasi), bukan enzim tapi membantu lipase",
    ];
  }

  // === BIOLOGI: SISTEM SIRKULASI ===
  if ((mapel === "Biologi") && (topicLower.includes("sirkulasi") || topicLower.includes("jantung") || topicLower.includes("darah") || topicLower.includes("kardiovaskular"))) {
    return [
      "Jantung 4 ruang: 2 atrium (atas) + 2 ventrikel (bawah)",
      "Sirkulasi kecil (paru): ventrikel kanan → paru-paru (tukar O₂/CO₂) → atrium kiri",
      "Sirkulasi besar (sistemik): ventrikel kiri → seluruh tubuh → atrium kanan",
      "Komponen darah: eritrosit (O₂), leukosit (imun), trombosit (pembekuan), plasma",
      "Golongan darah ABO dan Rh: donor/resipien didasarkan antigen-antibodi",
      "Tekanan darah: sistolik (saat jantung memompa) / diastolik (saat relaksasi)",
    ];
  }

  // === MATEMATIKA: STATISTIKA ===
  if (mapel === "Matematika" && (topicLower.includes("statistika") || topicLower.includes("mean") || topicLower.includes("median") || topicLower.includes("modus"))) {
    return [
      "Mean (rata-rata): Σx / n. Untuk data berkelompok: Σ(fi × xi) / Σfi",
      "Median: nilai tengah setelah data diurutkan (n ganjil: datum ke (n+1)/2)",
      "Modus: nilai yang paling sering muncul",
      "Quartil: Q1, Q2 (=median), Q3 membagi data menjadi 4 bagian sama",
      "Simpangan baku: ukuran sebaran data dari mean",
      "Baca tabel distribusi frekuensi dengan hati-hati (tepi kelas, titik tengah)",
    ];
  }

  // === MATEMATIKA: PELUANG ===
  if (mapel === "Matematika" && (topicLower.includes("peluang") || topicLower.includes("probabilitas") || topicLower.includes("kombinasi") || topicLower.includes("permutasi"))) {
    return [
      "Peluang = jumlah kejadian yang diinginkan / total kemungkinan",
      "0 ≤ P(A) ≤ 1; P(kejadian pasti) = 1; P(mustahil) = 0",
      "Permutasi (urutan penting): P(n,r) = n!/(n-r)!",
      "Kombinasi (urutan tidak penting): C(n,r) = n!/(r!(n-r)!)",
      "Peluang gabungan: P(A∪B) = P(A) + P(B) - P(A∩B)",
      "Kejadian saling bebas: P(A∩B) = P(A) × P(B)",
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
    "kinematika": {
      key: "GLB: s = v·t (a=0). GLBB: v = v₀+at; s = v₀t+½at²; v² = v₀²+2as. Gunakan yang sesuai besaran yang diketahui.",
      steps: [
        "Identifikasi besaran: v₀, v, a, t, s",
        "Tentukan GLB atau GLBB",
        "Pilih persamaan yang paling sedikit variabel tidak diketahui",
        "Substitusi dan selesaikan",
        "Cek satuan dan kewajaran",
      ],
      mistakes: [
        "Salah menentukan mana v₀ dan mana v",
        "Tanda percepatan: + searah gerak, - berlawanan gerak",
        "GLBB: s bukan v×t (itu hanya GLB)",
      ],
      practice: "Mobil dari diam dipercepat 2 m/s². Berapa kecepatan setelah 8 detik dan jarak yang ditempuh?",
    },
    "glbb": {
      key: "Empat persamaan GLBB: (1) v = v₀+at, (2) s = v₀t+½at², (3) v² = v₀²+2as, (4) s = ½(v₀+v)·t",
      steps: [
        "Tulis semua besaran diketahui dan yang ditanya",
        "Pilih persamaan yang tidak mengandung variabel tidak diketahui yang tidak perlu",
        "Substitusi nilai, hati-hati dengan tanda",
        "Selesaikan secara aljabar",
        "Cek: a searah gerak (+), berlawanan (-), benda berhenti jika v=0",
      ],
      mistakes: [
        "Lupa bahwa s bisa negatif (benda balik arah)",
        "Percepatan gravitasi g ≈ 10 m/s² ke bawah",
        "Pada gerak vertikal: a = -g jika ke atas positif",
      ],
      practice: "Bola dilempar ke atas dengan v₀=20 m/s. Berapa tinggi maksimum dan waktu mencapainya? (g=10)",
    },
    "momentum": {
      key: "p = mv (kg·m/s). Hukum Kekekalan Momentum: Σp sebelum = Σp sesudah (sistem terisolasi).",
      steps: [
        "Tentukan sistem benda (mana yang terlibat tumbukan)",
        "Hitung p₁ = m₁v₁ dan p₂ = m₂v₂ sebelum tumbukan",
        "Identifikasi jenis tumbukan: elastik (Ek lestari) / tidak elastik",
        "Tumbukan tidak elastik sempurna: benda menyatu, v' = (m₁v₁+m₂v₂)/(m₁+m₂)",
        "Tumbukan elastik: gunakan kekekalan p dan Ek bersamaan",
      ],
      mistakes: [
        "Kecepatan punya tanda (+/-) sesuai arah — jangan abaikan",
        "Pada tumbukan tidak elastik, Ek tidak lestari (berkurang)",
        "Impuls ≠ momentum — Impuls = perubahan momentum",
      ],
      practice: "Bola 2 kg (v=5 m/s ke kanan) bertumbukan dengan bola 3 kg diam. Kecepatan setelah tumbukan tidak elastik sempurna?",
    },
    "energi": {
      key: "Ek = ½mv². Ep = mgh. Em = Ek + Ep = konstan (tanpa gesekan). Dengan gesekan: Em berkurang sebesar W_gesek.",
      steps: [
        "Identifikasi kondisi awal dan akhir",
        "Tulis Em awal = Ek₁ + Ep₁",
        "Tulis Em akhir = Ek₂ + Ep₂",
        "Jika tanpa gesekan: Em₁ = Em₂",
        "Jika ada gesekan: Em₁ = Em₂ + W_gesek (W_gesek = f × s)",
        "Selesaikan untuk variabel yang ditanya",
      ],
      mistakes: [
        "h diukur dari titik referensi yang sama",
        "Jangan lupa ½ pada Ek",
        "Satuan: semua dalam SI (kg, m, m/s, Joule)",
      ],
      practice: "Bola 2 kg jatuh dari h=5 m. Hitung kecepatan saat menyentuh tanah (g=10, tanpa gesekan).",
    },
    "trigonometri": {
      key: "sin, cos, tan untuk sudut di segitiga dan lingkaran satuan. Aturan sinus & cosinus untuk segitiga sembarang.",
      steps: [
        "Untuk segitiga siku-siku: sin=lawan/miring, cos=samping/miring, tan=lawan/samping",
        "Hafalkan sudut istimewa: 30°, 45°, 60°, 90°",
        "Nilai negatif di kuadran tertentu (ASTC)",
        "Aturan sinus: a/sinA = b/sinB = c/sinC",
        "Aturan cosinus: c² = a² + b² - 2ab·cosC",
        "Identitas Pythagoras: sin²θ + cos²θ = 1",
      ],
      mistakes: [
        "Tanda salah karena kuadran — perhatikan di mana sudutnya",
        "sin 2x ≠ 2 sin x (gunakan identitas: sin 2x = 2 sin x cos x)",
        "Aturan cosinus: bedakan mana sisi yang mau dicari",
      ],
      practice: "Segitiga dengan a=7, b=5, C=60°. Hitung panjang c menggunakan aturan cosinus.",
    },
    "logaritma": {
      key: "alog b = c ⟺ aᶜ = b. Sifat: alog(mn) = alog m + alog n; alog(m/n) = alog m - alog n; alog mⁿ = n·alog m",
      steps: [
        "Ubah bentuk logaritma ke bentuk eksponen jika perlu",
        "Gunakan sifat penjumlahan, pengurangan, atau perkalian sesuai soal",
        "Perpindahan basis: alog b = log b/log a",
        "Persamaan log: samakan basis atau ubah ke bentuk eksponen",
        "Cek: basis > 0, basis ≠ 1, dan argumen > 0",
      ],
      mistakes: [
        "log(a+b) ≠ log a + log b",
        "log(a×b) = log a + log b (bukan ×)",
        "Basis ditulis di kiri atas (kecil), bukan angka biasa",
      ],
      practice: "Sederhanakan: 2log 8 + 2log 4 - 2log 16",
    },
    "turunan": {
      key: "f'(x) = lim[h→0] (f(x+h)-f(x))/h. Praktis: d/dx (xⁿ) = n·xⁿ⁻¹. Aturan rantai, kali, bagi.",
      steps: [
        "Turunan dasar: d/dx(xⁿ) = nxⁿ⁻¹, d/dx(konstanta) = 0",
        "Turunan penjumlahan: d/dx(f+g) = f' + g'",
        "Aturan rantai: d/dx f(g(x)) = f'(g(x)) × g'(x)",
        "Aturan perkalian: (uv)' = u'v + uv'",
        "Titik stasioner: f'(x) = 0, uji f''(x) untuk maks/min",
        "Persamaan garis singgung: y - y₀ = f'(x₀)(x - x₀)",
      ],
      mistakes: [
        "d/dx(x²) = 2x, bukan x (turunkan pangkat, kalikan)",
        "Aturan rantai sering dilupakan untuk fungsi komposit",
        "Titik stasioner belum tentu maks/min (bisa infleksi)",
      ],
      practice: "Tentukan f'(x) dari f(x) = 3x³ - 6x² + 4x - 1. Cari nilai x saat titik stasioner.",
    },
    "integral": {
      key: "Kebalikan turunan. ∫xⁿ dx = xⁿ⁺¹/(n+1) + C. Integral tentu: ∫[a,b]f(x)dx = F(b) - F(a).",
      steps: [
        "Integral tak tentu: naikan pangkat, bagi dengan pangkat baru, tambah +C",
        "Integral fungsi linear: ∫(ax+b)dx = ax²/2 + bx + C",
        "Substitusi: u = g(x), du = g'(x) dx, ubah batas jika integral tentu",
        "Integral tentu: hitung F(b) - F(a) setelah integrasi",
        "Luas: jika f(x) < 0 di [a,b], hasilnya negatif — ambil nilai mutlaknya",
      ],
      mistakes: [
        "Selalu tambah C (konstanta) pada integral tak tentu",
        "∫1/x dx = ln|x| + C (bukan x⁰/(0) yang undefined)",
        "Luas dua kurva: ∫[a,b] |f(x) - g(x)| dx — selalu atas - bawah",
      ],
      practice: "Hitung ∫₀² (3x² - 2x + 1) dx.",
    },
    "stoikiometri": {
      key: "Setarakan reaksi → ubah ke mol → pakai koefisien untuk perbandingan mol → ubah ke satuan yang diminta.",
      steps: [
        "Setarakan persamaan reaksi kimia",
        "Ubah semua reaktan ke mol (n = m/Mr atau n = V/22,4 di STP)",
        "Tentukan pereaksi pembatas jika ada lebih dari satu reaktan",
        "Hitung mol produk dari pereaksi pembatas × (koefisien produk/koefisien pembatas)",
        "Ubah mol produk ke satuan yang diminta (gram, L, atau partikel)",
      ],
      mistakes: [
        "Reaksi harus setara dulu sebelum menghitung",
        "Jangan pakai massa langsung — harus ubah ke mol",
        "Volume gas 22,4 L/mol hanya berlaku di STP (0°C, 1 atm)",
      ],
      practice: "2H₂ + O₂ → 2H₂O. Jika 4 g H₂ direaksikan dengan 32 g O₂, berapa gram H₂O terbentuk? (Mr H=1, O=16)",
    },
    "redoks": {
      key: "Oksidasi = biloks naik = melepas elektron. Reduksi = biloks turun = menangkap elektron. Oksidator mengalami reduksi.",
      steps: [
        "Tentukan bilangan oksidasi semua atom sebelum dan sesudah reaksi",
        "Identifikasi atom yang biloksnya naik (dioksidasi) dan turun (direduksi)",
        "Tentukan oksidator (biloks turun) dan reduktor (biloks naik)",
        "Setarakan dengan metode setengah reaksi atau metode perubahan biloks",
        "Cek: muatan kiri = muatan kanan setelah disetarakan",
      ],
      mistakes: [
        "Biloks O biasanya -2, tapi dalam peroksida = -1",
        "Biloks H biasanya +1, tapi dalam hidrida logam = -1",
        "Oksidator ≠ yang biloksnya naik — justru biloksnya turun",
      ],
      practice: "Tentukan bilangan oksidasi Mn dalam KMnO₄ dan Cr dalam K₂Cr₂O₇.",
    },
    "fotosintesis": {
      key: "6CO₂ + 6H₂O + cahaya → C₆H₁₂O₆ + 6O₂. Reaksi terang (tilakoid): ATP+NADPH. Reaksi gelap (stroma): glukosa.",
      steps: [
        "Reaksi terang: klorofil menyerap cahaya → fotolisis H₂O → O₂ + H⁺ + e⁻",
        "Elektron masuk ke sistem transpor → ATP dan NADPH terbentuk",
        "Siklus Calvin: CO₂ diikat oleh RuBP → 3-fosfogliserat → G3P → glukosa",
        "Faktor pembatas: cahaya, CO₂, suhu (enzim Rubisco optimal 25-35°C)",
        "O₂ dilepas dari fotolisis air, bukan dari CO₂",
      ],
      mistakes: [
        "O₂ berasal dari H₂O bukan CO₂ (dibuktikan dengan isotop O-18)",
        "Reaksi gelap tetap butuh produk reaksi terang (ATP dan NADPH)",
        "Fotosintesis dan respirasi berbeda — fotosintesis menyimpan energi",
      ],
      practice: "Mengapa fotosintesis melambat saat suhu terlalu tinggi meskipun cahaya cukup?",
    },
    "respirasi": {
      key: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP (aerob). Glikolisis → Krebs → Transport Elektron.",
      steps: [
        "Glikolisis (sitoplasma): 1 glukosa → 2 piruvat + 2 ATP + 2 NADH",
        "Dekarboksilasi piruvat: 2 piruvat → 2 Asetil-CoA + 2 CO₂ + 2 NADH",
        "Siklus Krebs (matriks mitokondria): 2 Asetil-CoA → 6CO₂ + 6NADH + 2FADH₂ + 2ATP",
        "Transport Elektron (membran dalam): NADH+FADH₂ → ~34 ATP + H₂O",
        "Anaerob: hanya glikolisis → 2 ATP + (asam laktat atau etanol)",
      ],
      mistakes: [
        "Glikolisis menghasilkan 2 ATP, bukan 38",
        "O₂ hanya dibutuhkan di tahap transport elektron",
        "Fermentasi laktat pada otot — bukan ragi (yang menghasilkan etanol)",
      ],
      practice: "Berapa total ATP dari respirasi aerob 1 mol glukosa? Sebutkan kontribusi tiap tahap.",
    },
    "dna": {
      key: "DNA→mRNA (Transkripsi, di inti). mRNA+tRNA+ribosom→protein (Translasi, di sitoplasma). Kodon = triplet basa mRNA.",
      steps: [
        "Transkripsi: DNA sense menjadi cetakan, RNA polimerase buat mRNA (A→U, T→A, G→C, C→G)",
        "mRNA processing: intron dibuang (splicing), tambah 5'-cap dan 3'-poli-A",
        "mRNA keluar ke sitoplasma, menuju ribosom",
        "Translasi: ribosom baca kodon mRNA, tRNA bawa asam amino yang sesuai",
        "Polipeptida terbentuk → folding → protein fungsional",
      ],
      mistakes: [
        "DNA template dibaca 3'→5', mRNA disintesis 5'→3'",
        "Kodon ada di mRNA, antikodon ada di tRNA",
        "Satu asam amino bisa dikode lebih dari 1 kodon (degenerasi kode)",
      ],
      practice: "Jika template DNA: 3'-TAC-CGT-ATC-5', tuliskan urutan mRNA dan asam amino yang dikodekan.",
    },
  };

  // Topic matching
  const topicLower = topic.toLowerCase();
  let keyData: { key: string; steps: string[]; mistakes: string[]; practice: string };

  if (topicLower.includes("spldv") || topicLower.includes("eliminasi") || topicLower.includes("substitusi")) {
    keyData = keys["spldv"];
  } else if (topicLower.includes("kuadrat")) {
    keyData = keys["kuadrat"];
  } else if (topicLower.includes("pecahan")) {
    keyData = keys["pecahan"];
  } else if (topicLower.includes("pythagoras")) {
    keyData = keys["pythagoras"];
  } else if (topicLower.includes("newton") || topicLower.includes("dinamika") || topicLower.includes("fbd")) {
    keyData = keys["newton"];
  } else if (topicLower.includes("pereaksi") || topicLower.includes("limiting")) {
    keyData = keys["pereaksi"];
  } else if (topicLower.includes("mendel") || topicLower.includes("genetika")) {
    keyData = keys["mendel"];
  } else if (topicLower.includes("glbb") || topicLower.includes("berubah beraturan")) {
    keyData = keys["glbb"];
  } else if (topicLower.includes("kinematika") || topicLower.includes("glb") || topicLower.includes("gerak lurus")) {
    keyData = keys["kinematika"];
  } else if (topicLower.includes("momentum") || topicLower.includes("impuls") || topicLower.includes("tumbukan")) {
    keyData = keys["momentum"];
  } else if (topicLower.includes("energi")) {
    keyData = keys["energi"];
  } else if (topicLower.includes("trigonometri") || topicLower.includes("sinus") || topicLower.includes("cosinus")) {
    keyData = keys["trigonometri"];
  } else if (topicLower.includes("logaritma") || topicLower.includes("log")) {
    keyData = keys["logaritma"];
  } else if (topicLower.includes("turunan") || topicLower.includes("diferensial")) {
    keyData = keys["turunan"];
  } else if (topicLower.includes("integral")) {
    keyData = keys["integral"];
  } else if (topicLower.includes("stoikiometri")) {
    keyData = keys["stoikiometri"];
  } else if (topicLower.includes("redoks") || topicLower.includes("oksidasi") || topicLower.includes("bilangan oksidasi")) {
    keyData = keys["redoks"];
  } else if (topicLower.includes("fotosintesis")) {
    keyData = keys["fotosintesis"];
  } else if (topicLower.includes("respirasi") || topicLower.includes("glikolisis")) {
    keyData = keys["respirasi"];
  } else if (topicLower.includes("dna") || topicLower.includes("rna") || topicLower.includes("sintesis protein")) {
    keyData = keys["dna"];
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

const REAL_PG_QUESTIONS: Record<string, { pertanyaan: string; opsi: { A: string; B: string; C: string; D: string }; jawaban: string; pembahasan: string; tingkat: "dasar" | "sedang" | "sulit" }[]> = {
  "Aljabar": [
    { pertanyaan: "Nilai x yang memenuhi 3x - 7 = 14 adalah...", opsi: { A: "5", B: "6", C: "7", D: "8" }, jawaban: "C", pembahasan: "3x = 14 + 7 = 21, x = 21/3 = 7.", tingkat: "dasar" },
    { pertanyaan: "Bentuk sederhana dari 6x² - 4x + 2x² adalah...", opsi: { A: "8x² - 4x", B: "4x² - 4x", C: "8x - 4x", D: "4x + 8x²" }, jawaban: "A", pembahasan: "6x² + 2x² = 8x², jadi 8x² - 4x.", tingkat: "dasar" },
  ],
  "SPLDV": [
    { pertanyaan: "Dari sistem 2x + y = 10 dan x - y = 2, nilai x adalah...", opsi: { A: "3", B: "4", C: "5", D: "6" }, jawaban: "B", pembahasan: "Eliminasi y: (2x+y)+(x-y)=10+2 → 3x=12 → x=4.", tingkat: "sedang" },
    { pertanyaan: "Harga 3 buku + 2 pensil = Rp17.000. Harga 2 buku + 5 pensil = Rp19.000. Harga 1 buku adalah...", opsi: { A: "Rp3.000", B: "Rp4.000", C: "Rp5.000", D: "Rp6.000" }, jawaban: "C", pembahasan: "3b+2p=17.000 dan 2b+5p=19.000. Eliminasi → b=5.000.", tingkat: "sedang" },
  ],
  "Persamaan Linear": [
    { pertanyaan: "Solusi dari 5x + 3 = 23 adalah...", opsi: { A: "x = 3", B: "x = 4", C: "x = 5", D: "x = 6" }, jawaban: "B", pembahasan: "5x = 23-3 = 20, x = 4.", tingkat: "dasar" },
    { pertanyaan: "Jika 2(x - 3) = x + 1, maka x = ...", opsi: { A: "5", B: "6", C: "7", D: "8" }, jawaban: "C", pembahasan: "2x - 6 = x + 1, x = 7.", tingkat: "dasar" },
  ],
  "Pythagoras": [
    { pertanyaan: "Segitiga siku-siku dengan sisi tegak 6 dan 8 cm. Sisi miringnya...", opsi: { A: "10 cm", B: "12 cm", C: "14 cm", D: "16 cm" }, jawaban: "A", pembahasan: "c = √(6²+8²) = √(36+64) = √100 = 10 cm.", tingkat: "dasar" },
    { pertanyaan: "Diagonal sebuah persegi dengan sisi 5 cm adalah...", opsi: { A: "5√2 cm", B: "5√3 cm", C: "10 cm", D: "25 cm" }, jawaban: "A", pembahasan: "Diagonal = √(5²+5²) = √50 = 5√2 cm.", tingkat: "sedang" },
  ],
  "Fungsi": [
    { pertanyaan: "Jika f(x) = 2x + 3, maka f(4) = ...", opsi: { A: "9", B: "10", C: "11", D: "12" }, jawaban: "C", pembahasan: "f(4) = 2(4) + 3 = 8 + 3 = 11.", tingkat: "dasar" },
    { pertanyaan: "Invers dari f(x) = 3x - 6 adalah...", opsi: { A: "f⁻¹(x) = (x+6)/3", B: "f⁻¹(x) = (x-6)/3", C: "f⁻¹(x) = 3x+6", D: "f⁻¹(x) = x/3" }, jawaban: "A", pembahasan: "y = 3x-6 → 3x = y+6 → x = (y+6)/3.", tingkat: "sedang" },
  ],
  "Trigonometri": [
    { pertanyaan: "Nilai sin 30° adalah...", opsi: { A: "1/2", B: "√2/2", C: "√3/2", D: "1" }, jawaban: "A", pembahasan: "sin 30° = 1/2 (sudut istimewa).", tingkat: "dasar" },
    { pertanyaan: "Pada segitiga, diketahui sudut A = 45°, a = 5√2. Nilai b jika sudut B = 90° adalah...", opsi: { A: "5", B: "10", C: "5√2", D: "10√2" }, jawaban: "B", pembahasan: "Menggunakan aturan sinus: b/sin90° = a/sinA → b/1 = 5√2/(√2/2) = 10.", tingkat: "sulit" },
  ],
  "Logaritma": [
    { pertanyaan: "Nilai dari ²log 8 adalah...", opsi: { A: "2", B: "3", C: "4", D: "8" }, jawaban: "B", pembahasan: "²log 8 = ²log 2³ = 3.", tingkat: "dasar" },
    { pertanyaan: "Nilai dari log 100 + log 10 = ...", opsi: { A: "2", B: "3", C: "10", D: "1000" }, jawaban: "B", pembahasan: "log 100 = 2, log 10 = 1, jadi 2 + 1 = 3.", tingkat: "dasar" },
  ],
  "Turunan": [
    { pertanyaan: "Turunan dari f(x) = 4x³ - 3x + 2 adalah...", opsi: { A: "12x² - 3", B: "12x² + 3", C: "4x² - 3", D: "12x - 3" }, jawaban: "A", pembahasan: "f'(x) = 12x² - 3 (turunkan pangkat).", tingkat: "sedang" },
    { pertanyaan: "Persamaan garis singgung kurva y = x² di titik (2, 4) adalah...", opsi: { A: "y = 4x - 4", B: "y = 2x + 4", C: "y = 4x + 4", D: "y = 2x - 4" }, jawaban: "A", pembahasan: "y' = 2x → m = 4. Garis: y-4 = 4(x-2) → y = 4x - 4.", tingkat: "sulit" },
  ],
  "GLB/GLBB": [
    { pertanyaan: "Mobil bergerak dari diam dengan percepatan 3 m/s². Kecepatan setelah 5 detik adalah...", opsi: { A: "10 m/s", B: "12 m/s", C: "15 m/s", D: "18 m/s" }, jawaban: "C", pembahasan: "v = v₀ + at = 0 + 3×5 = 15 m/s.", tingkat: "dasar" },
    { pertanyaan: "Bola dilempar ke atas dengan v₀ = 30 m/s, g = 10 m/s². Tinggi maksimum yang dicapai...", opsi: { A: "30 m", B: "45 m", C: "60 m", D: "90 m" }, jawaban: "B", pembahasan: "h_max = v₀²/(2g) = 900/20 = 45 m.", tingkat: "sedang" },
  ],
  "Newton": [
    { pertanyaan: "Benda bermassa 5 kg didorong dengan gaya 20 N. Percepatannya adalah...", opsi: { A: "2 m/s²", B: "4 m/s²", C: "5 m/s²", D: "10 m/s²" }, jawaban: "B", pembahasan: "F = ma → a = F/m = 20/5 = 4 m/s².", tingkat: "dasar" },
    { pertanyaan: "Benda 4 kg di atas meja, ditarik 24 N, koefisien gesek μk = 0,2, g=10. Percepatan benda...", opsi: { A: "2 m/s²", B: "4 m/s²", C: "6 m/s²", D: "8 m/s²" }, jawaban: "B", pembahasan: "f = μk×N = 0,2×40 = 8 N. F_net = 24-8 = 16 N. a = 16/4 = 4 m/s².", tingkat: "sulit" },
  ],
  "Penjumlahan": [
    { pertanyaan: "Berapakah 247 + 358?", opsi: { A: "595", B: "605", C: "585", D: "615" }, jawaban: "B", pembahasan: "247 + 358 = 605.", tingkat: "dasar" },
  ],
  "Pecahan": [
    { pertanyaan: "Hasil dari 3/4 + 1/3 adalah...", opsi: { A: "4/7", B: "13/12", C: "4/12", D: "7/12" }, jawaban: "B", pembahasan: "KPK 4 dan 3 = 12. 9/12 + 4/12 = 13/12.", tingkat: "sedang" },
    { pertanyaan: "Nilai dari 2/3 × 3/4 adalah...", opsi: { A: "1/2", B: "5/7", C: "6/12", D: "8/9" }, jawaban: "A", pembahasan: "2/3 × 3/4 = 6/12 = 1/2.", tingkat: "dasar" },
  ],
  "Statistika": [
    { pertanyaan: "Rata-rata dari data 4, 6, 8, 10, 12 adalah...", opsi: { A: "7", B: "8", C: "9", D: "10" }, jawaban: "B", pembahasan: "Rata-rata = (4+6+8+10+12)/5 = 40/5 = 8.", tingkat: "dasar" },
    { pertanyaan: "Median dari data 3, 5, 7, 8, 9, 11 adalah...", opsi: { A: "7", B: "7,5", C: "8", D: "8,5" }, jawaban: "B", pembahasan: "Data genap: median = (7+8)/2 = 7,5.", tingkat: "sedang" },
  ],
  "Mol": [
    { pertanyaan: "Jumlah mol dari 36 g air (Mr H₂O = 18) adalah...", opsi: { A: "1 mol", B: "2 mol", C: "3 mol", D: "4 mol" }, jawaban: "B", pembahasan: "n = m/Mr = 36/18 = 2 mol.", tingkat: "dasar" },
    { pertanyaan: "Massa dari 0,5 mol NaCl (Mr = 58,5) adalah...", opsi: { A: "29,25 g", B: "58,5 g", C: "117 g", D: "14,625 g" }, jawaban: "A", pembahasan: "m = n × Mr = 0,5 × 58,5 = 29,25 g.", tingkat: "dasar" },
  ],
  "Asam-Basa": [
    { pertanyaan: "pH larutan dengan [H⁺] = 10⁻³ M adalah...", opsi: { A: "1", B: "2", C: "3", D: "4" }, jawaban: "C", pembahasan: "pH = -log[H⁺] = -log(10⁻³) = 3.", tingkat: "dasar" },
    { pertanyaan: "Larutan dengan pH = 9 bersifat...", opsi: { A: "asam", B: "netral", C: "basa", D: "basa lemah saja" }, jawaban: "C", pembahasan: "pH > 7 = basa.", tingkat: "dasar" },
  ],
  "Makhluk Hidup": [
    { pertanyaan: "Ciri makhluk hidup yang membedakannya dari benda mati adalah...", opsi: { A: "Mengalami cuaca", B: "Bergerak karena angin", C: "Berkembang biak", D: "Mengalami erosi" }, jawaban: "C", pembahasan: "Berkembang biak adalah ciri khas makhluk hidup.", tingkat: "dasar" },
  ],
  "Gaya": [
    { pertanyaan: "Satuan gaya dalam SI adalah...", opsi: { A: "Kilogram (kg)", B: "Meter (m)", C: "Newton (N)", D: "Joule (J)" }, jawaban: "C", pembahasan: "Gaya diukur dalam Newton (N).", tingkat: "dasar" },
  ],
};

function generatePGQuestion(nomor: number, topic: string, kesulitan: string, mapel: string): TryoutQuestion {
  const topicQuestions = REAL_PG_QUESTIONS[topic];
  if (topicQuestions && topicQuestions.length > 0) {
    const q = topicQuestions[(nomor - 1) % topicQuestions.length];
    return {
      nomor,
      tipe: "PG",
      pertanyaan: q.pertanyaan,
      opsi: q.opsi,
      jawaban_benar: q.jawaban,
      pembahasan_ringkas: q.pembahasan,
      pembahasan_lengkap: [
        "Baca soal dan identifikasi yang diketahui",
        q.pembahasan,
        "Cek kembali jawaban",
      ],
      topik: topic,
      tingkat: q.tingkat,
    };
  }
  return {
    nomor,
    tipe: "PG",
    pertanyaan: `Soal ${nomor} — ${topic}: Manakah pernyataan di bawah ini yang BENAR tentang ${topic}?`,
    opsi: {
      A: `${topic} selalu memerlukan lebih dari satu langkah`,
      B: `${topic} hanya berlaku untuk kondisi tertentu`,
      C: `${topic} dapat diselesaikan dengan identifikasi besaran awal`,
      D: `${topic} tidak memerlukan rumus khusus`,
    },
    jawaban_benar: "C",
    pembahasan_ringkas: `Untuk ${topic}: selalu mulai dengan mengidentifikasi besaran yang diketahui dan ditanya.`,
    pembahasan_lengkap: [
      "Langkah 1: Baca soal dan identifikasi besaran",
      "Langkah 2: Tentukan rumus/metode yang tepat",
      "Langkah 3: Substitusi dan selesaikan",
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
