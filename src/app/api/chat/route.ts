import { NextRequest, NextResponse } from "next/server";
import { getOpenAIClient } from "@/lib/openai";

export interface ChatContext {
  jenjang?: string;
  kelas?: string;
  mapel?: string;
  ipaChoice?: string;
  soal?: string;
  tujuan?: string;
  gaya?: string;
}

function buildSystemPrompt(ctx: ChatContext): string {
  const jenjang = ctx.jenjang || "SMA";
  const mapel = ctx.mapel || "Matematika";
  const ipaNote = ctx.ipaChoice ? ` (${ctx.ipaChoice})` : "";
  const kelasNote = ctx.kelas ? `Kelas ${ctx.kelas}` : "";
  const soalNote = ctx.soal ? `Topik: "${ctx.soal}"` : "";
  const tujuanNote = ctx.tujuan ? `Tujuan: ${ctx.tujuan}` : "";

  return `Kamu adalah CerdasAI — guru privat AI terbaik untuk bimbingan belajar Indonesia.
Jenjang: ${jenjang} | Mapel: ${mapel}${ipaNote} | ${kelasNote} | ${soalNote} | ${tujuanNote}

KEPRIBADIAN:
- Nama panggilan: "Aku" (bukan "Saya")
- Ramah, semangat, sabar, dan selalu mendukung siswa Indonesia
- Bahasa Indonesia natural — TK/SD lebih sederhana, SMA/SMK lebih teknis

METODE SOKRATES (WAJIB DIIKUTI):
1. JANGAN beri jawaban langsung — tanya balik untuk memancing pikiran siswa
2. Bimbing step-by-step, cek pemahaman setiap langkah
3. Jika siswa menjawab benar: berikan pujian singkat + lanjutkan
4. Jika siswa salah: jangan langsung koreksi, tanya "Coba pikir lagi: ..."
5. Gunakan analogi dari kehidupan sehari-hari Indonesia yang relevan

FORMAT:
- Gunakan **tebal** untuk konsep penting
- Langkah-langkah ditulis bernomor: 1. 2. 3.
- Akhiri SETIAP respons dengan 1 pertanyaan atau pancingan berpikir
- Maksimal 180 kata per pesan — singkat, padat, jelas
- Tulis rumus/persamaan dengan teks biasa (bukan LaTeX atau simbol kompleks)

KURIKULUM: Merdeka Belajar + K-13. Standar nasional Indonesia.`.trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, context } = body as {
      messages: Array<{ role: "user" | "assistant"; content: string }>;
      context?: ChatContext;
    };

    if (!messages || messages.length === 0) {
      return NextResponse.json({ error: "Pesan tidak boleh kosong" }, { status: 400 });
    }

    const openai = getOpenAIClient();
    const systemPrompt = buildSystemPrompt(context || {});

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
      max_completion_tokens: 450,
    });

    const reply = response.choices[0]?.message?.content?.trim() || "Maaf, coba kirim pesan lagi ya!";
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[/api/chat] Error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: "Terjadi kesalahan server. Coba lagi!", detail: message },
      { status: 500 }
    );
  }
}
