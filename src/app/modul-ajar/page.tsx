"use client";

import { useState } from "react";
import Link from "next/link";
import { Jenjang, Subject, ModulAjar, JENJANG_CONFIG } from "@/types";
import { generateModulAjarTemplate } from "@/data/module-templates";

const SAMPLE_TOPICS: Record<string, string[]> = {
  Matematika: ["SPLDV Eliminasi", "Persamaan Kuadrat", "Statistik Dasar"],
  Fisika: ["Hukum Newton", "GLB & GLBB", "Gesek"],
  Kimia: ["Pereaksi Pembatas", "Stoikiometri", "Asam-Basa"],
  Biologi: ["Persilangan Mendel", "Struktur Sel", "Ekologi"],
  IPA: ["Gerak Benda", "Zat & Wujud", "Rangkaian Listrik"],
  Literasi: ["Membaca Nyaring", "Memahami Teks", "Menulis Paragraf"],
  Numerasi: ["Operasi Hitung", "Pengukuran", "Penyelesaian Masalah"],
  Motorik: ["Menggunting", "Mewarnai", "Menempel"],
  "Sosial-Emosional": ["Berbagi", "Bergiliran", "Bekerja Sama"],
  Produktif: ["Instalasi Listrik", "Keselamatan Kerja", "Pengukuran"],
};

