"use client";

import { AgentMessage, LearningPlan } from "@/types";

interface AgentPipelineProps {
  plan: LearningPlan | null;
  messages: AgentMessage[];
  isActive: boolean;
}

const AGENT_ICONS: Record<string, string> = {
  "ORION-EDU": "🎯",
  "CURRICULUM-GRAPH": "🗺️",
  "MATH-AGENT": "📐",
  "PHYS-AGENT": "⚡",
  "CHEM-AGENT": "🧪",
  "BIO-AGENT": "🧬",
  "SCIENCE-AGENT": "🔬",
  "SMP-TUTOR": "📚",
  "SMA-TUTOR": "🎓",
  "SD-TUTOR": "🌈",
  ITEMSMITH: "✏️",
  GRADER: "📊",
  "FACT-CHECKER": "✅",
  "SAFEGUARD-KIDS": "🛡️",
  "HONOR-CODE": "🔒",
  "MISCONCEPTION-FIXER": "🔧",
};

export default function AgentPipeline({ plan, messages, isActive }: AgentPipelineProps) {
  if (!plan && !isActive) return null;

  const completedAgents = new Set(messages.map((m) => m.agent_name));

  return (
    <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
      <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
        Pipeline Agen {isActive && <span className="text-indigo-400">● Aktif</span>}
      </h3>

      {plan && (
        <div className="space-y-1.5">
          {plan.agents_to_call.map((call, i) => {
            const isCompleted = completedAgents.has(call.agent_name);
            const isActiveAgent =
              isActive &&
              !isCompleted &&
              (i === 0 || completedAgents.has(plan.agents_to_call[i - 1]?.agent_name));

            return (
              <div
                key={i}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                  isCompleted
                    ? "bg-green-500/10 border border-green-500/20"
                    : isActiveAgent
                      ? "bg-indigo-500/10 border border-indigo-500/30 animate-pulse"
                      : "bg-neutral-800/50 border border-neutral-700"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    isCompleted
                      ? "bg-green-500 text-white"
                      : isActiveAgent
                        ? "bg-indigo-500 text-white"
                        : "bg-neutral-700 text-neutral-500"
                  }`}
                >
                  {isCompleted ? "✓" : call.order}
                </div>
                <span className="text-sm">
                  {AGENT_ICONS[call.agent_name] || "🤖"}
                </span>
                <div className="flex-1">
                  <div
                    className={`text-xs font-medium ${
                      isCompleted
                        ? "text-green-400"
                        : isActiveAgent
                          ? "text-indigo-400"
                          : "text-neutral-400"
                    }`}
                  >
                    {call.agent_name}
                  </div>
                  <div className="text-[10px] text-neutral-500">{call.reason}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {plan && (
        <div className="mt-3 pt-3 border-t border-neutral-700">
          <div className="text-[10px] text-neutral-500 uppercase mb-1">
            Target Kompetensi
          </div>
          <div className="flex flex-wrap gap-1">
            {plan.target_competencies.slice(0, 5).map((comp) => (
              <span
                key={comp}
                className="text-[10px] bg-neutral-700 text-neutral-400 px-2 py-0.5 rounded"
              >
                {comp}
              </span>
            ))}
            {plan.target_competencies.length > 5 && (
              <span className="text-[10px] text-neutral-500">
                +{plan.target_competencies.length - 5} lagi
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
