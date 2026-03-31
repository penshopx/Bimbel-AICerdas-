"use client";

import { useState } from "react";
import Link from "next/link";
import { Subject, GradeLevel } from "@/types";
import { competencies } from "@/data/competencies";

const MASTERY_MAP: Record<string, number> = {
  "MATH.SMP7.ALG.OP.01": 85,
  "MATH.SMP7.ALG.LINEQ1.01": 72,
  "MATH.SMP8.ALG.LINEQ2.01": 55,
  "MATH.SMP8.ALG.FACTOR.01": 62,
  "MATH.SMP9.ALG.QUAD.EQ.01": 34,
  "MATH.SMP7-9.GEO.BAS.01": 70,
  "CHEM.SMA10.MOLE.CONCEPT.01": 60,
  "CHEM.SMA10.STOICH.EQ.01": 65,
  "CHEM.SMA10.STOICH.CALC.01": 48,
  "CHEM.SMA10.STOICH.LIMIT.01": 32,
  "CHEM.SMA11.ACIDBASE.01": 40,
  "PHYS.SMA10.KINEMATIC.01": 70,
  "PHYS.SMA10.FORCE.BASIC.01": 58,
  "PHYS.SMA10.FORCE.FBD.01": 38,
  "PHYS.SMA10.NEWTON.LAW2.01": 45,
  "BIO.SMA10.CELL.01": 58,
  "BIO.SMA10.GEN.BASIC.01": 48,
  "BIO.SMA11.GEN.MENDEL.01": 28,
};

const SUBJECTS_META: Record<string, { icon: string; color: string; grade: GradeLevel }> = {
  Matematika: { icon: "📐", color: "indigo", grade: "SMP" },
  Fisika: { icon: "⚡", color: "yellow", grade: "SMA" },
  Kimia: { icon: "🧪", color: "lime", grade: "SMA" },
  Biologi: { icon: "🧬", color: "emerald", grade: "SMA" },
};

const STREAK_DATA = [true, true, false, true, true, true, true];
const WEEKLY_SESSIONS = [
  { day: "Sen", minutes: 35, sessions: 2 },
  { day: "Sel", minutes: 0, sessions: 0 },
  { day: "Rab", minutes: 50, sessions: 3 },
  { day: "Kam", minutes: 40, sessions: 2 },
  { day: "Jum", minutes: 60, sessions: 3 },
  { day: "Sab", minutes: 25, sessions: 1 },
  { day: "Min", minutes: 0, sessions: 0 },
];

const ACTIVITY_FEED = [
  { topic: "SPLDV — Eliminasi", subject: "Matematika", score: 72, prevScore: 55, time: "1 jam lalu", icon: "📐", trend: "up", duration: "35 mnt", soal: 20, benar: 14 },
  { topic: "Stoikiometri: Pereaksi Pembatas", subject: "Kimia", score: 58, prevScore: 48, time: "kemarin", icon: "🧪", trend: "up", duration: "28 mnt", soal: 15, benar: 9 },
  { topic: "Hukum Newton II (Percepatan)", subject: "Fisika", score: 44, prevScore: 50, time: "2 hari lalu", icon: "⚡", trend: "down", duration: "42 mnt", soal: 18, benar: 8 },
  { topic: "Genetika Mendel — Dihibrid", subject: "Biologi", score: 32, prevScore: 35, time: "3 hari lalu", icon: "🧬", trend: "down", duration: "31 mnt", soal: 20, benar: 6 },
  { topic: "Faktorisasi Aljabar", subject: "Matematika", score: 65, prevScore: 58, time: "4 hari lalu", icon: "📐", trend: "up", duration: "25 mnt", soal: 12, benar: 8 },
  { topic: "Konsep Mol & Massa Molar", subject: "Kimia", score: 60, prevScore: 52, time: "5 hari lalu", icon: "🧪", trend: "up", duration: "38 mnt", soal: 15, benar: 9 },
  { topic: "GLB & GLBB — Kinematika", subject: "Fisika", score: 70, prevScore: 65, time: "6 hari lalu", icon: "⚡", trend: "up", duration: "20 mnt", soal: 10, benar: 7 },
];

const SPACED_REVIEW = [
  { topic: "SPLDV Substitusi", subject: "Matematika", dueIn: 0, score: 55, priority: "urgent" },
  { topic: "Konsep Mol", subject: "Kimia", dueIn: 0, score: 60, priority: "urgent" },
  { topic: "Gerak Lurus Beraturan", subject: "Fisika", dueIn: 1, score: 70, priority: "today" },
  { topic: "Struktur Sel", subject: "Biologi", dueIn: 2, score: 58, priority: "soon" },
  { topic: "Persamaan Kuadrat", subject: "Matematika", dueIn: 5, score: 34, priority: "upcoming" },
];

