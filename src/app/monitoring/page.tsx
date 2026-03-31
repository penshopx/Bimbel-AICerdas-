"use client";

import { useState } from "react";
import Link from "next/link";
import { Jenjang } from "@/types";

interface MonitoringEntry {
  minggu_ke: number;
  tanggal: string;
  kehadiran: { hadir: number; total: number };
  capaian: string[];
  pesertaDukungan: { nama: string; alasan: string; intervensi: string }[];
}

interface BulananEntry {
  bulan: string;
  kompetensi: { nama: string; persen_tuntas: number }[];
  remedial_pct: number;
  enrichment_pct: number;
}

const DEMO_MINGGUAN: MonitoringEntry[] = [
  {
    minggu_ke: 1,
    tanggal: "3-7 Maret 2026",
    kehadiran: { hadir: 23, total: 25 },
    capaian: ["SPLDV metode eliminasi diperkenalkan", "90% siswa mengikuti dengan baik"],
    pesertaDukungan: [
      { nama: "Budi", alasan: "Kesulitan operasi aljabar", intervensi: "Latihan tambahan 15 menit/hari" },
    ],
  },
  {
    minggu_ke: 2,
    tanggal: "10-14 Maret 2026",
    kehadiran: { hadir: 24, total: 25 },
    capaian: ["SPLDV latihan bertingkat", "Quick check: rata-rata 68%"],
    pesertaDukungan: [
      { nama: "Budi", alasan: "Masih kesalahan tanda", intervensi: "Pendampingan individual" },
      { nama: "Sari", alasan: "Tidak mengerjakan PR", intervensi: "Komunikasi orang tua" },
    ],
  },
  {
    minggu_ke: 3,
    tanggal: "17-21 Maret 2026",
    kehadiran: { hadir: 25, total: 25 },
    capaian: ["SPLDV soal cerita diperkenalkan", "Tryout mini: rata-rata 72%"],
    pesertaDukungan: [],
  },
];

const DEMO_BULANAN: BulananEntry = {
  bulan: "Maret 2026",
  kompetensi: [
    { nama: "Operasi Aljabar", persen_tuntas: 88 },
    { nama: "PLSV", persen_tuntas: 80 },
    { nama: "Faktorisasi", persen_tuntas: 72 },
    { nama: "SPLDV", persen_tuntas: 68 },
    { nama: "Relasi & Fungsi", persen_tuntas: 45 },
  ],
  remedial_pct: 16,
  enrichment_pct: 8,
};

