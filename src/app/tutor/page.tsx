"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import ChatInterface from "@/components/ChatInterface";
import SubjectSelector from "@/components/SubjectSelector";
import AgentPipeline from "@/components/AgentPipeline";
import QuestionCard from "@/components/QuestionCard";
import {
  Subject,
  GradeLevel,
  LearningMode,
  AgentMessage,
  LearningPlan,
  PracticeSet,
  ConceptKernel,
  Question,
  StudentProfile,
} from "@/types";

const defaultProfile: StudentProfile = {
  student_id: "student-001",
  nama_panggilan: "Siswa",
  jenjang: "SMP",
  grade_level: "SMP",
  grade_class: "SMP-8",
  curriculum: "Merdeka",
  preferences: {
    bahasa: "id",
    gaya: "bertahap",
    durasi_sesi_default: 25,
  },
  constraints: {
    max_session_minutes: 45,
  },
  mastery_map: {
    "MATH.SMP7.ALG.OP.01": 70,
    "MATH.SMP7.ALG.LINEQ1.01": 65,
    "MATH.SMP8.ALG.LINEQ2.01": 40,
    "CHEM.SMA10.MOLE.CONCEPT.01": 55,
    "CHEM.SMA10.STOICH.EQ.01": 60,
    "CHEM.SMA10.STOICH.CALC.01": 45,
    "PHYS.SMA10.KINEMATIC.01": 60,
    "PHYS.SMA10.FORCE.FBD.01": 35,
    "BIO.SMA10.CELL.01": 50,
  },
  misconception_tags: {},
  history: [],
};

