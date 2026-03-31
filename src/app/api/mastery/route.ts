import { NextRequest, NextResponse } from "next/server";
import { getStudent, updateMastery, getWeakCompetencies, getDueReviews } from "@/lib/store";
import { competencies, getCompetenciesBySubjectAndGrade, getPrerequisiteChain } from "@/data/competencies";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as {
      action: "update" | "get" | "weak" | "due" | "graph" | "path" | "bulk-update";
    };

    if (action === "update") {
      const { student_id, competency_id, score, correct } = body;
      const result = updateMastery(student_id, competency_id, score, correct);
      if (!result) return NextResponse.json({ error: "Student not found" }, { status: 404 });
      return NextResponse.json({ result });
    }

    if (action === "get") {
      const { student_id } = body;
      const student = getStudent(student_id);
      if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });

      const masteryEntries = Object.entries(student.mastery_map).map(([id, score]) => {
        const comp = competencies.find((c) => c.competency_id === id);
        return {
          competency_id: id,
          title: comp?.title || id,
          score,
          state: score >= 80 ? "mastered" : score >= 60 ? "stable" : score >= 40 ? "learning" : "needs_work",
          subject: comp?.subject || "Unknown",
          grade_band: comp?.grade_band || "Unknown",
        };
      });

      return NextResponse.json({
        student_id,
        mastery: masteryEntries,
        total: masteryEntries.length,
        mastered: masteryEntries.filter((e) => e.state === "mastered").length,
        learning: masteryEntries.filter((e) => e.state === "learning").length,
        needs_work: masteryEntries.filter((e) => e.state === "needs_work").length,
      });
    }

    if (action === "weak") {
      const { student_id, subject, jenjang, limit } = body;
      const student = getStudent(student_id);
      if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });

      let entries = Object.entries(student.mastery_map);
      if (subject) {
        const subjectComps = competencies.filter((c) => c.subject === subject).map((c) => c.competency_id);
        entries = entries.filter(([id]) => subjectComps.includes(id));
      }

      const weak = entries
        .sort(([, a], [, b]) => a - b)
        .slice(0, limit || 5)
        .map(([id, score]) => {
          const comp = competencies.find((c) => c.competency_id === id);
          return { id, title: comp?.title || id, score, subject: comp?.subject, prerequisites: comp?.prerequisites || [] };
        });

      return NextResponse.json({ weak });
    }

    if (action === "due") {
      const { student_id } = body;
      const due = getDueReviews(student_id);
      return NextResponse.json({ due, count: due.length });
    }

    if (action === "graph") {
      const { subject, jenjang } = body;
      const comps = getCompetenciesBySubjectAndGrade(subject || "Matematika", jenjang || "SMP");
      return NextResponse.json({
        competencies: comps.map((c) => ({
          id: c.competency_id,
          title: c.title,
          difficulty: c.difficulty,
          prerequisites: c.prerequisites,
          tags: c.tags,
        })),
        total: comps.length,
      });
    }

    if (action === "path") {
      const { competency_id } = body;
      const chain = getPrerequisiteChain(competency_id);
      return NextResponse.json({ competency_id, prerequisite_chain: chain });
    }

    if (action === "bulk-update") {
      const { student_id, updates } = body as {
        student_id: string;
        updates: { competency_id: string; score: number; correct: boolean }[];
      };

      const results = [];
      for (const u of updates) {
        const result = updateMastery(student_id, u.competency_id, u.score, u.correct);
        if (result) results.push({ competency_id: u.competency_id, ...result });
      }

      return NextResponse.json({ results, updated: results.length });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Mastery API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
