import { EvaluationReport, ErrorPattern, Question } from "@/types";

export function gradeResponses(
  questions: Question[],
  answers: Record<string, string>
): EvaluationReport {
  let totalCorrect = 0;
  const errorPatterns: ErrorPattern[] = [];
  const competencyScores: Record<string, number[]> = {};

  for (const q of questions) {
    const studentAnswer = answers[q.id] || "";
    const isCorrect = checkAnswer(studentAnswer, q);

    if (isCorrect) {
      totalCorrect++;
    } else {
      for (const trap of q.misconception_traps) {
        errorPatterns.push({
          pattern: trap,
          description: `Terdeteksi pada soal: ${q.stem.substring(0, 60)}...`,
          competency_id: q.competency_id,
          severity: q.level >= 3 ? "high" : "medium",
        });
      }
    }

    if (q.competency_id) {
      if (!competencyScores[q.competency_id]) {
        competencyScores[q.competency_id] = [];
      }
      competencyScores[q.competency_id].push(isCorrect ? 100 : 0);
    }
  }

  const scoreTotal =
    questions.length > 0
      ? Math.round((totalCorrect / questions.length) * 100)
      : 0;

  const scoreByCompetency: Record<string, number> = {};
  for (const [compId, scores] of Object.entries(competencyScores)) {
    scoreByCompetency[compId] = Math.round(
      scores.reduce((a, b) => a + b, 0) / scores.length
    );
  }

  const feedback = generateFeedback(scoreTotal, errorPatterns);
  const recommendedNext = generateRecommendation(scoreTotal, errorPatterns);

  return {
    score_total: scoreTotal,
    score_by_competency: scoreByCompetency,
    error_patterns: errorPatterns,
    feedback,
    recommended_next: recommendedNext,
  };
}

function checkAnswer(studentAnswer: string, question: Question): boolean {
  if (!studentAnswer.trim()) return false;

  const normalized = studentAnswer.toLowerCase().replace(/\s+/g, " ").trim();
  const correct = question.correct_answer.toLowerCase().replace(/\s+/g, " ").trim();

  if (normalized === correct) return true;

  if (correct.includes(normalized) || normalized.includes(correct)) return true;

  const correctNumbers = correct.match(/[\d.,]+/g) || [];
  const studentNumbers = normalized.match(/[\d.,]+/g) || [];

  if (correctNumbers.length > 0 && studentNumbers.length > 0) {
    return correctNumbers.every((cn) =>
      studentNumbers.some((sn) => {
        const numC = parseFloat(cn.replace(",", "."));
        const numS = parseFloat(sn.replace(",", "."));
        return Math.abs(numC - numS) < 0.01;
      })
    );
  }

  return false;
}

function generateFeedback(
  score: number,
  errors: ErrorPattern[]
): string {
  if (score >= 80) {
    return "Bagus sekali! Penguasaan kamu sudah baik. Pertahankan dan lanjutkan ke materi berikutnya.";
  } else if (score >= 60) {
    const errorList = errors
      .slice(0, 3)
      .map((e) => `- ${e.pattern}`)
      .join("\n");
    return `Cukup baik, tapi masih ada beberapa hal yang perlu diperhatikan:\n${errorList}\nAyo kita perbaiki bersama!`;
  } else {
    const errorList = errors
      .slice(0, 3)
      .map((e) => `- ${e.pattern}`)
      .join("\n");
    return `Masih perlu banyak latihan. Beberapa hal yang perlu diperbaiki:\n${errorList}\nJangan menyerah, mari kita pelajari lagi konsep dasarnya.`;
  }
}

function generateRecommendation(
  score: number,
  errors: ErrorPattern[]
): string {
  if (score >= 80) {
    return "Lanjutkan ke kompetensi berikutnya dalam alur pembelajaran.";
  } else if (errors.length > 0) {
    return `Fokus remedial pada: ${errors[0].pattern}. Akan dibuatkan latihan mikro khusus.`;
  }
  return "Ulangi materi dasar dan kerjakan latihan tambahan.";
}

export function generateRemedialFeedback(errorPatterns: ErrorPattern[]): string {
  if (errorPatterns.length === 0) return "";

  const patterns = [...new Set(errorPatterns.map((e) => e.pattern))];

  return patterns
    .map(
      (p) =>
        `### Perbaikan: ${p}\nKesalahan ini sering terjadi. Mari kita pelajari langkah yang benar dengan pendekatan berbeda.`
    )
    .join("\n\n");
}
