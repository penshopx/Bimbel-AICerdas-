"use client";

import { useState } from "react";
import Link from "next/link";
import { Jenjang, LevelingOutput, LevelingInput, evaluateLeveling, getLevelingRules, JENJANG_CONFIG } from "@/types";

interface DiagnosticQuestion {
  id: string;
  area: "literasi" | "numerasi";
  question: string;
  options: string[];
  correct: number;
  level: 1 | 2 | 3;
}

const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  { id: "L1", area: "literasi", question: "Bacalah kalimat berikut: \"Ani pergi ke pasar.\" Siapa yang pergi ke pasar?", options: ["Ani", "Pasar", "Ibu", "Tidak tahu"], correct: 0, level: 1 },
  { id: "L2", area: "literasi", question: "Apa sinonim (persamaan makna) dari kata \"gembira\"?", options: ["Sedih", "Senang", "Marah", "Takut"], correct: 1, level: 2 },
  { id: "L3", area: "literasi", question: "Bacaan: \"Budi membaca buku setiap pagi. Dia suka cerita petualangan.\" Pertanyaan: Kapan Budi membaca buku?", options: ["Setiap sore", "Setiap pagi", "Setiap malam", "Setiap siang"], correct: 1, level: 1 },
  { id: "L4", area: "literasi", question: "Manakah kalimat yang ejaannya benar?", options: ["Ia pergi kepasar", "Ia pergi ke pasar", "Ia pergi kepasar", "Ia pergike pasar"], correct: 1, level: 2 },
  { id: "L5", area: "literasi", question: "Apa ide pokok paragraf berikut? \"Buah-buahan banyak mengandung vitamin. Jeruk mengandung vitamin C. Pisang mengandung vitamin B. Makan buah setiap hari membuat tubuh sehat.\"", options: ["Jeruk mengandung vitamin C", "Pisang mengandung vitamin B", "Buah-buahan bergizi untuk kesehatan", "Makan buah setiap hari"], correct: 2, level: 3 },
  { id: "N1", area: "numerasi", question: "Berapakah hasil dari 24 + 37?", options: ["51", "61", "71", "60"], correct: 1, level: 1 },
  { id: "N2", area: "numerasi", question: "Berapakah hasil dari 8 × 7?", options: ["54", "56", "48", "64"], correct: 1, level: 1 },
  { id: "N3", area: "numerasi", question: "Jika x + 5 = 12, berapakah nilai x?", options: ["5", "6", "7", "8"], correct: 2, level: 2 },
  { id: "N4", area: "numerasi", question: "Sebuah persegi panjang memiliki panjang 8 cm dan lebar 5 cm. Berapakah kelilingnya?", options: ["13 cm", "26 cm", "40 cm", "36 cm"], correct: 1, level: 2 },
  { id: "N5", area: "numerasi", question: "Dalam sebuah kotak ada 30 bola: 12 merah, 8 biru, sisanya hijau. Berapa peluang terambil bola hijau?", options: ["10/30", "1/3", "10/20", "8/30"], correct: 0, level: 3 },
];

