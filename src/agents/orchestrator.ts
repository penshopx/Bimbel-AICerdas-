import {
  StudentProfile,
  LearningRequest,
  LearningPlan,
  SessionStep,
  AgentCall,
} from "@/types";
import {
  getCompetenciesBySubjectAndGrade,
  getPrerequisiteChain,
} from "@/data/competencies";

const SUBJECT_MAP: Record<string, string> = {
  Matematika: "MATH-AGENT",
  Fisika: "PHYS-AGENT",
  Kimia: "CHEM-AGENT",
  Biologi: "BIO-AGENT",
  IPA: "SCIENCE-AGENT",
};

const TUTOR_MAP: Record<string, string> = {
  SD: "SD-TUTOR",
  SMP: "SMP-TUTOR",
  SMA: "SMA-TUTOR",
};

export function orionEduCreatePlan(
  profile: StudentProfile,
  request: LearningRequest
): LearningPlan {
  const gradeBand = profile.grade_level;
  const subjectAgent = SUBJECT_MAP[request.subject] || "MATH-AGENT";
  const tutorAgent = TUTOR_MAP[gradeBand] || "SMP-TUTOR";

  const relevantComps = getCompetenciesBySubjectAndGrade(
    request.subject,
    gradeBand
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

  const sessionOutline: SessionStep[] = [];
  let currentTime = 0;
  const totalTime = request.time_budget_minutes;

  if (request.mode === "ExamSprint" || request.mode === "DailyTutor") {
    sessionOutline.push({
      order: 1,
      name: "Diagnostik Singkat",
      duration_minutes: Math.min(5, Math.floor(totalTime * 0.15)),
      description: "Cek pemahaman awal dengan 3-5 soal adaptif",
    });
    currentTime += sessionOutline[0].duration_minutes;
  }

  sessionOutline.push({
    order: sessionOutline.length + 1,
    name: "Penjelasan Konsep",
    duration_minutes: Math.min(10, Math.floor(totalTime * 0.3)),
    description: `Materi inti ${request.topic} sesuai level ${gradeBand}`,
  });
  currentTime += sessionOutline[sessionOutline.length - 1].duration_minutes;

  sessionOutline.push({
    order: sessionOutline.length + 1,
    name: "Contoh Soal",
    duration_minutes: Math.min(8, Math.floor(totalTime * 0.25)),
    description: "Pembahasan langkah contoh soal",
  });
  currentTime += sessionOutline[sessionOutline.length - 1].duration_minutes;

  sessionOutline.push({
    order: sessionOutline.length + 1,
    name: "Latihan Bertingkat",
    duration_minutes: Math.max(5, totalTime - currentTime - 3),
    description: "Soal latihan level dasar-menengah-aplikasi",
  });
  currentTime += sessionOutline[sessionOutline.length - 1].duration_minutes;

  sessionOutline.push({
    order: sessionOutline.length + 1,
    name: "Cek Pemahaman",
    duration_minutes: Math.max(2, totalTime - currentTime),
    description: "Quick check 3 soal cepat",
  });

  const agentsToCall: AgentCall[] = [
    { agent_name: "CURRICULUM-GRAPH", reason: "Memetakan prasyarat dan urutan kompetensi", order: 1 },
    { agent_name: subjectAgent, reason: `Membuat concept kernel untuk ${request.subject}`, order: 2 },
    { agent_name: tutorAgent, reason: `Penjelasan sesuai level ${gradeBand}`, order: 3 },
    { agent_name: "ITEMSMITH", reason: "Membuat paket soal bertingkat", order: 4 },
    { agent_name: "FACT-CHECKER", reason: "Audit kebenaran akademik", order: 5 },
    { agent_name: "SAFEGUARD-KIDS", reason: "Audit keamanan konten", order: 6 },
  ];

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

  const goalStatement = buildGoalStatement(request, gradeBand);

  return {
    goal_statement: goalStatement,
    assumptions: [
      `Siswa jenjang ${gradeBand}`,
      `Kurikulum ${profile.curriculum}`,
      `Mode: ${request.mode}`,
    ],
    target_competencies: uniqueComps,
    session_outline: sessionOutline,
    agents_to_call: agentsToCall,
    integrity_policy: integrityPolicy as "hint_only" | "step_required" | "answer_allowed",
  };
}

function buildGoalStatement(request: LearningRequest, grade: string): string {
  const modeDesc: Record<string, string> = {
    DailyTutor: "mempelajari",
    ExamSprint: "mempersiapkan diri menghadapi ujian tentang",
    HomeworkCoach: "mengerjakan PR tentang",
    Remedial: "memperbaiki pemahaman tentang",
  };
  return `Siswa ${grade} mampu ${modeDesc[request.mode] || "mempelajari"} ${request.topic} dengan baik.`;
}
