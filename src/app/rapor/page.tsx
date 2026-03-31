"use client";

import { useState } from "react";
import Link from "next/link";
import { Jenjang, RaporRingkas } from "@/types";
import { JENJANG_CONFIG } from "@/types";

const DEMO_RAPOR: RaporRingkas = {
  student_id: "student-001",
  nama_peserta: "Ahmad Rizki",
  level: "SMP-8",
  jenjang: "SMP",
  periode: "Semester Ganjil 2026/2027",
  ringkasan_capaian: [
    "Siswa menunjukkan kemajuan signifikan dalam Matematika (SPLDV: 40% → 75%)",
    "Fisika masih perlu penguatan pada konsep Hukum Newton (skor: 42%)",
    "Kimia menunjukkan progres stabil pada pereaksi pembatas (skor: 55%)",
    "Biologi perlu remedial pada topik genetika Mendel (skor: 30%)",
  ],
  kompetensi_tuntas: [
    { kompetensi_id: "MATH.SMP7.ALG.OP.01", nama: "Operasi Bentuk Aljabar", skor: 72 },
    { kompetensi_id: "MATH.SMP7.ALG.LINEQ1.01", nama: "PLSV", skor: 68 },
    { kompetensi_id: "MATH.SMP8.ALG.FACTOR.01", nama: "Faktorisasi", skor: 65 },
    { kompetensi_id: "MATH.SMP8.ALG.LINEQ2.01", nama: "SPLDV", skor: 75 },
    { kompetensi_id: "PHYS.SMA10.KINEMATIC.01", nama: "GLB/GLBB", skor: 65 },
    { kompetensi_id: "CHEM.SMA10.STOICH.EQ.01", nama: "Penyetaraan Reaksi", skor: 62 },
  ],
  kompetensi_perlu_penguatan: [
    { kompetensi_id: "PHYS.SMA10.NEWTON.LAW2.01", nama: "Hukum Newton II", skor: 42, rekomendasi: "Remedial 2 minggu: FBD + latihan bidang datar" },
    { kompetensi_id: "PHYS.SMA10.FORCE.FBD.01", nama: "Free Body Diagram", skor: 38, rekomendasi: "Prasyarat untuk Newton. Latihan 5 soal FBD per hari" },
    { kompetensi_id: "BIO.SMA11.GEN.MENDEL.01", nama: "Hukum Mendel", skor: 30, rekomendasi: "Remedial 3 minggu: mulai dari monohibrid dulu" },
    { kompetensi_id: "CHEM.SMA10.STOICH.LIMIT.01", nama: "Pereaksi Pembatas", skor: 35, rekomendasi: "Perkuat konsep mol dulu, lalu lanjut stoikiometri" },
  ],
  rekomendasi_4_minggu: [
    "Minggu 1-2: Remedial FBD dan Hukum Newton (15 menit/hari)",
    "Minggu 1-3: Remedial genetika Mendel (monohibrid dulu, 10 menit/hari)",
    "Minggu 3-4: Penguatan pereaksi pembatas dengan latihan bertingkat",
    "Minggu 4: Tryout mini gabungan + evaluasi progres",
  ],
  bukti_pendukung: [
    "Hasil kuis SPLDV: 75% (menguasai)",
    "Hasil kuis Newton: 42% (perlu penguatan)",
    "Hasil kuis Mendel: 30% (perlu remedial intensif)",
    "Rata-rata durasi sesi: 22 menit",
  ],
  tanggal: new Date().toLocaleDateString("id-ID"),
};

