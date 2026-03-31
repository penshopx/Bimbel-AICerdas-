import { getStudent, getSessionsByStudent, getTryoutsByStudent } from "./store";
import { competencies } from "@/data/competencies";

export interface LearningAnalytics {
  student_id: string;
  period: string;
  engagement: {
    total_sessions: number;
    total_minutes: number;
    avg_session_duration: number;
    sessions_per_week: number;
    streak_days: number;
    last_active: string;
  };
  performance: {
    avg_score: number;
    score_trend: "improving" | "stable" | "declining";
    score_trend_delta: number;
    best_subject: string;
    weakest_subject: string;
    mastery_rate: number;
    total_competencies: number;
    mastered: number;
    learning: number;
    needs_work: number;
  };
  learning_velocity: {
    competencies_mastered_per_week: number;
    avg_time_to_master_days: number;
    retention_rate: number;
  };
  error_analysis: {
    top_errors: { pattern: string; count: number; subject: string }[];
    recurring_misconceptions: string[];
  };
  predictions: {
    estimated_completion_weeks: number;
    risk_level: "low" | "medium" | "high";
    risk_factors: string[];
  };
}

export function generateAnalytics(studentId: string, periodDays: number = 30): LearningAnalytics | null {
  const student = getStudent(studentId);
  if (!student) return null;

  const sessions = getSessionsByStudent(studentId);
  const tryouts = getTryoutsByStudent(studentId);

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - periodDays);
  const recentSessions = sessions.filter((s) => new Date(s.started_at) >= cutoff);

  const scores = recentSessions.filter((s) => s.score !== undefined).map((s) => s.score!);
  const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

  let scoreTrend: "improving" | "stable" | "declining" = "stable";
  let trendDelta = 0;
  if (scores.length >= 4) {
    const firstHalf = scores.slice(0, Math.floor(scores.length / 2));
    const secondHalf = scores.slice(Math.floor(scores.length / 2));
    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
    trendDelta = Math.round(secondAvg - firstAvg);
    scoreTrend = trendDelta > 5 ? "improving" : trendDelta < -5 ? "declining" : "stable";
  }

  const subjectScores: Record<string, number[]> = {};
  for (const s of recentSessions) {
    if (s.score !== undefined) {
      if (!subjectScores[s.mapel]) subjectScores[s.mapel] = [];
      subjectScores[s.mapel].push(s.score);
    }
  }

  let bestSubject = "N/A";
  let weakestSubject = "N/A";
  let bestAvg = 0;
  let worstAvg = 100;
  for (const [subj, sc] of Object.entries(subjectScores)) {
    const avg = sc.reduce((a, b) => a + b, 0) / sc.length;
    if (avg > bestAvg) { bestAvg = avg; bestSubject = subj; }
    if (avg < worstAvg) { worstAvg = avg; weakestSubject = subj; }
  }

  const totalComp = Object.keys(student.mastery_map).length;
  const mastered = Object.values(student.mastery_map).filter((s) => s >= 80).length;
  const learning = Object.values(student.mastery_map).filter((s) => s >= 40 && s < 80).length;
  const needsWork = Object.values(student.mastery_map).filter((s) => s < 40).length;

  const totalMinutes = recentSessions.reduce((s, sess) => s + sess.duration_min, 0);
  const sessionsPerWeek = periodDays > 0 ? Math.round((recentSessions.length / periodDays) * 7 * 10) / 10 : 0;

  const allErrors: string[] = [];
  for (const s of recentSessions) {
    allErrors.push(...s.error_patterns);
  }

  const errorCounts: Record<string, number> = {};
  for (const err of allErrors) {
    errorCounts[err] = (errorCounts[err] || 0) + 1;
  }

  const topErrors = Object.entries(errorCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([pattern, count]) => ({ pattern, count, subject: "General" }));

  const compsPerWeek = periodDays > 0 ? Math.round((mastered / (periodDays / 7)) * 10) / 10 : 0;
  const remaining = totalComp - mastered;
  const estimatedWeeks = compsPerWeek > 0 ? Math.ceil(remaining / compsPerWeek) : 99;

  const riskFactors: string[] = [];
  if (sessionsPerWeek < 2) riskFactors.push("Frekuensi belajar rendah (< 2x/minggu)");
  if (avgScore < 50) riskFactors.push("Rata-rata skor di bawah 50%");
  if (needsWork > totalComp * 0.5) riskFactors.push("Lebih dari 50% kompetensi perlu penguatan");
  if (scoreTrend === "declining") riskFactors.push("Tren skor menurun");

  const riskLevel = riskFactors.length >= 3 ? "high" : riskFactors.length >= 1 ? "medium" : "low";

  return {
    student_id: studentId,
    period: `${periodDays} hari terakhir`,
    engagement: {
      total_sessions: recentSessions.length,
      total_minutes: totalMinutes,
      avg_session_duration: recentSessions.length > 0 ? Math.round(totalMinutes / recentSessions.length) : 0,
      sessions_per_week: sessionsPerWeek,
      streak_days: calculateStreak(sessions),
      last_active: recentSessions.length > 0 ? recentSessions[recentSessions.length - 1].started_at : "N/A",
    },
    performance: {
      avg_score: avgScore,
      score_trend: scoreTrend,
      score_trend_delta: trendDelta,
      best_subject: bestSubject,
      weakest_subject: weakestSubject,
      mastery_rate: totalComp > 0 ? Math.round((mastered / totalComp) * 100) : 0,
      total_competencies: totalComp,
      mastered,
      learning,
      needs_work: needsWork,
    },
    learning_velocity: {
      competencies_mastered_per_week: compsPerWeek,
      avg_time_to_master_days: compsPerWeek > 0 ? Math.round(7 / compsPerWeek) : 0,
      retention_rate: Math.max(0, 100 - topErrors.reduce((s, e) => s + e.count, 0) * 5),
    },
    error_analysis: {
      top_errors: topErrors,
      recurring_misconceptions: Object.keys(student.misconception_tags || {}),
    },
    predictions: {
      estimated_completion_weeks: estimatedWeeks,
      risk_level: riskLevel,
      risk_factors: riskFactors,
    },
  };
}

function calculateStreak(sessions: { started_at: string }[]): number {
  if (sessions.length === 0) return 0;

  const days = new Set<string>();
  for (const s of sessions) {
    days.add(new Date(s.started_at).toDateString());
  }

  const sortedDays = Array.from(days).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  let streak = 1;

  for (let i = 1; i < sortedDays.length; i++) {
    const current = new Date(sortedDays[i - 1]);
    const prev = new Date(sortedDays[i]);
    const diff = (current.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
    if (diff <= 1.5) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}
