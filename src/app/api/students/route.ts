import { NextRequest, NextResponse } from "next/server";
import { createStudent, getStudent, updateStudent, getAllStudents, getStudentsByJenjang, getWeakCompetencies, getDueReviews } from "@/lib/store";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "create" | "get" | "update" | "list" | "weak" | "due-reviews" };

    if (action === "create") {
      const { nama, jenjang, kelas, jurusan, kurikulum, preferences } = body;
      const student = createStudent({
        nama,
        jenjang,
        kelas,
        jurusan,
        kurikulum: kurikulum || "Merdeka",
        preferences: preferences || { gaya: "step-by-step", bahasa: "id", durasi_sesi_menit: 25 },
        mastery_map: {},
        misconception_tags: {},
        review_schedule: {},
      });
      return NextResponse.json({ student });
    }

    if (action === "get") {
      const { student_id } = body;
      const student = getStudent(student_id);
      if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });
      return NextResponse.json({ student });
    }

    if (action === "update") {
      const { student_id, data } = body;
      const student = updateStudent(student_id, data);
      if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });
      return NextResponse.json({ student });
    }

    if (action === "list") {
      const { jenjang } = body;
      const list = jenjang ? getStudentsByJenjang(jenjang) : getAllStudents();
      return NextResponse.json({ students: list, total: list.length });
    }

    if (action === "weak") {
      const { student_id, limit } = body;
      const weak = getWeakCompetencies(student_id, limit || 5);
      return NextResponse.json({ weak });
    }

    if (action === "due-reviews") {
      const { student_id } = body;
      const due = getDueReviews(student_id);
      return NextResponse.json({ due, count: due.length });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Students API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
