import { getStudent, getSessionsByStudent, getTryoutsByStudent } from "./store";
import { competencies, getPrerequisiteChain } from "@/data/competencies";
import { cacheGetOrSet } from "./cache";

export interface Recommendation {
  type: "topic" | "review" | "remedial" | "enrichment" | "tryout" | "break";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  competency_id?: string;
  subject?: string;
  estimated_time_min: number;
  reason: string;
}

export function generateRecommendations(studentId: string): Recommendation[] {
  return cacheGetOrSet(`recommendations-${studentId}`, () => {
    const student = getStudent(studentId);
    if (!student) return [];

    const recommendations: Recommendation[] = [];
    const sessions = getSessionsByStudent(studentId);
    const tryouts = getTryoutsByStudent(studentId);

    // 1. Due reviews
    const now = new Date();
    for (const [compId, schedule] of Object.entries(student.review_schedule || {})) {
      if (new Date(schedule.next_review) <= now) {
        const comp = competencies.find((c) => c.competency_id === compId);
        recommendations.push({
          type: "review",
          priority: "high",
          title: `Review: ${comp?.title || compId}`,
          description: `Saatnya mengulang materi ${comp?.title || compId}`,
          competency_id: compId,
          subject: comp?.subject,
          estimated_time_min: 10,
          reason: `Jadwal review terlewati. Skor mastery: ${student.mastery_map[compId] || 0}%`,
        });
      }
    }

    // 2. Weak competencies with ready prerequisites
    const weakComps = Object.entries(student.mastery_map)
      .filter(([, score]) => score < 60)
      .sort(([, a], [, b]) => a - b)
      .slice(0, 3);

    for (const [compId, score] of weakComps) {
      const comp = competencies.find((c) => c.competency_id === compId);
      if (!comp) continue;

      const prereqsReady = comp.prerequisites.every(
        (p) => (student.mastery_map[p] || 0) >= 55
      );

      if (prereqsReady) {
        recommendations.push({
          type: "remedial",
          priority: score < 40 ? "high" : "medium",
          title: `Remedial: ${comp.title}`,
          description: `Skor ${score}% - perlu penguatan`,
          competency_id: compId,
          subject: comp.subject,
          estimated_time_min: 20,
          reason: "Kompetensi lemah dengan prasyarat sudah siap",
        });
      }
    }

    // 3. Next topic in learning path
    const masteredComp = Object.entries(student.mastery_map)
      .filter(([, score]) => score >= 75)
      .map(([id]) => id);

    for (const compId of masteredComp) {
      const dependents = competencies.filter((c) =>
        c.prerequisites.includes(compId) &&
        (student.mastery_map[c.competency_id] || 0) < 60
      );

      for (const dep of dependents.slice(0, 1)) {
        recommendations.push({
          type: "topic",
          priority: "medium",
          title: `Lanjut: ${dep.title}`,
          description: `Prasyarat sudah terpenuhi, siap belajar ${dep.title}`,
          competency_id: dep.competency_id,
          subject: dep.subject,
          estimated_time_min: 25,
          reason: `${compId} sudah dikuasai (${student.mastery_map[compId]}%), ${dep.title} adalah langkah selanjutnya`,
        });
      }
    }

    // 4. Tryout recommendation
    const lastTryout = tryouts.length > 0 ? tryouts[tryouts.length - 1] : null;
    const daysSinceTryout = lastTryout
      ? Math.floor((Date.now() - new Date(lastTryout.completed_at).getTime()) / (1000 * 60 * 60 * 24))
      : 999;

    if (daysSinceTryout >= 7) {
      recommendations.push({
        type: "tryout",
        priority: "medium",
        title: "Saatnya Tryout!",
        description: `Sudah ${daysSinceTryout} hari sejak tryout terakhir`,
        estimated_time_min: 30,
        reason: "Tryout rutin membantu mengukur progres",
      });
    }

    // 5. Break recommendation (if too many sessions today)
    const todaySessions = sessions.filter((s) => {
      const sessionDate = new Date(s.started_at).toDateString();
      return sessionDate === new Date().toDateString();
    });

    if (todaySessions.length >= 3) {
      const totalTodayMin = todaySessions.reduce((s, sess) => s + sess.duration_min, 0);
      if (totalTodayMin >= 90) {
        recommendations.push({
          type: "break",
          priority: "high",
          title: "Waktunya Istirahat!",
          description: `Kamu sudah belajar ${totalTodayMin} menit hari ini. Istirahat dulu ya!`,
          estimated_time_min: 0,
          reason: "Belajar terlalu lama tanpa istirahat menurunkan retensi",
        });
      }
    }

    // 6. Enrichment for strong students
    const avgMastery = Object.values(student.mastery_map).length > 0
      ? Object.values(student.mastery_map).reduce((a, b) => a + b, 0) / Object.values(student.mastery_map).length
      : 0;

    if (avgMastery >= 75) {
      recommendations.push({
        type: "enrichment",
        priority: "low",
        title: "Tantangan Tambahan!",
        description: "Skor kamu bagus! Coba soal HOTS atau topik lanjutan",
        estimated_time_min: 25,
        reason: "Rata-rata mastery di atas 75%, siap untuk tantangan lebih",
      });
    }

    return recommendations.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }, 60);
}
