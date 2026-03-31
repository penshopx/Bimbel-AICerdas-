import { NextRequest, NextResponse } from "next/server";

interface SessionLog {
  session_id: string;
  student_id: string;
  jenjang: string;
  mapel: string;
  topic: string;
  mode: string;
  score?: number;
  duration_min: number;
  completed_at: string;
  status: "completed" | "aborted" | "error";
}

interface MonitoringEntry {
  minggu_ke: number;
  tanggal: string;
  total_sessions: number;
  avg_score: number;
  peserta_aktif: number;
  peserta_perlu_dukungan: string[];
}

const sessionLogs: SessionLog[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "log" | "weekly" | "bulanan" | "stats" };

    if (action === "log") {
      const { student_id, jenjang, mapel, topic, mode, score, duration_min } = body as {
        student_id: string;
        jenjang: string;
        mapel: string;
        topic: string;
        mode: string;
        score?: number;
        duration_min: number;
      };

      const log: SessionLog = {
        session_id: `sess-${Date.now()}`,
        student_id,
        jenjang,
        mapel,
        topic,
        mode,
        score,
        duration_min,
        completed_at: new Date().toISOString(),
        status: "completed",
      };

      sessionLogs.push(log);
      return NextResponse.json({ log, total_sessions: sessionLogs.length });
    }

    if (action === "weekly") {
      const { week_number } = body as { week_number?: number };
      const now = new Date();
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - (week_number || 0) * 7);

      const weekLogs = sessionLogs.filter((l) => {
        const logDate = new Date(l.completed_at);
        return logDate >= weekStart;
      });

      const scores = weekLogs.filter((l) => l.score !== undefined).map((l) => l.score!);
      const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const uniqueStudents = new Set(weekLogs.map((l) => l.student_id));

      const entry: MonitoringEntry = {
        minggu_ke: week_number || 1,
        tanggal: `${weekStart.toLocaleDateString("id-ID")} - ${now.toLocaleDateString("id-ID")}`,
        total_sessions: weekLogs.length,
        avg_score: avgScore,
        peserta_aktif: uniqueStudents.size,
        peserta_perlu_dukungan: weekLogs
          .filter((l) => (l.score || 0) < 50)
          .map((l) => l.student_id)
          .filter((v, i, a) => a.indexOf(v) === i),
      };

      return NextResponse.json({ monitoring: entry, logs: weekLogs });
    }

    if (action === "stats") {
      const totalSessions = sessionLogs.length;
      const scores = sessionLogs.filter((l) => l.score !== undefined).map((l) => l.score!);
      const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const uniqueStudents = new Set(sessionLogs.map((l) => l.student_id));

      const subjectStats: Record<string, { count: number; avgScore: number }> = {};
      for (const log of sessionLogs) {
        if (!subjectStats[log.mapel]) subjectStats[log.mapel] = { count: 0, avgScore: 0 };
        subjectStats[log.mapel].count++;
        if (log.score !== undefined) {
          subjectStats[log.mapel].avgScore = Math.round(
            (subjectStats[log.mapel].avgScore * (subjectStats[log.mapel].count - 1) + log.score) / subjectStats[log.mapel].count
          );
        }
      }

      return NextResponse.json({
        stats: {
          total_sessions: totalSessions,
          avg_score: avgScore,
          unique_students: uniqueStudents.size,
          by_subject: subjectStats,
        },
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Monitoring API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
