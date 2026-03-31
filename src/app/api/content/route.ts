import { NextRequest, NextResponse } from "next/server";
import { Jenjang } from "@/types";
import { getContentModule, getContentIndex, allContentModules } from "@/data/content";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const jenjang = searchParams.get("jenjang") as Jenjang | null;
    const subject = searchParams.get("subject");
    const topic = searchParams.get("topic");
    const level = searchParams.get("level");
    const index = searchParams.get("index");

    if (index === "true") {
      return NextResponse.json({ index: getContentIndex() });
    }

    if (jenjang && subject) {
      const content = getContentModule(jenjang, level || `${jenjang}`, subject, topic || undefined);
      if (content) {
        return NextResponse.json({ content, found: true });
      }
      return NextResponse.json({ content: null, found: false, message: "Content not found for this combination" });
    }

    if (jenjang) {
      const modules = allContentModules[jenjang] || [];
      return NextResponse.json({
        jenjang,
        total: modules.length,
        modules: modules.map((m) => ({
          judul: m.identitas?.judul,
          level: m.identitas?.level,
          mapel: m.identitas?.mapel,
          durasi: m.identitas?.durasi_menit,
          prasyarat: m.identitas?.prasyarat,
        })),
      });
    }

    const indexData = getContentIndex();
    return NextResponse.json({ index: indexData });
  } catch (error) {
    console.error("Content API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { jenjang, level, subject, topic } = body as {
      jenjang: Jenjang;
      level: string;
      subject: string;
      topic?: string;
    };

    const content = getContentModule(jenjang, level, subject, topic);
    if (content) {
      return NextResponse.json({ content, found: true });
    }

    return NextResponse.json({ content: null, found: false, message: "Content not found" });
  } catch (error) {
    console.error("Content API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
