import { NextRequest, NextResponse } from "next/server";
import { Jenjang } from "@/types";
import { generateModulAjarTemplate } from "@/data/module-templates";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { jenjang, topic, subject, durasi } = body as {
      jenjang: Jenjang;
      topic: string;
      subject: string;
      durasi?: number;
    };

    const durasiDefault: Record<Jenjang, number> = {
      TK: 15, SD: 35, SMP: 40, SMA: 45, SMK: 90,
    };

    const modul = generateModulAjarTemplate(
      jenjang,
      topic,
      subject,
      durasi || durasiDefault[jenjang]
    );

    return NextResponse.json({
      modul,
      generated_at: new Date().toISOString(),
      jenjang,
      topic,
      subject,
    });
  } catch (error) {
    console.error("Modul Ajar API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