export default function MonitoringPage() {
  const [view, setView] = useState<"mingguan" | "bulanan">("mingguan");
  const [jenjang, setJenjang] = useState<Jenjang>("SMP");

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
            <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full">Monitoring</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/materi" className="text-sm text-neutral-400 hover:text-white transition-colors">Materi</Link>
            <Link href="/monitoring" className="text-sm text-indigo-400 font-medium">Monitoring</Link>
            <Link href="/rapor" className="text-sm text-neutral-400 hover:text-white transition-colors">Rapor</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold mb-2">Monitoring (Section 7)</h1>
          <p className="text-sm text-neutral-400">
            Pantau progres mingguan dan bulanan, identifikasi siswa perlu dukungan.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-3 mb-6">
          {/* View toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setView("mingguan")}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                view === "mingguan" ? "bg-cyan-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
              }`}
            >
              📅 Mingguan
            </button>
            <button
              onClick={() => setView("bulanan")}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                view === "bulanan" ? "bg-cyan-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
              }`}
            >
              📊 Bulanan
            </button>
          </div>

          {/* Jenjang */}
          <div className="flex gap-2">
            {(["SD", "SMP", "SMA"] as Jenjang[]).map((j) => (
              <button
                key={j}
                onClick={() => setJenjang(j)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  jenjang === j ? "bg-indigo-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                }`}
              >
                {j}
              </button>
            ))}
          </div>
        </div>

        {/* Mingguan View */}
        {view === "mingguan" && (
          <div className="space-y-4">
            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-green-400">96%</div>
                <div className="text-[10px] text-neutral-500">Rata-rata Kehadiran</div>
              </div>
              <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-indigo-400">72%</div>
                <div className="text-[10px] text-neutral-500">Rata-rata Tryout</div>
              </div>
              <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-amber-400">3</div>
                <div className="text-[10px] text-neutral-500">Siswa Perlu Dukungan</div>
              </div>
            </div>

            {/* Weekly entries */}
            {DEMO_MINGGUAN.map((entry) => (
              <div key={entry.minggu_ke} className="bg-neutral-800/30 border border-neutral-700 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between p-4 bg-neutral-800/50">
                  <div>
                    <div className="text-sm font-semibold text-neutral-200">Minggu {entry.minggu_ke}</div>
                    <div className="text-[10px] text-neutral-500">{entry.tanggal}</div>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div>
                      <span className="text-green-400 font-bold">{entry.kehadiran.hadir}</span>
                      <span className="text-neutral-500">/{entry.kehadiran.total} hadir</span>
                    </div>
                    <div className="text-amber-400">
                      {entry.pesertaDukungan.length} perlu dukungan
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  {/* Capaian */}
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase mb-1">Capaian</div>
                    {entry.capaian.map((c, i) => (
                      <div key={i} className="text-xs text-neutral-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                        {c}
                      </div>
                    ))}
                  </div>

                  {/* Peserta Perlu Dukungan */}
                  {entry.pesertaDukungan.length > 0 && (
                    <div>
                      <div className="text-[10px] text-neutral-500 uppercase mb-1">Peserta Perlu Dukungan</div>
                      <div className="space-y-2">
                        {entry.pesertaDukungan.map((p, i) => (
                          <div key={i} className="bg-red-500/10 border border-red-500/20 rounded-lg p-2.5 flex items-center justify-between">
                            <div>
                              <div className="text-xs text-neutral-200 font-medium">{p.nama}</div>
                              <div className="text-[10px] text-neutral-500">{p.alasan}</div>
                            </div>
                            <div className="text-[10px] text-yellow-400 bg-yellow-500/10 px-2 py-1 rounded">
                              {p.intervensi}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bulanan View */}
        {view === "bulanan" && (
          <div className="space-y-6">
            <div className="text-sm font-semibold text-neutral-300 mb-4">
              📊 Monitoring Bulanan: {DEMO_BULANAN.bulan}
            </div>

            {/* Progres Ketuntasan */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">Progres Ketuntasan Per Kompetensi</h3>
              <div className="space-y-3">
                {DEMO_BULANAN.kompetensi.map((komp) => (
                  <div key={komp.nama}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-neutral-300">{komp.nama}</span>
                      <span className={`text-xs font-bold ${
                        komp.persen_tuntas >= 80 ? "text-green-400"
                          : komp.persen_tuntas >= 60 ? "text-yellow-400"
                          : "text-red-400"
                      }`}>
                        {komp.persen_tuntas}%
                      </span>
                    </div>
                    <div className="bg-neutral-700 rounded-full h-2 overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${
                        komp.persen_tuntas >= 80 ? "bg-green-500"
                          : komp.persen_tuntas >= 60 ? "bg-yellow-500"
                          : "bg-red-500"
                      }`} style={{ width: `${komp.persen_tuntas}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Remedial & Enrichment */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
                <h3 className="text-xs font-semibold text-red-400 mb-3">🔄 Remedial</h3>
                <div className="text-3xl font-bold text-red-400">{DEMO_BULANAN.remedial_pct}%</div>
                <div className="text-xs text-neutral-500 mt-1">Siswa mengikuti program remedial</div>
                <div className="text-[10px] text-neutral-500 mt-3">Hasil: 60% berhasil naik level, 40% masih perlu lanjut</div>
              </div>
              <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
                <h3 className="text-xs font-semibold text-indigo-400 mb-3">⭐ Enrichment</h3>
                <div className="text-3xl font-bold text-indigo-400">{DEMO_BULANAN.enrichment_pct}%</div>
                <div className="text-xs text-neutral-500 mt-1">Siswa mengikuti program enrichment</div>
                <div className="text-[10px] text-neutral-500 mt-3">Hasil: semua berhasil menyelesaikan tantangan tambahan</div>
              </div>
            </div>

            {/* Isu Operasional */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Isu Operasional</h3>
              <div className="space-y-2">
                {[
                  "Jadwal tryout perlu disesuaikan dengan jadwal sekolah",
                  "Lab komputer untuk simulasi Fisika hanya tersedia 2 hari/minggu",
                  "Perlu penambahan alat peraga untuk topik trigonometri",
                ].map((isu, i) => (
                  <div key={i} className="text-xs text-neutral-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    {isu}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
