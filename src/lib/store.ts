// ============================================================
// SHARED DATA STORE (in-memory, ready for DB migration)
// ============================================================

export interface Student {
  student_id: string;
  nama: string;
  jenjang: "TK" | "SD" | "SMP" | "SMA" | "SMK";
  kelas: string;
  jurusan?: string;
  kurikulum: string;
  preferences: {
    gaya: "step-by-step" | "ringkas" | "banyak-contoh";
    bahasa: string;
    durasi_sesi_menit: number;
  };
  mastery_map: Record<string, number>;
  misconception_tags: Record<string, { count: number; last_seen: string }>;
  review_schedule: Record<string, { next_review: string; interval_days: number; ease_factor: number }>;
  created_at: string;
  updated_at: string;
  status: "active" | "inactive";
}

export interface LearningSession {
  session_id: string;
  student_id: string;
  jenjang: string;
  mapel: string;
  topic: string;
  mode: string;
  started_at: string;
  ended_at?: string;
  duration_min: number;
  score?: number;
  questions_total: number;
  questions_correct: number;
  error_patterns: string[];
  agent_messages: { agent: string; content: string; timestamp: string }[];
  status: "active" | "completed" | "aborted";
}

export interface TryoutResult {
  tryout_id: string;
  student_id: string;
  mapel: string;
  jenjang: string;
  kelas: number;
  config: { total: number; pg: number; uraian: number; kesulitan: string };
  answers: Record<number, string>;
  scores: { pg: number; uraian: number; total: number };
  topic_analysis: Record<string, { correct: number; total: number }>;
  completed_at: string;
}

export interface ParentReport {
  report_id: string;
  student_id: string;
  periode: string;
  ringkasan: string[];
  kompetensi_tuntas: { id: string; nama: string; skor: number }[];
  kompetensi_lemah: { id: string; nama: string; skor: number; rekomendasi: string }[];
  rekomendasi_4_minggu: string[];
  created_at: string;
}

// In-memory stores
const students: Map<string, Student> = new Map();
const sessions: Map<string, LearningSession> = new Map();
const tryouts: Map<string, TryoutResult> = new Map();
const reports: Map<string, ParentReport> = new Map();

// ============================================================
// STUDENT STORE
// ============================================================

export function createStudent(data: Omit<Student, "student_id" | "created_at" | "updated_at" | "status">): Student {
  const id = `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const student: Student = {
    ...data,
    student_id: id,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
  };
  students.set(id, student);
  return student;
}

export function getStudent(id: string): Student | undefined {
  return students.get(id);
}

export function updateStudent(id: string, data: Partial<Student>): Student | undefined {
  const existing = students.get(id);
  if (!existing) return undefined;
  const updated = { ...existing, ...data, updated_at: new Date().toISOString() };
  students.set(id, updated);
  return updated;
}

export function getAllStudents(): Student[] {
  return Array.from(students.values());
}

export function getStudentsByJenjang(jenjang: string): Student[] {
  return Array.from(students.values()).filter((s) => s.jenjang === jenjang);
}

// ============================================================
// SESSION STORE
// ============================================================

export function createSession(data: Omit<LearningSession, "session_id" | "started_at" | "status">): LearningSession {
  const id = `sess-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const session: LearningSession = {
    ...data,
    session_id: id,
    started_at: new Date().toISOString(),
    status: "active",
  };
  sessions.set(id, session);
  return session;
}

export function getSession(id: string): LearningSession | undefined {
  return sessions.get(id);
}

export function endSession(id: string, score?: number): LearningSession | undefined {
  const session = sessions.get(id);
  if (!session) return undefined;
  session.ended_at = new Date().toISOString();
  session.duration_min = Math.round((new Date().getTime() - new Date(session.started_at).getTime()) / 60000);
  session.score = score;
  session.status = "completed";
  sessions.set(id, session);
  return session;
}

export function getSessionsByStudent(studentId: string): LearningSession[] {
  return Array.from(sessions.values()).filter((s) => s.student_id === studentId);
}

export function getRecentSessions(limit: number = 20): LearningSession[] {
  return Array.from(sessions.values())
    .sort((a, b) => new Date(b.started_at).getTime() - new Date(a.started_at).getTime())
    .slice(0, limit);
}

// ============================================================
// TRYOUT STORE
// ============================================================

export function saveTryout(data: Omit<TryoutResult, "tryout_id" | "completed_at">): TryoutResult {
  const id = `try-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const result: TryoutResult = {
    ...data,
    tryout_id: id,
    completed_at: new Date().toISOString(),
  };
  tryouts.set(id, result);
  return result;
}

export function getTryout(id: string): TryoutResult | undefined {
  return tryouts.get(id);
}

export function getTryoutsByStudent(studentId: string): TryoutResult[] {
  return Array.from(tryouts.values()).filter((t) => t.student_id === studentId);
}

// ============================================================
// REPORT STORE
// ============================================================

export function createReport(data: Omit<ParentReport, "report_id" | "created_at">): ParentReport {
  const id = `rpt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const report: ParentReport = {
    ...data,
    report_id: id,
    created_at: new Date().toISOString(),
  };
  reports.set(id, report);
  return report;
}

export function getReport(id: string): ParentReport | undefined {
  return reports.get(id);
}

export function getReportsByStudent(studentId: string): ParentReport[] {
  return Array.from(reports.values()).filter((r) => r.student_id === studentId);
}

// ============================================================
// MASTERY ENGINE
// ============================================================

export function updateMastery(
  studentId: string,
  competencyId: string,
  score: number,
  correct: boolean
): { newScore: number; state: string; nextReview: string } | undefined {
  const student = students.get(studentId);
  if (!student) return undefined;

  const currentScore = student.mastery_map[competencyId] || 0;
  let newScore: number;

  if (correct) {
    newScore = Math.min(100, Math.round(currentScore * 0.7 + score * 0.3));
  } else {
    newScore = Math.max(0, Math.round(currentScore * 0.8 + score * 0.2));
  }

  student.mastery_map[competencyId] = newScore;

  let state: string;
  if (newScore >= 80) state = "mastered";
  else if (newScore >= 60) state = "stable";
  else if (newScore >= 40) state = "learning";
  else state = "needs_work";

  const intervalDays = newScore < 40 ? 1 : newScore < 60 ? 3 : newScore < 80 ? 7 : 14;
  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + intervalDays);

  if (!student.review_schedule) student.review_schedule = {};
  student.review_schedule[competencyId] = {
    next_review: nextReview.toISOString(),
    interval_days: intervalDays,
    ease_factor: 2.5,
  };

  student.updated_at = new Date().toISOString();
  students.set(studentId, student);

  return { newScore, state, nextReview: nextReview.toISOString() };
}

export function getWeakCompetencies(studentId: string, limit: number = 5): { id: string; score: number }[] {
  const student = students.get(studentId);
  if (!student) return [];

  return Object.entries(student.mastery_map)
    .sort(([, a], [, b]) => a - b)
    .slice(0, limit)
    .map(([id, score]) => ({ id, score }));
}

export function getDueReviews(studentId: string): { id: string; title: string; score: number }[] {
  const student = students.get(studentId);
  if (!student) return [];

  const now = new Date();
  const due: { id: string; title: string; score: number }[] = [];

  for (const [id, schedule] of Object.entries(student.review_schedule || {})) {
    if (new Date(schedule.next_review) <= now) {
      due.push({
        id,
        title: id,
        score: student.mastery_map[id] || 0,
      });
    }
  }

  return due.sort((a, b) => a.score - b.score);
}