const RECOMMENDATIONS = [
  { priority: "🔴", label: "Remediasi Segera", topic: "Genetika Mendel (Dihibrid)", subject: "Biologi", score: 28, action: "Remedial", reason: "Skor <40 — perlu penguatan fundamental sebelum lanjut" },
  { priority: "🟠", label: "Kuatkan Pemahaman", topic: "Hukum Newton & FBD", subject: "Fisika", score: 38, action: "Latihan", reason: "Skor 38, sering muncul di soal UTBK — butuh variasi latihan" },
  { priority: "🟡", label: "Drill & Variasi", topic: "SPLDV Sistem Persamaan", subject: "Matematika", score: 55, action: "Drill", reason: "Sudah paham dasar, perlu percepatan dan soal HOTS" },
  { priority: "🔵", label: "Lanjut Topik", topic: "Reaksi Redoks → Elektrokimia", subject: "Kimia", score: 65, action: "Lanjut", reason: "Skor cukup — siap lanjut ke topik berikutnya" },
];

const LEARNING_PATH: Record<string, {
  chain: { topic: string; status: "done" | "active" | "locked"; score?: number; prerequisite?: string }[];
  nextRecommended: string;
  estimatedWeeks: number;
}> = {
  Matematika: {
    chain: [
      { topic: "Operasi Bilangan & Aljabar Dasar", status: "done", score: 85 },
      { topic: "Persamaan Linear Satu Variabel", status: "done", score: 72 },
      { topic: "SPLDV (Eliminasi & Substitusi)", status: "active", score: 55, prerequisite: "Persamaan Linear" },
      { topic: "Fungsi & Grafik Fungsi", status: "locked", prerequisite: "SPLDV" },
      { topic: "Persamaan Kuadrat", status: "locked", prerequisite: "Fungsi" },
      { topic: "Trigonometri", status: "locked", prerequisite: "Persamaan Kuadrat" },
      { topic: "Turunan & Integral", status: "locked", prerequisite: "Trigonometri" },
    ],
    nextRecommended: "SPLDV (Eliminasi & Substitusi)",
    estimatedWeeks: 6,
  },
  Fisika: {
    chain: [
      { topic: "Kinematika — GLB", status: "done", score: 70 },
      { topic: "Kinematika — GLBB", status: "done", score: 70 },
      { topic: "Gaya & Hukum Newton", status: "active", score: 45, prerequisite: "GLBB" },
      { topic: "Momentum & Impuls", status: "locked", prerequisite: "Hukum Newton" },
      { topic: "Energi & Usaha", status: "locked", prerequisite: "Momentum" },
      { topic: "Gelombang & Bunyi", status: "locked", prerequisite: "Energi" },
      { topic: "Listrik Statis & Dinamis", status: "locked", prerequisite: "Gelombang" },
    ],
    nextRecommended: "Gaya & Hukum Newton",
    estimatedWeeks: 7,
  },
  Kimia: {
    chain: [
      { topic: "Konsep Mol & Massa Molar", status: "done", score: 60 },
      { topic: "Stoikiometri Reaksi", status: "active", score: 48, prerequisite: "Konsep Mol" },
      { topic: "Pereaksi Pembatas", status: "active", score: 32, prerequisite: "Stoikiometri" },
      { topic: "Termokimia & Entalpi", status: "locked", prerequisite: "Stoikiometri" },
      { topic: "Kinetika Kimia", status: "locked", prerequisite: "Termokimia" },
      { topic: "Redoks & Elektrokimia", status: "locked", prerequisite: "Kinetika" },
      { topic: "Asam-Basa & Buffer", status: "active", score: 40, prerequisite: "Redoks" },
    ],
    nextRecommended: "Pereaksi Pembatas (Remediasi)",
    estimatedWeeks: 8,
  },
  Biologi: {
    chain: [
      { topic: "Sel & Organel", status: "done", score: 58 },
      { topic: "Metabolisme Sel (Fotosintesis & Respirasi)", status: "active", score: 48, prerequisite: "Sel" },
      { topic: "Mendel Monohibrid", status: "active", score: 48, prerequisite: "Metabolisme" },
      { topic: "Mendel Dihibrid", status: "active", score: 28, prerequisite: "Monohibrid" },
      { topic: "DNA, RNA & Sintesis Protein", status: "locked", prerequisite: "Genetika" },
      { topic: "Mutasi & Evolusi", status: "locked", prerequisite: "DNA/RNA" },
      { topic: "Ekologi & Ekosistem", status: "locked", prerequisite: "Evolusi" },
    ],
    nextRecommended: "Mendel Dihibrid (Remediasi Intensif)",
    estimatedWeeks: 9,
  },
};

