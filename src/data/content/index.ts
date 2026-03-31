import { ModulAjar, Jenjang } from "@/types";
import { tkContentModules, getTKContent } from "./tk";
import { sdContentModules, getSDContent } from "./sd";
import { smpContentModules, getSMPContent } from "./smp";
import { smaContentModules, getSMAContent } from "./sma";

// ============================================================
// UNIFIED CONTENT INDEX
// ============================================================

export const allContentModules: Record<Jenjang, Partial<ModulAjar>[]> = {
  TK: tkContentModules,
  SD: sdContentModules,
  SMP: smpContentModules,
  SMA: smaContentModules,
  SMK: smaContentModules, // SMK uses SMA-level academic content
};

export function getContentModule(
  jenjang: Jenjang,
  level: string,
  subject: string,
  topic?: string
): Partial<ModulAjar> | undefined {
  switch (jenjang) {
    case "TK":
      return getTKContent(subject, topic);
    case "SD":
      return getSDContent(level, subject, topic);
    case "SMP":
      return getSMPContent(level, subject, topic);
    case "SMA":
    case "SMK":
      return getSMAContent(level, subject, topic);
    default:
      return undefined;
  }
}

export function getContentIndex(): {
  jenjang: Jenjang;
  total: number;
  subjects: string[];
  topics: { judul: string; level: string; mapel: string }[];
}[] {
  return (["TK", "SD", "SMP", "SMA"] as Jenjang[]).map((j) => {
    const modules = allContentModules[j];
    const subjects = [...new Set(modules.map((m) => m.identitas?.mapel || ""))];
    const topics = modules.map((m) => ({
      judul: m.identitas?.judul || "",
      level: m.identitas?.level || "",
      mapel: m.identitas?.mapel || "",
    }));
    return { jenjang: j, total: modules.length, subjects, topics };
  });
}

// Re-export individual modules
export { tkContentModules, getTKContent } from "./tk";
export { sdContentModules, getSDContent } from "./sd";
export { smpContentModules, getSMPContent } from "./smp";
export { smaContentModules, getSMAContent } from "./sma";
