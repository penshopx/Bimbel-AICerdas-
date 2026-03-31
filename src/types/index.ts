export type GradeLevel = "SD" | "SMP" | "SMA";
export type GradeClass = string; // e.g., "SD-4", "SMP-8", "SMA-10"

export type Subject =
  | "Matematika"
  | "Fisika"
  | "Kimia"
  | "Biologi"
  | "IPA";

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

export interface StudentProfile {
  student_id: string;
  nama_panggilan?: string;
  grade_level: GradeLevel;
  grade_class: GradeClass;
  curriculum: string;
  preferences: {
    bahasa: string;
    gaya: string;
    durasi_sesi_default: number;
  };
  constraints: {
    max_session_minutes: number;
  };
  mastery_map: Record<string, number>; // competency_id -> mastery_score 0-100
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
  subject: Subject;
  grade_band: GradeLevel;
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
}

export interface SessionStep {
  order: number;
  name: string;
  duration_minutes: number;
  description: string;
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