const ERROR_PATTERNS: Record<string, { error: string; frekuensi: number; topik: string; solusi: string }[]> = {
  Matematika: [
    { error: "Salah tanda saat eliminasi SPLDV", frekuensi: 8, topik: "SPLDV", solusi: "Selalu cek tanda + atau - sebelum mengurangkan persamaan" },
    { error: "Tidak mengecek diskriminan persamaan kuadrat", frekuensi: 5, topik: "Persamaan Kuadrat", solusi: "Hitung D = b²-4ac terlebih dahulu sebelum mencari akar" },
    { error: "Lupa menyamakan penyebut saat operasi pecahan", frekuensi: 6, topik: "Pecahan", solusi: "Tulis KPK penyebut dulu, ubah semua ke penyebut sama" },
  ],
  Fisika: [
    { error: "Tidak menggambar FBD sebelum menyusun persamaan", frekuensi: 9, topik: "Hukum Newton", solusi: "Wajib gambar FBD terlebih dahulu, baru tulis ΣF = ma" },
    { error: "Salah menentukan arah percepatan pada GLBB", frekuensi: 7, topik: "GLBB", solusi: "Percepatan (+) searah gerak, (-) berlawanan arah gerak" },
    { error: "Mengabaikan tanda kecepatan pada tumbukan", frekuensi: 6, topik: "Momentum", solusi: "Kecepatan adalah vektor — tentukan arah positif dan konsisten" },
  ],
  Kimia: [
    { error: "Langsung pakai massa tanpa ubah ke mol", frekuensi: 10, topik: "Stoikiometri", solusi: "Ubah dulu: n = m/Mr, baru gunakan rasio koefisien" },
    { error: "Tidak menyetarakan reaksi terlebih dahulu", frekuensi: 8, topik: "Pereaksi Pembatas", solusi: "Selalu setarakan persamaan reaksi sebelum hitung apapun" },
    { error: "Salah menentukan oksidator dan reduktor", frekuensi: 7, topik: "Redoks", solusi: "Oksidator = biloks turun (mengalami reduksi), ingat LEO GER" },
  ],
  Biologi: [
    { error: "Hanya menulis 2 gamet untuk dihibrid (seharusnya 4)", frekuensi: 9, topik: "Mendel Dihibrid", solusi: "AaBb → 4 gamet: AB, Ab, aB, ab (hukum asortasi bebas)" },
    { error: "Mengira O₂ fotosintesis berasal dari CO₂", frekuensi: 7, topik: "Fotosintesis", solusi: "O₂ dilepas dari fotolisis H₂O, bukan CO₂ (isotop O-18)" },
    { error: "Mencampurkan kodon mRNA dengan antikodon tRNA", frekuensi: 6, topik: "Sintesis Protein", solusi: "Kodon di mRNA, antikodon di tRNA — keduanya komplementer" },
  ],
};