export default function LevelingPage() {
  const [jenjang, setJenjang] = useState<Jenjang>("SD");
  const [step, setStep] = useState<"select" | "diagnostic" | "result">("select");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<LevelingOutput | null>(null);

  const handleStartDiagnostic = () => {
    setStep("diagnostic");
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
  };

  const handleAnswer = (questionId: string, answerIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answerIndex }));
    if (currentQuestion < DIAGNOSTIC_QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQuestion((prev) => prev + 1), 300);
    }
  };

  const handleFinish = () => {
    const literasiQ = DIAGNOSTIC_QUESTIONS.filter((q) => q.area === "literasi");
    const numerasiQ = DIAGNOSTIC_QUESTIONS.filter((q) => q.area === "numerasi");

    const literasiCorrect = literasiQ.filter((q) => answers[q.id] === q.correct).length;
    const numerasiCorrect = numerasiQ.filter((q) => answers[q.id] === q.correct).length;

    const literasiScore = Math.round((literasiCorrect / literasiQ.length) * 100);
    const numerasiScore = Math.round((numerasiCorrect / numerasiQ.length) * 100);

    const input: LevelingInput = {
      administrasi: {
        usia: jenjang === "TK" ? 5 : jenjang === "SD" ? 9 : jenjang === "SMP" ? 13 : 15,
        riwayat_kelas: `${jenjang}`,
        rapor_sebelumnya: "tuntas",
      },
      asesmen_diagnostik: {
        literasi_score: literasiScore,
        numerasi_score: numerasiScore,
      },
    };

    const output = evaluateLeveling(input, jenjang);
    output.student_id = "student-001";
    setResult(output);
    setStep("result");
  };

  const rules = getLevelingRules(jenjang);
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount >= DIAGNOSTIC_QUESTIONS.length;
  const currentQ = DIAGNOSTIC_QUESTIONS[currentQuestion];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">🎓 CerdasAI</Link>
            <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full">Diagnostik & Leveling</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Step 1: Select Jenjang */}
        {step === "select" && (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-2">Asesmen Diagnostik & Leveling</h1>
              <p className="text-sm text-neutral-400">Pilih jenjang, lalu kerjakan soal diagnostik untuk menentukan level siswa.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {(["TK", "SD", "SMP", "SMA", "SMK"] as Jenjang[]).map((j) => (
                <button
                  key={j}
                  onClick={() => setJenjang(j)}
                  className={`py-4 rounded-xl text-center transition-all border ${
                    jenjang === j
                      ? "bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20"
                      : "bg-neutral-800/50 text-neutral-400 border-neutral-700 hover:border-neutral-600"
                  }`}
                >
                  <div className="text-2xl mb-1">{j === "TK" ? "🧒" : j === "SD" ? "📚" : j === "SMP" ? "🔬" : j === "SMA" ? "🎓" : "🔧"}</div>
                  <div className="text-sm font-bold">{j}</div>
                  <div className="text-[10px] opacity-70">{JENJANG_CONFIG[j].label}</div>
                </button>
              ))}
            </div>

            {/* Decision Rules Preview */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                Aturan Keputusan {jenjang}
              </h3>
              <div className="space-y-2">
                {rules.map((rule, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs">
                    <div className={`w-2 h-2 rounded-full mt-1.5 ${
                      rule.decision === "normal" ? "bg-green-400" :
                      rule.decision === "reinforcement" ? "bg-yellow-400" :
                      rule.decision === "intensive" ? "bg-red-400" : "bg-indigo-400"
                    }`} />
                    <div>
                      <span className="text-neutral-300">{rule.condition}</span>
                      <span className="text-neutral-500"> &rarr; </span>
                      <span className="text-neutral-200 font-medium">{rule.program}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleStartDiagnostic}
              className="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl text-sm font-medium transition-all shadow-lg shadow-green-500/20"
            >
              Mulai Diagnostik {jenjang}
            </button>
          </div>
        )}

        {/* Step 2: Diagnostic */}
        {step === "diagnostic" && currentQ && (
          <div className="space-y-6">
            {/* Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-neutral-500">Soal {currentQuestion + 1} dari {DIAGNOSTIC_QUESTIONS.length}</span>
                <span className="text-xs text-neutral-500">{answeredCount} terjawab</span>
              </div>
              <div className="bg-neutral-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-indigo-500 h-full transition-all"
                  style={{ width: `${((currentQuestion + 1) / DIAGNOSTIC_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  currentQ.area === "literasi" ? "bg-rose-500/20 text-rose-400" : "bg-amber-500/20 text-amber-400"
                }`}>
                  {currentQ.area === "literasi" ? "📖 Literasi" : "🔢 Numerasi"}
                </span>
                <span className="text-[10px] text-neutral-500">Level {currentQ.level}</span>
              </div>

              <p className="text-sm text-neutral-200 mb-5 leading-relaxed">{currentQ.question}</p>

              <div className="space-y-2">
                {currentQ.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(currentQ.id, i)}
                    disabled={answers[currentQ.id] !== undefined}
                    className={`w-full text-left p-3 rounded-lg border text-sm transition-all ${
                      answers[currentQ.id] === i
                        ? "border-indigo-500 bg-indigo-500/10 text-indigo-300"
                        : answers[currentQ.id] !== undefined
                          ? "border-neutral-700 bg-neutral-800/30 text-neutral-500"
                          : "border-neutral-700 bg-neutral-800/50 text-neutral-300 hover:border-neutral-600 hover:bg-neutral-800"
                    }`}
                  >
                    <span className="text-xs text-neutral-500 mr-2">{String.fromCharCode(65 + i)}.</span>
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-3">
              <button
                onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
                disabled={currentQuestion === 0}
                className="flex-1 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50 text-neutral-300 py-2.5 rounded-xl text-sm font-medium transition-all border border-neutral-700"
              >
                Sebelumnya
              </button>
              {allAnswered ? (
                <button
                  onClick={handleFinish}
                  className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2.5 rounded-xl text-sm font-medium transition-all"
                >
                  Lihat Hasil
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestion((prev) => Math.min(DIAGNOSTIC_QUESTIONS.length - 1, prev + 1))}
                  disabled={currentQuestion >= DIAGNOSTIC_QUESTIONS.length - 1}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white py-2.5 rounded-xl text-sm font-medium transition-all"
                >
                  Selanjutnya
                </button>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Result */}
        {step === "result" && result && (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-2">Hasil Diagnostik</h1>
              <p className="text-sm text-neutral-400">Leveling berdasarkan framework pedagogikal Section 3.</p>
            </div>

            {/* Result Card */}
            <div className={`rounded-xl p-6 border ${
              result.decision === "normal" ? "bg-green-500/10 border-green-500/30" :
              result.decision === "reinforcement" ? "bg-yellow-500/10 border-yellow-500/30" :
              result.decision === "intensive" ? "bg-red-500/10 border-red-500/30" :
              "bg-indigo-500/10 border-indigo-500/30"
            }`}>
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">
                  {result.decision === "normal" ? "✅" : result.decision === "reinforcement" ? "⚠️" : result.decision === "intensive" ? "🔴" : "🌟"}
                </div>
                <div className="text-lg font-bold">
                  {result.decision === "normal" ? "Level Normal" :
                   result.decision === "reinforcement" ? "Level Normal + Penguatan" :
                   result.decision === "intensive" ? "Intervensi Intensif" :
                   "Enrichment / Akselerasi"}
                </div>
                <div className="text-xs text-neutral-400 mt-1">{result.jenjang} &bull; {result.assigned_level}</div>
              </div>

              <div className="bg-neutral-900/50 rounded-lg p-4 space-y-2">
                <div className="text-xs text-neutral-400">Alasan:</div>
                <div className="text-sm text-neutral-200">{result.reasoning}</div>
                <div className="text-xs text-neutral-400 mt-2">Rencana Intervensi:</div>
                <div className="text-sm text-neutral-200 font-medium">{result.rencana_intervensi}</div>
                {result.durasi_minggu > 0 && (
                  <div className="text-xs text-neutral-500">Durasi: {result.durasi_minggu} minggu</div>
                )}
              </div>

              {result.catatan_kebutuhan.length > 0 && (
                <div className="mt-3 space-y-1">
                  <div className="text-xs text-neutral-500">Catatan:</div>
                  {result.catatan_kebutuhan.map((cat, i) => (
                    <div key={i} className="text-xs text-neutral-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-500" />
                      {cat}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Score Breakdown */}
            <div className="grid grid-cols-2 gap-3">
              {DIAGNOSTIC_QUESTIONS.reduce((acc, q) => {
                if (!acc.find((a) => a.area === q.area)) {
                  const areaQs = DIAGNOSTIC_QUESTIONS.filter((qq) => qq.area === q.area);
                  const correct = areaQs.filter((qq) => answers[qq.id] === qq.correct).length;
                  acc.push({ area: q.area, total: areaQs.length, correct, score: Math.round((correct / areaQs.length) * 100) });
                }
                return acc;
              }, [] as { area: string; total: number; correct: number; score: number }[]).map((area) => (
                <div key={area.area} className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 text-center">
                  <div className="text-xs text-neutral-500 mb-1">{area.area === "literasi" ? "📖 Literasi" : "🔢 Numerasi"}</div>
                  <div className="text-2xl font-bold text-indigo-400">{area.score}%</div>
                  <div className="text-[10px] text-neutral-500">{area.correct}/{area.total} benar</div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setStep("select")}
                className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 py-3 rounded-xl text-sm font-medium transition-all border border-neutral-700"
              >
                Ulangi Diagnostik
              </button>
              <Link
                href="/tutor"
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl text-sm font-medium transition-all text-center"
              >
                Mulai Belajar
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
