import { NextRequest, NextResponse } from "next/server";
import { calculateNextReview, getItemsDueForReview, getReviewSchedule, ReviewItem, generateSampleReviewItems } from "@/lib/spaced-repetition";

const reviewStore: Map<string, ReviewItem[]> = new Map();

function getStudentItems(studentId: string): ReviewItem[] {
  if (!reviewStore.has(studentId)) {
    reviewStore.set(studentId, generateSampleReviewItems());
  }
  return reviewStore.get(studentId)!;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "schedule" | "rate" | "add" | "due" };

    if (action === "schedule") {
      const { student_id } = body as { student_id: string };
      const items = getStudentItems(student_id);
      const schedule = getReviewSchedule(items);
      return NextResponse.json({
        schedule,
        stats: {
          total: items.length,
          due_today: schedule.today.length,
          tomorrow: schedule.tomorrow.length,
          this_week: schedule.thisWeek.length,
          later: schedule.later.length,
        },
      });
    }

    if (action === "rate") {
      const { student_id, competency_id, quality } = body as {
        student_id: string;
        competency_id: string;
        quality: "easy" | "good" | "hard" | "forgot";
      };

      const items = getStudentItems(student_id);
      const itemIndex = items.findIndex((i) => i.competency_id === competency_id);

      if (itemIndex === -1) {
        return NextResponse.json({ error: "Item not found" }, { status: 404 });
      }

      const item = items[itemIndex];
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

      items[itemIndex] = {
        ...item,
        mastery_score: newScore,
        last_reviewed: new Date().toISOString(),
        next_review: nextReview.toISOString(),
        review_count: item.review_count + 1,
        ease_factor: newEaseFactor,
        interval_days: newInterval,
      };

      return NextResponse.json({
        item: items[itemIndex],
        message: `Score updated to ${newScore}%. Next review in ${newInterval} day(s).`,
      });
    }

    if (action === "add") {
      const { student_id, competency_id, title, mastery_score } = body as {
        student_id: string;
        competency_id: string;
        title: string;
        mastery_score: number;
      };

      const items = getStudentItems(student_id);
      const existing = items.find((i) => i.competency_id === competency_id);
      if (existing) {
        return NextResponse.json({ error: "Item already exists" }, { status: 409 });
      }

      const { nextReview } = calculateNextReview(mastery_score, new Date(), 0);
      const newItem: ReviewItem = {
        competency_id,
        title,
        mastery_score,
        last_reviewed: new Date().toISOString(),
        next_review: nextReview.toISOString(),
        review_count: 0,
        ease_factor: 2.5,
        interval_days: 1,
      };

      items.push(newItem);
      return NextResponse.json({ item: newItem, total: items.length });
    }

    if (action === "due") {
      const { student_id } = body as { student_id: string };
      const items = getStudentItems(student_id);
      const due = getItemsDueForReview(items);
      return NextResponse.json({ due, count: due.length });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Review API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