function getMasteryColor(score: number) {
  if (score >= 80) return { text: "text-green-400", bg: "bg-green-400", label: "Mastered", badge: "bg-green-500/15 text-green-400 border-green-500/30" };
  if (score >= 60) return { text: "text-yellow-400", bg: "bg-yellow-400", label: "Stable", badge: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30" };
  if (score >= 40) return { text: "text-orange-400", bg: "bg-orange-400", label: "Learning", badge: "bg-orange-500/15 text-orange-400 border-orange-500/30" };
  return { text: "text-red-400", bg: "bg-red-400", label: "Remedial", badge: "bg-red-500/15 text-red-400 border-red-500/30" };
}

function calculateSubjectStats(subject: string) {
  const subjectComps = competencies.filter((c) => c.subject === subject);
  const total = subjectComps.length;
  const mastered = subjectComps.filter((c) => (MASTERY_MAP[c.competency_id] || 0) >= 80).length;
  const inProgress = subjectComps.filter((c) => { const s = MASTERY_MAP[c.competency_id] || 0; return s >= 40 && s < 80; }).length;
  const remedial = subjectComps.filter((c) => (MASTERY_MAP[c.competency_id] || 0) < 40).length;
  const avgScore = total > 0 ? Math.round(subjectComps.reduce((sum, c) => sum + (MASTERY_MAP[c.competency_id] || 0), 0) / total) : 0;
  return { total, mastered, inProgress, remedial, avgScore };
}

export default function DashboardPage() {
  const [activeSubject, setActiveSubject] = useState<Subject>("Matematika");
  const [activeTab, setActiveTab] = useState<"skillgraph" | "review" | "activity" | "learningpath">("skillgraph");

  const subjectKeys = Object.keys(SUBJECTS_META) as Subject[];
  const subjectStats = Object.fromEntries(subjectKeys.map((s) => [s, calculateSubjectStats(s)]));

  const activeGrade = SUBJECTS_META[activeSubject]?.grade || "SMP";
  const activeComps = competencies.filter((c) => c.subject === activeSubject && c.grade_band === activeGrade);

  const totalComps = Object.values(MASTERY_MAP).length;
  const masteredCount = Object.values(MASTERY_MAP).filter((v) => v >= 80).length;
  const overallAvg = Math.round(Object.values(MASTERY_MAP).reduce((a, b) => a + b, 0) / totalComps);
  const streakDays = 5;

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
            <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30">Dashboard</span>
          </div>
          <nav className="flex items-center gap-3">
            <Link href="/chat" className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors hidden sm:block">Chatbot</Link>
            <Link href="/leveling" className="text-sm text-neutral-400 hover:text-white transition-colors hidden sm:block">Diagnostik</Link>
            <Link href="/review" className="text-sm text-neutral-400 hover:text-white transition-colors hidden sm:block">Review</Link>
            <Link href="/bimtest" className="text-sm text-red-400 hover:text-red-300 transition-colors hidden sm:block">BimTest</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">

        {/* Summary Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Rata-rata Mastery", value: `${overallAvg}%`, icon: "📊", color: overallAvg >= 70 ? "text-green-400" : overallAvg >= 50 ? "text-yellow-400" : "text-red-400", sub: "dari semua kompetensi" },
            { label: "Kompetensi Mastered", value: `${masteredCount}/${totalComps}`, icon: "✅", color: "text-emerald-400", sub: "skor ≥ 80" },
            { label: "Streak Belajar", value: `${streakDays} hari`, icon: "🔥", color: "text-amber-400", sub: "berturut-turut" },
            { label: "Review Jatuh Tempo", value: "2 topik", icon: "⏰", color: "text-red-400", sub: "perlu dikerjakan hari ini" },
          ].map((stat) => (
            <div key={stat.label} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-base">{stat.icon}</span>
                <div className="text-[10px] text-neutral-500 font-medium uppercase tracking-wide">{stat.label}</div>
              </div>
              <div className={`text-2xl font-bold ${stat.color} mb-0.5`}>{stat.value}</div>
              <div className="text-[10px] text-neutral-600">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* LEFT: Subject Cards + Skill Graph */}
          <div className="lg:col-span-2 space-y-4">
            {/* Subject Overview */}
            <div>
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Ringkasan Per Mapel</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {subjectKeys.map((subj) => {
                  const stats = subjectStats[subj];
                  const meta = SUBJECTS_META[subj];
                  const masteryColor = getMasteryColor(stats.avgScore);
                  const isActive = activeSubject === subj;
                  return (
                    <button
                      key={subj}
                      onClick={() => { setActiveSubject(subj); setActiveTab("skillgraph"); }}
                      className={`text-left p-3 rounded-xl border-2 transition-all ${
                        isActive ? "border-indigo-500 bg-indigo-500/10" : "border-neutral-700 bg-neutral-800/40 hover:border-neutral-600"
                      }`}
                    >
                      <div className="text-lg mb-1.5">{meta.icon}</div>
                      <div className="text-xs font-bold text-neutral-100 mb-1">{subj}</div>
                      <div className={`text-xl font-bold ${masteryColor.text} mb-1`}>{stats.avgScore}%</div>
                      <div className="w-full bg-neutral-700 rounded-full h-1 mb-1.5">
                        <div className={`h-1 rounded-full ${masteryColor.bg}`} style={{ width: `${stats.avgScore}%` }} />
                      </div>
                      <div className="flex justify-between text-[9px] text-neutral-600">
                        <span>{stats.mastered} ✓</span>
                        <span>{stats.remedial} ✗</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-1 bg-neutral-800/50 border border-neutral-700 rounded-xl p-1">
              {[
                { key: "skillgraph", label: "🧠 Skill Graph" },
                { key: "learningpath", label: "🗺️ Learning Path" },
                { key: "review", label: "🔄 Review" },
                { key: "activity", label: "📋 Aktivitas" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={`flex-1 text-[10px] sm:text-xs font-medium py-2 rounded-lg transition-all ${
                    activeTab === tab.key
                      ? "bg-indigo-600 text-white"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* SKILL GRAPH TAB */}
            {activeTab === "skillgraph" && (
              <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm font-bold text-neutral-100">{SUBJECTS_META[activeSubject]?.icon} Skill Graph — {activeSubject}</div>
                    <div className="text-[10px] text-neutral-500 mt-0.5">{activeGrade} · {activeComps.length} kompetensi</div>
                  </div>
                  <div className="flex gap-1.5 text-[9px]">
                    {[{c:"bg-green-400",l:"Mastered"},{c:"bg-yellow-400",l:"Stable"},{c:"bg-orange-400",l:"Learning"},{c:"bg-red-400",l:"Remedial"}].map(x=>(
                      <div key={x.l} className="flex items-center gap-1 bg-neutral-800 px-2 py-1 rounded-lg">
                        <div className={`w-2 h-2 rounded-full ${x.c}`} />{x.l}
                      </div>
                    ))}
                  </div>
                </div>
                {activeComps.length > 0 ? (
                  <div className="space-y-2.5">
                    {activeComps.map((comp) => {
                      const score = MASTERY_MAP[comp.competency_id] || 0;
                      const mc = getMasteryColor(score);
                      return (
                        <div key={comp.competency_id} className="flex items-center gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <div className="min-w-0">
                                <span className="text-xs font-medium text-neutral-200 truncate block">{comp.title}</span>
                                <span className="text-[9px] text-neutral-600">{comp.competency_id}</span>
                              </div>
                              <div className="flex items-center gap-2 flex-shrink-0">
                                <span className={`text-[9px] border px-1.5 py-0.5 rounded-full ${mc.badge}`}>{mc.label}</span>
                                <span className={`text-xs font-bold ${mc.text} w-6 text-right`}>{score}</span>
                              </div>
                            </div>
                            <div className="w-full bg-neutral-700 rounded-full h-2">
                              <div className={`h-2 rounded-full ${mc.bg} transition-all`} style={{ width: `${score}%` }} />
                            </div>
                          </div>
                          <Link href="/chat" className="flex-shrink-0 text-[9px] text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-1 rounded-lg transition-colors">
                            Latih
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 text-neutral-500 text-sm">
                    Belum ada data kompetensi untuk {activeSubject}
                  </div>
                )}
              </div>
            )}

            {/* LEARNING PATH TAB */}
            {activeTab === "learningpath" && (() => {
              const path = LEARNING_PATH[activeSubject];
              if (!path) return null;
              const doneCount = path.chain.filter(n => n.status === "done").length;
              const activeCount = path.chain.filter(n => n.status === "active").length;
              const lockedCount = path.chain.filter(n => n.status === "locked").length;
              return (
                <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4 space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-sm font-bold text-neutral-100">🗺️ Learning Path — {activeSubject}</div>
                      <span className="text-[10px] text-neutral-500">{path.estimatedWeeks} minggu tersisa</span>
                    </div>
                    <div className="text-xs text-neutral-500 mb-3">Rantai prasyarat — buka topik baru setelah menguasai yang sebelumnya</div>

                    {/* Progress summary */}
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {[
                        { label: "Selesai", count: doneCount, color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
                        { label: "Sedang", count: activeCount, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
                        { label: "Terkunci", count: lockedCount, color: "text-neutral-400", bg: "bg-neutral-700/30 border-neutral-700" },
                      ].map(s => (
                        <div key={s.label} className={`${s.bg} border rounded-lg p-2 text-center`}>
                          <div className={`text-xl font-bold ${s.color}`}>{s.count}</div>
                          <div className="text-[9px] text-neutral-500">{s.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Chain visual */}
                    <div className="space-y-2">
                      {path.chain.map((node, idx) => {
                        const statusConfig = {
                          done: { icon: "✅", dot: "bg-green-500", border: "border-green-500/40 bg-green-500/5", text: "text-green-300", badge: "bg-green-500/20 text-green-400 border-green-500/30", badgeLabel: "Selesai" },
                          active: { icon: "⚡", dot: "bg-amber-400 animate-pulse", border: "border-amber-500/40 bg-amber-500/5", text: "text-amber-200", badge: "bg-amber-500/20 text-amber-400 border-amber-500/30", badgeLabel: "Sedang Dipelajari" },
                          locked: { icon: "🔒", dot: "bg-neutral-600", border: "border-neutral-700 bg-neutral-800/30", text: "text-neutral-500", badge: "bg-neutral-700/50 text-neutral-500 border-neutral-600", badgeLabel: "Terkunci" },
                        }[node.status];
                        return (
                          <div key={idx} className="flex items-start gap-3">
                            {/* Connector line */}
                            <div className="flex flex-col items-center flex-shrink-0">
                              <div className={`w-3 h-3 rounded-full ${statusConfig.dot} flex-shrink-0`} />
                              {idx < path.chain.length - 1 && (
                                <div className={`w-0.5 h-6 ${node.status === "done" ? "bg-green-500/40" : "bg-neutral-700"} mt-1`} />
                              )}
                            </div>
                            <div className={`flex-1 border rounded-lg p-2.5 mb-1 ${statusConfig.border}`}>
                              <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <div className={`text-xs font-medium ${statusConfig.text} truncate`}>{node.topic}</div>
                                  {node.prerequisite && (
                                    <div className="text-[9px] text-neutral-600 mt-0.5">Prasyarat: {node.prerequisite}</div>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                  {node.score !== undefined && (
                                    <span className={`text-[9px] font-bold ${getMasteryColor(node.score).text}`}>{node.score}%</span>
                                  )}
                                  <span className={`text-[9px] border px-1.5 py-0.5 rounded-full ${statusConfig.badge}`}>{statusConfig.badgeLabel}</span>
                                  {node.status !== "locked" && (
                                    <Link href="/chat" className="text-[9px] text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 rounded-lg transition-colors">Latih</Link>
                                  )}
                                </div>
                              </div>
                              {node.status === "active" && node.score !== undefined && (
                                <div className="mt-2">
                                  <div className="w-full bg-neutral-700 rounded-full h-1">
                                    <div className={`h-1 rounded-full ${getMasteryColor(node.score).bg}`} style={{ width: `${node.score}%` }} />
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Next Recommended */}
                  <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-3">
                    <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1">Rekomendasi Berikutnya</div>
                    <div className="text-xs font-medium text-indigo-200 mb-2">{path.nextRecommended}</div>
                    <Link href="/chat" className="text-[10px] bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors font-medium inline-block">
                      Mulai Sekarang →
                    </Link>
                  </div>

                  {/* Error Patterns */}
                  <div>
                    <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">⚠️ Pola Kesalahan Terdeteksi</div>
                    <div className="space-y-2">
                      {(ERROR_PATTERNS[activeSubject] || []).map((ep, i) => (
                        <div key={i} className="bg-red-500/5 border border-red-500/20 rounded-lg p-3">
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <div className="text-[10px] font-medium text-red-300 leading-relaxed">{ep.error}</div>
                            <div className="flex-shrink-0 flex items-center gap-1">
                              <span className="text-[9px] text-neutral-500">×{ep.frekuensi}</span>
                              <span className="text-[9px] text-neutral-500 bg-neutral-700 px-1.5 py-0.5 rounded-full">{ep.topik}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-1.5">
                            <span className="text-green-400 text-[10px] flex-shrink-0 mt-0.5">✓</span>
                            <div className="text-[10px] text-green-300/80 leading-relaxed">{ep.solusi}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* SPACED REVIEW TAB */}
            {activeTab === "review" && (
              <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
                <div className="text-sm font-bold text-neutral-100 mb-1">🔄 Jadwal Spaced Review</div>
                <div className="text-xs text-neutral-500 mb-4">Berdasarkan algoritma SM-2 — topik muncul sebelum mulai dilupakan</div>
                <div className="space-y-2.5">
                  {SPACED_REVIEW.map((item) => {
                    const mc = getMasteryColor(item.score);
                    const dueLabel = item.dueIn === 0 ? "Hari ini 🔥" : item.dueIn === 1 ? "Besok" : `${item.dueIn} hari lagi`;
                    const dueBg = item.dueIn === 0 ? "border-red-500/40 bg-red-500/10" : item.dueIn === 1 ? "border-amber-500/40 bg-amber-500/10" : "border-neutral-700 bg-neutral-800/40";
                    return (
                      <div key={item.topic} className={`border rounded-xl p-3 flex items-center gap-3 ${dueBg}`}>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-neutral-100 truncate">{item.topic}</div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] text-neutral-500">{item.subject}</span>
                            <span className={`text-[10px] font-bold ${mc.text}`}>{item.score}%</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`text-[10px] font-medium ${item.dueIn === 0 ? "text-red-400" : item.dueIn === 1 ? "text-amber-400" : "text-neutral-400"}`}>{dueLabel}</span>
                          <Link href="/review" className="text-[10px] bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 py-1 rounded-lg transition-colors font-medium">Review</Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-3 pt-3 border-t border-neutral-700">
                  <Link href="/review" className="w-full block text-center bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-xs font-medium py-2 rounded-xl transition-all">
                    Buka Halaman Review Lengkap →
                  </Link>
                </div>
              </div>
            )}

            {/* ACTIVITY TAB */}
            {activeTab === "activity" && (
              <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-sm font-bold text-neutral-100">📋 Aktivitas Belajar Terakhir</div>
                  <div className="text-[10px] text-neutral-500">{ACTIVITY_FEED.length} sesi terakhir</div>
                </div>
                <div className="text-xs text-neutral-500 mb-4">Sesi, durasi, dan perubahan skor per topik</div>

                {/* Weekly stats bar */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { label: "Total Sesi", value: ACTIVITY_FEED.length.toString(), color: "text-indigo-400" },
                    { label: "Total Waktu", value: `${ACTIVITY_FEED.reduce((s, a) => s + parseInt(a.duration), 0)} mnt`, color: "text-emerald-400" },
                    { label: "Naik", value: `${ACTIVITY_FEED.filter(a => a.trend === "up").length}/${ACTIVITY_FEED.length}`, color: "text-green-400" },
                  ].map(stat => (
                    <div key={stat.label} className="bg-neutral-800/60 border border-neutral-700 rounded-lg p-2 text-center">
                      <div className={`text-base font-bold ${stat.color}`}>{stat.value}</div>
                      <div className="text-[9px] text-neutral-600">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {ACTIVITY_FEED.map((act, i) => {
                    const mc = getMasteryColor(act.score);
                    const delta = act.score - act.prevScore;
                    return (
                      <div key={i} className="p-3 rounded-xl bg-neutral-800/50 border border-neutral-700">
                        <div className="flex items-start gap-3">
                          <div className="text-xl flex-shrink-0 mt-0.5">{act.icon}</div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-neutral-100 truncate">{act.topic}</div>
                            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                              <span className="text-[10px] text-neutral-500">{act.subject}</span>
                              <span className="text-[10px] text-neutral-600">·</span>
                              <span className="text-[10px] text-neutral-500">{act.time}</span>
                              <span className="text-[10px] text-neutral-600">·</span>
                              <span className="text-[10px] text-neutral-500">⏱ {act.duration}</span>
                              <span className="text-[10px] text-neutral-500">{act.benar}/{act.soal} benar</span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end flex-shrink-0 gap-0.5">
                            <span className={`text-sm font-bold ${mc.text}`}>{act.score}%</span>
                            <span className={`text-[10px] font-medium ${delta >= 0 ? "text-green-400" : "text-red-400"}`}>
                              {delta >= 0 ? "▲" : "▼"} {Math.abs(delta)}pts
                            </span>
                          </div>
                        </div>
                        {/* Mini progress bar */}
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1 bg-neutral-700 rounded-full h-1">
                            <div className={`h-1 rounded-full ${mc.bg}`} style={{ width: `${act.score}%` }} />
                          </div>
                          <span className={`text-[9px] border px-1.5 py-0.5 rounded-full ${mc.badge}`}>{mc.label}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            {/* Weekly Activity */}
            <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
              <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Aktivitas Minggu Ini</div>
              <div className="flex items-end gap-1.5 h-20 mb-2">
                {WEEKLY_SESSIONS.map((d) => {
                  const maxMin = 60;
                  const height = d.minutes > 0 ? Math.max(8, Math.round((d.minutes / maxMin) * 100)) : 4;
                  return (
                    <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full rounded-t-sm relative group cursor-default" style={{ height: `${height}%`, minHeight: d.minutes > 0 ? "8px" : "4px", backgroundColor: d.minutes > 0 ? "#6366f1" : "#374151" }}>
                        {d.minutes > 0 && (
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-neutral-700 text-[9px] text-white px-1.5 py-0.5 rounded hidden group-hover:block whitespace-nowrap z-10">
                            {d.minutes} mnt
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between text-[9px] text-neutral-600">
                {WEEKLY_SESSIONS.map((d) => <span key={d.day}>{d.day}</span>)}
              </div>
              <div className="mt-3 pt-3 border-t border-neutral-700 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-neutral-100">
                    {WEEKLY_SESSIONS.reduce((s, d) => s + d.minutes, 0)} menit
                  </div>
                  <div className="text-[10px] text-neutral-500">total minggu ini</div>
                </div>
                <div className="flex gap-0.5">
                  {STREAK_DATA.map((active, i) => (
                    <div key={i} className={`w-4 h-4 rounded-sm ${active ? "bg-amber-500" : "bg-neutral-700"}`} title={active ? "Belajar" : "Tidak belajar"} />
                  ))}
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
              <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Rekomendasi Prioritas</div>
              <div className="space-y-2.5">
                {RECOMMENDATIONS.map((rec, i) => (
                  <div key={i} className="bg-neutral-800/60 border border-neutral-700 rounded-xl p-3">
                    <div className="flex items-start gap-2 mb-1.5">
                      <span className="text-sm flex-shrink-0">{rec.priority}</span>
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide">{rec.label}</div>
                        <div className="text-xs font-medium text-neutral-100 mt-0.5 truncate">{rec.topic}</div>
                      </div>
                    </div>
                    <div className="text-[10px] text-neutral-500 mb-2 leading-relaxed">{rec.reason}</div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-12 bg-neutral-700 rounded-full h-1">
                          <div className={`h-1 rounded-full ${getMasteryColor(rec.score).bg}`} style={{ width: `${rec.score}%` }} />
                        </div>
                        <span className={`text-[9px] font-bold ${getMasteryColor(rec.score).text}`}>{rec.score}%</span>
                      </div>
                      <Link href="/chat" className={`text-[9px] font-bold px-2.5 py-1 rounded-lg transition-colors ${
                        rec.action === "Remedial" ? "bg-red-600/30 text-red-300 border border-red-500/30 hover:bg-red-600/50" :
                        rec.action === "Latihan" ? "bg-amber-600/30 text-amber-300 border border-amber-500/30 hover:bg-amber-600/50" :
                        rec.action === "Drill" ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/50" :
                        "bg-green-600/30 text-green-300 border border-green-500/30 hover:bg-green-600/50"
                      }`}>
                        {rec.action} →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
              <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Aksi Cepat</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: "/chat", icon: "🤖", label: "Chatbot AI", color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20" },
                  { href: "/review", icon: "🔄", label: "Spaced Review", color: "bg-blue-500/10 border-blue-500/20 text-blue-400 hover:bg-blue-500/20" },
                  { href: "/bimtest", icon: "📝", label: "BimTest UTBK", color: "bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20" },
                  { href: "/exam-sprint", icon: "⚡", label: "Exam Sprint", color: "bg-amber-500/10 border-amber-500/20 text-amber-400 hover:bg-amber-500/20" },
                  { href: "/tutor", icon: "👨‍🏫", label: "Tutor AI", color: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20" },
                  { href: "/materi", icon: "📖", label: "Bank Materi", color: "bg-purple-500/10 border-purple-500/20 text-purple-400 hover:bg-purple-500/20" },
                  { href: "/rapor", icon: "📄", label: "Rapor", color: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20" },
                  { href: "/leveling", icon: "🔬", label: "Diagnostik", color: "bg-teal-500/10 border-teal-500/20 text-teal-400 hover:bg-teal-500/20" },
                ].map((action) => (
                  <Link key={action.label} href={action.href} className={`${action.color} border rounded-xl p-3 text-center transition-all`}>
                    <div className="text-lg mb-1">{action.icon}</div>
                    <div className="text-[10px] font-medium">{action.label}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Overall Progress Bar Section */}
        <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-bold text-neutral-100 mb-0.5">Peta Kompetensi Keseluruhan</div>
              <div className="text-xs text-neutral-500">{totalComps} kompetensi terpantau · {masteredCount} sudah mastered</div>
            </div>
            <div className="text-right">
              <div className={`text-2xl font-bold ${getMasteryColor(overallAvg).text}`}>{overallAvg}%</div>
              <div className="text-[10px] text-neutral-500">rata-rata mastery</div>
            </div>
          </div>
          <div className="w-full bg-neutral-700 rounded-full h-3 mb-3">
            <div
              className={`h-3 rounded-full ${getMasteryColor(overallAvg).bg} transition-all`}
              style={{ width: `${overallAvg}%` }}
            />
          </div>
          <div className="grid grid-cols-4 gap-3 text-center">
            {[
              { label: "Mastered (≥80)", count: Object.values(MASTERY_MAP).filter(v=>v>=80).length, color: "text-green-400" },
              { label: "Stable (60–79)", count: Object.values(MASTERY_MAP).filter(v=>v>=60&&v<80).length, color: "text-yellow-400" },
              { label: "Learning (40–59)", count: Object.values(MASTERY_MAP).filter(v=>v>=40&&v<60).length, color: "text-orange-400" },
              { label: "Remedial (<40)", count: Object.values(MASTERY_MAP).filter(v=>v<40).length, color: "text-red-400" },
            ].map((cat) => (
              <div key={cat.label} className="bg-neutral-800/50 rounded-lg p-2">
                <div className={`text-xl font-bold ${cat.color}`}>{cat.count}</div>
                <div className="text-[9px] text-neutral-600 leading-tight mt-0.5">{cat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
