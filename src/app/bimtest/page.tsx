"use client";

import { useState } from "react";
import Link from "next/link";
import { ThemeToggleInline } from "@/components/ThemeToggle";

type Rumpun = "saintek" | "soshum";
type Durasi = 14 | 30 | 60;

interface TrackInfo {
  id: string;
  label: string;
  icon: string;
  desc: string;
  focus: string;
  mapel: string[];
  color: string;
  bgColor: string;
}

const SAINTEK_TRACKS: TrackInfo[] = [
  { id: "teknik-it", label: "Teknik / IT", icon: "⚙️", desc: "Quant-heavy: Matematika + Fisika dominan", focus: "Kecepatan & akurasi hitung, aljabar lanjut, logika kuantitatif", mapel: ["Matematika", "Fisika", "Kimia dasar", "Penalaran Umum"], color: "from-blue-600 to-cyan-600", bgColor: "bg-blue-500/10 border-blue-500/30" },
  { id: "kedokteran", label: "Kedokteran / Kesehatan", icon: "🏥", desc: "Bio-Chem heavy: Biologi + Kimia dominan", focus: "Pemahaman konsep mendalam Bio/Kimia + ketelitian detail", mapel: ["Biologi", "Kimia", "Matematika", "Penalaran Umum"], color: "from-green-600 to-emerald-600", bgColor: "bg-green-500/10 border-green-500/30" },
  { id: "saintek-balanced", label: "Saintek Balanced", icon: "📊", desc: "Semua mapel rata — untuk yang belum yakin", focus: "Penutupan gap merata + temukan pengungkit skor tertinggi", mapel: ["Matematika", "Fisika", "Kimia", "Biologi"], color: "from-indigo-600 to-violet-600", bgColor: "bg-indigo-500/10 border-indigo-500/30" },
];

const SOSHUM_TRACKS: TrackInfo[] = [
  { id: "ekonomi-bisnis", label: "Ekonomi / Bisnis", icon: "📈", desc: "Data + reasoning: Ekonomi dominan", focus: "Interpretasi data/grafik + logika pilihan ekonomis", mapel: ["Ekonomi", "Matematika", "Geografi", "Penalaran Umum"], color: "from-amber-600 to-orange-600", bgColor: "bg-amber-500/10 border-amber-500/30" },
  { id: "hukum-sospol", label: "Hukum / Sospol", icon: "⚖️", desc: "Verbal + argument: Geo/Sosio/Sejarah dominan", focus: "Pemahaman bacaan, penalaran argumentatif, eliminasi opsi", mapel: ["Sosiologi", "Sejarah", "Geografi", "Penalaran Umum"], color: "from-rose-600 to-pink-600", bgColor: "bg-rose-500/10 border-rose-500/30" },
  { id: "soshum-balanced", label: "Soshum Balanced", icon: "📚", desc: "Semua mapel rata — untuk semua jurusan soshum", focus: "Peta indikator lintas mapel + prioritas mingguan fleksibel", mapel: ["Ekonomi", "Sosiologi", "Sejarah", "Geografi"], color: "from-purple-600 to-fuchsia-600", bgColor: "bg-purple-500/10 border-purple-500/30" },
];