export default function RaporPage() {
  const [jenjang, setJenjang] = useState<Jenjang>("SMP");
  const [studentName, setStudentName] = useState("Ahmad Rizki");
  const rapor = { ...DEMO_RAPOR, nama_peserta: studentName, jenjang };

  const totalKompetensi = rapor.kompetensi_tuntas.length + rapor.kompetensi_perlu_penguatan.length;
  const persenTuntas = Math.round((rapor.kompetensi_tuntas.length / totalKompetensi) * 100);

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
            <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full">Rapor Ringkas</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/materi" className="text-sm text-neutral-400 hover:text-white transition-colors">Materi</Link>
            <Link href="/monitoring" className="text-sm text-neutral-400 hover:text-white transition-colors">Monitoring</Link>
            <Link href="/rapor" className="text-sm text-indigo-400 font-medium">Rapor</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold mb-2">Rapor Ringkas (Section 8)</h1>
          <p className="text-sm text-neutral-400">
            Ringkasan capaian, kekuatan, kelemahan, dan rekomendasi per siswa.
          </p>
        </div>

        {/* Config */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div>
            <label className="text-xs text-neutral-500 block mb-1">Jenjang</label>
            <div className="flex gap-2">
              {(["SD", "SMP", "SMA"] as Jenjang[]).map((j) => (
                <button
                  key={j}
                  onClick={() => setJenjang(j)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    jenjang === j ? "bg-indigo-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                  }`}
                >
                  {j}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-neutral-500 block mb-1">Nama Siswa</label>
            <input
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-1.5 text-sm text-neutral-200 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Rapor Card */}
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-2xl overflow-hidden">
          {/* Header Rapor */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-200 uppercase tracking-wider">Rapor Ringkas</div>
                <div className="text-xl font-bold mt-1">{rapor.nama_peserta}</div>
                <div className="text-sm text-indigo-200 mt-0.5">
                  {rapor.level} &bull; {rapor.periode}
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{persenTuntas}%</div>
                <div className="text-xs text-indigo-200">Kompetensi Tuntas</div>
              </div>
            </div>
            <div className="mt-4 bg-indigo-900/50 rounded-full h-2 overflow-hidden">
              <div className="bg-white h-full rounded-full transition-all" style={{ width: `${persenTuntas}%` }} />
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-indigo-200">
              <span>{rapor.kompetensi_tuntas.length} tuntas</span>
              <span>{rapor.kompetensi_perlu_penguatan.length} perlu penguatan</span>
              <span>{totalKompetensi} total</span>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Ringkasan Capaian */}
            <div>
              <h3 className="text-sm font-semibold text-neutral-300 mb-3">📊 Ringkasan Capaian</h3>
              <div className="space-y-2">
                {rapor.ringkasan_capaian.map((capaian, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-neutral-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0" />
                    <span>{capaian}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Kompetensi Tuntas */}
            <div>
              <h3 className="text-sm font-semibold text-green-400 mb-3">✅ Kompetensi Tuntas</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {rapor.kompetensi_tuntas.map((comp) => (
                  <div key={comp.kompetensi_id} className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-neutral-200">{comp.nama}</div>
                      <div className="text-xs font-bold text-green-400">{comp.skor}%</div>
                    </div>
                    <div className="text-[10px] text-neutral-500 mt-0.5">{comp.kompetensi_id}</div>
                    <div className="bg-neutral-700 rounded-full h-1 mt-2 overflow-hidden">
                      <div className="bg-green-500 h-full rounded-full" style={{ width: `${comp.skor}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Kompetensi Perlu Penguatan */}
            <div>
              <h3 className="text-sm font-semibold text-red-400 mb-3">⚠️ Kompetensi Perlu Penguatan</h3>
              <div className="space-y-2">
                {rapor.kompetensi_perlu_penguatan.map((comp) => (
                  <div key={comp.kompetensi_id} className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-xs text-neutral-200">{comp.nama}</div>
                      <div className="text-xs font-bold text-red-400">{comp.skor}%</div>
                    </div>
                    <div className="text-[10px] text-neutral-500">{comp.kompetensi_id}</div>
                    <div className="text-[10px] text-yellow-400 mt-1.5">Rekomendasi: {comp.rekomendasi}</div>
                    <div className="bg-neutral-700 rounded-full h-1 mt-2 overflow-hidden">
                      <div className="bg-red-500 h-full rounded-full" style={{ width: `${comp.skor}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rekomendasi 4 Minggu */}
            <div>
              <h3 className="text-sm font-semibold text-indigo-400 mb-3">📅 Rekomendasi 4 Minggu ke Depan</h3>
              <div className="space-y-2">
                {rapor.rekomendasi_4_minggu.map((rec, i) => (
                  <div key={i} className="flex items-center gap-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-500/30 text-indigo-300 text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </div>
                    <span className="text-xs text-neutral-300">{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bukti Pendukung */}
            <div>
              <h3 className="text-sm font-semibold text-neutral-400 mb-3">📁 Bukti Pendukung Utama</h3>
              <div className="space-y-1">
                {rapor.bukti_pendukung.map((bukti, i) => (
                  <div key={i} className="text-xs text-neutral-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
                    {bukti}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-neutral-700 flex items-center justify-between">
              <div className="text-[10px] text-neutral-600">
                Dibuat oleh CerdasAI Multi-Agent System &bull; {rapor.tanggal}
              </div>
              <div className="text-[10px] text-neutral-600">
                Framework: Pedagogikal End-to-End Section 8
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
