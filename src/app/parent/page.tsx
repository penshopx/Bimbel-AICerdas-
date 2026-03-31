"use client";

import { useState } from "react";
import Link from "next/link";

interface ProgressItem {
  subject: string;
  mastery: number;
  trend: "naik" | "stabil" | "turun";
  lastActivity: string;
}

interface WeeklyUpdate {
  week: number;
  date: string;
  summary: string;
  achievements: string[];
  concerns: string[];
  recommendations: string[];
}

const DEMO_PROGRESS: ProgressItem[] = [
  { subject: "Matematika", mastery: 72, trend: "naik", lastActivity: "2 jam lalu" },
  { subject: "Fisika", mastery: 58, trend: "stabil", lastActivity: "1 hari lalu" },
  { subject: "Kimia", mastery: 45, trend: "turun", lastActivity: "3 hari lalu" },
  { subject: "Biologi", mastery: 65, trend: "naik", lastActivity: "5 jam lalu" },
];

const DEMO_UPDATES: WeeklyUpdate[] = [
  {
    week: 12,
    date: "24-28 Maret 2026",
    summary: "Minggu ini fokus pada Matematika dan Fisika. Skor tryout naik 5 poin dari minggu lalu.",
    achievements: ["SPLDV mastery naik dari 40% ke 75%", "Sudah 5 hari berturut-turut belajar"],
    concerns: ["Kimia belum belajar minggu ini", "Tryout Kimia turun 8 poin"],
    recommendations: ["Tambah 15 menit/hari untuk Kimia", "Coba materi stoikiometri dengan pendekatan berbeda"],
  },
  {
    week: 11,
    date: "17-21 Maret 2026",
    summary: "Minggu stabil. Fokus pada remedial Fisika.",
    achievements: ["Fisika naik dari 50% ke 58%", "Konsistensi belajar membaik"],
    concerns: ["Waktu belajar Kimia berkurang"],
    recommendations: ["Jaga ritme belajar Kimia minimal 3x/minggu"],
  },
];

