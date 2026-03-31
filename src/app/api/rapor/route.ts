import { NextRequest, NextResponse } from "next/server";
import { Jenjang, RaporRingkas } from "@/types";

const raporStore: Map<string, RaporRingkas> = new Map();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "generate" | "get" | "update" };

    if (action === "generate") {
      const { student_id, nama, jenjang, level, mastery_map, periode } = body as {
        student_id: string;
        nama: string;
        jenjang: Jenjang;
        level: string;
        mastery_map: Record<string, number>;
        periode: string;
      };

      const kompetensiTuntas: RaporRingkas["kompetensi_tuntas"] = [];
      const kompetensiPerlu: RaporRingkas["kompetensi_perlu_penguatan"] = [];

      for (const [id, score] of Object.entries(mastery_map)) {
        if (score >= 65) {
          kompetensiTuntas.push({ kompetensi_id: id, nama: id, skor: score });
        } else {
          kompetensiPerlu.push({
            kompetensi_id: id,
            nama: id,
            skor: score,
            rekomendasi: score < 40
              ? `Remedial intensif 3-4 minggu, mulai dari konsep dasar`
              : score < 55
                ? `Penguatan 2 minggu, fokus latihan bertingkat`
                : `Latihan tambahan 1 minggu, coba soal variasi`,
          });
        }
      }

      const totalKompetensi = Object.keys(mastery_map).length;
      const persenTuntas = totalKompetensi > 0 ? Math.round((kompetensiTuntas.length / totalKompetensi) * 100) : 0;

      const rapor: RaporRingkas = {
        student_id,
        nama_peserta: nama,
        level,
        jenjang,
        periode,
        ringkasan_capaian: [
          `${persenTuntas}% kompetensi tuntas (${kompetensiTuntas.length}/${totalKompetensi})`,
          kompetensiPerlu.length > 0
            ? `${kompetensiPerlu.length} kompetensi perlu penguatan`
            : "Semua kompetensi sudah tuntas",
          `Rata-rata skor: ${Math.round(Object.values(mastery_map).reduce((a, b) => a + b, 0) / Math.max(1, totalKompetensi))}%`,
        ],
        kompetensi_tuntas: kompetensiTuntas,
        kompetensi_perlu_penguatan: kompetensiPerlu,
        rekomendasi_4_minggu: kompetensiPerlu.slice(0, 3).map((k, i) =>
          `Minggu ${i + 1}-${i + 2}: Remedial ${k.nama} (${k.skor}%)`
        ),
        bukti_pendukung: [
          `Rata-rata skor: ${persenTuntas}%`,
          `${kompetensiTuntas.length} kompetensi tuntas`,
          `${kompetensiPerlu.length} perlu penguatan`,
        ],
        tanggal: new Date().toLocaleDateString("id-ID"),
      };

      raporStore.set(student_id, rapor);
      return NextResponse.json({ rapor });
    }

    if (action === "get") {
      const { student_id } = body as { student_id: string };
      const rapor = raporStore.get(student_id);
      if (!rapor) return NextResponse.json({ error: "Rapor not found" }, { status: 404 });
      return NextResponse.json({ rapor });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Rapor API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
