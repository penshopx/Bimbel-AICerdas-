import {
  StudentProfile,
  LearningRequest,
  LearningPlan,
  SessionStep,
  AgentCall,
  Jenjang,
  JENJANG_CONFIG,
} from "@/types";
import {
  getCompetenciesBySubjectAndGrade,
  getPrerequisiteChain,
} from "@/data/competencies";
import { generateModulAjarTemplate } from "@/data/module-templates";

const SUBJECT_MAP: Record<string, string> = {
  Matematika: "MATH-AGENT",
  Fisika: "PHYS-AGENT",
  Kimia: "CHEM-AGENT",
  Biologi: "BIO-AGENT",
  IPA: "SCIENCE-AGENT",
  Literasi: "LITERASI-AGENT",
  Numerasi: "NUMERASI-AGENT",
  "Bahasa Indonesia": "BAHASA-AGENT",
  "Bahasa Inggris": "ENGLISH-AGENT",
  IPS: "IPS-AGENT",
  TIK: "TIK-AGENT",
  Motorik: "MOTORIK-AGENT",
  "Sosial-Emosional": "SOSIAL-AGENT",
  Produktif: "PRODUKTIF-AGENT",
};

const TUTOR_MAP: Record<string, string> = {
  TK: "TK-TUTOR",
  SD: "SD-TUTOR",
  SMP: "SMP-TUTOR",
  SMA: "SMA-TUTOR",
  SMK: "SMK-TUTOR",
};

export function orionEduCreatePlan(
  profile: StudentProfile,
  request: LearningRequest
): LearningPlan {
  const jenjang = profile.jenjang;
  const jenjangConfig = JENJANG_CONFIG[jenjang];
  const subjectAgent = SUBJECT_MAP[request.subject] || "MATH-AGENT";
  const tutorAgent = TUTOR_MAP[jenjang] || "SMP-TUTOR";

  // Try to get competencies for this subject+grade
  const relevantComps = getCompetenciesBySubjectAndGrade(
    request.subject,
    jenjang
  );

  const topicLower = request.topic.toLowerCase();
  const matchedComps = relevantComps.filter(
    (c) =>
      c.title.toLowerCase().includes(topicLower) ||
      c.tags.some((t) => topicLower.includes(t)) ||
      c.description.toLowerCase().includes(topicLower)
  );

  const targetCompetencies =
    matchedComps.length > 0
      ? matchedComps.map((c) => c.competency_id)
      : relevantComps.slice(0, 3).map((c) => c.competency_id);

  if (targetCompetencies.length > 0) {
    const allPrereqs = getPrerequisiteChain(targetCompetencies[0]);
    const missingPrereqs = allPrereqs.filter(
      (id) => !(profile.mastery_map[id] && profile.mastery_map[id] >= 60)
    );
    if (missingPrereqs.length > 0) {
      targetCompetencies.unshift(...missingPrereqs.slice(0, 2));
    }
  }

  const uniqueComps = [...new Set(targetCompetencies)];

  const integrityPolicy =
    request.mode === "HomeworkCoach" ? "hint_only" : "answer_allowed";

  // Generate session outline based on jenjang pedagogy
  const totalTime = request.time_budget_minutes || jenjangConfig.session_duration;
  const sessionOutline = generateSessionOutline(
    jenjang,
    request.mode,
    request.topic,
    totalTime
  );

  // Generate agents to call
  const agentsToCall: AgentCall[] = [
    { agent_name: "CURRICULUM-GRAPH", reason: "Memetakan prasyarat dan urutan kompetensi", order: 1 },
    { agent_name: subjectAgent, reason: `Membuat concept kernel untuk ${request.subject}`, order: 2 },
    { agent_name: tutorAgent, reason: `Penjelasan sesuai level ${jenjang} (${jenjangConfig.pedagogy_style})`, order: 3 },
    { agent_name: "ITEMSMITH", reason: "Membuat paket soal bertingkat", order: 4 },
    { agent_name: "FACT-CHECKER", reason: "Audit kebenaran akademik", order: 5 },
    { agent_name: "SAFEGUARD-KIDS", reason: "Audit keamanan konten", order: 6 },
  ];

  // TK needs extra safeguard attention
  if (jenjang === "TK") {
    agentsToCall.push({
      agent_name: "SAFEGUARD-KIDS",
      reason: "Verifikasi tambahan untuk konten anak usia dini",
      order: 7,
    });
  }

  if (request.mode === "HomeworkCoach") {
    agentsToCall.splice(2, 0, {
      agent_name: "HONOR-CODE",
      reason: "Mengatur hint policy untuk PR",
      order: 3,
    });
    agentsToCall.forEach((a, i) => {
      if (i >= 3) a.order = i + 1;
    });
  }

  const goalStatement = buildGoalStatement(request, jenjang);

  // Generate modul ajar template
  const modulAjar = generateModulAjarTemplate(
    jenjang,
    request.topic,
    request.subject,
    totalTime
  );

  return {
    goal_statement: goalStatement,
    assumptions: [
      `Siswa jenjang ${jenjang} (${jenjangConfig.label})`,
      `Kurikulum ${profile.curriculum}`,
      `Mode: ${request.mode}`,
      `Gaya pedagogi: ${jenjangConfig.pedagogy_style}`,
      `Durasi sesi: ${totalTime} menit`,
    ],
    target_competencies: uniqueComps,
    session_outline: sessionOutline,
    agents_to_call: agentsToCall,
    integrity_policy: integrityPolicy as "hint_only" | "step_required" | "answer_allowed",
    modul_ajar: modulAjar,
  };
}

