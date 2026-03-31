export interface ReviewItem {
  competency_id: string;
  title: string;
  mastery_score: number;
  last_reviewed: string;
  next_review: string;
  review_count: number;
  ease_factor: number;
  interval_days: number;
}

export function calculateNextReview(
  masteryScore: number,
  lastReviewed: Date,
  reviewCount: number,
  easeFactor: number = 2.5
): { nextReview: Date; newInterval: number; newEaseFactor: number } {
  let interval: number;
  let newEase = easeFactor;

  if (masteryScore < 40) {
    interval = 1;
  } else if (masteryScore < 60) {
    interval = Math.max(1, Math.round(easeFactor * 0.5));
  } else if (masteryScore < 80) {
    interval = Math.round(easeFactor);
  } else {
    interval = Math.round(easeFactor * 2);
    newEase = Math.min(3.0, easeFactor + 0.1);
  }

  if (masteryScore < 50) {
    newEase = Math.max(1.3, easeFactor - 0.2);
  }

  const nextReview = new Date(lastReviewed);
  nextReview.setDate(nextReview.getDate() + interval);

  return {
    nextReview,
    newInterval: interval,
    newEaseFactor: Math.round(newEase * 100) / 100,
  };
}

export function getItemsDueForReview(items: ReviewItem[]): ReviewItem[] {
  const now = new Date();
  return items
    .filter((item) => {
      const nextReview = new Date(item.next_review);
      return nextReview <= now;
    })
    .sort((a, b) => {
      const scoreDiff = a.mastery_score - b.mastery_score;
      if (scoreDiff !== 0) return scoreDiff;
      return new Date(a.next_review).getTime() - new Date(b.next_review).getTime();
    });
}

export function getReviewSchedule(items: ReviewItem[]): {
  today: ReviewItem[];
  tomorrow: ReviewItem[];
  thisWeek: ReviewItem[];
  later: ReviewItem[];
} {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(now);
  nextWeek.setDate(nextWeek.getDate() + 7);

  const today: ReviewItem[] = [];
  const tomorrowItems: ReviewItem[] = [];
  const thisWeek: ReviewItem[] = [];
  const later: ReviewItem[] = [];

  for (const item of items) {
    const nextReview = new Date(item.next_review);
    if (nextReview <= now) {
      today.push(item);
    } else if (nextReview <= tomorrow) {
      tomorrowItems.push(item);
    } else if (nextReview <= nextWeek) {
      thisWeek.push(item);
    } else {
      later.push(item);
    }
  }

  return { today, tomorrow: tomorrowItems, thisWeek, later };
}

export function generateSampleReviewItems(): ReviewItem[] {
  const now = new Date();
  return [
    {
      competency_id: "MATH.SMP8.ALG.LINEQ2.01",
      title: "SPLDV Eliminasi",
      mastery_score: 75,
      last_reviewed: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      next_review: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString(),
      review_count: 3,
      ease_factor: 2.5,
      interval_days: 7,
    },
    {
      competency_id: "CHEM.SMA10.STOICH.LIMIT.01",
      title: "Pereaksi Pembatas",
      mastery_score: 45,
      last_reviewed: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      next_review: now.toISOString(),
      review_count: 2,
      ease_factor: 2.2,
      interval_days: 2,
    },
    {
      competency_id: "BIO.SMA11.GEN.MENDEL.01",
      title: "Hukum Mendel",
      mastery_score: 30,
      last_reviewed: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      next_review: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      review_count: 1,
      ease_factor: 2.0,
      interval_days: 1,
    },
    {
      competency_id: "PHYS.SMA10.FORCE.FBD.01",
      title: "Free Body Diagram",
      mastery_score: 60,
      last_reviewed: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      next_review: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString(),
      review_count: 4,
      ease_factor: 2.5,
      interval_days: 6,
    },
    {
      competency_id: "MATH.SMP9.ALG.QUAD.METHOD.01",
      title: "Menyelesaikan Kuadrat",
      mastery_score: 85,
      last_reviewed: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      next_review: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      review_count: 5,
      ease_factor: 2.7,
      interval_days: 15,
    },
  ];
}
