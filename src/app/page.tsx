"use client";

import { useState } from "react";
import Link from "next/link";
import { ThemeToggleInline } from "@/components/ThemeToggle";

type Jenjang = "TK" | "SD" | "SMP" | "SMA" | "SMK";

const JENJANG = [
  {
    id: "TK" as Jenjang,
    icon: "🧒",
    label: "TK",
    sublabel: "Taman Kanak-Kanak",
    grade: "TK-A & TK-B",
    from: "#f472b6",
    to: "#fb7185",
    shadow: "rgba(244,114,182,0.4)",
    textColor: "#fff",
    chatLink: "/chat",
  },
  {
    id: "SD" as Jenjang,
    icon: "📚",
    label: "SD",
    sublabel: "Sekolah Dasar",
    grade: "Kelas 1 – 6",
    from: "#38bdf8",
    to: "#0ea5e9",
    shadow: "rgba(56,189,248,0.4)",
    textColor: "#fff",
    chatLink: "/chat",
  },
  {
    id: "SMP" as Jenjang,
    icon: "🔬",
    label: "SMP",
    sublabel: "Sekolah Menengah Pertama",
    grade: "Kelas 7 – 9",
    from: "#818cf8",
    to: "#6366f1",
    shadow: "rgba(129,140,248,0.4)",
    textColor: "#fff",
    chatLink: "/chat",
  },
  {
    id: "SMA" as Jenjang,
    icon: "🎓",
    label: "SMA",
    sublabel: "Sekolah Menengah Atas",
    grade: "Kelas 10 – 12",
    from: "#fb923c",
    to: "#f97316",
    shadow: "rgba(251,146,60,0.4)",
    textColor: "#fff",
    chatLink: "/chat",
  },
  {
    id: "SMK" as Jenjang,
    icon: "🔧",
    label: "SMK",
    sublabel: "Sekolah Menengah Kejuruan",
    grade: "Kelas 10 – 12",
    from: "#34d399",
    to: "#10b981",
    shadow: "rgba(52,211,153,0.4)",
    textColor: "#fff",
    chatLink: "/chat",
  },
];

const ACTIVITIES = [
  {
    icon: "🗣️",
    label: "Tanya AI",
    desc: "Belajar bareng AI — tanya apa saja!",
    href: "/chat",
    from: "#10b981",
    to: "#0d9488",
    shadow: "rgba(16,185,129,0.4)",
  },
  {
    icon: "📝",
    label: "Latihan Soal",
    desc: "Tryout & latihan soal pilihan ganda",
    href: "/bimtest",
    from: "#ef4444",
    to: "#e11d48",
    shadow: "rgba(239,68,68,0.4)",
  },
  {
    icon: "📊",
    label: "Tes Kemampuan",
    desc: "Cek levelmu & buat rencana belajar",
    href: "/leveling",
    from: "#6366f1",
    to: "#7c3aed",
    shadow: "rgba(99,102,241,0.4)",
  },
];

