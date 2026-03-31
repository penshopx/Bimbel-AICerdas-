import { NextRequest, NextResponse } from "next/server";
import { Jenjang, LevelingInput, evaluateLeveling, getLevelingRules, JENJANG_CONFIG } from "@/types";

interface DiagnosticAnswer {
  question_id: string;
  area: "literasi" | "numerasi";
  selected_answer: number;
  correct_answer: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "evaluate" | "rules" | "config" };

    if (action === "evaluate") {
      const { jenjang, answers, administrasi } = body as {
        jenjang: Jenjang;
        answers: DiagnosticAnswer[];
        administrasi: { usia: number; riwayat_kelas: string; rapor_sebelumnya?: string };
      };

      const literasiQ = answers.filter((a) => a.area === "literasi");
      const numerasiQ = answers.filter((a) => a.area === "numerasi");

      const literasiCorrect = literasiQ.filter((a) => a.selected_answer === a.correct_answer).length;
      const numerasiCorrect = numerasiQ.filter((a) => a.selected_answer === a.correct_answer).length;

      const literasiScore = literasiQ.length > 0 ? Math.round((literasiCorrect / literasiQ.length) * 100) : 0;
      const numerasiScore = numerasiQ.length > 0 ? Math.round((numerasiCorrect / numerasiQ.length) * 100) : 0;

      const input: LevelingInput = {
        administrasi: administrasi || {
          usia: jenjang === "TK" ? 5 : jenjang === "SD" ? 9 : jenjang === "SMP" ? 13 : 15,
          riwayat_kelas: jenjang,
          rapor_sebelumnya: "tuntas",
        },
        asesmen_diagnostik: { literasi_score: literasiScore, numerasi_score: numerasiScore },
      };

      const result = evaluateLeveling(input, jenjang);
      return NextResponse.json({
        result,
        scores: { literasi: literasiScore, numerasi: numerasiScore, rata_rata: Math.round((literasiScore + numerasiScore) / 2) },
        thresholds: getLevelingRules(jenjang),
      });
    }

    if (action === "rules") {
      const { jenjang } = body as { jenjang: Jenjang };
      return NextResponse.json({
        rules: getLevelingRules(jenjang),
        config: JENJANG_CONFIG[jenjang],
      });
    }

    if (action === "config") {
      const { jenjang } = body as { jenjang: Jenjang };
      return NextResponse.json({ config: JENJANG_CONFIG[jenjang] });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Leveling API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