function generateSessionOutline(
  jenjang: Jenjang,
  mode: LearningRequest["mode"],
  topic: string,
  totalTime: number
): SessionStep[] {
  const config = JENJANG_CONFIG[jenjang];
  const steps: SessionStep[] = [];
  let order = 1;
  let remaining = totalTime;

  // Diagnostic (for non-TK, non-remedial modes)
  if (jenjang !== "TK" && (mode === "ExamSprint" || mode === "DailyTutor")) {
    const diagTime = Math.min(
      jenjang === "SD" ? 4 : 5,
      Math.floor(totalTime * 0.15)
    );
    steps.push({
      order: order++,
      name: "Pembuka & Diagnostik Singkat",
      duration_minutes: diagTime,
      description: `Apersepsi + cek pemahaman awal (3-5 soal adaptif)`,
      fase: "pembuka",
    });
    remaining -= diagTime;
  } else {
    const openTime = Math.round(totalTime * (config.session_duration <= 15 ? 0.2 : 0.1));
    steps.push({
      order: order++,
      name: "Pembuka",
      duration_minutes: Math.max(2, openTime),
      description: jenjang === "TK"
        ? "Lagu/puisi pembuka + pengenalan topik melalui cerita/gambar"
        : "Apersepsi + tujuan pembelajaran + pemantik",
      fase: "pembuka",
    });
    remaining -= steps[0].duration_minutes;
  }

  // Core activities based on jenjang
  const intiTime = Math.round(remaining * 0.7);
  const perActivity = Math.max(3, Math.floor(intiTime / 3));

  steps.push({
    order: order++,
    name: jenjang === "TK" ? "Eksplorasi Bermain" : "Penjelasan Konsep",
    duration_minutes: perActivity,
    description: jenjang === "TK"
      ? `Aktivitas ${topic} melalui permainan dan benda konkret`
      : jenjang === "SD"
        ? `Materi ${topic} dengan contoh konkret dan visual`
        : `Materi inti ${topic} sesuai level ${jenjang}`,
    fase: "inti-eksplorasi",
  });

  steps.push({
    order: order++,
    name: jenjang === "TK" ? "Aktivitas Praktik" : jenjang === "SMK" ? "Praktik/Proyek" : "Latihan Bertingkat",
    duration_minutes: perActivity,
    description: jenjang === "TK"
      ? `Aktivitas motorik terkait ${topic} (menggunting, mewarnai, dll)`
      : jenjang === "SMK"
        ? `Praktik sesuai SOP terkait ${topic}`
        : `Soal latihan level ${jenjang === "SD" ? "mudah-menerapkan" : "dasar-menengah-aplikasi"}`,
    fase: jenjang === "TK" || jenjang === "SMK" ? "inti-praktik" : "inti-latihan",
  });

  if (jenjang !== "TK") {
    steps.push({
      order: order++,
      name: "Diskusi & Klarifikasi",
      duration_minutes: perActivity,
      description: "Pembahasan hasil latihan, klarifikasi miskonsepsi",
      fase: "inti-diskusi",
    });
  }

  // Closing
  const closingTime = remaining - steps.reduce((sum, s) => sum + s.duration_minutes, 0);
  steps.push({
    order: order++,
    name: "Penutup",
    duration_minutes: Math.max(2, closingTime),
    description: jenjang === "TK"
      ? "Lagu penutup + pujian + rencana pertemuan berikutnya"
      : "Refleksi + rangkuman + tugas lanjutan",
    fase: "penutup",
  });

  return steps;
}

function buildGoalStatement(request: LearningRequest, jenjang: string): string {
  const modeDesc: Record<string, string> = {
    DailyTutor: "mempelajari",
    ExamSprint: "mempersiapkan diri menghadapi ujian tentang",
    HomeworkCoach: "mengerjakan PR tentang",
    Remedial: "memperbaiki pemahaman tentang",
  };
  return `Siswa ${jenjang} mampu ${modeDesc[request.mode] || "mempelajari"} ${request.topic} dengan baik.`;
}