export default function TutorPage() {
  const [profile, setProfile] = useState<StudentProfile>(defaultProfile);
  const [currentSubject, setCurrentSubject] = useState<Subject>("Matematika");
  const [currentGrade, setCurrentGrade] = useState<GradeLevel>("SMP");
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<LearningPlan | null>(null);
  const [practiceSet, setPracticeSet] = useState<PracticeSet | null>(null);
  const [conceptKernel, setConceptKernel] = useState<ConceptKernel | null>(null);
  const [showPractice, setShowPractice] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showSolutions, setShowSolutions] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);

  const handleGradeChange = useCallback((grade: GradeLevel) => {
    setCurrentGrade(grade);
    setProfile((prev) => ({
      ...prev,
      jenjang: grade,
      grade_level: grade,
      grade_class: `${grade}-${grade === "TK" ? "A" : grade === "SD" ? "4" : grade === "SMP" ? "8" : grade === "SMK" ? "11" : "10"}`,
    }));
  }, []);

  const handleSendMessage = useCallback(
    async (message: string, mode: LearningMode, subject: Subject) => {
      setIsLoading(true);
      setShowPractice(false);
      setShowSolutions(false);
      setExplanation(null);

      const userMsg: AgentMessage = {
        role: "user",
        agent_name: "student",
        content: message,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg]);

      const updatedProfile = { ...profile, jenjang: currentGrade, grade_level: currentGrade };

      try {
        const res = await fetch("/api/agent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "session",
            profile: updatedProfile,
            request: {
              mode,
              subject,
              topic: message,
              time_budget_minutes: updatedProfile.preferences.durasi_sesi_default,
              student_message: message,
            },
          }),
        });

        const data = await res.json();

        if (data.session_result) {
          const result = data.session_result;
          setPlan(result.learning_plan);
          setConceptKernel(result.concept_kernel);
          setPracticeSet(result.practice_set);
          setExplanation(data.explanation);

          const agentMessages: AgentMessage[] = result.messages.map(
            (m: AgentMessage) => ({
              ...m,
              content: buildAgentMessageContent(m, data),
            })
          );
          setMessages((prev) => [...prev, ...agentMessages]);

          if (result.practice_set?.questions?.length > 0) {
            setShowPractice(true);
          }
        }
      } catch (error) {
        console.error("Error:", error);
        setMessages((prev) => [
          ...prev,
          {
            role: "agent",
            agent_name: "ORION-EDU",
            content:
              "Terjadi kesalahan dalam memproses permintaan. Silakan coba lagi.",
            timestamp: new Date().toISOString(),
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [profile, currentGrade]
  );

  const handleAnswer = (questionId: string, answer: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmitQuiz = async () => {
    if (!practiceSet) return;
    setIsLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "grade",
          questions: practiceSet.questions,
          answers: userAnswers,
        }),
      });

      const data = await res.json();

      if (data.evaluation_report) {
        const report = data.evaluation_report;
        setMessages((prev) => [
          ...prev,
          {
            role: "agent",
            agent_name: "GRADER",
            content: `📊 Hasil Penilaian\n\nSkor Total: ${report.score_total}%\n\n${report.feedback}\n\nRekomendasi: ${report.recommended_next}`,
            timestamp: new Date().toISOString(),
          },
        ]);
        setShowSolutions(true);

        setProfile((prev) => {
          const newMastery = { ...prev.mastery_map };
          for (const [compId, score] of Object.entries(
            report.score_by_competency
          )) {
            const current = newMastery[compId] || 0;
            newMastery[compId] = Math.round(
              current * 0.7 + (score as number) * 0.3
            );
          }
          return { ...prev, mastery_map: newMastery };
        });
      }
    } catch (error) {
      console.error("Grading error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">
              🎓 CerdasAI
            </Link>
            <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">
              Multi-Agent Tutor
            </span>
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="/tutor"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              Tutor
            </Link>
            <Link
              href="/dashboard"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Subject & Grade Selector */}
        <div className="mb-6">
          <SubjectSelector
            currentSubject={currentSubject}
            currentGrade={currentGrade}
            onSubjectChange={setCurrentSubject}
            onGradeChange={handleGradeChange}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chat Area */}
          <div className="lg:col-span-2">
            <ChatInterface
              onSendMessage={handleSendMessage}
              messages={messages}
              isLoading={isLoading}
              currentSubject={currentSubject}
            />

            {/* Explanation Section */}
            {explanation && (
              <div className="mt-4 bg-neutral-800/50 border border-neutral-700 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-indigo-400 mb-3">
                  📖 Materi Pembelajaran
                </h3>
                <div className="text-sm text-neutral-300 whitespace-pre-wrap leading-relaxed">
                  {explanation}
                </div>
              </div>
            )}

            {/* Practice Section */}
            {showPractice && practiceSet && (
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-neutral-300">
                    ✏️ Latihan Soal ({practiceSet.questions.length} soal)
                  </h3>
                  {!showSolutions && (
                    <button
                      onClick={handleSubmitQuiz}
                      disabled={
                        Object.keys(userAnswers).length <
                        practiceSet.questions.length
                      }
                      className="bg-green-600 hover:bg-green-500 disabled:bg-neutral-700 disabled:text-neutral-500 text-white px-4 py-1.5 rounded-lg text-xs font-medium transition-all"
                    >
                      Koreksi Semua (
                      {Object.keys(userAnswers).length}/
                      {practiceSet.questions.length})
                    </button>
                  )}
                </div>

                {practiceSet.questions.map((q, i) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    questionNumber={i + 1}
                    onAnswer={handleAnswer}
                    showSolution={showSolutions}
                    userAnswer={userAnswers[q.id]}
                  />
                ))}

                {practiceSet.quick_check.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-neutral-300 mb-3">
                      ⚡ Quick Check ({practiceSet.quick_check.length} soal)
                    </h3>
                    {practiceSet.quick_check.map((q, i) => (
                      <QuestionCard
                        key={q.id}
                        question={q}
                        questionNumber={i + 1}
                        onAnswer={handleAnswer}
                        showSolution={showSolutions}
                        userAnswer={userAnswers[q.id]}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar - Agent Pipeline */}
          <div className="space-y-4">
            <AgentPipeline
              plan={plan}
              messages={messages}
              isActive={isLoading}
            />

            {/* Concept Summary */}
            {conceptKernel && (
              <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
                <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                  Concept Kernel
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-3">
                  {conceptKernel.definisi.substring(0, 150)}...
                </p>
                {conceptKernel.rumus && conceptKernel.rumus.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] text-neutral-500 uppercase">
                      Rumus
                    </div>
                    {conceptKernel.rumus.slice(0, 3).map((r, i) => (
                      <div
                        key={i}
                        className="text-xs text-indigo-300 font-mono bg-indigo-500/10 px-2 py-1 rounded"
                      >
                        {r}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Session Info */}
            <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-4">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                Info Sesi
              </h3>
              <div className="space-y-2 text-xs text-neutral-400">
                <div className="flex justify-between">
                  <span>Jenjang</span>
                  <span className="text-neutral-300 font-medium">
                    {currentGrade}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Mapel</span>
                  <span className="text-neutral-300 font-medium">
                    {currentSubject}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Durasi</span>
                  <span className="text-neutral-300 font-medium">
                    {profile.preferences.durasi_sesi_default} menit
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Aktif</span>
                  <span className="text-neutral-300 font-medium">
                    {messages.filter((m) => m.role === "agent").length} agen
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function buildAgentMessageContent(
  msg: AgentMessage,
  sessionData: Record<string, unknown>
): string {
  const agentDescriptions: Record<string, string> = {
    "ORION-EDU": "🎯 Merencanakan sesi pembelajaran...",
    "CURRICULUM-GRAPH": "🗺️ Memetakan prasyarat kompetensi...",
    "MATH-AGENT": "📐 Menganalisis konsep Matematika...",
    "PHYS-AGENT": "⚡ Menganalisis konsep Fisika...",
    "CHEM-AGENT": "🧪 Menganalisis konsep Kimia...",
    "BIO-AGENT": "🧬 Menganalisis konsep Biologi...",
    "TK-TUTOR": "🧒 Menyiapkan aktivitas bermain-sambil-belajar...",
    "SD-TUTOR": "🌈 Menyiapkan penjelasan konkret & visual...",
    "SMP-TUTOR": "📚 Menyiapkan penjelasan transisi abstrak...",
    "SMA-TUTOR": "🎓 Menyiapkan penjelasan mendalam...",
    "SMK-TUTOR": "🔧 Menyiapkan praktik kompetensi industri...",
    ITEMSMITH: "✏️ Membuat paket soal latihan...",
    "FACT-CHECKER": "✅ Memverifikasi kebenaran akademik...",
    "SAFEGUARD-KIDS": "🛡️ Memastikan keamanan konten...",
    GRADER: "📊 Menganalisis hasil jawaban...",
    "MISCONCEPTION-FIXER": "🔧 Membuat remedial spesifik...",
    "HONOR-CODE": "🔒 Mengatur hint policy...",
  };

  return agentDescriptions[msg.agent_name] || msg.content;
}
