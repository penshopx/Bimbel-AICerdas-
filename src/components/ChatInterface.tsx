"use client";

import { useState, useRef, useEffect } from "react";
import { AgentMessage, LearningMode, Subject } from "@/types";

interface ChatInterfaceProps {
  onSendMessage: (message: string, mode: LearningMode, subject: Subject) => void;
  messages: AgentMessage[];
  isLoading: boolean;
  currentSubject: Subject;
}

const AGENT_COLORS: Record<string, string> = {
  "ORION-EDU": "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  "MATH-AGENT": "bg-blue-500/20 text-blue-300 border-blue-500/30",
  "PHYS-AGENT": "bg-green-500/20 text-green-300 border-green-500/30",
  "CHEM-AGENT": "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  "BIO-AGENT": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  "SCIENCE-AGENT": "bg-teal-500/20 text-teal-300 border-teal-500/30",
  "SMP-TUTOR": "bg-purple-500/20 text-purple-300 border-purple-500/30",
  "SMA-TUTOR": "bg-purple-500/20 text-purple-300 border-purple-500/30",
  "SD-TUTOR": "bg-pink-500/20 text-pink-300 border-pink-500/30",
  ITEMSMITH: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  "FACT-CHECKER": "bg-red-500/20 text-red-300 border-red-500/30",
  "SAFEGUARD-KIDS": "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
};

const AGENT_ICONS: Record<string, string> = {
  "ORION-EDU": "🎯",
  "MATH-AGENT": "📐",
  "PHYS-AGENT": "⚡",
  "CHEM-AGENT": "🧪",
  "BIO-AGENT": "🧬",
  "SCIENCE-AGENT": "🔬",
  "SMP-TUTOR": "📚",
  "SMA-TUTOR": "🎓",
  "SD-TUTOR": "🌈",
  ITEMSMITH: "✏️",
  "FACT-CHECKER": "✅",
  "SAFEGUARD-KIDS": "🛡️",
};

export default function ChatInterface({
  onSendMessage,
  messages,
  isLoading,
  currentSubject,
}: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<LearningMode>("DailyTutor");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim(), mode, currentSubject);
    setInput("");
  };

  const modeLabels: Record<LearningMode, { label: string; icon: string }> = {
    DailyTutor: { label: "Belajar Harian", icon: "📖" },
    ExamSprint: { label: "Persiapan Ujian", icon: "📝" },
    HomeworkCoach: { label: "Bantuan PR", icon: "✏️" },
    Remedial: { label: "Remedial", icon: "🔄" },
  };

  return (
    <div className="flex flex-col h-full bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
      {/* Mode selector */}
      <div className="flex gap-2 p-3 border-b border-neutral-800 bg-neutral-900/80 overflow-x-auto">
        {(Object.entries(modeLabels) as [LearningMode, { label: string; icon: string }][]).map(
          ([m, { label, icon }]) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                mode === m
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-neutral-300"
              }`}
            >
              {icon} {label}
            </button>
          )
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-neutral-500 space-y-3">
            <div className="text-5xl">🎓</div>
            <p className="text-center text-sm max-w-xs">
              Mulai sesi belajar! Ketik topik yang ingin dipelajari, misalnya:
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                "SPLDV eliminasi",
                "Persamaan kuadrat",
                "Hukum Newton",
                "Pereaksi pembatas",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  className="px-3 py-1.5 rounded-full text-xs bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-neutral-300 transition-all border border-neutral-700"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "user" ? (
              <div className="bg-indigo-600 text-white px-4 py-2.5 rounded-2xl rounded-br-md max-w-[80%] text-sm">
                {msg.content}
              </div>
            ) : (
              <div
                className={`max-w-[90%] rounded-2xl rounded-bl-md border px-4 py-3 text-sm ${
                  AGENT_COLORS[msg.agent_name] || "bg-neutral-800 text-neutral-300 border-neutral-700"
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span>{AGENT_ICONS[msg.agent_name] || "🤖"}</span>
                  <span className="font-semibold text-xs uppercase tracking-wide opacity-80">
                    {msg.agent_name}
                  </span>
                </div>
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-neutral-800 border border-neutral-700 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
                <span className="text-xs text-neutral-400">Agen sedang bekerja...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-3 border-t border-neutral-800 bg-neutral-900/80">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Tanyakan tentang ${currentSubject}...`}
            className="flex-1 bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-700 disabled:text-neutral-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30"
          >
            Kirim
          </button>
        </div>
      </form>
    </div>
  );
}
