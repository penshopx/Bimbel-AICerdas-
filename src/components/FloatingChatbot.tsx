"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  JenjangChat, ChatMessage,
  createBotMessage, createStudentMessage,
  processOnboardingStep, generateStepByStep, generateOptions,
  generateKeyAndExplanation, getOrchestratorName, AGENT_NAMES,
} from "@/agents/chatbot-engine";

type WidgetStep = "select-jenjang" | "onboarding" | "chatting" | "minimized";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<WidgetStep>("minimized");
  const [jenjang, setJenjang] = useState<JenjangChat | null>(null);
  const [profile, setProfile] = useState<Record<string, unknown>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [currentTeachStep, setCurrentTeachStep] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleJenjangSelect = (j: JenjangChat) => {
    setJenjang(j);
    setProfile({ jenjang: j, gaya: "step-by-step" });
    setStep("onboarding");
    const orch = getOrchestratorName(j);
    setMessages([createBotMessage(
      `Halo! Aku ${orch.ramah} ${orch.icon}. Kamu kelas berapa?`,
      "text", undefined, orch.ramah
    )]);
  };

  const handleSend = () => {
    if (!input.trim() || !jenjang) return;
    const userMsg = createStudentMessage(input.trim());
    setMessages((prev) => [...prev, userMsg]);

    if (step === "onboarding") {
      const result = processOnboardingStep(profile as never, input.trim(), jenjang);
      setProfile(result.updatedProfile as Record<string, unknown>);
      setMessages((prev) => [...prev, ...result.messages]);
      if (result.complete) setStep("chatting");
    } else if (step === "chatting") {
      const topic = (profile.soal as string) || "topik";
      const mapel = (profile.mapel as string) || "Matematika";
      if (currentTeachStep === 0) {
        const options = generateOptions(topic, mapel, 1);
        setMessages((prev) => [...prev, createBotMessage(
          `Sebelum aku bantu, coba pikir dulu:\n\n${options.question}`,
          "options", options.options
        )]);
        setCurrentTeachStep(1);
      } else {
        setMessages((prev) => [...prev, generateStepByStep(topic, mapel, jenjang, currentTeachStep)]);
        setCurrentTeachStep((s) => s + 1);
      }
    }
    setInput("");
  };

  const handleOption = (option: string) => {
    const userMsg = createStudentMessage(option);
    setMessages((prev) => [...prev, userMsg]);
    const orch = getOrchestratorName(jenjang!);

    if (step === "onboarding") {
      const result = processOnboardingStep(profile as never, option, jenjang!);
      setProfile(result.updatedProfile as Record<string, unknown>);
      setMessages((prev) => [...prev, ...result.messages]);
      if (result.complete) setStep("chatting");
    } else if (step === "chatting") {
      if (option === "Sudah paham, lanjut!") {
        const topic = (profile.soal as string) || "topik";
        const mapel = (profile.mapel as string) || "Matematika";
        setMessages((prev) => [...prev, generateStepByStep(topic, mapel, jenjang!, currentTeachStep)]);
        setCurrentTeachStep((s) => s + 1);
      } else if (option === "Belum paham, jelaskan lagi") {
        setMessages((prev) => [...prev, createBotMessage(
          "Oke, coba perhatikan dengan cara berbeda ya.\n\nSekarang sudah paham?",
          "options", ["Sudah paham, lanjut!", "Belum paham, pakai contoh lain"], orch.ramah
        )]);
      } else if (option === "Belum paham, pakai contoh lain") {
        setMessages((prev) => [...prev, createBotMessage(
          "Kita pakai contoh lain yang lebih sederhana.\n\nSekarang sudah paham?",
          "options", ["Sudah paham, lanjut!", "Belum paham, jelaskan lagi"], orch.ramah
        )]);
      } else if (currentTeachStep > 5) {
        const topic = (profile.soal as string) || "SPLDV";
        const mapel = (profile.mapel as string) || "Matematika";
        setMessages((prev) => [...prev, createBotMessage("Sekarang aku kasih kunci dan pembahasan.", "text")]);
        setMessages((prev) => [...prev, ...generateKeyAndExplanation(topic, mapel, jenjang!)]);
      }
    }
  };

  const lastBotMsg = messages.filter((m) => m.role === "bot").pop();
  const showOptions = lastBotMsg?.type === "options" && lastBotMsg.options;

  if (!isOpen) {
    return (
      <button
        onClick={() => { setIsOpen(true); if (step === "minimized") setStep("select-jenjang"); }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl shadow-emerald-500/30 flex items-center justify-center text-2xl transition-all z-50 hover:scale-110"
        title="Buka Chatbot"
      >
        🤖
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl z-50 flex flex-col" style={{ height: "520px" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-700 bg-neutral-800/50 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <span className="text-lg">{jenjang ? getOrchestratorName(jenjang).icon : "🤖"}</span>
          <div>
            <div className="text-sm font-semibold text-neutral-200">
              {jenjang ? getOrchestratorName(jenjang).ramah : "Chatbot CerdasAI"}
            </div>
            <div className="text-[10px] text-neutral-500">
              {jenjang ? `${jenjang} - ${step}` : "Pilih jenjang untuk mulai"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Link href="/chat" className="text-xs text-neutral-500 hover:text-neutral-300 px-2 py-1 rounded hover:bg-neutral-700 transition-all" title="Buka halaman penuh">
            ⛶
          </Link>
          <button onClick={() => setIsOpen(false)} className="text-neutral-500 hover:text-neutral-300 p-1 rounded hover:bg-neutral-700 transition-all" title="Tutup">
            ✕
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {step === "select-jenjang" && messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full space-y-3">
            <div className="text-3xl">🤖</div>
            <p className="text-xs text-neutral-400 text-center">Pilih jenjang untuk mulai belajar</p>
            <div className="grid grid-cols-3 gap-2 w-full">
              {(["TK", "SD", "SMP", "SMA", "SMK"] as JenjangChat[]).map((j) => (
                <button
                  key={j}
                  onClick={() => handleJenjangSelect(j)}
                  className="bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-lg py-2 text-center transition-all"
                >
                  <div className="text-lg">{getOrchestratorName(j).icon}</div>
                  <div className="text-[10px] text-neutral-400">{j}</div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "student" ? "justify-end" : "justify-start"}`}>
                {msg.role === "student" ? (
                  <div className="bg-indigo-600 text-white px-3 py-2 rounded-xl rounded-br-md max-w-[85%] text-xs">
                    {msg.content}
                  </div>
                ) : (
                  <div className="max-w-[85%] bg-neutral-800 border border-neutral-700 rounded-xl rounded-bl-md px-3 py-2">
                    {msg.agent && (
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-[10px]">{AGENT_NAMES[msg.agent]?.icon || "🤖"}</span>
                        <span className="text-[9px] text-neutral-500">{AGENT_NAMES[msg.agent]?.ramah || msg.agent}</span>
                      </div>
                    )}
                    <div className="text-xs text-neutral-200 whitespace-pre-wrap">{msg.content}</div>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Options */}
      {showOptions && (
        <div className="px-3 pb-2 flex flex-wrap gap-1">
          {lastBotMsg!.options!.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleOption(opt)}
              className="bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/30 px-2 py-1 rounded-lg text-[10px] transition-all"
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      {step !== "select-jenjang" && (
        <div className="px-3 pb-3 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ketik jawaban..."
            className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-emerald-500"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-700 text-white px-3 py-2 rounded-lg text-xs font-medium transition-all"
          >
            Kirim
          </button>
        </div>
      )}
    </div>
  );
}
