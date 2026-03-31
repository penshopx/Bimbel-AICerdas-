"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { getReviewSchedule, generateSampleReviewItems, ReviewItem, calculateNextReview } from "@/lib/spaced-repetition";

export default function ReviewPage() {
  const [items] = useState<ReviewItem[]>(generateSampleReviewItems());
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [reviewMode, setReviewMode] = useState<"schedule" | "practice">("schedule");
  const [updatedItems, setUpdatedItems] = useState<ReviewItem[]>(items);

  const schedule = getReviewSchedule(updatedItems);

  const handleRate = useCallback((quality: "easy" | "good" | "hard" | "forgot") => {
    const item = updatedItems[currentReviewIndex];
    if (!item) return;

    let newScore = item.mastery_score;
    switch (quality) {
      case "easy": newScore = Math.min(100, item.mastery_score + 15); break;
      case "good": newScore = Math.min(100, item.mastery_score + 8); break;
      case "hard": newScore = Math.max(0, item.mastery_score - 5); break;
      case "forgot": newScore = Math.max(0, item.mastery_score - 20); break;
    }

    const { nextReview, newInterval, newEaseFactor } = calculateNextReview(
      newScore, new Date(), item.review_count + 1, item.ease_factor
    );

    const newItems = [...updatedItems];
    newItems[currentReviewIndex] = {
      ...item,
      mastery_score: newScore,
      last_reviewed: new Date().toISOString(),
      next_review: nextReview.toISOString(),
      review_count: item.review_count + 1,
      ease_factor: newEaseFactor,
      interval_days: newInterval,
    };
    setUpdatedItems(newItems);

    setShowAnswer(false);
    if (currentReviewIndex < schedule.today.length - 1) {
      setCurrentReviewIndex(currentReviewIndex + 1);
    } else {
      setReviewMode("schedule");
      setCurrentReviewIndex(0);
    }
  }, [updatedItems, currentReviewIndex, schedule.today.length]);

  const currentItem = reviewMode === "practice" ? schedule.today[currentReviewIndex] : null;

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold text-indigo-400">CerdasAI</Link>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">Review & Ulangan</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/tutor" className="text-sm text-neutral-400 hover:text-white transition-colors">Tutor</Link>
            <Link href="/exam-sprint" className="text-sm text-neutral-400 hover:text-white transition-colors">Exam Sprint</Link>
            <Link href="/review" className="text-sm text-indigo-400 font-medium">Review</Link>
            <Link href="/dashboard" className="text-sm text-neutral-400 hover:text-white transition-colors">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold mb-2">Spaced Repetition Review</h1>
          <p className="text-sm text-neutral-400">Ulangi kompetensi pada interval optimal agar tidak lupa.</p>
        </div>

        {reviewMode === "schedule" ? (
          <div className="space-y-6">
            {/* Start Review Button */}
            {schedule.today.length > 0 && (
              <button
                onClick={() => { setReviewMode("practice"); setCurrentReviewIndex(0); setShowAnswer(false); }}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-xl text-sm font-bold transition-all shadow-lg shadow-emerald-500/20"
              >
                Mulai Review Hari Ini ({schedule.today.length} kompetensi)
              </button>
            )}

            {/* Today */}
            <div>
              <h3 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-2">
                Perlu Diulang Hari Ini ({schedule.today.length})
              </h3>
              {schedule.today.length === 0 ? (
                <div className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-6 text-center">
                  <div className="text-3xl mb-2">Tidak ada review hari ini</div>
                  <p className="text-sm text-neutral-500">Semua kompetensi masih segar. Lanjutkan belajar!</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {schedule.today.map((item) => (
                    <div key={item.competency_id} className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 flex items-center justify-between">
                      <div>
                        <div className="text-sm text-neutral-200">{item.title}</div>
                        <div className="text-[10px] text-neutral-500">{item.competency_id} &bull; {item.review_count}x review</div>
                      </div>
                      <div className="text-right">
                        <div className={`text-sm font-bold ${item.mastery_score < 50 ? "text-red-400" : item.mastery_score < 70 ? "text-yellow-400" : "text-green-400"}`}>
                          {item.mastery_score}%
                        </div>
                        <div className="text-[10px] text-neutral-500">+{item.interval_days} hari</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tomorrow */}
            {schedule.tomorrow.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-yellow-400 uppercase tracking-wider mb-2">
                  Besok ({schedule.tomorrow.length})
                </h3>
                <div className="space-y-2">
                  {schedule.tomorrow.map((item) => (
                    <div key={item.competency_id} className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 flex items-center justify-between">
                      <div className="text-sm text-neutral-200">{item.title}</div>
                      <div className={`text-sm font-bold ${item.mastery_score < 50 ? "text-red-400" : "text-yellow-400"}`}>{item.mastery_score}%</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* This Week */}
            {schedule.thisWeek.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
                  Minggu Ini ({schedule.thisWeek.length})
                </h3>
                <div className="space-y-2">
                  {schedule.thisWeek.map((item) => (
                    <div key={item.competency_id} className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 flex items-center justify-between">
                      <div className="text-sm text-neutral-200">{item.title}</div>
                      <div className="text-sm font-bold text-blue-400">{item.mastery_score}%</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Later */}
            {schedule.later.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
                  Nanti ({schedule.later.length})
                </h3>
                <div className="space-y-2">
                  {schedule.later.map((item) => (
                    <div key={item.competency_id} className="bg-neutral-800/30 border border-neutral-700 rounded-lg p-3 flex items-center justify-between">
                      <div className="text-sm text-neutral-300">{item.title}</div>
                      <div className="text-sm font-bold text-green-400">{item.mastery_score}%</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Practice Mode */
          currentItem && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <button onClick={() => setReviewMode("schedule")} className="text-xs text-neutral-500 hover:text-neutral-300">
                  Kembali ke Jadwal
                </button>
                <span className="text-xs text-neutral-500">
                  {currentReviewIndex + 1} / {schedule.today.length}
                </span>
              </div>

              <div className="bg-neutral-800/50 border border-neutral-700 rounded-2xl p-8">
                <div className="text-center mb-6">
                  <div className="text-[10px] text-neutral-500 uppercase mb-2">{currentItem.competency_id}</div>
                  <div className="text-xl font-bold text-neutral-200 mb-2">{currentItem.title}</div>
                  <div className="text-sm text-neutral-400">Mastery saat ini: {currentItem.mastery_score}%</div>
                </div>

                {!showAnswer ? (
                  <div className="text-center">
                    <p className="text-sm text-neutral-400 mb-4">Apa yang kamu ingat tentang topik ini?</p>
                    <button
                      onClick={() => setShowAnswer(true)}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all"
                    >
                      Tampilkan Materi
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-neutral-900/50 rounded-xl p-4">
                      <div className="text-xs text-neutral-500 uppercase mb-2">Materi Review</div>
                      <p className="text-sm text-neutral-300">
                        Review materi tentang {currentItem.title}. Buka di Tutor untuk pembahasan lengkap.
                      </p>
                      <Link
                        href={`/tutor?topic=${encodeURIComponent(currentItem.title)}`}
                        className="inline-block mt-2 text-xs text-indigo-400 hover:text-indigo-300"
                      >
                        Buka di Tutor
                      </Link>
                    </div>

                    <div className="text-center">
                      <p className="text-xs text-neutral-500 mb-3">Seberapa mudah kamu mengingatnya?</p>
                      <div className="flex gap-2 justify-center">
                        <button onClick={() => handleRate("forgot")} className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-xs font-medium transition-all">
                          Lupa
                        </button>
                        <button onClick={() => handleRate("hard")} className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-lg text-xs font-medium transition-all">
                          Sulit
                        </button>
                        <button onClick={() => handleRate("good")} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-xs font-medium transition-all">
                          Ingat
                        </button>
                        <button onClick={() => handleRate("easy")} className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-xs font-medium transition-all">
                          Mudah
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
