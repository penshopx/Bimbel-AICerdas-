import { NextRequest, NextResponse } from "next/server";
import { apiHandler, successResponse } from "@/lib/middleware";
import { generateRecommendations } from "@/lib/recommendation-engine";

export async function POST(request: NextRequest) {
  return apiHandler(request, async (body) => {
    const { action } = body;

    if (action === "get") {
      const { student_id } = body;
      if (!student_id) {
        return NextResponse.json({ error: "student_id required" }, { status: 400 });
      }
      const recommendations = generateRecommendations(student_id as string);
      return successResponse({
        recommendations,
        total: recommendations.length,
        high_priority: recommendations.filter((r) => r.priority === "high").length,
      });
    }

    if (action === "next-topic") {
      const { student_id, subject } = body;
      if (!student_id) {
        return NextResponse.json({ error: "student_id required" }, { status: 400 });
      }
      const all = generateRecommendations(student_id as string);
      const topicRecs = all.filter(
        (r) => r.type === "topic" && (!subject || r.subject === subject)
      );
      return successResponse({
        next_topics: topicRecs.slice(0, 3),
      });
    }

    return NextResponse.json({ error: "Invalid action. Use: get, next-topic" }, { status: 400 });
  }, { requireAction: true, allowedActions: ["get", "next-topic"] });
}
