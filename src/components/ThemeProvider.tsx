"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

const ThemeContext = createContext<{
  theme: Theme;
  toggle: () => void;
}>({ theme: "dark", toggle: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

const DARK_VARS: Record<string, string> = {
  "--color-neutral-950": "oklch(8.5% 0 0)",
  "--color-neutral-900": "oklch(10.6% 0.005 285.75)",
  "--color-neutral-800": "oklch(14.9% 0.005 285.75)",
  "--color-neutral-700": "oklch(21% 0.006 285.75)",
  "--color-neutral-600": "oklch(28.3% 0.006 285.75)",
  "--color-neutral-500": "oklch(37.9% 0.007 285.75)",
  "--color-neutral-400": "oklch(50.3% 0.008 285.75)",
  "--color-neutral-300": "oklch(63.7% 0.007 285.75)",
  "--color-neutral-200": "oklch(80.3% 0.005 285.75)",
  "--color-neutral-100": "oklch(91.5% 0.003 285.75)",
  "--color-white": "oklch(100% 0 0)",
  "--body-bg": "#0a0a0a",
  "--body-color": "#ededed",
};

const LIGHT_VARS: Record<string, string> = {
  "--color-neutral-950": "oklch(97% 0.003 264)",
  "--color-neutral-900": "oklch(93% 0.006 264)",
  "--color-neutral-800": "oklch(86% 0.010 264)",
  "--color-neutral-700": "oklch(75% 0.012 264)",
  "--color-neutral-600": "oklch(62% 0.012 264)",
  "--color-neutral-500": "oklch(50% 0.012 264)",
  "--color-neutral-400": "oklch(38% 0.010 264)",
  "--color-neutral-300": "oklch(28% 0.008 264)",
  "--color-neutral-200": "oklch(19% 0.006 264)",
  "--color-neutral-100": "oklch(12% 0.004 264)",
  "--color-white": "oklch(12% 0 0)",
  "--body-bg": "#f1f5f9",
  "--body-color": "#0f172a",
};

function applyTheme(t: Theme) {
  const root = document.documentElement;
  const vars = t === "light" ? LIGHT_VARS : DARK_VARS;
  for (const [prop, val] of Object.entries(vars)) {
    if (prop === "--body-bg") {
      document.body.style.background = val;
    } else if (prop === "--body-color") {
      document.body.style.color = val;
    } else {
      root.style.setProperty(prop, val);
    }
  }
  if (t === "light") {
    root.classList.add("light");
    root.classList.remove("dark");
  } else {
    root.classList.add("dark");
    root.classList.remove("light");
  }
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = (localStorage.getItem("cerdasai-theme") as Theme | null) ?? "dark";
    setTheme(saved);
    applyTheme(saved);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("cerdasai-theme", next);
    applyTheme(next);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