export default function ParentDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "progress" | "updates" | "schedule">("overview");

  const studentName = "Ahmad Rizki";
  const grade = "SMA-11";
  const avgMastery = Math.round(DEMO_PROGRESS.reduce((s, p) => s + p.mastery, 0) / DEMO_PROGRESS.length);
  const sessionThisWeek = 5;
  const totalMinutes = 127;

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">CerdasAI</Link>
            <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full">Dashboard Orang Tua</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/guidance" className="text-sm text-neutral-400 hover:text-white transition-colors">Global Guidance</Link>
            <Link href="/parent" className="text-sm text-cyan-400 font-medium">Dashboard Ortu</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard Siswa</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Student Info */}
        <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-cyan-300 uppercase tracking-wider">Dashboard Progres</div>
              <div className="text-xl font-bold mt-1">{studentName}</div>
              <div className="text-sm text-neutral-400">{grade} &bull; Semester Ganjil 2026/2027</div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-cyan-400">{avgMastery}%</div>
              <div className="text-xs text-neutral-400">Rata-rata Mastery</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <div className="text-lg font-bold text-green-400">{sessionThisWeek}</div>
              <div className="text-[10px] text-neutral-500">Sesi Minggu Ini</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-amber-400">{totalMinutes}</div>
              <div className="text-[10px] text-neutral-500">Menit Belajar</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-indigo-400">3</div>
              <div className="text-[10px] text-neutral-500">Hari Berturut</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[
            { id: "overview" as const, label: "Ringkasan", icon: "📊" },
            { id: "progress" as const, label: "Progres Mapel", icon: "📈" },
            { id: "updates" as const, label: "Update Mingguan", icon: "📋" },
            { id: "schedule" as const, label: "Jadwal", icon: "📅" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id ? "bg-cyan-600 text-white" : "bg-neutral-800 text-neutral-400 border border-neutral-700"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {DEMO_PROGRESS.map((item) => (
                <div key={item.subject} className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
                  <div className="text-xs text-neutral-500 mb-1">{item.subject}</div>
                  <div className="text-2xl font-bold text-neutral-200">{item.mastery}%</div>
                  <div className={`text-[10px] ${
                    item.trend === "naik" ? "text-green-400" : item.trend === "turun" ? "text-red-400" : "text-yellow-400"
                  }`}>
                    {item.trend === "naik" ? "↑ Naik" : item.trend === "turun" ? "↓ Turun" : "→ Stabil"}
                  </div>
                  <div className="text-[10px] text-neutral-500 mt-1">{item.lastActivity}</div>
                  <div className="bg-neutral-700 rounded-full h-1.5 mt-2 overflow-hidden">
                    <div className={`h-full rounded-full ${
                      item.mastery >= 70 ? "bg-green-500" : item.mastery >= 50 ? "bg-yellow-500" : "bg-red-500"
                    }`} style={{ width: `${item.mastery}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Rekomendasi untuk Orang Tua */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-cyan-400 mb-3">Rekomendasi untuk Orang Tua Hari Ini</h3>
              <div className="space-y-2">
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                  <div className="text-xs text-green-400 font-semibold mb-1">Positif</div>
                  <div className="text-xs text-neutral-300">Rizki sudah konsisten belajar 3 hari berturut. Puji konsistensinya!</div>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                  <div className="text-xs text-amber-400 font-semibold mb-1">Perhatian</div>
                  <div className="text-xs text-neutral-300">Kimia belum belajar 3 hari. Tanyakan apakah ada kendala atau butuh bantuan.</div>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                  <div className="text-xs text-blue-400 font-semibold mb-1">Dukungan</div>
                  <div className="text-xs text-neutral-300">Pastikan Rizki istirahat cukup (min 7 jam) dan tidak belajar terlalu malam.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Progress Tab */}
        {activeTab === "progress" && (
          <div className="space-y-4">
            {DEMO_PROGRESS.map((item) => (
              <div key={item.subject} className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm font-semibold text-neutral-200">{item.subject}</div>
                    <div className="text-[10px] text-neutral-500">Terakhir belajar: {item.lastActivity}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xl font-bold ${
                      item.mastery >= 70 ? "text-green-400" : item.mastery >= 50 ? "text-yellow-400" : "text-red-400"
                    }`}>{item.mastery}%</div>
                    <div className={`text-[10px] ${
                      item.trend === "naik" ? "text-green-400" : item.trend === "turun" ? "text-red-400" : "text-yellow-400"
                    }`}>
                      {item.trend === "naik" ? "↑ Tren naik" : item.trend === "turun" ? "↓ Tren turun" : "→ Stabil"}
                    </div>
                  </div>
                </div>
                <div className="bg-neutral-700 rounded-full h-2 overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${
                    item.mastery >= 70 ? "bg-green-500" : item.mastery >= 50 ? "bg-yellow-500" : "bg-red-500"
                  }`} style={{ width: `${item.mastery}%` }} />
                </div>
                <div className="flex justify-between mt-1 text-[10px] text-neutral-600">
                  <span>0%</span>
                  <span>Target: 80%</span>
                  <span>100%</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Updates Tab */}
        {activeTab === "updates" && (
          <div className="space-y-4">
            {DEMO_UPDATES.map((update) => (
              <div key={update.week} className="bg-neutral-800/30 border border-neutral-700 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between p-4 bg-neutral-800/50">
                  <div>
                    <div className="text-sm font-semibold text-neutral-200">Minggu {update.week}</div>
                    <div className="text-[10px] text-neutral-500">{update.date}</div>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <p className="text-xs text-neutral-300">{update.summary}</p>

                  <div>
                    <div className="text-[10px] text-green-400 uppercase font-semibold mb-1">Pencapaian</div>
                    {update.achievements.map((a, i) => (
                      <div key={i} className="text-xs text-neutral-400 flex items-center gap-2 mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> {a}
                      </div>
                    ))}
                  </div>

                  {update.concerns.length > 0 && (
                    <div>
                      <div className="text-[10px] text-amber-400 uppercase font-semibold mb-1">Perhatian</div>
                      {update.concerns.map((c, i) => (
                        <div key={i} className="text-xs text-neutral-400 flex items-center gap-2 mb-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> {c}
                        </div>
                      ))}
                    </div>
                  )}

                  <div>
                    <div className="text-[10px] text-cyan-400 uppercase font-semibold mb-1">Rekomendasi</div>
                    {update.recommendations.map((r, i) => (
                      <div key={i} className="text-xs text-neutral-400 flex items-center gap-2 mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> {r}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Schedule Tab */}
        {activeTab === "schedule" && (
          <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-neutral-300 mb-4">Jadwal Belajar Minggu Ini</h3>
            <div className="space-y-2">
              {[
                { hari: "Senin", mapel: "Matematika", waktu: "19:00-19:45", status: "selesai" },
                { hari: "Selasa", mapel: "Fisika", waktu: "19:00-19:45", status: "selesai" },
                { hari: "Rabu", mapel: "Kimia", waktu: "19:00-19:45", status: "terlewat" },
                { hari: "Kamis", mapel: "Matematika", waktu: "19:00-19:45", status: "selesai" },
                { hari: "Jumat", mapel: "Biologi", waktu: "19:00-19:45", status: "selesai" },
                { hari: "Sabtu", mapel: "Tryout", waktu: "10:00-11:00", status: "selesai" },
                { hari: "Minggu", mapel: "Review + Rest", waktu: "-", status: "hari-ini" },
              ].map((item) => (
                <div key={item.hari} className="flex items-center justify-between p-3 bg-neutral-900/50 rounded-lg border border-neutral-700">
                  <div className="flex items-center gap-3">
                    <div className="text-xs font-semibold text-neutral-400 w-16">{item.hari}</div>
                    <div className="text-xs text-neutral-300">{item.mapel}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-[10px] text-neutral-500">{item.waktu}</div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      item.status === "selesai" ? "bg-green-500/20 text-green-400"
                        : item.status === "terlewat" ? "bg-red-500/20 text-red-400"
                        : "bg-cyan-500/20 text-cyan-400"
                    }`}>
                      {item.status === "selesai" ? "Selesai" : item.status === "terlewat" ? "Terlewat" : "Hari Ini"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-2 mt-6 sticky bottom-4 bg-neutral-900/90 backdrop-blur-sm p-3 rounded-xl border border-neutral-700">
          {[
            { id: "overview" as const, label: "Ringkasan", icon: "📊" },
            { id: "progress" as const, label: "Progres", icon: "📈" },
            { id: "updates" as const, label: "Update", icon: "📋" },
            { id: "schedule" as const, label: "Jadwal", icon: "📅" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-cyan-600 text-white"
                  : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
