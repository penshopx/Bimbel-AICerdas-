"use client";

import { useState } from "react";
import Link from "next/link";
import { Jenjang, Subject, JENJANG_CONFIG } from "@/types";

interface SprintDay {
  day: number;
  focus: string;
  activities: string[];
  duration_min: number;
  type: "diagnostic" | "remedial" | "drill" | "tryout" | "review" | "simulation";
}

interface SprintPlan {
  title: string;
  jenjang: Jenjang;
  subject: Subject;
  total_days: number;
  daily_minutes: number;
  days: SprintDay[];
}

function generateSprintPlan(
  jenjang: Jenjang,
  subject: Subject,
  days: number,
  topic: string
): SprintPlan {
  const dailyMinutes = JENJANG_CONFIG[jenjang].session_duration;
  const sprintDays: SprintDay[] = [];

  if (days === 7) {
    sprintDays.push(
      { day: 1, focus: "Diagnostik", activities: ["Tes diagnostik 10-15 soal", "Mapping kompetensi lemah", "Tentukan prioritas"], duration_min: dailyMinutes, type: "diagnostic" },
      { day: 2, focus: "Remedial Kompetensi 1", activities: ["Review konsep dasar", "Contoh soal terbimbing", "Latihan mandiri 5 soal"], duration_min: dailyMinutes, type: "remedial" },
      { day: 3, focus: "Remedial Kompetensi 2", activities: ["Review konsep lanjutan", "Contoh soal variasi", "Latihan mandiri 5 soal"], duration_min: dailyMinutes, type: "remedial" },
      { day: 4, focus: "Drill Kompetensi Lemah", activities: ["Drill cepat 10 soal", "Analisis kesalahan", "Re-test area lemah"], duration_min: dailyMinutes, type: "drill" },
      { day: 5, focus: "Tryout Mini 1", activities: ["Simulasi ujian 20 menit", "Analisis hasil", "Prioritaskan perbaikan"], duration_min: dailyMinutes, type: "tryout" },
      { day: 6, focus: "Perbaikan & Drill", activities: ["Perbaiki soal salah", "Drill variasi soal", "Ringkasan rumus/konsep"], duration_min: dailyMinutes, type: "drill" },
      { day: 7, focus: "Simulasi Ujian", activities: ["Simulasi penuh sesuai waktu ujian", "Strategi waktu", "Mental checklist"], duration_min: dailyMinutes + 15, type: "simulation" }
    );
  } else if (days === 14) {
    sprintDays.push(
      { day: 1, focus: "Diagnostik Mendalam", activities: ["Tes 20-25 soal cakupan bab", "Mapping per kompetensi", "Rencana 2 minggu"], duration_min: dailyMinutes, type: "diagnostic" },
      { day: 2, focus: "Remedial Prasyarat", activities: ["Review prasyarat yang lemah", "Contoh soal dasar", "Quick check 5 soal"], duration_min: dailyMinutes, type: "remedial" },
      { day: 3, focus: "Kompetensi Inti 1", activities: ["Penjelasan konsep inti", "Worked example 2 soal", "Latihan 5 soal"], duration_min: dailyMinutes, type: "remedial" },
      { day: 4, focus: "Kompetensi Inti 2", activities: ["Penjelasan variasi", "Contoh soal menengah", "Latihan 5 soal"], duration_min: dailyMinutes, type: "remedial" },
      { day: 5, focus: "Kompetensi Inti 3", activities: ["Penjelasan aplikasi", "Soal cerita/kontekstual", "Latihan 5 soal"], duration_min: dailyMinutes, type: "remedial" },
      { day: 6, focus: "Tryout Mini 1", activities: ["Simulasi 15-20 soal", "Koreksi + analisis", "Identifikasi error pattern"], duration_min: dailyMinutes, type: "tryout" },
      { day: 7, focus: "Remedial Error Pattern", activities: ["Perbaiki miskonsepsi", "Latihan micro-drill", "Re-test singkat"], duration_min: dailyMinutes, type: "remedial" },
      { day: 8, focus: "Drill Bertingkat", activities: ["Level dasar 5 soal", "Level menengah 5 soal", "Level aplikasi 3 soal"], duration_min: dailyMinutes, type: "drill" },
      { day: 9, focus: "HOTS & Aplikasi", activities: ["Soal HOTS 3-5 soal", "Pembahasan langkah", "Latihan mandiri"], duration_min: dailyMinutes, type: "drill" },
      { day: 10, focus: "Tryout Mini 2", activities: ["Simulasi lebih sulit", "Koreksi + perbandingan dengan tryout 1", "Target perbaikan"], duration_min: dailyMinutes, type: "tryout" },
      { day: 11, focus: "Perbaikan Fokus", activities: ["Fokus topik yang masih < 70%", "Drill cepat", "Ringkasan konsep"], duration_min: dailyMinutes, type: "drill" },
      { day: 12, focus: "Drill Cepat + Ringkasan", activities: ["Speed drill 15 soal/15 menit", "Buat cheat sheet/ringkasan", "Review jebakan umum"], duration_min: dailyMinutes, type: "drill" },
      { day: 13, focus: "Tryout Final", activities: ["Simulasi ujian penuh", "Koreksi mandiri", "Mental preparation"], duration_min: dailyMinutes + 15, type: "tryout" },
      { day: 14, focus: "Simulasi & Strategi", activities: ["Simulasi dengan waktu ketat", "Strategi pengerjaan (mudah dulu)", "Mental checklist + istirahat cukup"], duration_min: dailyMinutes + 15, type: "simulation" }
    );
  } else {
    for (let i = 1; i <= days; i++) {
      const pct = i / days;
      if (pct <= 0.15) {
        sprintDays.push({ day: i, focus: `Diagnostik & Remedial`, activities: ["Review konsep", "Latihan dasar"], duration_min: dailyMinutes, type: "remedial" });
      } else if (pct <= 0.5) {
        sprintDays.push({ day: i, focus: `Penguatan Kompetensi`, activities: ["Penjelasan + latihan bertingkat"], duration_min: dailyMinutes, type: "drill" });
      } else if (pct <= 0.7) {
        sprintDays.push({ day: i, focus: `Tryout & Evaluasi`, activities: ["Simulasi + analisis hasil"], duration_min: dailyMinutes, type: "tryout" });
      } else if (pct <= 0.9) {
        sprintDays.push({ day: i, focus: `Perbaikan & Drill`, activities: ["Perbaiki error + drill variasi"], duration_min: dailyMinutes, type: "drill" });
      } else {
        sprintDays.push({ day: i, focus: `Simulasi Final`, activities: ["Simulasi ujian penuh + strategi"], duration_min: dailyMinutes + 15, type: "simulation" });
      }
    }
  }

  return {
    title: `Exam Sprint ${days} Hari - ${topic}`,
    jenjang,
    subject,
    total_days: days,
    daily_minutes: dailyMinutes,
    days: sprintDays,
  };
}

