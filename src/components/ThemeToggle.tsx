"use client";

import { useState, useEffect, useCallback } from "react";

const LIGHT_VARS: Record<string, string> = {
  "--color-neutral-950": "#f8fafc",
  "--color-neutral-900": "#ffffff",
  "--color-neutral-800": "#f1f5f9",
  "--color-neutral-700": "#e2e8f0",
  "--color-neutral-600": "#cbd5e1",
  "--color-neutral-500": "#94a3b8",
  "--color-neutral-400": "#64748b",
  "--color-neutral-300": "#475569",
  "--color-neutral-200": "#334155",
  "--color-neutral-100": "#1e293b",
  "--color-white": "#0f172a",
};

function applyLight() {
  const r = document.documentElement;
  for (const [k, v] of Object.entries(LIGHT_VARS)) r.style.setProperty(k, v);
  document.body.style.background = "#f8fafc";
  document.body.style.color = "#1e293b";
}

function applyDark() {
  const r = document.documentElement;
  for (const k of Object.keys(LIGHT_VARS)) r.style.removeProperty(k);
  document.body.style.background = "";
  document.body.style.color = "";
}

function useThemeState() {
  const [light, setLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (localStorage.getItem("cerdasai-theme") === "light") {
      setLight(true);
      applyLight();
    } else {
      applyDark();
    }
  }, []);

  const toggle = useCallback(() => {
    const next = !light;
    setLight(next);
    localStorage.setItem("cerdasai-theme", next ? "light" : "dark");
    if (next) applyLight();
    else applyDark();
  }, [light]);

  return { light, mounted, toggle };
}

/* ─── Inline variant: untuk di dalam navbar ─── */
export function ThemeToggleInline() {
  const { light, mounted, toggle } = useThemeState();

  if (!mounted) {
    return (
      <div style={{ width: 32, height: 32, borderRadius: 8, opacity: 0 }} />
    );
  }

  return (
    <button
      onClick={toggle}
      title={light ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang"}
      aria-label={light ? "Mode Gelap" : "Mode Terang"}
      style={{
        width: 32,
        height: 32,
        borderRadius: 8,
        border: "1.5px solid rgba(99,102,241,0.4)",
        background: light ? "rgba(255,255,255,0.9)" : "rgba(99,102,241,0.15)",
        color: light ? "#4338ca" : "#a5b4fc",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transition: "all 0.2s",
      }}
    >
      {light ? "🌙" : "☀️"}
    </button>
  );
}

/* ─── Floating variant: fixed di pojok kanan bawah ─── */
export default function ThemeToggle() {
  const { light, mounted, toggle } = useThemeState();

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      title={light ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang"}
      aria-label={light ? "Mode Gelap" : "Mode Terang"}
      style={{
        position: "fixed",
        bottom: "96px",
        right: "16px",
        zIndex: 99999,
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        border: "2px solid rgba(99,102,241,0.5)",
        background: light ? "#6366f1" : "rgba(30,27,75,0.9)",
        color: light ? "#fff" : "#a5b4fc",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 2px 12px rgba(99,102,241,0.4)",
        backdropFilter: "blur(8px)",
        fontSize: "16px",
        lineHeight: 1,
        transition: "all 0.2s",
      }}
    >
      {light ? "🌙" : "☀️"}
    </button>
  );
}
