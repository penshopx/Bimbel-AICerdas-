"use client";

import { useState } from "react";
import Link from "next/link";
import MasteryDashboard from "@/components/MasteryDashboard";
import SubjectSelector from "@/components/SubjectSelector";
import { Subject, GradeLevel } from "@/types";
import { competencies } from "@/data/competencies";

const defaultMasteryMap: Record<string, number> = {
  "MATH.SMP7.ALG.OP.01": 72,
  "MATH.SMP7.ALG.LINEQ1.01": 68,
  "MATH.SMP8.ALG.LINEQ2.01": 45,
  "MATH.SMP8.ALG.FACTOR.01": 55,
  "MATH.SMP9.ALG.QUAD.EQ.01": 30,
  "MATH.SMP7-9.GEO.BAS.01": 65,
  "CHEM.SMA10.MOLE.CONCEPT.01": 58,
  "CHEM.SMA10.STOICH.EQ.01": 62,
  "CHEM.SMA10.STOICH.CALC.01": 48,
  "CHEM.SMA10.STOICH.LIMIT.01": 35,
  "CHEM.SMA11.ACIDBASE.01": 40,
  "PHYS.SMA10.KINEMATIC.01": 65,
  "PHYS.SMA10.FORCE.BASIC.01": 55,
  "PHYS.SMA10.FORCE.FBD.01": 38,
  "PHYS.SMA10.NEWTON.LAW2.01": 42,
  "BIO.SMA10.CELL.01": 55,
  "BIO.SMA10.GEN.BASIC.01": 45,
  "BIO.SMA11.GEN.MENDEL.01": 30,
};

