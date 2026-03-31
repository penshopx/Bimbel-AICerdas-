"use client";

import { Question } from "@/types";
import { useState } from "react";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  onAnswer: (questionId: string, answer: string) => void;
  showSolution: boolean;
  userAnswer?: string;
}

export default function QuestionCard({
  question,
  questionNumber,
  onAnswer,
  showSolution,
  userAnswer,
}: QuestionCardProps) {
  const [answer, setAnswer] = useState(userAnswer || "");
  const [submitted, setSubmitted] = useState(!!userAnswer);

  const handleSubmit = () => {
    if (!answer.trim()) return;
    setSubmitted(true);
    onAnswer(question.id, answer);
  };

  const levelLabels: Record<number, { label: string; color: string }> = {
    1: { label: "Dasar", color: "bg-green-500/20 text-green-400" },
    2: { label: "Menengah", color: "bg-yellow-500/20 text-yellow-400" },
    3: { label: "Aplikasi", color: "bg-red-500/20 text-red-400" },
  };

  const levelInfo = levelLabels[question.level] || levelLabels[1];

  return (
    <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-neutral-400">
          Soal {questionNumber}
        </span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${levelInfo.color}`}>
          {levelInfo.label}
        </span>
      </div>

      <p className="text-sm text-neutral-200 whitespace-pre-wrap leading-relaxed">
        {question.stem}
      </p>

      {question.options && (
        <div className="space-y-2">
          {question.options.map((opt, i) => (
            <label
              key={i}
              className={`flex items-center gap-3 p-2.5 rounded-lg border cursor-pointer transition-all ${
                answer === opt
                  ? "border-indigo-500 bg-indigo-500/10"
                  : "border-neutral-700 hover:border-neutral-600"
              }`}
            >
              <input
                type="radio"
                name={question.id}
                value={opt}
                checked={answer === opt}
                onChange={(e) => setAnswer(e.target.value)}
                disabled={submitted}
                className="accent-indigo-500"
              />
              <span className="text-sm text-neutral-300">{opt}</span>
            </label>
          ))}
        </div>
      )}

      {!question.options && (
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={submitted}
          placeholder="Tulis jawabanmu di sini..."
          className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-indigo-500 resize-none h-20"
        />
      )}

      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={!answer.trim()}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-700 disabled:text-neutral-500 text-white py-2 rounded-lg text-sm font-medium transition-all"
        >
          Jawab
        </button>
      )}

      {submitted && showSolution && (
        <div className="mt-3 pt-3 border-t border-neutral-700 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-400">Jawaban Benar:</span>
            <span className="text-xs font-bold text-green-400">{question.correct_answer}</span>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-semibold text-neutral-400">Langkah Penyelesaian:</span>
            <ol className="list-decimal list-inside space-y-1">
              {question.solution_steps.map((step, i) => (
                <li key={i} className="text-xs text-neutral-400 leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
