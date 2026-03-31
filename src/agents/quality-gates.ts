import { ConceptKernel, PracticeSet } from "@/types";

interface QualityResult {
  status: "PASS" | "REVISE";
  issues: string[];
  suggestions: string[];
}

export function factCheck(
  conceptKernel: ConceptKernel,
  practiceSet: PracticeSet
): QualityResult {
  const issues: string[] = [];
  const suggestions: string[] = [];

  if (!conceptKernel.definisi || conceptKernel.definisi.length < 10) {
    issues.push("Definisi terlalu singkat atau kosong");
    suggestions.push("Tambahkan definisi yang lebih detail");
  }

  if (conceptKernel.metode.length === 0) {
    issues.push("Tidak ada metode/langkah yang dijelaskan");
    suggestions.push("Tambahkan minimal 1 metode penyelesaian");
  }

  if (conceptKernel.rumus) {
    for (const rumus of conceptKernel.rumus) {
      if (rumus.includes("undefined") || rumus.includes("null")) {
        issues.push(`Rumus mengandung nilai tidak valid: ${rumus}`);
        suggestions.push("Periksa kembali rumus yang ditampilkan");
      }
    }
  }

  if (practiceSet.questions.length === 0) {
    issues.push("Tidak ada soal latihan");
    suggestions.push("Tambahkan minimal 3 soal latihan");
  }

  for (const q of practiceSet.questions) {
    if (!q.correct_answer || q.correct_answer.trim().length === 0) {
      issues.push(`Soal tanpa kunci jawaban: ${q.stem.substring(0, 40)}...`);
    }
    if (q.solution_steps.length === 0 && q.level >= 2) {
      suggestions.push(
        `Soal level ${q.level} sebaiknya memiliki langkah penyelesaian`
      );
    }
  }

  for (const ex of conceptKernel.worked_examples) {
    if (ex.steps.length === 0) {
      issues.push(`Contoh "${ex.title}" tidak memiliki langkah penyelesaian`);
    }
  }

  return {
    status: issues.length > 0 ? "REVISE" : "PASS",
    issues,
    suggestions,
  };
}

export function safeguardCheck(content: string): QualityResult {
  const issues: string[] = [];
  const suggestions: string[] = [];

  const sensitivePatterns = [
    /\b(password|kata sandi|PIN)\b/i,
    /\b(alamat|address|phone|telepon|HP)\b.*\b(kamu|anda|siswa)\b/i,
    /\b(kill|bunuh|death|mati|suicide)\b/i,
    /\b(hack|crack|exploit)\b/i,
  ];

  for (const pattern of sensitivePatterns) {
    if (pattern.test(content)) {
      issues.push("Konten mengandung kata yang berpotensi tidak aman");
      suggestions.push("Ganti dengan bahasa yang lebih sesuai untuk anak");
      break;
    }
  }

  const harshPatterns = [
    /\b(bodoh|stupid|idiot|goblok|tolol)\b/i,
    /\b(malas|lazy)\b.*\b(kamu|kau)\b/i,
    /\b(tidak bisa|gagal)\b.*\b(selalu|terus)\b/i,
  ];

  for (const pattern of harshPatterns) {
    if (pattern.test(content)) {
      issues.push("Bahasa berpotensi merendahkan/menyudutkan siswa");
      suggestions.push("Gunakan bahasa yang memotivasi dan mendukung");
      break;
    }
  }

  return {
    status: issues.length > 0 ? "REVISE" : "PASS",
    issues,
    suggestions,
  };
}

export function applySafeguardRevision(
  content: string,
  issues: string[]
): string {
  let revised = content;

  if (issues.some((i) => i.includes("merendahkan"))) {
    revised = revised.replace(/\bBodoh\b/gi, "Perlu diperhatikan");
    revised = revised.replace(/\bMalas\b/gi, "Perlu lebih semangat");
  }

  return revised;
}