export default function DashboardPage() {
  const [currentSubject, setCurrentSubject] = useState<Subject>("Matematika");
  const [currentGrade, setCurrentGrade] = useState<GradeLevel>("SMP");
  const [masteryMap] = useState<Record<string, number>>(defaultMasteryMap);

  const subjectCompetencies = competencies.filter(
    (c) => c.subject === currentSubject && c.grade_band === currentGrade
  );

  const allSubjects = ["Matematika", "Fisika", "Kimia", "Biologi"];

  function calculateSubjectStats(subject: string) {
    const subjectComps = competencies.filter((c) => c.subject === subject);
    const total = subjectComps.length;
    const mastered = subjectComps.filter(
      (c) => (masteryMap[c.competency_id] || 0) >= 80
    ).length;
    const avgScore =
      total > 0
        ? Math.round(
            subjectComps.reduce(
              (sum, c) => sum + (masteryMap[c.competency_id] || 0),
              0
            ) / total
          )
        : 0;
    return { total, mastered, avgScore };
  }

  const subjectStats = Object.fromEntries(
    allSubjects.map((s) => [s, calculateSubjectStats(s)])
  );

  const getSubjectIcon = (subject: string) => {
    const icons: Record<string, string> = { Matematika: "📐", Fisika: "⚡", Kimia: "🧪", Biologi: "🧬" };
    return icons[subject] || "📚";
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
            <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">Dashboard</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/leveling" className="text-sm text-neutral-400 hover:text-white transition-colors">Diagnostik</Link>
            <Link href="/modul-ajar" className="text-sm text-neutral-400 hover:text-white transition-colors">Modul Ajar</Link>
            <Link href="/dashboard" className="text-sm text-indigo-400 font-medium">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Subject Overview Cards */}
        <div>
          <h2 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-3">
            Ringkasan Per Mapel
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {Object.entries(subjectStats).map(([subject, stats]) => (
              <div key={subject} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
                <div className="text-lg mb-1">{getSubjectIcon(subject)}</div>
                <div className="text-sm font-medium text-neutral-200">{subject}</div>
                <div className="text-2xl font-bold text-indigo-400 mt-1">{stats.avgScore}%</div>
                <div className="text-[10px] text-neutral-500 mt-1">
                  {stats.mastered}/{stats.total} kompetensi dikuasai
                </div>
                <div className="bg-neutral-700 rounded-full h-1.5 mt-2 overflow-hidden">
                  <div
                    className="bg-indigo-500 h-full rounded-full transition-all"
                    style={{ width: `${stats.total > 0 ? (stats.mastered / stats.total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subject & Grade Selector */}
        <SubjectSelector
          currentSubject={currentSubject}
          currentGrade={currentGrade}
          onSubjectChange={setCurrentSubject}
          onGradeChange={setCurrentGrade}
        />

        {/* Mastery Dashboard + Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MasteryDashboard
            masteryMap={masteryMap}
            currentSubject={currentSubject}
            currentGrade={currentGrade}
          />

          <div className="space-y-4">
            {/* Learning Recommendations */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                Rekomendasi Belajar
              </h3>
              <div className="space-y-2">
                {subjectCompetencies
                  .filter((c) => (masteryMap[c.competency_id] || 0) < 60)
                  .slice(0, 5)
                  .map((comp) => {
                    const score = masteryMap[comp.competency_id] || 0;
                    const hasPrereqs = comp.prerequisites.every(
                      (p) => (masteryMap[p] || 0) >= 60
                    );
                    return (
                      <Link
                        key={comp.competency_id}
                        href={`/tutor?topic=${encodeURIComponent(comp.title)}&subject=${currentSubject}&grade=${currentGrade}`}
                        className={`block p-3 rounded-lg border transition-all hover:bg-neutral-800 ${
                          hasPrereqs ? "border-indigo-500/30 bg-indigo-500/5" : "border-neutral-700 bg-neutral-800/30"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm text-neutral-200">{comp.title}</div>
                            <div className="text-[10px] text-neutral-500">
                              Skor: {score}% {hasPrereqs ? "• Siap dipelajari" : "• Perlu prasyarat"}
                            </div>
                          </div>
                          <div className={`text-xs px-2 py-1 rounded-full ${
                            score < 30 ? "bg-red-500/20 text-red-400"
                              : score < 50 ? "bg-orange-500/20 text-orange-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}>
                            {score < 30 ? "Prioritas" : score < 50 ? "Perlu Latihan" : "Hampir Kuasai"}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                Aksi Cepat
              </h3>
              <div className="grid grid-cols-3 gap-2">
                <Link href="/chat" className="bg-emerald-500/20 border border-emerald-500/30 rounded-lg p-3 text-center hover:bg-emerald-500/30 transition-all">
                  <div className="text-lg mb-1">🤖</div>
                  <div className="text-xs text-emerald-400 font-semibold">Chatbot</div>
                </Link>
                <Link href="/leveling" className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-center hover:bg-green-500/20 transition-all">
                  <div className="text-lg mb-1">📊</div>
                  <div className="text-xs text-green-400">Diagnostik</div>
                </Link>
                <Link href="/tutor" className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 text-center hover:bg-indigo-500/20 transition-all">
                  <div className="text-lg mb-1">💬</div>
                  <div className="text-xs text-indigo-400">Tutor AI</div>
                </Link>
                <Link href="/exam-sprint" className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-center hover:bg-red-500/20 transition-all">
                  <div className="text-lg mb-1">📝</div>
                  <div className="text-xs text-red-400">Exam Sprint</div>
                </Link>
                <Link href="/review" className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 text-center hover:bg-emerald-500/20 transition-all">
                  <div className="text-lg mb-1">🔄</div>
                  <div className="text-xs text-emerald-400">Review</div>
                </Link>
                <Link href="/materi" className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-center hover:bg-purple-500/20 transition-all">
                  <div className="text-lg mb-1">📖</div>
                  <div className="text-xs text-purple-400">Materi</div>
                </Link>
                <Link href="/rapor" className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3 text-center hover:bg-cyan-500/20 transition-all">
                  <div className="text-lg mb-1">📄</div>
                  <div className="text-xs text-cyan-400">Rapor</div>
                </Link>
              </div>
            </div>

            {/* Session History */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                Aktivitas Terakhir
              </h3>
              <div className="space-y-2">
                {[
                  { topic: "SPLDV Eliminasi", subject: "Matematika", score: 75, time: "2 jam lalu" },
                  { topic: "Pereaksi Pembatas", subject: "Kimia", score: 60, time: "1 hari lalu" },
                  { topic: "Hukum Newton", subject: "Fisika", score: 45, time: "2 hari lalu" },
                ].map((session, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-800/50">
                    <div>
                      <div className="text-sm text-neutral-200">{session.topic}</div>
                      <div className="text-[10px] text-neutral-500">{session.subject} • {session.time}</div>
                    </div>
                    <div className={`text-sm font-bold ${
                      session.score >= 70 ? "text-green-400" : session.score >= 50 ? "text-yellow-400" : "text-red-400"
                    }`}>
                      {session.score}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
