"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  JenjangChat, StudentProfile, ChatMessage, ChatStep, SessionMode,
  createBotMessage, createStudentMessage, processOnboardingStep,
  generateStepByStep, generateOptions, generateKeyAndExplanation,
  generateTryoutQuestions, evaluateTryoutResult,
  getOrchestratorName, getMapelOptions, getTujuanOptions,
  AGENT_NAMES, TryoutQuestion, TryoutConfig,
} from "@/agents/chatbot-engine";

const JENJANG_CONFIG: Record<JenjangChat, { label: string; icon: string; color: string }> = {
  TK: { label: "TK/PAUD", icon: "🧒", color: "from-pink-600 to-rose-600" },
  SD: { label: "Sekolah Dasar", icon: "📚", color: "from-blue-600 to-cyan-600" },
  SMP: { label: "Sekolah Menengah Pertama", icon: "🔬", color: "from-indigo-600 to-violet-600" },
  SMA: { label: "Sekolah Menengah Atas", icon: "🎓", color: "from-amber-600 to-orange-600" },
  SMK: { label: "Sekolah Menengah Kejuruan", icon: "🔧", color: "from-slate-600 to-zinc-600" },
};

export default function ChatPage() {
  const [jenjang, setJenjang] = useState<JenjangChat | null>(null);
  const [profile, setProfile] = useState<Partial<StudentProfile>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState<ChatStep>("onboarding");
  const [currentTeachStep, setCurrentTeachStep] = useState(0);
  const [tryoutQuestions, setTryoutQuestions] = useState<TryoutQuestion[]>([]);
  const [tryoutAnswers, setTryoutAnswers] = useState<Record<number, string>>({});
  const [tryoutIndex, setTryoutIndex] = useState(0);
  const [showKey, setShowKey] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addBotMessages = useCallback((msgs: ChatMessage[]) => {
    setMessages((prev) => [...prev, ...msgs]);
  }, []);

  const handleJenjangSelect = (j: JenjangChat) => {
    setJenjang(j);
    setProfile({ jenjang: j, gaya: "step-by-step" });
    const orchName = getOrchestratorName(j);
    const welcomeMsg = createBotMessage(
      `Halo! Aku ${orchName.ramah} ${orchName.icon}, siap bantu belajar!\n\nKamu kelas berapa? (${j} kelas ${j === "TK" ? "A atau B" : j === "SD" ? "1-6" : j === "SMP" ? "7-9" : "10-12"})`,
      "text"
    );
    addBotMessages([welcomeMsg]);
  };

  const handleSend = () => {
    if (!input.trim() || !jenjang) return;

    const userMsg = createStudentMessage(input.trim());
    setMessages((prev) => [...prev, userMsg]);

    if (step === "onboarding") {
      const result = processOnboardingStep(profile, input.trim(), jenjang);
      setProfile(result.updatedProfile);
      addBotMessages(result.messages);
      if (result.complete) {
        setStep("teach");
      }
    } else if (step === "teach") {
      handleTeachInteraction(input.trim());
    } else if (step === "practice") {
      handlePracticeAnswer(input.trim());
    } else if (step === "tryout") {
      handleTryoutAnswer(input.trim());
    }

    setInput("");
  };

  const handleOptionClick = (option: string) => {
    const userMsg = createStudentMessage(option);
    setMessages((prev) => [...prev, userMsg]);

    if (step === "onboarding") {
      const result = processOnboardingStep(profile, option, jenjang!);
      setProfile(result.updatedProfile);
      addBotMessages(result.messages);
      if (result.complete) {
        setStep("teach");
      }
    } else if (step === "teach" || step === "practice") {
      handleTeachOption(option);
    } else if (step === "tryout") {
      handleTryoutAnswer(option);
    }
  };

  const handleTeachInteraction = (input: string) => {
    const topic = profile.soal || "topik yang diminta";
    const mapel = profile.mapel || "Matematika";

    if (currentTeachStep === 0) {
      const options = generateOptions(topic, mapel, 1);
      addBotMessages([createBotMessage(
        `Oke, sebelum aku bantu, coba pikir dulu:\n\n${options.question}`,
        "options",
        options.options
      )]);
      setCurrentTeachStep(1);
    } else {
      const stepMsg = generateStepByStep(topic, mapel, jenjang!, currentTeachStep);
      addBotMessages([stepMsg]);
      if (currentTeachStep <= 5) {
        setCurrentTeachStep(currentTeachStep + 1);
      } else {
        setStep("practice");
        setShowKey(true);
      }
    }
  };

  const handleTeachOption = (option: string) => {
    const topic = profile.soal || "topik";
    const mapel = profile.mapel || "Matematika";
    const agent = getOrchestratorName(jenjang!);

    if (option === "Sudah paham, lanjut!") {
      const stepMsg = generateStepByStep(topic, mapel, jenjang!, currentTeachStep);
      addBotMessages([stepMsg]);
      setCurrentTeachStep(currentTeachStep + 1);
    } else if (option === "Belum paham, jelaskan lagi") {
      addBotMessages([createBotMessage(
        `Oke, aku jelaskan ulang ya. Coba perhatikan baik-baik:\n\n${getReExplanation(topic, mapel, currentTeachStep)}\n\nSekarang sudah paham?`,
        "options",
        ["Sudah paham, lanjut!", "Masih belum, pakai contoh lain"],
        agent.ramah
      )]);
    } else if (option === "Belum paham, pakai contoh lain") {
      addBotMessages([createBotMessage(
        `Oke, kita pakai contoh yang berbeda:\n\n${getAlternativeExample(topic, mapel)}\n\nNah, sekarang sudah paham?`,
        "options",
        ["Sudah paham, lanjut!", "Belum paham, jelaskan lagi"],
        agent.ramah
      )]);
    } else {
      handleTeachInteraction(option);
    }
  };

  const handlePracticeAnswer = (answer: string) => {
    if (!showKey) {
      setShowKey(true);
      addBotMessages([createBotMessage(
        "Oke, jawabanmu sudah aku catat. Sekarang aku kasih kunci dan pembahasan lengkap ya.",
        "text"
      )]);
      setTimeout(() => {
        const keyMsgs = generateKeyAndExplanation(
          profile.soal || "SPLDV",
          profile.mapel || "Matematika",
          jenjang!
        );
        addBotMessages(keyMsgs);
      }, 500);
    }
  };

  const handleTryoutAnswer = (answer: string) => {
    if (tryoutQuestions.length > 0 && tryoutIndex < tryoutQuestions.length) {
      setTryoutAnswers((prev) => ({ ...prev, [tryoutQuestions[tryoutIndex].nomor]: answer }));

      if (tryoutIndex < tryoutQuestions.length - 1) {
        setTryoutIndex(tryoutIndex + 1);
        const nextQ = tryoutQuestions[tryoutIndex + 1];
        addBotMessages([createBotMessage(
          `Soal ${nextQ.nomor}/${tryoutQuestions.length}:\n\n${nextQ.pertanyaan}`,
          nextQ.tipe === "PG" ? "options" : "text",
          nextQ.tipe === "PG" && nextQ.opsi ? [nextQ.opsi.A, nextQ.opsi.B, nextQ.opsi.C, nextQ.opsi.D] : undefined,
          "Kak Ujian"
        )]);
      } else {
        const result = evaluateTryoutResult({ ...tryoutAnswers, [tryoutQuestions[tryoutIndex].nomor]: answer }, tryoutQuestions);
        addBotMessages([createBotMessage(
          `Hasil Tryout:\n\n${result.review}\n\nTopik kuat: ${result.kuat.join(", ") || "belum ada"}\nTopik perlu perbaikan: ${result.lemah.join(", ") || "semua sudah baik"}\n\nReferensi:\n1. Buku ${profile.mapel} ${jenjang} Kurikulum Merdeka. Kemdikbud. 2024.`,
          "tryout-result"
        )]);
        setStep("done");
      }
    }
  };

  const startTryout = (config: TryoutConfig) => {
    const questions = generateTryoutQuestions(config);
    setTryoutQuestions(questions);
    setTryoutIndex(0);
    setTryoutAnswers({});
    setStep("tryout");

    const firstQ = questions[0];
    addBotMessages([createBotMessage(
      `Mulai Tryout!\n\nSoal ${firstQ.nomor}/${questions.length}:\n\n${firstQ.pertanyaan}`,
      firstQ.tipe === "PG" ? "options" : "text",
      firstQ.tipe === "PG" && firstQ.opsi ? [firstQ.opsi.A, firstQ.opsi.B, firstQ.opsi.C, firstQ.opsi.D] : undefined,
      "Kak Ujian"
    )]);
  };

  const lastBotMsg = messages.filter((m) => m.role === "bot").pop();
  const showOptions = lastBotMsg?.type === "options" && lastBotMsg.options;

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">CerdasAI</Link>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">Chatbot Agentic</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/chat" className="text-sm text-indigo-400 font-medium">Chat</Link>
            <Link href="/review" className="text-sm text-neutral-400 hover:text-white transition-colors">Review</Link>
            <Link href="/exam-sprint" className="text-sm text-neutral-400 hover:text-white transition-colors">Exam Sprint</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Jenjang Selection */}
        {!jenjang && (
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-2">Chatbot Pembelajaran Agentic</h1>
            <p className="text-sm text-neutral-400 mb-8">
              Chatbot interaktif dengan pola: tanya balik → step-by-step → cek paham → siswa pilih opsi → kunci + pembahasan + referensi
            </p>
            <h2 className="text-sm font-semibold text-neutral-300 mb-4">Pilih Jenjang</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-2xl mx-auto">
              {(["TK", "SD", "SMP", "SMA", "SMK"] as JenjangChat[]).map((j) => (
                <button
                  key={j}
                  onClick={() => handleJenjangSelect(j)}
                  className={`py-5 rounded-xl text-center transition-all border border-neutral-700 hover:border-indigo-500/50 bg-gradient-to-br ${JENJANG_CONFIG[j].color} hover:shadow-lg`}
                >
                  <div className="text-3xl mb-2">{JENJANG_CONFIG[j].icon}</div>
                  <div className="text-sm font-bold">{j}</div>
                  <div className="text-[10px] text-white/70 mt-1">{JENJANG_CONFIG[j].label}</div>
                </button>
              ))}
            </div>

            {/* Features */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
              {[
                { icon: "💬", label: "Tanya Balik", desc: "Chatbot klarifikasi pertanyaan" },
                { icon: "👣", label: "Step-by-Step", desc: "Langkah demi langkah + cek paham" },
                { icon: "📝", label: "Tryout", desc: "Simulasi ujian PG + Uraian" },
                { icon: "📚", label: "Referensi", desc: "Sumber formal pendukung jawaban" },
              ].map((f) => (
                <div key={f.label} className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-3 text-center">
                  <div className="text-xl mb-1">{f.icon}</div>
                  <div className="text-xs font-semibold text-neutral-200">{f.label}</div>
                  <div className="text-[10px] text-neutral-500">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Chat Interface */}
        {jenjang && (
          <div className="space-y-4">
            {/* Agent info bar */}
            <div className="flex items-center gap-2 bg-neutral-800/30 border border-neutral-700 rounded-xl px-4 py-2">
              <span className="text-lg">{getOrchestratorName(jenjang).icon}</span>
              <span className="text-sm font-medium text-neutral-200">{getOrchestratorName(jenjang).ramah}</span>
              <span className="text-[10px] text-neutral-500">({getOrchestratorName(jenjang).formal})</span>
              <span className="ml-auto text-[10px] text-neutral-600">{JENJANG_CONFIG[jenjang].label} &bull; {step}</span>
            </div>

            {/* Messages */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl h-[60vh] overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === "student" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "student" ? (
                    <div className="bg-indigo-600 text-white px-4 py-2.5 rounded-2xl rounded-br-md max-w-[80%] text-sm">
                      {msg.content}
                    </div>
                  ) : (
                    <div className="max-w-[90%] bg-neutral-800/50 border border-neutral-700 rounded-2xl rounded-bl-md px-4 py-3">
                      {msg.agent && (
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span className="text-xs">{AGENT_NAMES[msg.agent]?.icon || "🤖"}</span>
                          <span className="text-[10px] text-neutral-500 font-medium">{AGENT_NAMES[msg.agent]?.ramah || msg.agent}</span>
                        </div>
                      )}
                      <div className="text-sm text-neutral-200 whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Options buttons */}
            {showOptions && (
              <div className="flex flex-wrap gap-2">
                {lastBotMsg!.options!.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleOptionClick(opt)}
                    className="bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/30 px-4 py-2 rounded-xl text-xs font-medium transition-all"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {/* Tryout start button */}
            {step === "teach" && profile.tujuan === "tryout" && tryoutQuestions.length === 0 && (
              <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-neutral-500 uppercase mb-3">Konfigurasi Tryout</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <button onClick={() => startTryout({
                    mapel: profile.mapel || "Matematika",
                    kelas: profile.kelas || 10,
                    kesulitan: "sedang",
                    jumlah_soal: 10,
                    komposisi: { pg: 7, uraian: 3 },
                  })} className="bg-red-600 hover:bg-red-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all">
                    Mulai Tryout 10 Soal
                  </button>
                  <button onClick={() => startTryout({
                    mapel: profile.mapel || "Matematika",
                    kelas: profile.kelas || 10,
                    kesulitan: "sedang",
                    jumlah_soal: 20,
                    komposisi: { pg: 14, uraian: 6 },
                  })} className="bg-neutral-700 hover:bg-neutral-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all">
                    Tryout 20 Soal
                  </button>
                </div>
              </div>
            )}

            {/* Input */}
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ketik jawaban/pertanyaan..."
                className="flex-1 bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-700 disabled:text-neutral-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all"
              >
                Kirim
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getReExplanation(topic: string, mapel: string, step: number): string {
  if (mapel === "Matematika" && topic.toLowerCase().includes("spldv")) {
    return "Bayangkan kamu punya 2 kotak (x dan y) dengan total isian berbeda. Eliminasi artinya: kita mau buang 1 kotak supaya tinggal 1. Caranya: samakan jumlah kotak yang mau dibuang, lalu kurangkan kedua kalimat.";
  }
  return "Oke, coba kita ulang dari awal dengan cara yang lebih sederhana...";
}

function getAlternativeExample(topic: string, mapel: string): string {
  if (mapel === "Matematika" && topic.toLowerCase().includes("spldv")) {
    return "Contoh lain:\nx + y = 7\nx - y = 3\nEliminasi y: tambahkan kedua persamaan → 2x = 10 → x = 5\nSubstitusi: 5 + y = 7 → y = 2";
  }
  return "Coba perhatikan contoh ini dengan angka yang lebih sederhana...";
}