export default function ExamSprintPage() {
  const [jenjang, setJenjang] = useState<Jenjang>("SMP");
  const [subject, setSubject] = useState<Subject>("Matematika");
  const [topic, setTopic] = useState("Persiapan Ulangan");
  const [sprintDays, setSprintDays] = useState(7);
  const [plan, setPlan] = useState<SprintPlan | null>(null);
  const [completedDays, setCompletedDays] = useState<Set<number>>(new Set());

  const handleGenerate = () => {
    const generated = generateSprintPlan(jenjang, subject, sprintDays, topic);
    setPlan(generated);
    setCompletedDays(new Set());
  };

  const toggleDay = (day: number) => {
    setCompletedDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  const typeColors: Record<string, string> = {
    diagnostic: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    remedial: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    drill: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    tryout: "bg-red-500/20 text-red-400 border-red-500/30",
    review: "bg-green-500/20 text-green-400 border-green-500/30",
    simulation: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  };

  const typeLabels: Record<string, string> = {
    diagnostic: "Diagnostik",
    remedial: "Remedial",
    drill: "Drill",
    tryout: "Tryout",
    review: "Review",
    simulation: "Simulasi",
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">CerdasAI</Link>
            <span className="text-xs bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full">Exam Sprint</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/materi" className="text-sm text-neutral-400 hover:text-white transition-colors">Materi</Link>
            <Link href="/exam-sprint" className="text-sm text-indigo-400 font-medium">Exam Sprint</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Exam Sprint Planner</h1>
          <p className="text-sm text-neutral-400">
            Rencana persiapan ujian 7-30 hari dengan diagnostik, remedial, drill, dan tryout adaptif.
          </p>
        </div>

        {/* Configuration */}
        <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5 mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-neutral-500 block mb-1">Jenjang</label>
              <div className="flex gap-1">
                {(["SD", "SMP", "SMA"] as Jenjang[]).map((j) => (
                  <button key={j} onClick={() => setJenjang(j)}
                    className={`px-2 py-1.5 rounded text-xs font-medium transition-all ${jenjang === j ? "bg-indigo-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"}`}>
                    {j}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-500 block mb-1">Mapel</label>
              <select value={subject} onChange={(e) => setSubject(e.target.value as Subject)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded px-2 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-indigo-500">
                <option value="Matematika">Matematika</option>
                <option value="Fisika">Fisika</option>
                <option value="Kimia">Kimia</option>
                <option value="Biologi">Biologi</option>
                <option value="IPA">IPA</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-neutral-500 block mb-1">Topik/Bab</label>
              <input value={topic} onChange={(e) => setTopic(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded px-2 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="text-xs text-neutral-500 block mb-1">Durasi</label>
              <div className="flex gap-1">
                {[7, 14, 30].map((d) => (
                  <button key={d} onClick={() => setSprintDays(d)}
                    className={`px-2 py-1.5 rounded text-xs font-medium transition-all ${sprintDays === d ? "bg-red-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"}`}>
                    {d} hari
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button onClick={handleGenerate}
            className="w-full mt-4 bg-red-600 hover:bg-red-500 text-white py-2.5 rounded-lg text-sm font-medium transition-all shadow-lg shadow-red-500/20">
            Generate Rencana {sprintDays} Hari
          </button>
        </div>

        {/* Sprint Plan */}
        {plan && (
          <div className="space-y-4">
            {/* Progress */}
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-neutral-200">{plan.title}</span>
                <span className="text-xs text-neutral-500">{completedDays.size}/{plan.total_days} hari selesai</span>
              </div>
              <div className="bg-neutral-700 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 h-full rounded-full transition-all"
                  style={{ width: `${(completedDays.size / plan.total_days) * 100}%` }} />
              </div>
            </div>

            {/* Days */}
            <div className="grid grid-cols-1 gap-3">
              {plan.days.map((day) => {
                const isCompleted = completedDays.has(day.day);
                return (
                  <div key={day.day}
                    className={`border rounded-xl overflow-hidden transition-all ${isCompleted ? "bg-green-500/10 border-green-500/30" : "bg-neutral-800/30 border-neutral-700"}`}>
                    <div className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <button onClick={() => toggleDay(day.day)}
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${isCompleted ? "bg-green-500 text-white" : "bg-neutral-700 text-neutral-400 hover:bg-neutral-600"}`}>
                          {isCompleted ? "v" : day.day}
                        </button>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-neutral-200">Hari {day.day}: {day.focus}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded border ${typeColors[day.type]}`}>{typeLabels[day.type]}</span>
                          </div>
                          <div className="text-[10px] text-neutral-500 mt-0.5">{day.duration_min} menit</div>
                        </div>
                      </div>
                    </div>
                    <div className="px-4 pb-3">
                      <div className="flex flex-wrap gap-1.5">
                        {day.activities.map((act, i) => (
                          <span key={i} className="text-[10px] bg-neutral-700/50 text-neutral-400 px-2 py-1 rounded">{act}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Start */}
            <div className="flex gap-3">
              <Link href={`/tutor?subject=${subject}&grade=${jenjang}&mode=ExamSprint`}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl text-sm font-medium transition-all text-center">
                Mulai Sesi di Tutor
              </Link>
              <Link href="/dashboard"
                className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 py-3 rounded-xl text-sm font-medium transition-all text-center border border-neutral-700">
                Lihat Progress
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