const DURASI_INFO: Record<Durasi, { label: string; tagline: string; desc: string; fitur: string[]; fases: { name: string; days: string; focus: string }[] }> = {
  14: {
    label: "14 Hari",
    tagline: "Last-mile boost",
    desc: "Fokus pengungkit skor terbesar untuk finishing. Skor harus naik dalam 2 minggu.",
    fitur: ["Diagnostik cepat 25 soal + baseline skor", "Fokus 3-5 indikator pengungkit terbesar", "Tryout mini setiap 5 hari + bedah cepat", "Retest untuk konfirmasi naik"],
    fases: [
      { name: "Diagnosa & Fokus", days: "1-2", focus: "Baseline skor + peta 5 indikator pengungkit" },
      { name: "Drill Intensif", days: "3-10", focus: "Daily mission: drill prioritas + antidote practice" },
      { name: "Simulasi & Finalisasi", days: "11-14", focus: "Tryout lengkap + strategi waktu + mental checklist" },
    ],
  },
  30: {
    label: "30 Hari",
    tagline: "Score climb terstruktur",
    desc: "Peningkatan skor terukur + penutupan gap lebih luas. Program komprehensif.",
    fitur: ["Diagnostik lengkap + peta indikator semua mapel", "Rotasi prioritas mingguan adaptif", "Tryout mingguan + retest per indikator", "Weekly report lengkap + playbook kesalahan"],
    fases: [
      { name: "Foundation & Diagnosis", days: "1-7", focus: "Baseline + peta gap + prioritasi mingguan" },
      { name: "Intensifikasi", days: "8-23", focus: "Daily mission + tryout mingguan + remedial indikator" },
      { name: "Simulasi & Stamina", days: "24-30", focus: "Full tryout + strategi waktu + mental prep" },
    ],
  },
  60: {
    label: "60 Hari",
    tagline: "Mastery + stamina tryout",
    desc: "Progress stabil, tahan tekanan ujian, fondasi akademik kuat. Program premium.",
    fitur: ["3 fase terstruktur: Foundation → Intensification → Simulation", "Mixed practice lintas mapel lebih banyak", "Tryout lengkap + analitik mendalam per sesi", "Grafik tren progres 60 hari + recovery plan"],
    fases: [
      { name: "Foundation", days: "1-20", focus: "Perbaiki prasyarat + kuatkan konsep inti per mapel" },
      { name: "Intensification", days: "21-45", focus: "Drill HOTS + tryout mingguan + rotasi prioritas" },
      { name: "Simulation", days: "46-60", focus: "Full tryout + simulasi stamina + finalisasi strategi" },
    ],
  },
};

const READINESS_MOCK = {
  overall: 62,
  target: 750,
  current: 680,
  mapel: [
    { name: "Penalaran Umum", score: 75, target: 80, color: "bg-green-400" },
    { name: "Matematika", score: 58, target: 75, color: "bg-yellow-400" },
    { name: "Fisika", score: 52, target: 70, color: "bg-orange-400" },
    { name: "Kimia", score: 48, target: 70, color: "bg-orange-400" },
    { name: "Biologi", score: 65, target: 72, color: "bg-yellow-400" },
  ],
};

const DAILY_MISSIONS = [
  { type: "🎯 Drill", title: "Hukum Newton & FBD", desc: "15 soal bertingkat LOTS→MOTS→HOTS", duration: "20 mnt", urgent: true },
  { type: "🔧 Antidote", title: "Kimia: Konsep Mol (remedial)", desc: "Latihan micro berdasarkan error pattern kamu", duration: "15 mnt", urgent: true },
  { type: "📝 Mixed", title: "Mixed Practice: Penalaran + Mat", desc: "10 soal lintas indikator untuk stamina", duration: "12 mnt", urgent: false },
];

