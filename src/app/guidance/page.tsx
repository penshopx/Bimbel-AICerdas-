"use client";

import { useState } from "react";
import Link from "next/link";

type Paket = "map" | "sprint" | "full-cycle";
type Negara = "australia" | "us" | "uk" | "singapura";

interface PaketInfo {
  id: Paket;
  label: string;
  durasi: string;
  tagline: string;
  harga_range: string;
  deliverables: string[];
  cocok: string;
  color: string;
}

const PAKET: PaketInfo[] = [
  {
    id: "map",
    label: "Global Map",
    durasi: "2 minggu",
    tagline: "Kunci arah & jalur",
    harga_range: "Sesuai kebutuhan",
    deliverables: [
      "Profil siswa (minat-bakat-nilai-constraint keluarga)",
      "Rekomendasi jalur negara + risk level (aman/menengah/ambisius)",
      "Shortlist kampus/program 6-12 opsi",
      "Timeline persiapan + checklist dokumen v1",
      "1x sesi orang tua (alignment ekspektasi & budget)",
    ],
    cocok: "Keluarga yang butuh keputusan cepat dan rencana masuk akal",
    color: "from-blue-600 to-cyan-600",
  },
  {
    id: "sprint",
    label: "Application Sprint",
    durasi: "6-10 minggu",
    tagline: "Dokumen submit-ready",
    harga_range: "Sesuai kebutuhan",
    deliverables: [
      "Semua Global Map, plus:",
      "Kerangka cerita personal narrative",
      "Personal Statement/Essay (3-5 iterasi)",
      "CV/Activities list (2-3 iterasi)",
      "Briefing rekomendasi (template untuk pemberi)",
      "Checklist submission final + readiness review",
    ],
    cocok: "Keluarga yang sudah mengunci jalur dan ingin eksekusi dokumen cepat & rapi",
    color: "from-amber-600 to-orange-600",
  },
  {
    id: "full-cycle",
    label: "Full Cycle",
    durasi: "3-6 bulan",
    tagline: "End-to-end sampai submit",
    harga_range: "Sesuai kebutuhan",
    deliverables: [
      "Semua Sprint, plus:",
      "Check-in rutin (mingguan/dua mingguan)",
      "Penyesuaian strategi shortlist",
      "Simulasi interview (jika relevan)",
      "Parent update berkala (status + risiko + next actions)",
      "Mental readiness plan + accountability",
    ],
    cocok: "Keluarga yang ingin pendampingan lengkap, minim kebingungan, progres terjaga",
    color: "from-purple-600 to-fuchsia-600",
  },
];

const TRACKS: { id: Negara; label: string; icon: string; desc: string; color: string }[] = [
  { id: "australia", label: "Australia", icon: "🇦🇺", desc: "Pathway fleksibel, perencanaan rapi", color: "from-green-600 to-emerald-600" },
  { id: "uk", label: "Inggris (UK)", icon: "🇬🇧", desc: "Personal statement & referensi kuat", color: "from-blue-600 to-indigo-600" },
  { id: "us", label: "Amerika (US)", icon: "🇺🇸", desc: "Dokumen paling intensif + storytelling", color: "from-red-600 to-rose-600" },
  { id: "singapura", label: "Singapura", icon: "🇸🇬", desc: "Kompetitif, strategi & deadline ketat", color: "from-cyan-600 to-teal-600" },
];

