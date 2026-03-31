"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  JenjangChat, ChatMessage,
  createBotMessage, createStudentMessage,
  processOnboardingStep, getOrchestratorName, AGENT_NAMES,
} from "@/agents/chatbot-engine";

type WidgetStep = "select-jenjang" | "onboarding" | "chatting" | "minimized";

interface AiMsg {
  role: "user" | "assistant";
  content: string;
}

interface ChatContext {
  jenjang?: string;
  kelas?: string;
  mapel?: string;
  soal?: string;
  tujuan?: string;
}

async function callChatAI(history: AiMsg[], ctx: ChatContext): Promise<string> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history, context: ctx }),
    });
    const data = await res.json();
    return data.reply || "Maaf, ada masalah. Coba lagi ya!";
  } catch {
    return "Koneksi bermasalah. Coba lagi!";
  }
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<WidgetStep>("minimized");
  const [jenjang, setJenjang] = useState<JenjangChat | null>(null);
  const [profile, setProfile] = useState<Record<string, unknown>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [aiHistory, setAiHistory] = useState<AiMsg[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleJenjangSelect = (j: JenjangChat) => {
    setJenjang(j);
    setProfile({ jenjang: j, gaya: "step-by-step" });
    setStep("onboarding");
    setAiHistory([]);
    const orch = getOrchestratorName(j);
    setMessages([createBotMessage(
      `Halo! Aku ${orch.ramah} ${orch.icon}. Siap bantu belajar!\n\nKamu kelas berapa?`,
      "text", undefined, orch.ramah
    )]);
  };

  const addAIResponse = async (userText: string, newHistory: AiMsg[], ctx: ChatContext) => {
    setIsLoading(true);
    const reply = await callChatAI(newHistory, ctx);
    setIsLoading(false);
    const orch = getOrchestratorName(jenjang!);
    const botMsg = createBotMessage(reply, "text", undefined, orch.ramah);
    setMessages((prev) => [...prev, botMsg]);
    setAiHistory((prev) => [...prev, { role: "assistant", content: reply }]);
  };

  const handleSend = async () => {
    if (!input.trim() || !jenjang || isLoading) return;
    const text = input.trim();
    setInput("");

    const userMsg = createStudentMessage(text);
    setMessages((prev) => [...prev, userMsg]);

    if (step === "onboarding") {
      const result = processOnboardingStep(profile as never, text, jenjang);
      setProfile(result.updatedProfile as Record<string, unknown>);
      setMessages((prev) => [...prev, ...result.messages]);
      if (result.complete) {
        setStep("chatting");
        const updatedProfile = result.updatedProfile as Record<string, unknown>;
        const ctx: ChatContext = {
          jenjang,
          kelas: updatedProfile.kelas as string,
          mapel: updatedProfile.mapel as string,
          soal: updatedProfile.soal as string,
          tujuan: updatedProfile.tujuan as string,
        };
        const greeting = `Halo, aku siap belajar ${updatedProfile.soal || updatedProfile.mapel || "topik yang kamu minta"}.`;
        const newHistory: AiMsg[] = [{ role: "user", content: greeting }];
        setAiHistory(newHistory);
        await addAIResponse(greeting, newHistory, ctx);
      }
    } else if (step === "chatting") {
      const ctx: ChatContext = {
        jenjang,
        kelas: profile.kelas as string,
        mapel: profile.mapel as string,
        soal: profile.soal as string,
        tujuan: profile.tujuan as string,
      };
      const newHistory: AiMsg[] = [...aiHistory, { role: "user", content: text }];
      setAiHistory(newHistory);
      await addAIResponse(text, newHistory, ctx);
    }
  };

  const handleOption = async (option: string) => {
    if (!jenjang || isLoading) return;
    const userMsg = createStudentMessage(option);
    setMessages((prev) => [...prev, userMsg]);

    if (step === "onboarding") {
      const result = processOnboardingStep(profile as never, option, jenjang);
      setProfile(result.updatedProfile as Record<string, unknown>);
      setMessages((prev) => [...prev, ...result.messages]);
      if (result.complete) {
        setStep("chatting");
        const updatedProfile = result.updatedProfile as Record<string, unknown>;
        const ctx: ChatContext = {
          jenjang,
          kelas: updatedProfile.kelas as string,
          mapel: updatedProfile.mapel as string,
          soal: updatedProfile.soal as string,
          tujuan: updatedProfile.tujuan as string,
        };
        const greeting = `Aku siap belajar ${updatedProfile.soal || updatedProfile.mapel}.`;
        const newHistory: AiMsg[] = [{ role: "user", content: greeting }];
        setAiHistory(newHistory);
        await addAIResponse(greeting, newHistory, ctx);
      }
    } else if (step === "chatting") {
      const ctx: ChatContext = {
        jenjang,
        kelas: profile.kelas as string,
        mapel: profile.mapel as string,
        soal: profile.soal as string,
        tujuan: profile.tujuan as string,
      };
      const newHistory: AiMsg[] = [...aiHistory, { role: "user", content: option }];
      setAiHistory(newHistory);
      await addAIResponse(option, newHistory, ctx);
    }
  };

  const lastBotMsg = messages.filter((m) => m.role === "bot").pop();
  const showQuickReplies = step === "chatting" && !isLoading && lastBotMsg;
  const quickReplies = ["Sudah paham, lanjut!", "Belum paham, jelaskan lagi", "Beri contoh lain"];

  if (!isOpen) {
    return (
      <button
        onClick={() => { setIsOpen(true); if (step === "minimized") setStep("select-jenjang"); }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl shadow-emerald-500/30 flex items-center justify-center text-2xl transition-all z-50 hover:scale-110"
        title="Buka Chatbot AI"
      >
        🤖
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl z-50 flex flex-col" style={{ height: "540px" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-700 bg-neutral-800/50 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <span className="text-lg">{jenjang ? getOrchestratorName(jenjang).icon : "🤖"}</span>
          <div>
            <div className="text-sm font-semibold text-neutral-200 flex items-center gap-1.5">
              {jenjang ? getOrchestratorName(jenjang).ramah : "CerdasAI"}
              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full border border-emerald-500/30">AI Aktif</span>
            </div>
            <div className="text-[10px] text-neutral-500">
              {step === "chatting" ? `${jenjang} · ${(profile.mapel as string) || ""}` : (jenjang ? `${jenjang} — Profil` : "Pilih jenjang untuk mulai")}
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
            <p className="text-xs text-neutral-400 text-center font-medium">Chatbot AI Sokratik</p>
            <p className="text-[10px] text-neutral-500 text-center">Pilih jenjang untuk mulai belajar bersama AI</p>
            <div className="grid grid-cols-3 gap-2 w-full">
              {(["TK", "SD", "SMP", "SMA", "SMK"] as JenjangChat[]).map((j) => (
                <button
                  key={j}
                  onClick={() => handleJenjangSelect(j)}
                  className="bg-neutral-800 hover:bg-indigo-600/20 border border-neutral-700 hover:border-indigo-500/50 rounded-lg py-2 text-center transition-all"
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
                  <div className="bg-indigo-600 text-white px-3 py-2 rounded-xl rounded-br-md max-w-[85%] text-xs leading-relaxed">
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
                    <div className="text-xs text-neutral-200 whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-neutral-800 border border-neutral-700 rounded-xl rounded-bl-md px-3 py-2.5 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Quick replies for chatting step */}
      {showQuickReplies && (
        <div className="px-3 pb-1 flex flex-wrap gap-1">
          {quickReplies.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleOption(opt)}
              className="bg-emerald-600/15 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/25 hover:border-emerald-500/50 px-2 py-1 rounded-lg text-[10px] transition-all"
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* Onboarding options */}
      {step === "onboarding" && lastBotMsg?.type === "options" && lastBotMsg.options && (
        <div className="px-3 pb-1 flex flex-wrap gap-1">
          {lastBotMsg.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleOption(opt)}
              className="bg-indigo-600/15 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/25 px-2 py-1 rounded-lg text-[10px] transition-all"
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
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder={isLoading ? "AI sedang membalas..." : "Ketik pertanyaan atau jawaban..."}
            disabled={isLoading}
            className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-emerald-500 disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-700 text-white px-3 py-2 rounded-lg text-xs font-medium transition-all"
          >
            {isLoading ? "⏳" : "Kirim"}
          </button>
        </div>
      )}
    </div>
  );
}
