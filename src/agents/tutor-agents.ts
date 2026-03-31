import { GradeLevel, ConceptKernel } from "@/types";

interface TutorOutput {
  explanation_script: string;
  pacing_rules: string[];
  language_notes: string;
}

export function getTutorExplanation(
  grade: GradeLevel,
  topic: string,
  conceptKernel: ConceptKernel
): TutorOutput {
  switch (grade) {
    case "SD":
      return sdTutor(topic, conceptKernel);
    case "SMP":
      return smpTutor(topic, conceptKernel);
    case "SMA":
      return smaTutor(topic, conceptKernel);
    default:
      return smpTutor(topic, conceptKernel);
  }
}

function sdTutor(topic: string, kernel: ConceptKernel): TutorOutput {
  return {
    explanation_script: `
## Ayo Belajar ${topic}! 🌟

Hai adik! Hari ini kita akan belajar tentang **${topic}** dengan cara yang menyenangkan!

### Apa itu ${topic}?

${kernel.definisi.split(".")[0]}.

${kernel.metode.length > 0 ? `### Langkah-langkahnya:\n${kernel.metode.map((m, i) => `${i + 1}. ${m.split(":")[0]}`).join("\n")}` : ""}

### Ingat ya! ⭐
${kernel.common_mistakes.slice(0, 2).map((m) => `- ${m}`).join("\n")}

Sekarang coba kerjakan soal-soal di bawah ini ya! Semangat! 💪
    `.trim(),
    pacing_rules: [
      "1 konsep per langkah",
      "Kalimat pendek dan sederhana",
      "Gunakan contoh benda sehari-hari",
      "Beri pujian setiap langkah benar",
    ],
    language_notes: "Bahasa sederhana, ramah, banyak emoji positif",
  };
}

function smpTutor(topic: string, kernel: ConceptKernel): TutorOutput {
  const examples = kernel.worked_examples
    .map(
      (ex) => `
### ${ex.title}

**Soal:** ${ex.problem}

**Langkah penyelesaian:**
${ex.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

**Jawaban:** ${ex.answer}
    `
    )
    .join("\n");

  return {
    explanation_script: `
## ${topic}

### Definisi
${kernel.definisi}

### Metode
${kernel.metode.map((m, i) => `${i + 1}. ${m}`).join("\n")}

${kernel.rumus && kernel.rumus.length > 0 ? `### Rumus Penting\n${kernel.rumus.map((r) => `- ${r}`).join("\n")}` : ""}

### Contoh Soal
${examples}

### Jebakan Umum (Hati-hati!)
${kernel.common_mistakes.map((m, i) => `${i + 1}. ${m}`).join("\n")}
    `.trim(),
    pacing_rules: [
      "Bangun intuisi dulu, baru simbol/formal",
      "Peta konsep per bagian",
      "Latihan bertingkat: dasar → menengah → aplikasi",
      "Tips anti-salah setiap bagian",
    ],
    language_notes: "Bahasa Indonesia baku tapi tidak kaku, transisi ke abstraksi",
  };
}

function smaTutor(topic: string, kernel: ConceptKernel): TutorOutput {
  const examples = kernel.worked_examples
    .map(
      (ex) => `
### ${ex.title}

**Soal:** ${ex.problem}

**Langkah:**
${ex.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

**Jawaban:** ${ex.answer}
${ex.verification ? `\n**Verifikasi:** ${ex.verification}` : ""}
    `
    )
    .join("\n");

  return {
    explanation_script: `
## ${topic} — Pembahasan Lengkap

### Konsep Inti
${kernel.definisi}

### Metode Penyelesaian
${kernel.metode.map((m, i) => `${i + 1}. ${m}`).join("\n")}

${kernel.rumus && kernel.rumus.length > 0 ? `### Rumus & Formula\n${kernel.rumus.map((r) => `- ${r}`).join("\n")}` : ""}

### Contoh Soal + Pembahasan
${examples}

### Jebakan Umum & Strategi Ujian
${kernel.common_mistakes.map((m, i) => `- ${m}`).join("\n")}

> **Tips:** Selalu cek satuan dan kewajaran jawaban setelah selesai menghitung.
    `.trim(),
    pacing_rules: [
      "Kedalaman konsep + generalisasi",
      "Cek satuan dan dimensi setiap langkah",
      "Strategi waktu ujian",
      "Kenapa rumus ini bekerja (bukan sekadar hafal)",
    ],
    language_notes: "Bahasa akademik, mendalam, strategi ujian",
  };
}
