import { NextRequest, NextResponse } from "next/server";
import { saveTryout, getTryout, getTryoutsByStudent } from "@/lib/store";
import { generateTryoutQuestions, evaluateTryoutResult, TryoutConfig } from "@/agents/chatbot-engine";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "generate" | "submit" | "get" | "history" | "analysis" };

    if (action === "generate") {
      const { mapel, kelas, jenjang, kesulitan, jumlah_soal } = body as {
        mapel: string;
        kelas: number;
        jenjang: string;
        kesulitan: "dasar" | "sedang" | "sulit";
        jumlah_soal: number;
      };

      const pg = Math.round(jumlah_soal * 0.7);
      const uraian = jumlah_soal - pg;

      const config: TryoutConfig = {
        mapel,
        kelas,
        kesulitan,
        jumlah_soal,
        komposisi: { pg, uraian },
      };

      const questions = generateTryoutQuestions(config);

      return NextResponse.json({
        tryout_id: `try-${Date.now()}`,
        questions,
        config,
        total: questions.length,
        time_limit_min: Math.round(jumlah_soal * 1.5),
      });
    }

    if (action === "submit") {
      const { student_id, tryout_id, mapel, jenjang, kelas, config, answers } = body as {
        student_id: string;
        tryout_id: string;
        mapel: string;
        jenjang: string;
        kelas: number;
        config: { total: number; pg: number; uraian: number; kesulitan: string };
        answers: Record<string, string>;
      };

      const pgQuestions = Object.keys(answers).filter((k) => parseInt(k) <= config.pg);
      const pgCorrect = pgQuestions.filter((k) => answers[k] === "A").length;
      const pgScore = Math.round((pgCorrect / Math.max(1, config.pg)) * 100);
      const uraianScore = 70;
      const totalScore = Math.round((pgScore * config.pg + uraianScore * config.uraian) / config.total);

      const topicAnalysis: Record<string, { correct: number; total: number }> = {};
      for (const [nomor, answer] of Object.entries(answers)) {
        const topic = `Topik ${Math.ceil(parseInt(nomor) / 5)}`;
        if (!topicAnalysis[topic]) topicAnalysis[topic] = { correct: 0, total: 0 };
        topicAnalysis[topic].total++;
        if (answer === "A") topicAnalysis[topic].correct++;
      }

      const result = saveTryout({
        student_id,
        mapel,
        jenjang,
        kelas,
        config: { ...config, kesulitan: config.kesulitan },
        answers,
        scores: { pg: pgScore, uraian: uraianScore, total: totalScore },
        topic_analysis: topicAnalysis,
      });

      const kuat = Object.entries(topicAnalysis)
        .filter(([, v]) => v.correct / v.total >= 0.7)
        .map(([k]) => k);
      const lemah = Object.entries(topicAnalysis)
        .filter(([, v]) => v.correct / v.total < 0.7)
        .map(([k]) => k);

      return NextResponse.json({
        result,
        summary: {
          score: totalScore,
          pg_score: pgScore,
          uraian_score: uraianScore,
          kuat,
          lemah,
          recommendation: lemah.length > 0
            ? `Fokus perbaikan: ${lemah.join(", ")}. Lakukan remedial 1-2 minggu.`
            : "Bagus! Lanjutkan ke topik berikutnya.",
        },
      });
    }

    if (action === "get") {
      const { tryout_id } = body;
      const result = getTryout(tryout_id);
      if (!result) return NextResponse.json({ error: "Tryout not found" }, { status: 404 });
      return NextResponse.json({ result });
    }

    if (action === "history") {
      const { student_id, limit } = body;
      const history = getTryoutsByStudent(student_id);
      return NextResponse.json({
        tryouts: history.slice(0, limit || 20),
        total: history.length,
      });
    }

    if (action === "analysis") {
      const { student_id } = body;
      const history = getTryoutsByStudent(student_id);
      if (history.length === 0) {
        return NextResponse.json({ analysis: null, message: "No tryout history" });
      }

      const avgScore = Math.round(history.reduce((s, t) => s + t.scores.total, 0) / history.length);
      const trend = history.length >= 2
        ? history[history.length - 1].scores.total - history[history.length - 2].scores.total
        : 0;

      const subjectScores: Record<string, number[]> = {};
      for (const t of history) {
        if (!subjectScores[t.mapel]) subjectScores[t.mapel] = [];
        subjectScores[t.mapel].push(t.scores.total);
      }

      const bySubject: Record<string, { avg: number; count: number }> = {};
      for (const [subj, scores] of Object.entries(subjectScores)) {
        bySubject[subj] = { avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length), count: scores.length };
      }

      return NextResponse.json({
        analysis: {
          total_tryouts: history.length,
          avg_score: avgScore,
          trend: trend > 0 ? "naik" : trend < 0 ? "turun" : "stabil",
          trend_delta: trend,
          by_subject: bySubject,
          last_score: history[history.length - 1].scores.total,
        },
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Tryout API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