export default function GuidancePage() {
  const [selectedPaket, setSelectedPaket] = useState<Paket>("map");
  const [selectedTrack, setSelectedTrack] = useState<Negara | null>(null);

  const currentPaket = PAKET.find((p) => p.id === selectedPaket)!;

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">CerdasAI</Link>
            <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full font-semibold">Global Guidance</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/chat" className="text-sm text-neutral-400 hover:text-white transition-colors">Chatbot</Link>
            <Link href="/bimtest" className="text-sm text-neutral-400 hover:text-white transition-colors">BimTest</Link>
            <Link href="/guidance" className="text-sm text-purple-400 font-medium">Global Guidance</Link>
            <Link href="/parent" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard Ortu</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4">
        {/* HERO */}
        <section className="py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 text-xs text-purple-300 mb-6">
            Konsultasi Penjurusan & Studi Luar Negeri
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Global Guidance:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Persiapan Studi Luar Negeri
            </span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto mb-8">
            Program hybrid untuk kelas 12 & alumni. Fokus pada kejelasan arah, kesiapan mental,
            dan dokumen yang submit-ready (timeline terjaga, progres terukur).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className="text-2xl mb-1">🎯</div>
              <div className="text-xs text-neutral-300">Jalur & jurusan dikunci lewat profiling + decision framework</div>
            </div>
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className="text-2xl mb-1">📋</div>
              <div className="text-xs text-neutral-300">Timeline jelas + check-in rutin (orang tua selalu tahu progres)</div>
            </div>
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className="text-2xl mb-1">✍️</div>
              <div className="text-xs text-neutral-300">Dokumen intensif: essay, CV, rekomendasi, portofolio</div>
            </div>
          </div>
          <Link href="/intake" className="inline-block bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-xl text-sm font-bold transition-all shadow-lg shadow-purple-500/20">
            Jadwalkan Sesi Awal (Orang Tua)
          </Link>
        </section>

        {/* TRACK NEGARA */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-4">Track Negara</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {TRACKS.map((track) => (
              <button
                key={track.id}
                onClick={() => setSelectedTrack(selectedTrack === track.id ? null : track.id)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  selectedTrack === track.id
                    ? `bg-gradient-to-br ${track.color} border-transparent shadow-lg`
                    : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
                }`}
              >
                <div className="text-2xl mb-2">{track.icon}</div>
                <div className="text-sm font-bold">{track.label}</div>
                <div className="text-[10px] text-neutral-400 mt-1">{track.desc}</div>
              </button>
            ))}
          </div>
          {selectedTrack && (
            <div className="mt-3 bg-neutral-800/30 border border-neutral-700 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-neutral-300 mb-2">Detail {TRACKS.find((t) => t.id === selectedTrack)?.label}</h3>
              {selectedTrack === "australia" && (
                <div className="text-xs text-neutral-400 space-y-1">
                  <p>Lebih fleksibel jalur (direct vs pathway). Eksekusi rapi + dokumen + timeline disiplin biasanya menang.</p>
                  <p>Requirement umum: akademik (rapor/transkrip), bahasa (IELTS/TOEFL), dokumen identitas (paspor).</p>
                  <p>Jalur: Direct S1, Foundation, Diploma, Pathway Program.</p>
                </div>
              )}
              {selectedTrack === "uk" && (
                <div className="text-xs text-neutral-400 space-y-1">
                  <p>Writing dan konsistensi narasi jurusan sangat penting. Timeline & quality control dokumen harus ketat.</p>
                  <p>Requirement umum: akademik, bahasa (IELTS), Personal Statement, referensi akademik.</p>
                  <p>Jalur: Direct S1, Foundation Year, International Year One.</p>
                </div>
              )}
              {selectedTrack === "us" && (
                <div className="text-xs text-neutral-400 space-y-1">
                  <p>Paling berat di dokumen dan storytelling. Harus ada sistem produksi dokumen + quality control + manajemen stres.</p>
                  <p>Requirement umum: SAT/ACT, TOEFL/Duolingo, Essay, Activities, Recommendations.</p>
                  <p>Jalur: Direct S1 (paling umum), Community College Transfer.</p>
                </div>
              )}
              {selectedTrack === "singapura" && (
                <div className="text-xs text-neutral-400 space-y-1">
                  <p>Kompetitif. Kuat di akademik + bukti aktivitas + strategi timeline. Screening awal harus tegas.</p>
                  <p>Requirement umum: akademik kuat, IELTS/TOEFL, portfolio of evidence, interview.</p>
                  <p>Jalur: Direct S1 (NUS/NTU/SMU/SUTD).</p>
                </div>
              )}
            </div>
          )}
        </section>

        {/* PAKET LAYANAN */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-4">Pilih Paket</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PAKET.map((paket) => (
              <button
                key={paket.id}
                onClick={() => setSelectedPaket(paket.id)}
                className={`p-5 rounded-xl border text-left transition-all ${
                  selectedPaket === paket.id
                    ? `bg-gradient-to-br ${paket.color} border-transparent shadow-lg`
                    : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
                }`}
              >
                <div className="text-xs text-neutral-400 mb-1">{paket.tagline}</div>
                <div className="text-lg font-bold">{paket.label}</div>
                <div className="text-xs text-neutral-300 mt-1">{paket.durasi}</div>
                <div className="mt-3 space-y-1">
                  {paket.deliverables.slice(0, 4).map((d, i) => (
                    <div key={i} className="text-[10px] text-neutral-400 flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" /> {d}
                    </div>
                  ))}
                  {paket.deliverables.length > 4 && (
                    <div className="text-[10px] text-neutral-500">+{paket.deliverables.length - 4} deliverables lainnya</div>
                  )}
                </div>
                <div className="text-[10px] text-neutral-500 mt-3 border-t border-neutral-700 pt-2">
                  Cocok untuk: {paket.cocok}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* DETAIL PAKET */}
        <section className="mb-10">
          <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">Detail: {currentPaket.label} ({currentPaket.durasi})</h3>

            {currentPaket.id === "map" && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-purple-400 mb-2">Minggu 1</h4>
                  <ul className="space-y-1 text-xs text-neutral-400">
                    <li>Kickoff keluarga (orang tua + siswa)</li>
                    <li>Profiling: minat-bakat-nilai-constraint-budget-timeline</li>
                    <li>Output: Profil siswa + decision framework</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-purple-400 mb-2">Minggu 2</h4>
                  <ul className="space-y-1 text-xs text-neutral-400">
                    <li>Strategy: jalur negara realistis (primary/secondary)</li>
                    <li>Shortlist kampus/program + requirement snapshot</li>
                    <li>Timeline & checklist dokumen v1</li>
                    <li>Output: Shortlist 6-12 opsi + rekomendasi paket lanjut</li>
                  </ul>
                </div>
              </div>
            )}

            {currentPaket.id === "sprint" && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { minggu: "Minggu 1", kegiatan: "Strategi & shortlist final", output: "Submission plan" },
                    { minggu: "Minggu 2", kegiatan: "CV/Activities + profil narasi", output: "CV draft + folder bukti" },
                    { minggu: "Minggu 3-4", kegiatan: "Writing pack (essay/PS)", output: "PS final + checklist format" },
                    { minggu: "Minggu 5", kegiatan: "Bahasa & compliance check", output: "Document completeness score" },
                    { minggu: "Minggu 6-8", kegiatan: "Submission readiness", output: "Submit-ready set" },
                  ].map((item) => (
                    <div key={item.minggu} className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                      <div className="text-xs font-semibold text-amber-400">{item.minggu}</div>
                      <div className="text-[10px] text-neutral-300 mt-1">{item.kegiatan}</div>
                      <div className="text-[10px] text-neutral-500 mt-1">Output: {item.output}</div>
                    </div>
                  ))}
                </div>
                <div className="text-xs text-neutral-500 bg-neutral-900/50 rounded-lg p-3 border border-neutral-700">
                  <strong>Aturan iterasi:</strong> Personal Statement max 3-5 iterasi, CV max 2-3 iterasi. SLA review: 24-48 jam kerja.
                </div>
              </div>
            )}

            {currentPaket.id === "full-cycle" && (
              <div className="space-y-3">
                <div className="text-xs text-neutral-400">
                  Full Cycle mencakup semua deliverables Global Map + Application Sprint, ditambah:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { icon: "📅", label: "Check-in Rutin", desc: "Mingguan/dua mingguan" },
                    { icon: "🔄", label: "Penyesuaian Strategi", desc: "Shortlist menyesuaikan progres" },
                    { icon: "🎤", label: "Simulasi Interview", desc: "Jika relevan untuk program" },
                    { icon: "👨‍👩‍👧", label: "Parent Update", desc: "Berkala: status, risiko, next actions" },
                    { icon: "🧠", label: "Mental Readiness", desc: "Rutinitas, anti-overwhelm, accountability" },
                    { icon: "✅", label: "Buffer Deadline", desc: "3-7 hari sebelum deadline resmi" },
                  ].map((item) => (
                    <div key={item.label} className="bg-neutral-900/50 rounded-lg p-3 border border-neutral-700 text-center">
                      <div className="text-xl mb-1">{item.icon}</div>
                      <div className="text-xs font-semibold text-neutral-200">{item.label}</div>
                      <div className="text-[10px] text-neutral-500">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/intake" className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-purple-500/20">
                Daftar {currentPaket.label}
              </Link>
              <Link href="/parent" className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-6 py-2.5 rounded-xl text-sm font-medium transition-all border border-neutral-700">
                Lihat Contoh Dashboard Ortu
              </Link>
            </div>
          </div>
        </section>

        {/* JANJI PRODUK */}
        <section className="mb-10">
          <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-lg font-bold mb-3 text-center">Janji Kami</h2>
            <p className="text-sm text-neutral-300 text-center max-w-2xl mx-auto">
              Kami tidak menjanjikan &quot;pasti diterima&quot;. Kami memastikan keputusan rasional, timeline terjaga,
              dan dokumen submit-ready dengan pendampingan intensif.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl mb-2">📊</div>
                <div className="text-xs text-neutral-300">Progres terukur setiap minggu</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">📋</div>
                <div className="text-xs text-neutral-300">Timeline dengan buffer internal</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">✍️</div>
                <div className="text-xs text-neutral-300">Dokumen submit-ready dengan iterasi terkontrol</div>
              </div>
            </div>
            <div className="text-center mt-6">
              <Link href="/intake" className="inline-block bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-xl text-sm font-bold transition-all">
                Mulai dari Sesi Awal Orang Tua
              </Link>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-neutral-800 py-8 text-center text-xs text-neutral-600 mb-8">
          Global Guidance by CerdasAI &bull; Konsultasi Penjurusan & Studi Luar Negeri (AU/US/UK/SG)
        </footer>
      </div>
    </div>
  );
}