export default function ModulAjarPage() {
  const [jenjang, setJenjang] = useState<Jenjang>("SMP");
  const [subject, setSubject] = useState<Subject>("Matematika");
  const [topic, setTopic] = useState("");
  const [modul, setModul] = useState<ModulAjar | null>(null);

  const handleGenerate = () => {
    const selectedTopic = topic || (SAMPLE_TOPICS[subject]?.[0] || "Topik Umum");
    const config = JENJANG_CONFIG[jenjang];
    const generated = generateModulAjarTemplate(jenjang, selectedTopic, subject, config.session_duration);
    setModul(generated);
  };

  const availableSubjects = Object.keys(SAMPLE_TOPICS);
  const availableTopics = SAMPLE_TOPICS[subject] || [];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
            <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">Modul Ajar Generator</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/leveling" className="text-sm text-neutral-400 hover:text-white transition-colors">Diagnostik</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Generator Modul Ajar (Section 5)</h1>
          <p className="text-sm text-neutral-400">
            Generator otomatis modul ajar berdasarkan jenjang, mapel, dan topik. Mengikuti template pedagogikal.
          </p>
        </div>

        {/* Configuration */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {/* Jenjang */}
          <div>
            <label className="text-xs text-neutral-500 uppercase tracking-wider mb-2 block">Jenjang</label>
            <div className="flex flex-wrap gap-2">
              {(["TK", "SD", "SMP", "SMA", "SMK"] as Jenjang[]).map((j) => (
                <button
                  key={j}
                  onClick={() => setJenjang(j)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    jenjang === j ? "bg-indigo-600 text-white" : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 border border-neutral-700"
                  }`}
                >
                  {j}
                </button>
              ))}
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="text-xs text-neutral-500 uppercase tracking-wider mb-2 block">Mapel/Area</label>
            <select
              value={subject}
              onChange={(e) => { setSubject(e.target.value as Subject); setTopic(""); }}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-indigo-500"
            >
              {availableSubjects.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Topic */}
          <div>
            <label className="text-xs text-neutral-500 uppercase tracking-wider mb-2 block">Topik</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="">-- Pilih Topik --</option>
              {availableTopics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/20 mb-8"
        >
          Generate Modul Ajar {jenjang} {subject}
        </button>

        {/* Generated Module */}
        {modul && (
          <div className="space-y-6">
            {/* Identitas */}
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-indigo-400 mb-3">📋 Identitas Modul</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div><span className="text-neutral-500">Judul:</span> <span className="text-neutral-200">{modul.identitas.judul}</span></div>
                <div><span className="text-neutral-500">Jenjang:</span> <span className="text-neutral-200">{modul.identitas.jenjang}</span></div>
                <div><span className="text-neutral-500">Mapel:</span> <span className="text-neutral-200">{modul.identitas.mapel}</span></div>
                <div><span className="text-neutral-500">Durasi:</span> <span className="text-neutral-200">{modul.identitas.durasi_menit} menit</span></div>
              </div>
            </div>

            {/* Tujuan Pembelajaran */}
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-green-400 mb-3">🎯 Tujuan Pembelajaran</h3>
              <ol className="list-decimal list-inside space-y-1">
                {modul.tujuan_pembelajaran.map((t, i) => (
                  <li key={i} className="text-xs text-neutral-300">{t}</li>
                ))}
              </ol>
            </div>

            {/* Aktivitas */}
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-amber-400 mb-3">📚 Aktivitas Pembelajaran</h3>

              {/* Pembuka */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">PEMBUKA ({modul.aktivitas.pembuka.durasi_menit} menit)</span>
                </div>
                <ul className="list-disc list-inside space-y-1">
                  {modul.aktivitas.pembuka.kegiatan.map((k, i) => (
                    <li key={i} className="text-xs text-neutral-400">{k}</li>
                  ))}
                </ul>
              </div>

              {/* Inti */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full">INTI ({modul.aktivitas.inti.durasi_menit} menit)</span>
                </div>
                <div className="space-y-3">
                  {modul.aktivitas.inti.kegiatan.map((k, i) => (
                    <div key={i} className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-neutral-200">{k.nama}</span>
                        <span className="text-[10px] text-neutral-500">{k.durasi_menit} min</span>
                      </div>
                      <p className="text-xs text-neutral-400">{k.deskripsi}</p>
                      <div className="text-[10px] text-neutral-500 mt-1">Output: {k.output}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Penutup */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">PENUTUP ({modul.aktivitas.penutup.durasi_menit} menit)</span>
                </div>
                <ul className="list-disc list-inside space-y-1">
                  {modul.aktivitas.penutup.kegiatan.map((k, i) => (
                    <li key={i} className="text-xs text-neutral-400">{k}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Diferensiasi */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Remedial", color: "red", data: modul.diferensiasi.remedial },
                { label: "Reguler", color: "blue", data: modul.diferensiasi.reguler },
                { label: "Enrichment", color: "indigo", data: modul.diferensiasi.enrichment },
              ].map((diff) => (
                <div key={diff.label} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
                  <div className={`text-xs font-semibold mb-2 text-${diff.color}-400`}>{diff.label}</div>
                  <p className="text-xs text-neutral-400">{"strategi" in diff.data ? diff.data.strategi : ""}</p>
                </div>
              ))}
            </div>

            {/* Asesmen & Bukti Belajar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">📝 Asesmen</h3>
                <div className="space-y-2 text-xs">
                  {modul.asesmen.diagnostik && (
                    <div><span className="text-neutral-500">Diagnostik:</span> <span className="text-neutral-300">{modul.asesmen.diagnostik.deskripsi} ({modul.asesmen.diagnostik.jumlah_soal} soal)</span></div>
                  )}
                  <div><span className="text-neutral-500">Formatif:</span> <span className="text-neutral-300">{modul.asesmen.formatif.bentuk}</span></div>
                  <div><span className="text-neutral-500">Sumatif:</span> <span className="text-neutral-300">{modul.asesmen.sumatif.bentuk} (bobot {modul.asesmen.sumatif.bobot}%)</span></div>
                </div>
              </div>
              <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">📁 Bukti Belajar</h3>
                <ul className="space-y-1">
                  {modul.bukti_belajar.map((b, i) => (
                    <li key={i} className="text-xs text-neutral-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Media & Sumber */}
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">📖 Media & Sumber Belajar</h3>
              <div className="flex flex-wrap gap-2">
                {modul.media_sumber.map((m, i) => (
                  <span key={i} className="text-[10px] bg-neutral-700 text-neutral-400 px-2 py-1 rounded">{m}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