export default function HomePage() {
  const [selected, setSelected] = useState<Jenjang | null>(null);

  const selectedData = JENJANG.find((j) => j.id === selected);
  const isYoung = selected === "TK" || selected === "SD";

  return (
    <div
      className="min-h-screen bg-neutral-950 text-white flex flex-col"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {/* ── Minimal Header ── */}
      <header className="flex items-center justify-between px-5 py-4 border-b border-neutral-800/60">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎓</span>
          <span className="text-lg font-bold text-white tracking-tight">CerdasAI</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors hidden sm:block"
          >
            Untuk Guru →
          </Link>
          <ThemeToggleInline />
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-10">

        {/* Hero Text */}
        <div className="text-center">
          <div className="text-5xl mb-4 select-none">
            {selected ? selectedData?.icon : "👋"}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            {selected
              ? isYoung
                ? `Halo ${selected}! Mau belajar apa? 🎉`
                : `Kamu pilih ${selected} — mau ngapain?`
              : "Halo! Kamu kelas apa?"}
          </h1>
          <p className="text-sm text-neutral-400 max-w-sm mx-auto">
            {selected
              ? "Pilih kegiatan belajarmu di bawah ini"
              : "Pilih jenjangmu — AI siap menemanimu belajar kapan saja 🤖"}
          </p>
        </div>

        {/* ── Jenjang Grid ── */}
        <div className="flex flex-wrap justify-center gap-3 max-w-xl w-full">
          {JENJANG.map((j) => {
            const isActive = selected === j.id;
            return (
              <button
                key={j.id}
                onClick={() => setSelected(isActive ? null : j.id)}
                style={{
                  background: isActive
                    ? `linear-gradient(135deg, ${j.from}, ${j.to})`
                    : "transparent",
                  borderColor: isActive ? j.from : "rgba(255,255,255,0.12)",
                  boxShadow: isActive ? `0 8px 24px ${j.shadow}` : "none",
                  transform: isActive ? "scale(1.08)" : "scale(1)",
                  transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
                }}
                className="relative flex flex-col items-center gap-1 px-5 py-4 rounded-2xl border-2 hover:border-white/30 cursor-pointer select-none min-w-[100px]"
              >
                {/* Hover gradient (when not selected) */}
                {!isActive && (
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(135deg, ${j.from}20, ${j.to}20)` }}
                  />
                )}
                <span className="text-4xl relative z-10">{j.icon}</span>
                <span className="text-base font-bold relative z-10">{j.label}</span>
                <span className="text-[10px] text-neutral-400 relative z-10 text-center leading-tight">
                  {j.grade}
                </span>
                {isActive && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white rounded-full flex items-center justify-center text-[10px] text-neutral-900 font-bold shadow">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ── Activity Options (shown after jenjang selected) ── */}
        <div
          style={{
            maxHeight: selected ? "400px" : "0px",
            opacity: selected ? 1 : 0,
            overflow: "hidden",
            transition: "max-height 0.4s ease, opacity 0.3s ease",
          }}
          className="w-full max-w-lg"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {ACTIVITIES.map((act) => (
              <Link
                key={act.label}
                href={act.href}
                className="flex flex-col items-center gap-2 p-5 rounded-2xl text-center transition-all hover:scale-105 active:scale-95 select-none"
                style={{
                  background: `linear-gradient(135deg, ${act.from}, ${act.to})`,
                  boxShadow: `0 6px 20px ${act.shadow}`,
                }}
              >
                <span className="text-4xl">{act.icon}</span>
                <span className="text-base font-bold text-white">{act.label}</span>
                <span className="text-[11px] text-white/75 leading-tight">{act.desc}</span>
              </Link>
            ))}
          </div>

          {/* Extra tip for TK/SD */}
          {isYoung && (
            <div className="mt-4 text-center text-xs text-neutral-500 bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3">
              💡 <span className="text-neutral-400">Tips untuk Orang Tua & Guru:</span> Pilih{" "}
              <span className="text-emerald-400 font-medium">Tanya AI</span> untuk belajar sambil ngobrol bersama AI yang sabar dan ramah.
            </div>
          )}
        </div>

        {/* ── Prompt when nothing selected ── */}
        {!selected && (
          <div className="flex items-center gap-2 text-xs text-neutral-600">
            <span>⬆️</span>
            <span>Ketuk jenjangmu di atas untuk mulai</span>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-neutral-800/60 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="text-[11px] text-neutral-600">
          CerdasAI · Bimbingan Belajar AI untuk Indonesia 🇮🇩
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <Link href="/dashboard" className="text-neutral-600 hover:text-neutral-400 transition-colors">
            Dashboard
          </Link>
          <Link href="/leveling" className="text-neutral-600 hover:text-neutral-400 transition-colors">
            Diagnostik
          </Link>
          <Link href="/chat" className="text-neutral-600 hover:text-neutral-400 transition-colors">
            Chatbot
          </Link>
          <Link href="/bimtest" className="text-neutral-600 hover:text-neutral-400 transition-colors">
            BimTest
          </Link>
        </div>
      </footer>
    </div>
  );
}
