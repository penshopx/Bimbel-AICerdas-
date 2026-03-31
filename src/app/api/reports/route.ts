import { NextRequest, NextResponse } from "next/server";
import { getStudent, getSessionsByStudent, getTryoutsByStudent, createReport, getReportsByStudent, getWeakCompetencies } from "@/lib/store";
import { competencies } from "@/data/competencies";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "generate" | "get" | "list" | "weekly-summary" };

    if (action === "generate") {
      const { student_id, periode } = body;
      const student = getStudent(student_id);
      if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });

      const sessions = getSessionsByStudent(student_id);
      const tryouts = getTryoutsByStudent(student_id);
      const weak = getWeakCompetencies(student_id, 10);

      const tuntas = Object.entries(student.mastery_map)
        .filter(([, score]) => score >= 65)
        .map(([id, score]) => {
          const comp = competencies.find((c) => c.competency_id === id);
          return { id, nama: comp?.title || id, skor: score };
        });

      const perluPenguatan = Object.entries(student.mastery_map)
        .filter(([, score]) => score < 65)
        .sort(([, a], [, b]) => a - b)
        .map(([id, score]) => {
          const comp = competencies.find((c) => c.competency_id === id);
          return {
            id,
            nama: comp?.title || id,
            skor: score,
            rekomendasi: score < 40
              ? "Remedial intensif 3-4 minggu, mulai dari konsep dasar"
              : score < 55
                ? "Penguatan 2 minggu, fokus latihan bertingkat"
                : "Latihan tambahan 1 minggu, coba soal variasi",
          };
        });

      const totalComp = Object.keys(student.mastery_map).length;
      const avgScore = totalComp > 0
        ? Math.round(Object.values(student.mastery_map).reduce((a, b) => a + b, 0) / totalComp)
        : 0;

      const tryoutAvg = tryouts.length > 0
        ? Math.round(tryouts.reduce((s, t) => s + t.scores.total, 0) / tryouts.length)
        : 0;

      const report = createReport({
        student_id,
        periode: periode || `${new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" })}`,
        ringkasan: [
          `${student.nama} (${student.jenjang} ${student.kelas})`,
          `Rata-rata mastery: ${avgScore}% (${tuntas.length}/${totalComp} kompetensi tuntas)`,
          `Total sesi belajar: ${sessions.length} sesi`,
          tryouts.length > 0 ? `Rata-rata tryout: ${tryoutAvg}%` : "Belum ada tryout",
          perluPenguatan.length > 0
            ? `${perluPenguatan.length} kompetensi perlu penguatan`
            : "Semua kompetensi sudah di atas 65%",
        ],
        kompetensi_tuntas: tuntas.slice(0, 10),
        kompetensi_lemah: perluPenguatan.slice(0, 5),
        rekomendasi_4_minggu: perluPenguatan.slice(0, 3).map((k, i) =>
          `Minggu ${i * 2 + 1}-${i * 2 + 2}: Remedial ${k.nama} (${k.skor}%) → target 65%+`
        ),
      });

      return NextResponse.json({ report });
    }

    if (action === "get") {
      const { report_id } = body;
      const { getReport } = await import("@/lib/store");
      const report = getReport(report_id);
      if (!report) return NextResponse.json({ error: "Report not found" }, { status: 404 });
      return NextResponse.json({ report });
    }

    if (action === "list") {
      const { student_id } = body;
      const list = getReportsByStudent(student_id);
      return NextResponse.json({ reports: list, total: list.length });
    }

    if (action === "weekly-summary") {
      const { student_id } = body;
      const student = getStudent(student_id);
      if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });

      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      const sessions = getSessionsByStudent(student_id).filter(
        (s) => new Date(s.started_at) >= oneWeekAgo
      );

      const scores = sessions.filter((s) => s.score !== undefined).map((s) => s.score!);
      const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

      return NextResponse.json({
        summary: {
          period: `${oneWeekAgo.toLocaleDateString("id-ID")} - ${new Date().toLocaleDateString("id-ID")}`,
          total_sessions: sessions.length,
          avg_score: avgScore,
          total_minutes: sessions.reduce((s, sess) => s + sess.duration_min, 0),
          subjects_studied: [...new Set(sessions.map((s) => s.mapel))],
          weak_areas: getWeakCompetencies(student_id, 3),
          due_reviews: student.review_schedule
            ? Object.entries(student.review_schedule)
                .filter(([, v]) => new Date(v.next_review) <= new Date())
                .map(([k]) => k)
            : [],
        },
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Reports API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