export default function BimTestPage() {
  const [rumpun, setRumpun] = useState<Rumpun>("saintek");
  const [durasi, setDurasi] = useState<Durasi>(30);
  const [selectedTrack, setSelectedTrack] = useState<string>("saintek-balanced");
  const [activeTab, setActiveTab] = useState<"program" | "readiness" | "daily">("program");

  const tracks = rumpun === "saintek" ? SAINTEK_TRACKS : SOSHUM_TRACKS;
  const durasiInfo = DURASI_INFO[durasi];
  const selectedTrackInfo = tracks.find((t) => t.id === selectedTrack);

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
            <span className="text-xs bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full border border-red-500/30 font-semibold">BimTest UTBK</span>
          </div>
          <nav className="flex items-center gap-3">
            <Link href="/chat" className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors hidden sm:block">Chatbot</Link>
            <Link href="/leveling" className="text-sm text-neutral-400 hover:text-white transition-colors hidden sm:block">Diagnostik</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors hidden sm:block">Dashboard</Link>
            <ThemeToggleInline />
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4">
        {/* HERO */}
        <section className="py-14 text-center">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-1.5 text-xs text-red-300 mb-6">
            <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            Bootcamp UTBK / SNBT by CerdasAI
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            BimTest UTBK:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              Naik Skor Terukur
            </span>{" "}
            dalam {durasiInfo.label}
          </h1>
          <p className="text-base text-neutral-400 max-w-2xl mx-auto mb-8">
            Bukan tryout yang berhenti di angka. Siklus <strong className="text-neutral-200">Tryout → Bedah → Remedial → Retest</strong> sampai setiap indikator benar-benar naik dan tervalidasi.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { icon: "📊", title: "Diagnosa Terlebih Dahulu", desc: "Peta indikator merah/kuning/hijau sebelum mulai" },
              { icon: "🔄", title: "Loop Perbaikan", desc: "Tryout → Bedah → Remedial → Retest, bukan satu arah" },
              { icon: "🎯", title: "Readiness Meter", desc: "Progress terlihat setiap minggu menuju target skor" },
            ].map((item) => (
              <div key={item.title} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-left">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="text-xs font-bold text-neutral-200 mb-1">{item.title}</div>
                <div className="text-[10px] text-neutral-500">{item.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CONFIG SECTION */}
        <div className="space-y-8 mb-10">
          {/* Step 1: Rumpun */}
          <section>
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
              <span className="text-red-400">STEP 1</span> — Pilih Rumpun
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { id: "saintek", icon: "🔬", label: "Saintek (IPA)", mapel: "Mat, Fisika, Kimia, Biologi", jurusan: "Teknik, Kedokteran, Farmasi, Informatika, MIPA, dll.", active: "bg-blue-600/20 border-blue-500/50 shadow-blue-500/10" },
                { id: "soshum", icon: "🌍", label: "Soshum (IPS)", mapel: "Ekonomi, Geografi, Sosiologi, Sejarah", jurusan: "Ekonomi, Hukum, Ilmu Politik, Komunikasi, Psikologi, dll.", active: "bg-amber-600/20 border-amber-500/50 shadow-amber-500/10" },
              ].map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    setRumpun(r.id as Rumpun);
                    setSelectedTrack(r.id === "saintek" ? "saintek-balanced" : "soshum-balanced");
                  }}
                  className={`p-6 rounded-2xl border-2 text-left transition-all ${
                    rumpun === r.id
                      ? `${r.active} shadow-lg`
                      : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{r.icon}</span>
                    {rumpun === r.id && <span className="text-[10px] font-bold text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded-full">Dipilih ✓</span>}
                  </div>
                  <div className="text-base font-bold mb-1">{r.label}</div>
                  <div className="text-xs text-neutral-400 mb-2">{r.mapel}</div>
                  <div className="text-[10px] text-neutral-600">{r.jurusan}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Step 2: Track */}
          <section>
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
              <span className="text-red-400">STEP 2</span> — Pilih Track ({rumpun === "saintek" ? "Saintek" : "Soshum"})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {tracks.map((track) => (
                <button
                  key={track.id}
                  onClick={() => setSelectedTrack(track.id)}
                  className={`p-5 rounded-2xl border-2 text-left transition-all ${
                    selectedTrack === track.id
                      ? `bg-gradient-to-br ${track.color} border-transparent shadow-lg`
                      : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-2xl">{track.icon}</span>
                    {selectedTrack === track.id && <span className="text-[9px] font-bold text-white/80 bg-black/20 px-1.5 py-0.5 rounded">AKTIF</span>}
                  </div>
                  <div className="text-sm font-bold mb-1">{track.label}</div>
                  <div className="text-[10px] text-white/70 mb-2">{track.desc}</div>
                  <div className="text-[10px] text-white/50 mb-3">{track.focus}</div>
                  <div className="flex flex-wrap gap-1">
                    {track.mapel.map((m) => (
                      <span key={m} className="text-[9px] bg-black/20 text-white/70 px-1.5 py-0.5 rounded-full">{m}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-3 text-xs text-neutral-500 bg-neutral-800/30 rounded-xl p-3 border border-neutral-700">
              <strong className="text-neutral-400">Hybrid System:</strong> Track dapat dikoreksi otomatis berdasarkan hasil diagnostik. Tersedia opsi Dual-Track (track utama + clinic pendamping untuk bottleneck spesifik).
            </div>
          </section>

          {/* Step 3: Durasi */}
          <section>
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
              <span className="text-red-400">STEP 3</span> — Pilih Durasi
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {([14, 30, 60] as Durasi[]).map((d) => {
                const info = DURASI_INFO[d];
                return (
                  <button
                    key={d}
                    onClick={() => setDurasi(d)}
                    className={`p-5 rounded-2xl border-2 text-left transition-all ${
                      durasi === d
                        ? "bg-red-600/20 border-red-500/60 shadow-lg shadow-red-500/10"
                        : "bg-neutral-800/30 border-neutral-700 hover:border-neutral-600"
                    }`}
                  >
                    <div className="text-xs font-bold text-red-400 mb-1">{info.tagline.toUpperCase()}</div>
                    <div className="text-2xl font-bold mb-1">{d} Hari</div>
                    <div className="text-xs text-neutral-400 mb-3 leading-relaxed">{info.desc}</div>
                    <div className="space-y-1">
                      {info.fitur.map((f, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[10px] text-neutral-500">
                          <span className="text-red-400 mt-0.5 flex-shrink-0">•</span> {f}
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* PROGRAM DETAIL TABS */}
        {selectedTrackInfo && (
          <section className="mb-10">
            {/* Summary bar */}
            <div className="bg-gradient-to-br from-red-600/20 via-orange-600/10 to-amber-600/20 border border-red-500/30 rounded-2xl p-5 mb-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-neutral-500 mb-2">Program yang Dipilih</div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{rumpun === "saintek" ? "🔬" : "🌍"}</span>
                      <span className="text-sm font-bold text-neutral-100">{rumpun === "saintek" ? "Saintek" : "Soshum"}</span>
                    </div>
                    <span className="text-neutral-600">·</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">{selectedTrackInfo.icon}</span>
                      <span className="text-sm font-semibold text-neutral-200">{selectedTrackInfo.label}</span>
                    </div>
                    <span className="text-neutral-600">·</span>
                    <span className="text-sm font-bold text-red-400">{durasiInfo.label}</span>
                    <span className="text-xs text-neutral-600">({durasiInfo.tagline})</span>
                  </div>
                </div>
                <Link
                  href={`/chat?topic=BimTest+${rumpun === "saintek" ? "Saintek" : "Soshum"}+${selectedTrackInfo.label}&durasi=${durasi}`}
                  className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg shadow-red-500/20"
                >
                  Mulai BimTest Sekarang →
                </Link>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-neutral-800/50 border border-neutral-700 rounded-xl p-1 mb-5">
              {[
                { key: "program", label: "📋 Struktur Program" },
                { key: "readiness", label: "📊 Readiness Meter" },
                { key: "daily", label: "🎯 Daily Mission" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={`flex-1 text-xs font-medium py-2 rounded-lg transition-all ${
                    activeTab === tab.key ? "bg-red-600 text-white" : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB: Program Structure */}
            {activeTab === "program" && (
              <div className="space-y-4">
                {/* Fase */}
                <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-5">
                  <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">Fase Program {durasiInfo.label}</div>
                  <div className="space-y-3">
                    {durasiInfo.fases.map((fase, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-600/20 border border-red-500/30 flex items-center justify-center text-xs font-bold text-red-400">{i + 1}</div>
                        <div>
                          <div className="text-xs font-bold text-neutral-100 mb-0.5">{fase.name} <span className="text-neutral-500 font-normal">(Hari {fase.days})</span></div>
                          <div className="text-xs text-neutral-400">{fase.focus}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Daily & Weekly Loop */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
                    <div className="text-xs font-semibold text-red-400 mb-3">🔄 Daily Loop (Setiap Hari)</div>
                    <div className="space-y-2">
                      {[
                        { icon: "🎯", label: "Drill Prioritas", desc: "Soal indikator merah/kuning LOTS→MOTS→HOTS", time: "15-25 mnt" },
                        { icon: "🔧", label: "Antidote Practice", desc: "Latihan berbasis error pattern personal", time: "10-20 mnt" },
                        { icon: "📝", label: "Mixed Practice", desc: "Soal lintas indikator untuk stamina", time: "10-15 mnt" },
                      ].map((item) => (
                        <div key={item.label} className="flex items-start gap-2 bg-neutral-900/50 rounded-lg p-2.5">
                          <span className="text-sm flex-shrink-0">{item.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between">
                              <div className="text-xs font-semibold text-neutral-200">{item.label}</div>
                              <div className="text-[9px] text-neutral-600">{item.time}</div>
                            </div>
                            <div className="text-[10px] text-neutral-500">{item.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
                    <div className="text-xs font-semibold text-amber-400 mb-3">📅 Weekly Loop (Setiap Minggu)</div>
                    <div className="space-y-2">
                      {[
                        { hari: "Sen–Jum", kegiatan: "Daily Mission 3 blok per hari" },
                        { hari: "Sabtu", kegiatan: "Tryout + Bedah Soal AI otomatis" },
                        { hari: "Minggu", kegiatan: "Weekly Report + re-plan + Recovery (jika bolong)" },
                      ].map((item) => (
                        <div key={item.hari} className="flex items-start gap-2 bg-neutral-900/50 rounded-lg p-2.5">
                          <div className="text-[10px] font-bold text-amber-400 w-16 flex-shrink-0">{item.hari}</div>
                          <div className="text-[10px] text-neutral-400">{item.kegiatan}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Difference */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
                    <div className="text-xs font-semibold text-neutral-500 mb-3">❌ Tryout Biasa</div>
                    <ul className="space-y-1.5 text-xs text-neutral-600">
                      {["Soal → jawab → skor → selesai", "Tidak ada rencana perbaikan", "Tidak tahu harus latihan apa", "Skor stagnan meski tryout berkali-kali"].map((item) => (
                        <li key={item} className="flex items-start gap-1.5"><span className="text-red-600 flex-shrink-0">✗</span>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                    <div className="text-xs font-semibold text-red-400 mb-3">✅ BimTest UTBK</div>
                    <ul className="space-y-1.5 text-xs text-neutral-300">
                      {["Diagnosa → peta kelemahan → rencana harian", "Loop perbaikan: Tryout → Bedah → Remedial → Retest", "Retest untuk konfirmasi kenaikan per indikator", "Readiness meter + weekly report + playbook"].map((item) => (
                        <li key={item} className="flex items-start gap-1.5"><span className="text-emerald-400 flex-shrink-0">✓</span>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: Readiness Meter */}
            {activeTab === "readiness" && (
              <div className="space-y-4">
                {/* Overall */}
                <div className="bg-gradient-to-br from-red-600/15 to-orange-600/15 border border-red-500/30 rounded-2xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-xs text-neutral-500 mb-1">Readiness Score Keseluruhan</div>
                      <div className="text-4xl font-bold text-red-400 mb-1">{READINESS_MOCK.overall}%</div>
                      <div className="text-xs text-neutral-500">Skor estimasi saat ini: <span className="text-neutral-200 font-semibold">{READINESS_MOCK.current}</span> → Target: <span className="text-emerald-400 font-semibold">{READINESS_MOCK.target}</span></div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-neutral-500 mb-1">Gap menuju target</div>
                      <div className="text-2xl font-bold text-amber-400">+{READINESS_MOCK.target - READINESS_MOCK.current}</div>
                      <div className="text-[10px] text-neutral-600">poin lagi</div>
                    </div>
                  </div>
                  <div className="w-full bg-neutral-700 rounded-full h-3 mb-2">
                    <div className="h-3 rounded-full bg-gradient-to-r from-red-500 to-amber-500 transition-all" style={{ width: `${READINESS_MOCK.overall}%` }} />
                  </div>
                  <div className="flex justify-between text-[9px] text-neutral-600">
                    <span>0%</span>
                    <span>Target: 100%</span>
                  </div>
                </div>

                {/* Per mapel */}
                <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-5">
                  <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">Readiness Per Mata Pelajaran</div>
                  <div className="space-y-3">
                    {READINESS_MOCK.mapel.map((m) => {
                      const pct = Math.round((m.score / m.target) * 100);
                      const gap = m.target - m.score;
                      return (
                        <div key={m.name}>
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${m.color}`} />
                              <span className="text-xs font-medium text-neutral-200">{m.name}</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px]">
                              <span className={pct >= 80 ? "text-green-400" : pct >= 60 ? "text-yellow-400" : "text-orange-400"}>{m.score}</span>
                              <span className="text-neutral-600">/ target {m.target}</span>
                              {gap > 0 && <span className="text-red-400">(-{gap})</span>}
                            </div>
                          </div>
                          <div className="w-full bg-neutral-700 rounded-full h-2">
                            <div className={`h-2 rounded-full ${m.color} transition-all`} style={{ width: `${Math.min(100, pct)}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4 text-center">
                  <div className="text-xs text-neutral-500 mb-2">Ini adalah contoh Readiness Meter. Data asli tersedia setelah menyelesaikan diagnostik.</div>
                  <Link href="/leveling" className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl transition-colors font-medium">
                    Mulai Diagnostik untuk Data Asli →
                  </Link>
                </div>
              </div>
            )}

            {/* TAB: Daily Mission */}
            {activeTab === "daily" && (
              <div className="space-y-4">
                <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-0.5">Daily Mission — Hari Ini</div>
                      <div className="text-[10px] text-neutral-600">Otomatis dari indikator paling lemah · Track: {selectedTrackInfo?.label}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-amber-400">~47 mnt</div>
                      <div className="text-[10px] text-neutral-600">total waktu</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {DAILY_MISSIONS.map((mission, i) => (
                      <div key={i} className={`border rounded-xl p-4 ${mission.urgent ? "border-red-500/30 bg-red-500/10" : "border-neutral-700 bg-neutral-800/40"}`}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] font-bold text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded">{mission.type}</span>
                              {mission.urgent && <span className="text-[9px] font-bold text-red-400 bg-red-500/20 px-1.5 py-0.5 rounded-full">Prioritas</span>}
                            </div>
                            <div className="text-xs font-bold text-neutral-100 mb-1">{mission.title}</div>
                            <div className="text-[10px] text-neutral-500">{mission.desc}</div>
                          </div>
                          <div className="flex-shrink-0 text-right">
                            <div className="text-[10px] text-neutral-600 mb-2">{mission.duration}</div>
                            <Link href="/chat" className="text-[10px] bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors font-medium">
                              Kerjakan →
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { icon: "📊", label: "Readiness Meter", desc: "Progress menuju target skor per minggu" },
                    { icon: "📓", label: "Playbook Kesalahan", desc: "Pola error personal + antidote practice" },
                    { icon: "📈", label: "Weekly Report", desc: "Skor + tren + fokus minggu berikutnya" },
                  ].map((item) => (
                    <div key={item.label} className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4 text-center">
                      <div className="text-xl mb-2">{item.icon}</div>
                      <div className="text-xs font-semibold text-neutral-200 mb-1">{item.label}</div>
                      <div className="text-[10px] text-neutral-500">{item.desc}</div>
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <Link href="/chat" className="inline-block bg-red-600 hover:bg-red-500 text-white px-8 py-3.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-red-500/20">
                    Mulai Daily Mission Hari Ini →
                  </Link>
                </div>
              </div>
            )}
          </section>
        )}

        <footer className="border-t border-neutral-800 py-6 text-center text-xs text-neutral-700 mb-4">
          BimTest UTBK by CerdasAI · Bootcamp skor berbasis AI agentic · Siklus Tryout→Bedah→Remedial→Retest
        </footer>
      </div>
    </div>
  );
}
