"use client";

import { Competency, GradeLevel, Subject } from "@/types";
import { getCompetenciesBySubjectAndGrade } from "@/data/competencies";

interface MasteryDashboardProps {
  masteryMap: Record<string, number>;
  currentSubject: Subject;
  currentGrade: GradeLevel;
}

export default function MasteryDashboard({
  masteryMap,
  currentSubject,
  currentGrade,
}: MasteryDashboardProps) {
  const competencies = getCompetenciesBySubjectAndGrade(currentSubject, currentGrade);

  const getMasteryColor = (score: number): string => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    if (score >= 40) return "bg-orange-500";
    return "bg-red-500";
  };

  const getMasteryLabel = (score: number): string => {
    if (score >= 80) return "Dikuasai";
    if (score >= 60) return "Stabil";
    if (score >= 40) return "Belajar";
    return "Perlu Latihan";
  };

  const getMasteryTextColor = (score: number): string => {
    if (score >= 80) return "text-green-400";
    if (score >= 60) return "text-yellow-400";
    if (score >= 40) return "text-orange-400";
    return "text-red-400";
  };

  if (competencies.length === 0) {
    return (
      <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6 text-center">
        <p className="text-neutral-500 text-sm">
          Belum ada data kompetensi untuk {currentSubject} {currentGrade}
        </p>
      </div>
    );
  }

  const mastered = competencies.filter(
    (c) => (masteryMap[c.competency_id] || 0) >= 80
  ).length;
  const learning = competencies.filter((c) => {
    const score = masteryMap[c.competency_id] || 0;
    return score >= 40 && score < 80;
  }).length;
  const needsWork = competencies.filter(
    (c) => (masteryMap[c.competency_id] || 0) < 40
  ).length;

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-green-400">{mastered}</div>
          <div className="text-[10px] text-green-400/70 uppercase">Dikuasai</div>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-yellow-400">{learning}</div>
          <div className="text-[10px] text-yellow-400/70 uppercase">Belajar</div>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-red-400">{needsWork}</div>
          <div className="text-[10px] text-red-400/70 uppercase">Perlu Latihan</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-neutral-800 rounded-full h-2 overflow-hidden">
        <div className="flex h-full">
          <div
            className="bg-green-500 transition-all"
            style={{ width: `${(mastered / competencies.length) * 100}%` }}
          />
          <div
            className="bg-yellow-500 transition-all"
            style={{ width: `${(learning / competencies.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Competency list */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
          Kompetensi {currentSubject} {currentGrade}
        </h3>
        {competencies.map((comp) => {
          const score = masteryMap[comp.competency_id] || 0;
          return (
            <div
              key={comp.competency_id}
              className="bg-neutral-800/50 border border-neutral-700 rounded-lg p-3"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex-1">
                  <div className="text-sm font-medium text-neutral-200">
                    {comp.title}
                  </div>
                  <div className="text-[10px] text-neutral-500 mt-0.5">
                    {comp.competency_id}
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${getMasteryTextColor(score)}`}>
                    {score}%
                  </div>
                  <div className={`text-[10px] ${getMasteryTextColor(score)}`}>
                    {getMasteryLabel(score)}
                  </div>
                </div>
              </div>
              <div className="bg-neutral-700 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${getMasteryColor(score)}`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
