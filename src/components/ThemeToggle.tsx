"use client";

import { useState, useEffect, useCallback } from "react";

const LIGHT_VARS: Record<string, string> = {
  "--color-neutral-950": "#e0f2fe",
  "--color-neutral-900": "#ffffff",
  "--color-neutral-800": "#f0f9ff",
  "--color-neutral-700": "#bae6fd",
  "--color-neutral-600": "#7dd3fc",
  "--color-neutral-500": "#64748b",
  "--color-neutral-400": "#475569",
  "--color-neutral-300": "#334155",
  "--color-neutral-200": "#1e293b",
  "--color-neutral-100": "#0f172a",
  "--color-white": "#0f172a",
};

function applyLight() {
  const r = document.documentElement;
  for (const [k, v] of Object.entries(LIGHT_VARS)) r.style.setProperty(k, v);
  document.documentElement.classList.add("light");
  document.body.style.background = "#e0f2fe";
  document.body.style.color = "#1e293b";
}

function applyDark() {
  const r = document.documentElement;
  for (const k of Object.keys(LIGHT_VARS)) r.style.removeProperty(k);
  document.documentElement.classList.remove("light");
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
        border: light ? "1.5px solid #7dd3fc" : "1.5px solid rgba(99,102,241,0.4)",
        background: light ? "rgba(14,165,233,0.12)" : "rgba(99,102,241,0.15)",
        color: light ? "#0369a1" : "#a5b4fc",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transition: "all 0.2s",
        fontSize: 15,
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
        border: light ? "2px solid #7dd3fc" : "2px solid rgba(99,102,241,0.5)",
        background: light ? "#0ea5e9" : "rgba(30,27,75,0.9)",
        color: "#fff",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: light ? "0 2px 12px rgba(14,165,233,0.4)" : "0 2px 12px rgba(99,102,241,0.4)",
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
