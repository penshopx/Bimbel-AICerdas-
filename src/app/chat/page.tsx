"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { ThemeToggleInline } from "@/components/ThemeToggle";
import {
  JenjangChat, StudentProfile, ChatMessage, ChatStep, SessionMode,
  createBotMessage, createStudentMessage, processOnboardingStep,
  generateStepByStep, generateOptions, generateKeyAndExplanation,
  generateTryoutQuestions, evaluateTryoutResult,
  getOrchestratorName, getMapelOptions, getTujuanOptions,
  AGENT_NAMES, TryoutQuestion, TryoutConfig,
} from "@/agents/chatbot-engine";

const JENJANG_CONFIG_UI: Record<JenjangChat, { label: string; icon: string; color: string; subjects: string[]; grade: string }> = {
  TK: { label: "TK / PAUD", icon: "🧒", color: "from-pink-600 to-rose-600", subjects: ["Literasi", "Numerasi", "Motorik", "Sosial"], grade: "TK-A / TK-B" },
  SD: { label: "Sekolah Dasar", icon: "📚", color: "from-blue-600 to-cyan-600", subjects: ["Matematika", "IPA", "B. Indonesia"], grade: "Kelas 1-6" },
  SMP: { label: "SMP", icon: "🔬", color: "from-indigo-600 to-violet-600", subjects: ["Matematika", "IPA", "B. Indonesia"], grade: "Kelas 7-9" },
  SMA: { label: "SMA", icon: "🎓", color: "from-amber-600 to-orange-600", subjects: ["Matematika", "Fisika", "Kimia", "Biologi"], grade: "Kelas 10-12" },
  SMK: { label: "SMK", icon: "🔧", color: "from-slate-600 to-zinc-600", subjects: ["Matematika", "Produktif", "B. Indonesia"], grade: "Kelas 10-12" },
};

