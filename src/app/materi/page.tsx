"use client";

import { useState } from "react";
import Link from "next/link";
import { Jenjang, ModulAjar } from "@/types";
import { allContentModules, getContentIndex } from "@/data/content";

const JENJANG_LABELS: Record<Jenjang, { icon: string; label: string; color: string }> = {
  TK: { icon: "🧒", label: "TK/PAUD", color: "from-pink-600 to-rose-600" },
  SD: { icon: "📚", label: "Sekolah Dasar", color: "from-blue-600 to-cyan-600" },
  SMP: { icon: "🔬", label: "Sekolah Menengah Pertama", color: "from-indigo-600 to-violet-600" },
  SMA: { icon: "🎓", label: "Sekolah Menengah Atas", color: "from-amber-600 to-orange-600" },
  SMK: { icon: "🔧", label: "Sekolah Menengah Kejuruan", color: "from-slate-600 to-zinc-600" },
};

export default function MateriPage() {
  const [selectedJenjang, setSelectedJenjang] = useState<Jenjang>("SD");
  const [selectedModule, setSelectedModule] = useState<Partial<ModulAjar> | null>(null);
  const contentIndex = getContentIndex();

  const modules = allContentModules[selectedJenjang] || [];
  const currentJenjangInfo = JENJANG_LABELS[selectedJenjang];

  // Group modules by subject
  const groupedBySubject = modules.reduce((acc, m) => {
    const subject = m.identitas?.mapel || "Lainnya";
    if (!acc[subject]) acc[subject] = [];
    acc[subject].push(m);
    return acc;
  }, {} as Record<string, Partial<ModulAjar>[]>);

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
            <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">Bank Materi</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/leveling" className="text-sm text-neutral-400 hover:text-white transition-colors">Diagnostik</Link>
            <Link href="/modul-ajar" className="text-sm text-neutral-400 hover:text-white transition-colors">Modul Ajar</Link>
            <Link href="/materi" className="text-sm text-indigo-400 font-medium">Materi</Link>
            <Link href="/rapor" className="text-sm text-neutral-400 hover:text-white transition-colors">Rapor</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Bank Materi Pembelajaran</h1>
          <p className="text-sm text-neutral-400">
            Kumpulan materi lengkap untuk semua jenjang: TK/PAUD, SD, SMP, SMA, SMK
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
          {contentIndex.map((ci) => (
            <div
              key={ci.jenjang}
              onClick={() => setSelectedJenjang(ci.jenjang)}
              className={`cursor-pointer rounded-xl p-3 text-center border transition-all ${
                selectedJenjang === ci.jenjang
                  ? "bg-indigo-600/20 border-indigo-500/50"
                  : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
              }`}
            >
              <div className="text-xl mb-1">{JENJANG_LABELS[ci.jenjang].icon}</div>
              <div className="text-sm font-bold">{ci.jenjang}</div>
              <div className="text-lg font-bold text-indigo-400">{ci.total}</div>
              <div className="text-[10px] text-neutral-500">modul</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Module List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <span className={`bg-gradient-to-r ${currentJenjangInfo.color} text-white text-sm px-3 py-1 rounded-lg font-medium`}>
                {currentJenjangInfo.icon} {currentJenjangInfo.label}
              </span>
              <span className="text-xs text-neutral-500">{modules.length} modul tersedia</span>
            </div>

            {Object.entries(groupedBySubject).map(([subject, mods]) => (
              <div key={subject}>
                <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2 mt-4">
                  {subject}
                </h3>
                <div className="space-y-2">
                  {mods.map((mod, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedModule(mod)}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        selectedModule === mod
                          ? "bg-indigo-500/10 border-indigo-500/30"
                          : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium text-neutral-200">
                            {mod.identitas?.judul}
                          </div>
                          <div className="text-[10px] text-neutral-500 mt-0.5">
                            {mod.identitas?.level} &bull; {mod.identitas?.durasi_menit} menit &bull; {mod.identitas?.prasyarat?.length || 0} prasyarat
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/tutor?topic=${encodeURIComponent(mod.identitas?.judul || "")}&subject=${mod.identitas?.mapel || ""}&grade=${selectedJenjang}`}
                            className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded hover:bg-indigo-500/30 transition-all"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Buka di Tutor
                          </Link>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Module Detail */}
          <div className="space-y-4">
            {selectedModule ? (
              <>
                {/* Identity */}
                <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-indigo-400 mb-3">
                    📋 {selectedModule.identitas?.judul}
                  </h3>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Jenjang</span>
                      <span className="text-neutral-300">{selectedModule.identitas?.jenjang}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Level</span>
                      <span className="text-neutral-300">{selectedModule.identitas?.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Mapel</span>
                      <span className="text-neutral-300">{selectedModule.identitas?.mapel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Durasi</span>
                      <span className="text-neutral-300">{selectedModule.identitas?.durasi_menit} menit</span>
                    </div>
                  </div>

                  {selectedModule.identitas?.prasyarat && selectedModule.identitas.prasyarat.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-neutral-700">
                      <div className="text-[10px] text-neutral-500 uppercase mb-1">Prasyarat</div>
                      <div className="flex flex-wrap gap-1">
                        {selectedModule.identitas.prasyarat.map((p, i) => (
                          <span key={i} className="text-[10px] bg-neutral-700 text-neutral-400 px-2 py-0.5 rounded">{p}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Tujuan Pembelajaran */}
                {selectedModule.tujuan_pembelajaran && selectedModule.tujuan_pembelajaran.length > 0 && (
                  <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-5">
                    <h3 className="text-xs font-semibold text-green-400 mb-3">🎯 Tujuan Pembelajaran</h3>
                    <ol className="list-decimal list-inside space-y-1.5">
                      {selectedModule.tujuan_pembelajaran.map((t, i) => (
                        <li key={i} className="text-xs text-neutral-300 leading-relaxed">{t}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Materi Inti Preview */}
                {selectedModule.materi_inti && (
                  <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-5">
                    <h3 className="text-xs font-semibold text-amber-400 mb-3">📖 Materi Inti</h3>
                    <div className="text-xs text-neutral-300 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                      {selectedModule.materi_inti}
                    </div>
                  </div>
                )}

                {/* Open in Tutor */}
                <Link
                  href={`/tutor?topic=${encodeURIComponent(selectedModule.identitas?.judul || "")}&subject=${selectedModule.identitas?.mapel || ""}&grade=${selectedModule.identitas?.jenjang || ""}`}
                  className="block w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl text-sm font-medium transition-all text-center"
                >
                  Buka di Tutor AI
                </Link>
              </>
            ) : (
              <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-8 text-center">
                <div className="text-4xl mb-3">📖</div>
                <p className="text-sm text-neutral-500">
                  Pilih modul dari daftar untuk melihat detail materi
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
