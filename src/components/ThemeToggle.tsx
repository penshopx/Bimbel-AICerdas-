"use client";

import { useState, useEffect, useCallback } from "react";

const LIGHT: Record<string, string> = {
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

const DARK_KEYS = Object.keys(LIGHT);

function applyLight() {
  const r = document.documentElement;
  for (const [k, v] of Object.entries(LIGHT)) r.style.setProperty(k, v);
  document.body.style.background = "#f8fafc";
  document.body.style.color = "#1e293b";
}

function applyDark() {
  const r = document.documentElement;
  for (const k of DARK_KEYS) r.style.removeProperty(k);
  document.body.style.background = "";
  document.body.style.color = "";
}

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("cerdasai-theme");
    if (saved === "light") {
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

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      aria-label={light ? "Mode Gelap" : "Mode Terang"}
      title={light ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang"}
      style={{
        position: "fixed",
        bottom: "88px",
        right: "16px",
        zIndex: 99999,
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        border: light
          ? "2px solid #6366f1"
          : "2px solid rgba(99,102,241,0.5)",
        background: light
          ? "#6366f1"
          : "rgba(99,102,241,0.15)",
        color: light ? "#ffffff" : "#a5b4fc",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(8px)",
        boxShadow: "0 4px 12px rgba(99,102,241,0.35)",
        transition: "all 0.25s ease",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      {light ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
        </svg>
      )}
    </button>
  );
}