const TIPS_CHAT = [
  { icon: "💬", title: "Tanya Balik", desc: "AI akan tanya balik sebelum memberi jawaban langsung" },
  { icon: "👣", title: "Step-by-Step", desc: "Setiap langkah dicek pemahamannya — bukan diberi saja" },
  { icon: "📝", title: "Tryout & Latihan", desc: "Simulasi ujian PG + uraian dengan pembahasan lengkap" },
  { icon: "📚", title: "Sumber Referensi", desc: "Setiap materi disertai referensi akademik formal" },
  { icon: "🔍", title: "Deteksi Miskonsepsi", desc: "AI mengenali pola kesalahan dan memberikan antidote" },
  { icon: "♻️", title: "Remedial Mikro", desc: "Latihan kecil spesifik saat ada pemahaman yang keliru" },
];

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
  const [sessionStart] = useState<Date>(new Date());
  const [msgCount, setMsgCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addBotMessages = useCallback((msgs: ChatMessage[]) => {
    setMessages((prev) => [...prev, ...msgs]);
    setMsgCount((prev) => prev + msgs.length);
  }, []);

  const handleJenjangSelect = (j: JenjangChat) => {
    setJenjang(j);
    setProfile({ jenjang: j, gaya: "step-by-step" });
    const orchName = getOrchestratorName(j);
    const welcomeMsg = createBotMessage(
      `Halo! Aku ${orchName.ramah} ${orchName.icon}, siap bantu belajar hari ini!\n\nKamu kelas berapa? (${j} kelas ${j === "TK" ? "A atau B" : j === "SD" ? "1-6" : j === "SMP" ? "7-9" : "10-12"})`,
      "text"
    );
    addBotMessages([welcomeMsg]);
  };

  const handleSend = () => {
    if (!input.trim() || !jenjang) return;
    const userMsg = createStudentMessage(input.trim());
    setMessages((prev) => [...prev, userMsg]);
    setMsgCount((prev) => prev + 1);

    if (step === "onboarding") {
      const result = processOnboardingStep(profile, input.trim(), jenjang);
      setProfile(result.updatedProfile);
      addBotMessages(result.messages);
      if (result.complete) setStep("teach");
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
    setMsgCount((prev) => prev + 1);

    if (step === "onboarding") {
      const result = processOnboardingStep(profile, option, jenjang!);
      setProfile(result.updatedProfile);
      addBotMessages(result.messages);
      if (result.complete) setStep("teach");
    } else if (step === "teach" || step === "practice") {
      handleTeachOption(option);
    } else if (step === "tryout") {
      handleTryoutAnswer(option);
    }
  };

  const handleTeachInteraction = (userInput: string) => {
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
        `Oke, aku jelaskan ulang ya.\n\n${getReExplanation(topic, mapel, currentTeachStep)}\n\nSekarang sudah paham?`,
        "options",
        ["Sudah paham, lanjut!", "Masih belum, pakai contoh lain"],
        agent.ramah
      )]);
    } else if (option === "Belum paham, pakai contoh lain" || option === "Masih belum, pakai contoh lain") {
      addBotMessages([createBotMessage(
        `Oke, kita pakai contoh yang berbeda:\n\n${getAlternativeExample(topic, mapel)}\n\nSekarang sudah paham?`,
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
      addBotMessages([createBotMessage("Oke, jawabanmu sudah aku catat. Sekarang aku kasih kunci dan pembahasan lengkap ya.", "text")]);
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
      const newAnswers = { ...tryoutAnswers, [tryoutQuestions[tryoutIndex].nomor]: answer };
      setTryoutAnswers(newAnswers);

      if (tryoutIndex < tryoutQuestions.length - 1) {
        setTryoutIndex(tryoutIndex + 1);
        const nextQ = tryoutQuestions[tryoutIndex + 1];
        addBotMessages([createBotMessage(
          `Soal ${nextQ.nomor}/${tryoutQuestions.length} (${nextQ.tingkat}):\n\n${nextQ.pertanyaan}`,
          nextQ.tipe === "PG" ? "options" : "text",
          nextQ.tipe === "PG" && nextQ.opsi ? [nextQ.opsi.A, nextQ.opsi.B, nextQ.opsi.C, nextQ.opsi.D] : undefined,
          "TRYOUT"
        )]);
      } else {
        const result = evaluateTryoutResult(newAnswers, tryoutQuestions);
        addBotMessages([createBotMessage(
          `📊 Hasil Tryout Selesai!\n\n${result.review}\n\n✅ Topik kuat: ${result.kuat.join(", ") || "belum terdeteksi"}\n⚠️ Topik perlu perbaikan: ${result.lemah.join(", ") || "semua sudah baik"}\n\n📚 Referensi:\n• Buku ${profile.mapel} ${jenjang} Kurikulum Merdeka. Kemdikbud. 2024.`,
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
      `🎯 Tryout dimulai! ${questions.length} soal (${config.komposisi.pg} PG + ${config.komposisi.uraian} Uraian)\n\nSoal 1/${questions.length} — Tingkat: ${firstQ.tingkat.toUpperCase()}\n\n${firstQ.pertanyaan}`,
      firstQ.tipe === "PG" ? "options" : "text",
      firstQ.tipe === "PG" && firstQ.opsi ? [firstQ.opsi.A, firstQ.opsi.B, firstQ.opsi.C, firstQ.opsi.D] : undefined,
      "TRYOUT"
    )]);
  };

  const resetSession = () => {
    setJenjang(null);
    setProfile({});
    setMessages([]);
    setInput("");
    setStep("onboarding");
    setCurrentTeachStep(0);
    setTryoutQuestions([]);
    setTryoutAnswers({});
    setTryoutIndex(0);
    setShowKey(false);
    setMsgCount(0);
  };

  const lastBotMsg = messages.filter((m) => m.role === "bot").pop();
  const showOptions = lastBotMsg?.type === "options" && lastBotMsg.options;

  const sessionMinutes = Math.round((new Date().getTime() - sessionStart.getTime()) / 60000);

  const stepLabels: Record<string, string> = {
    onboarding: "Profil",
    teach: "Belajar",
    practice: "Latihan",
    tryout: "Tryout",
    done: "Selesai",
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">Chatbot Agentic</span>
          </div>
          <nav className="flex items-center gap-3">
            {jenjang && (
              <button onClick={resetSession} className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
                Ganti Jenjang
              </button>
            )}
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors hidden sm:block">Tutor</Link>
            <Link href="/review" className="text-sm text-neutral-400 hover:text-white transition-colors hidden sm:block">Review</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors hidden sm:block">Dashboard</Link>
            <ThemeToggleInline />
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* JENJANG SELECTION */}
        {!jenjang && (
          <div>
            <div className="text-center mb-10">
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">Multi-Agent Chatbot</div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-3">Chatbot Pembelajaran Sokratik</h1>
              <p className="text-sm text-neutral-400 max-w-2xl mx-auto mb-1">
                Bukan chatbot yang langsung beri jawaban. AI tanya balik → siswa berpikir → step-by-step → cek paham → latihan → evaluasi.
              </p>
              <p className="text-xs text-neutral-600">5 mode: Paham Konsep · PR/Tugas · Latihan Soal · Persiapan Ujian · Simulasi Tryout</p>
            </div>

            <div className="mb-8">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3 text-center">Pilih Jenjang</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {(["TK", "SD", "SMP", "SMA", "SMK"] as JenjangChat[]).map((j) => {
                  const cfg = JENJANG_CONFIG_UI[j];
                  return (
                    <button
                      key={j}
                      onClick={() => handleJenjangSelect(j)}
                      className={`p-5 rounded-2xl text-center transition-all border border-transparent bg-gradient-to-br ${cfg.color} hover:shadow-lg hover:shadow-black/30 hover:scale-105 group`}
                    >
                      <div className="text-3xl mb-2">{cfg.icon}</div>
                      <div className="text-sm font-bold mb-1">{j}</div>
                      <div className="text-[10px] text-white/70">{cfg.label}</div>
                      <div className="text-[9px] text-white/50 mt-1">{cfg.grade}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feature grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {TIPS_CHAT.map((tip) => (
                <div key={tip.title} className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
                  <div className="text-xl mb-2">{tip.icon}</div>
                  <div className="text-xs font-semibold text-neutral-200 mb-1">{tip.title}</div>
                  <div className="text-[10px] text-neutral-500">{tip.desc}</div>
                </div>
              ))}
            </div>

            {/* Subject preview */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Topik yang Bisa Dibahas (Contoh)</div>
              <div className="flex flex-wrap gap-2">
                {[
                  "SPLDV (Eliminasi/Substitusi)", "Persamaan Kuadrat", "Pythagoras", "Operasi Pecahan",
                  "Hukum Newton (FBD)", "Kinematika", "Gelombang & Bunyi",
                  "Pereaksi Pembatas", "Asam-Basa & pH", "Konsep Mol & Stoikiometri",
                  "Genetika Mendel", "Struktur Sel", "Ekosistem & Rantai Makanan",
                  "Literasi: Ide Pokok", "Numerasi Dasar", "Motorik TK",
                ].map((topic) => (
                  <span key={topic} className="text-[10px] text-neutral-400 bg-neutral-800 border border-neutral-700 px-2 py-1 rounded-lg">{topic}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CHAT INTERFACE */}
        {jenjang && (
          <div className="space-y-4">
            {/* Session info bar */}
            <div className="flex items-center gap-3 bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="text-base">{getOrchestratorName(jenjang).icon}</span>
                <div>
                  <div className="text-xs font-semibold text-neutral-200">{getOrchestratorName(jenjang).ramah}</div>
                  <div className="text-[9px] text-neutral-600">{getOrchestratorName(jenjang).formal}</div>
                </div>
              </div>
              <div className="h-4 w-px bg-neutral-700" />
              <div className="text-[10px] text-neutral-500">{JENJANG_CONFIG_UI[jenjang].label}</div>
              {profile.mapel && (
                <>
                  <div className="h-4 w-px bg-neutral-700" />
                  <div className="text-[10px] text-neutral-400">{profile.mapel}{profile.ipaChoice ? ` — ${profile.ipaChoice}` : ""}</div>
                </>
              )}
              <div className="ml-auto flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    step === "onboarding" ? "bg-blue-400" :
                    step === "teach" ? "bg-emerald-400 animate-pulse" :
                    step === "tryout" ? "bg-red-400 animate-pulse" :
                    step === "done" ? "bg-green-400" : "bg-amber-400"
                  }`} />
                  <span className="text-[10px] text-neutral-500">{stepLabels[step] || step}</span>
                </div>
                <div className="text-[10px] text-neutral-600">{msgCount} pesan</div>
              </div>
            </div>

            {/* Tryout progress */}
            {step === "tryout" && tryoutQuestions.length > 0 && (
              <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl px-4 py-2.5">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-red-400 font-medium">🎯 Tryout Progress</span>
                  <span className="text-neutral-500">{tryoutIndex + 1}/{tryoutQuestions.length}</span>
                </div>
                <div className="w-full bg-neutral-700 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full bg-red-500 transition-all" style={{ width: `${((tryoutIndex + 1) / tryoutQuestions.length) * 100}%` }} />
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl h-[55vh] overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && (
                <div className="flex items-center justify-center h-full text-neutral-600 text-sm">
                  Sesi baru dimulai...
                </div>
              )}
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === "student" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "student" ? (
                    <div className="bg-indigo-600 text-white px-4 py-2.5 rounded-2xl rounded-br-sm max-w-[80%] text-sm leading-relaxed">
                      {msg.content}
                    </div>
                  ) : (
                    <div className={`max-w-[90%] rounded-2xl rounded-bl-sm px-4 py-3 ${
                      msg.type === "tryout-result"
                        ? "bg-emerald-900/30 border border-emerald-500/30"
                        : msg.type === "key"
                          ? "bg-amber-900/20 border border-amber-500/20"
                          : "bg-neutral-800/70 border border-neutral-700"
                    }`}>
                      {msg.agent && (
                        <div className="flex items-center gap-1.5 mb-2">
                          <span className="text-sm">{AGENT_NAMES[msg.agent]?.icon || "🤖"}</span>
                          <span className="text-[10px] font-semibold text-neutral-500">{AGENT_NAMES[msg.agent]?.ramah || msg.agent}</span>
                          {msg.type === "tryout-result" && <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full">Hasil</span>}
                          {msg.type === "key" && <span className="text-[9px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded-full">Kunci</span>}
                        </div>
                      )}
                      <div className="text-sm text-neutral-100 whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Options */}
            {showOptions && (
              <div className="flex flex-wrap gap-2">
                {lastBotMsg!.options!.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleOptionClick(opt)}
                    className="bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-200 border border-indigo-500/30 hover:border-indigo-500/60 px-4 py-2 rounded-xl text-xs font-medium transition-all"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {/* Tryout start buttons */}
            {step === "teach" && profile.tujuan === "tryout" && tryoutQuestions.length === 0 && (
              <div className="bg-neutral-800/40 border border-neutral-700 rounded-xl p-4">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Mulai Tryout</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { label: "Mini (10 soal)", soal: 10, pg: 7, uraian: 3, color: "bg-amber-600 hover:bg-amber-500" },
                    { label: "Standar (20 soal)", soal: 20, pg: 14, uraian: 6, color: "bg-red-600 hover:bg-red-500" },
                    { label: "Full (30 soal)", soal: 30, pg: 22, uraian: 8, color: "bg-rose-700 hover:bg-rose-600" },
                  ].map((cfg) => (
                    <button
                      key={cfg.label}
                      onClick={() => startTryout({
                        mapel: profile.mapel || "Matematika",
                        kelas: profile.kelas || 10,
                        kesulitan: "sedang",
                        jumlah_soal: cfg.soal,
                        komposisi: { pg: cfg.pg, uraian: cfg.uraian },
                      })}
                      className={`${cfg.color} text-white py-2.5 rounded-xl text-xs font-bold transition-all`}
                    >
                      {cfg.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Done session actions */}
            {step === "done" && (
              <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-emerald-300 mb-0.5">Sesi Selesai!</div>
                  <div className="text-xs text-neutral-500">{msgCount} pesan · Lanjutkan belajar</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={resetSession} className="text-xs bg-neutral-700 hover:bg-neutral-600 text-neutral-200 px-4 py-2 rounded-xl transition-colors">
                    Sesi Baru
                  </button>
                  <Link href="/dashboard" className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl transition-colors font-medium">
                    Lihat Dashboard
                  </Link>
                </div>
              </div>
            )}

            {/* Input */}
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder={
                  step === "onboarding" ? "Ketik jawaban atau pilih opsi di atas..." :
                  step === "teach" ? "Ketik pertanyaan atau jawaban kamu..." :
                  step === "practice" ? "Ketik jawaban latihan..." :
                  step === "tryout" ? "Ketik jawaban atau pilih opsi di atas..." :
                  "Sesi selesai. Mulai sesi baru?"
                }
                disabled={step === "done"}
                className="flex-1 bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-indigo-500 focus:bg-neutral-800 transition-colors disabled:opacity-50"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || step === "done"}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-700 disabled:text-neutral-500 text-white px-6 py-3 rounded-xl text-sm font-medium transition-all"
              >
                Kirim
              </button>
            </div>

            <div className="text-center text-[10px] text-neutral-700">
              Tips: Gunakan tombol pilihan di atas untuk menjawab lebih cepat · Tekan Enter untuk mengirim
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getReExplanation(topic: string, mapel: string, step: number): string {
  const topicLow = topic.toLowerCase();
  if (mapel === "Matematika" && topicLow.includes("spldv")) {
    return "Bayangkan kamu punya 2 ember (x dan y) dengan jumlah air berbeda. Eliminasi = kita ingin menghilangkan 1 ember supaya bisa tahu isi ember lainnya. Caranya: samakan jumlah ember yang mau dihilangkan, lalu kurangkan kedua persamaan.";
  }
  if (mapel === "Fisika" && (topicLow.includes("newton") || topicLow.includes("gaya"))) {
    return "Ingat: F = m × a. Gaya itu seperti dorongan. Kalau kamu dorong meja (F) dan meja punya berat (m), percepatan geraknya (a) tergantung dari keduanya. FBD = gambar semua gaya yang ada, jangan ada yang ketinggalan!";
  }
  if (mapel === "Kimia" && topicLow.includes("mol")) {
    return "Mol itu seperti 'lusin' tapi untuk molekul. 1 mol = 6,02×10²³ partikel. Kalau kamu punya massa suatu zat, bagi dengan massa molnya (Mr) untuk dapat jumlah mol. Sesederhana itu!";
  }
  if (mapel === "Biologi" && topicLow.includes("mendel")) {
    return "Gamet itu sel reproduksi yang hanya punya 1 alel dari setiap gen. Induk AaBb punya gen A/a dan B/b. Setiap gamet ambil 1 dari masing-masing: bisa AB, Ab, aB, atau ab. Jadi ada 4 kemungkinan gamet.";
  }
  return "Coba kita lihat dari sudut yang berbeda. Bayangkan konsep ini dalam kehidupan nyata: apa contoh paling sederhana yang kamu kenal?";
}

function getAlternativeExample(topic: string, mapel: string): string {
  const topicLow = topic.toLowerCase();
  if (mapel === "Matematika" && topicLow.includes("spldv")) {
    return "Contoh nyata:\nBeli 2 apel + 1 jeruk = Rp15.000\nBeli 2 apel + 3 jeruk = Rp23.000\n\nEliminasi: kurangkan → 2 jeruk = Rp8.000 → 1 jeruk = Rp4.000\nSubstitusi: 2 apel + 4.000 = 15.000 → 2 apel = 11.000 → 1 apel = Rp5.500";
  }
  if (mapel === "Fisika" && (topicLow.includes("newton") || topicLow.includes("gaya"))) {
    return "Contoh: Benda 5 kg ditarik gaya 20 N ke kanan, ada gesekan 5 N ke kiri.\nFBD: → F=20N, ← f=5N\nF_net = 20 - 5 = 15 N\na = F_net/m = 15/5 = 3 m/s²";
  }
  if (mapel === "Kimia" && topicLow.includes("mol")) {
    return "Contoh: Berapa mol 36 gram air (H₂O)?\nMr H₂O = 2(1) + 16 = 18 g/mol\nn = massa/Mr = 36/18 = 2 mol\nArtinya ada 2 × 6,02×10²³ = 1,204×10²⁴ molekul air!";
  }
  return "Coba perhatikan contoh dengan angka yang lebih kecil dan sederhana untuk melihat polanya terlebih dahulu, baru naikkan kompleksitasnya...";
}
