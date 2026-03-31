import { NextRequest, NextResponse } from "next/server";
import { createSession, getSession, endSession, getSessionsByStudent, getRecentSessions } from "@/lib/store";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "start" | "end" | "log-message" | "get" | "history" | "recent" | "stats" };

    if (action === "start") {
      const { student_id, jenjang, mapel, topic, mode } = body;
      const session = createSession({
        student_id,
        jenjang,
        mapel,
        topic,
        mode,
        duration_min: 0,
        questions_total: 0,
        questions_correct: 0,
        error_patterns: [],
        agent_messages: [],
      });
      return NextResponse.json({ session });
    }

    if (action === "end") {
      const { session_id, score, questions_total, questions_correct, error_patterns } = body;
      const session = endSession(session_id, score);
      if (!session) return NextResponse.json({ error: "Session not found" }, { status: 404 });
      if (questions_total !== undefined) session.questions_total = questions_total;
      if (questions_correct !== undefined) session.questions_correct = questions_correct;
      if (error_patterns) session.error_patterns = error_patterns;
      return NextResponse.json({ session });
    }

    if (action === "log-message") {
      const { session_id, agent, content } = body;
      const session = getSession(session_id);
      if (!session) return NextResponse.json({ error: "Session not found" }, { status: 404 });
      session.agent_messages.push({ agent, content, timestamp: new Date().toISOString() });
      return NextResponse.json({ logged: true, total_messages: session.agent_messages.length });
    }

    if (action === "get") {
      const { session_id } = body;
      const session = getSession(session_id);
      if (!session) return NextResponse.json({ error: "Session not found" }, { status: 404 });
      return NextResponse.json({ session });
    }

    if (action === "history") {
      const { student_id, limit } = body;
      const history = getSessionsByStudent(student_id);
      return NextResponse.json({
        sessions: history.slice(0, limit || 50),
        total: history.length,
      });
    }

    if (action === "recent") {
      const { limit } = body;
      const recent = getRecentSessions(limit || 20);
      return NextResponse.json({ sessions: recent });
    }

    if (action === "stats") {
      const { student_id } = body;
      const allSessions = student_id ? getSessionsByStudent(student_id) : getRecentSessions(1000);
      const completed = allSessions.filter((s) => s.status === "completed");
      const scores = completed.filter((s) => s.score !== undefined).map((s) => s.score!);
      const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const totalMinutes = completed.reduce((sum, s) => sum + s.duration_min, 0);

      const bySubject: Record<string, { count: number; avgScore: number }> = {};
      for (const s of completed) {
        if (!bySubject[s.mapel]) bySubject[s.mapel] = { count: 0, avgScore: 0 };
        bySubject[s.mapel].count++;
        if (s.score !== undefined) {
          bySubject[s.mapel].avgScore = Math.round(
            (bySubject[s.mapel].avgScore * (bySubject[s.mapel].count - 1) + s.score) / bySubject[s.mapel].count
          );
        }
      }

      return NextResponse.json({
        stats: {
          total_sessions: allSessions.length,
          completed: completed.length,
          avg_score: avgScore,
          total_minutes: totalMinutes,
          by_subject: bySubject,
        },
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Sessions API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
