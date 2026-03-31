import { NextRequest, NextResponse } from "next/server";
import { Jenjang, Subject, JENJANG_CONFIG } from "@/types";

interface SprintDay {
  day: number;
  focus: string;
  activities: string[];
  duration_min: number;
  type: "diagnostic" | "remedial" | "drill" | "tryout" | "review" | "simulation";
}

interface SprintPlan {
  plan_id: string;
  title: string;
  jenjang: Jenjang;
  subject: Subject;
  topic: string;
  total_days: number;
  daily_minutes: number;
  created_at: string;
  days: SprintDay[];
  progress: { completed: number[] };
}

const plans: Map<string, SprintPlan> = new Map();

function generateSprintDays(days: number, dailyMinutes: number): SprintDay[] {
  const sprintDays: SprintDay[] = [];

  if (days === 7) {
    sprintDays.push(
      { day: 1, focus: "Diagnostik", activities: ["Tes diagnostik 10-15 soal", "Mapping kompetensi lemah", "Tentukan prioritas"], duration_min: dailyMinutes, type: "diagnostic" },
      { day: 2, focus: "Remedial Kompetensi 1", activities: ["Review konsep dasar", "Contoh soal terbimbing", "Latihan mandiri 5 soal"], duration_min: dailyMinutes, type: "remedial" },
      { day: 3, focus: "Remedial Kompetensi 2", activities: ["Review konsep lanjutan", "Contoh soal variasi", "Latihan mandiri 5 soal"], duration_min: dailyMinutes, type: "remedial" },
      { day: 4, focus: "Drill Kompetensi Lemah", activities: ["Drill cepat 10 soal", "Analisis kesalahan", "Re-test area lemah"], duration_min: dailyMinutes, type: "drill" },
      { day: 5, focus: "Tryout Mini 1", activities: ["Simulasi ujian 20 menit", "Analisis hasil", "Prioritaskan perbaikan"], duration_min: dailyMinutes, type: "tryout" },
      { day: 6, focus: "Perbaikan & Drill", activities: ["Perbaiki soal salah", "Drill variasi soal", "Ringkasan rumus/konsep"], duration_min: dailyMinutes, type: "drill" },
      { day: 7, focus: "Simulasi Ujian", activities: ["Simulasi penuh sesuai waktu ujian", "Strategi waktu", "Mental checklist"], duration_min: dailyMinutes + 15, type: "simulation" }
    );
  } else if (days === 14) {
    for (let i = 1; i <= 14; i++) {
      const pct = i / 14;
      let focus: string; let type: SprintDay["type"]; let activities: string[];
      if (pct <= 0.15) { focus = "Diagnostik & Remedial"; type = "diagnostic"; activities = ["Tes diagnostik", "Mapping kompetensi", "Rencana 2 minggu"]; }
      else if (pct <= 0.5) { focus = `Penguatan Kompetensi ${i}`; type = "remedial"; activities = ["Penjelasan konsep", "Worked example", "Latihan 5 soal"]; }
      else if (pct <= 0.65) { focus = `Tryout Mini ${Math.ceil((pct - 0.5) / 0.15)}`; type = "tryout"; activities = ["Simulasi soal", "Koreksi + analisis", "Identifikasi error"]; }
      else if (pct <= 0.85) { focus = "Perbaikan & Drill"; type = "drill"; activities = ["Perbaiki error", "Drill variasi", "Ringkasan konsep"]; }
      else { focus = "Simulasi Final"; type = "simulation"; activities = ["Simulasi ujian penuh", "Strategi waktu", "Mental checklist"]; }
      sprintDays.push({ day: i, focus, activities, duration_min: dailyMinutes, type });
    }
  } else {
    for (let i = 1; i <= days; i++) {
      const pct = i / days;
      let focus: string; let type: SprintDay["type"];
      if (pct <= 0.15) { focus = "Diagnostik & Remedial"; type = "remedial"; }
      else if (pct <= 0.5) { focus = "Penguatan"; type = "drill"; }
      else if (pct <= 0.7) { focus = "Tryout"; type = "tryout"; }
      else if (pct <= 0.9) { focus = "Perbaikan"; type = "drill"; }
      else { focus = "Simulasi Final"; type = "simulation"; }
      sprintDays.push({ day: i, focus, activities: ["Sesi belajar harian"], duration_min: dailyMinutes, type });
    }
  }

  return sprintDays;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "generate" | "progress" | "get" };

    if (action === "generate") {
      const { jenjang, subject, topic, days } = body as {
        jenjang: Jenjang;
        subject: Subject;
        topic: string;
        days: number;
      };

      const config = JENJANG_CONFIG[jenjang];
      const dailyMinutes = config.session_duration;
      const planId = `sprint-${Date.now()}`;

      const plan: SprintPlan = {
        plan_id: planId,
        title: `Exam Sprint ${days} Hari - ${topic}`,
        jenjang,
        subject,
        topic,
        total_days: days,
        daily_minutes: dailyMinutes,
        created_at: new Date().toISOString(),
        days: generateSprintDays(days, dailyMinutes),
        progress: { completed: [] },
      };

      plans.set(planId, plan);
      return NextResponse.json({ plan });
    }

    if (action === "progress") {
      const { plan_id, day } = body as { plan_id: string; day: number };
      const plan = plans.get(plan_id);
      if (!plan) return NextResponse.json({ error: "Plan not found" }, { status: 404 });

      if (!plan.progress.completed.includes(day)) {
        plan.progress.completed.push(day);
      }
      return NextResponse.json({
        plan,
        completed: plan.progress.completed.length,
        remaining: plan.total_days - plan.progress.completed.length,
      });
    }

    if (action === "get") {
      const { plan_id } = body as { plan_id: string };
      const plan = plans.get(plan_id);
      if (!plan) return NextResponse.json({ error: "Plan not found" }, { status: 404 });
      return NextResponse.json({ plan });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Exam Sprint API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
