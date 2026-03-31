import { NextRequest, NextResponse } from "next/server";
import { apiHandler, successResponse } from "@/lib/middleware";
import { generateAnalytics } from "@/lib/analytics-engine";
import { cacheStats } from "@/lib/cache";
import { getRecentLogs } from "@/lib/middleware";

export async function POST(request: NextRequest) {
  return apiHandler(request, async (body) => {
    const { action } = body;

    if (action === "student") {
      const { student_id, period_days } = body;
      if (!student_id) {
        return NextResponse.json({ error: "student_id required" }, { status: 400 });
      }
      const analytics = generateAnalytics(
        student_id as string,
        (period_days as number) || 30
      );
      if (!analytics) {
        return NextResponse.json({ error: "Student not found" }, { status: 404 });
      }
      return successResponse(analytics);
    }

    if (action === "system") {
      const cache = cacheStats();
      const logs = getRecentLogs(50);
      return successResponse({
        cache,
        logs: {
          total: logs.length,
          errors: logs.filter((l) => l.level === "error").length,
          warnings: logs.filter((l) => l.level === "warn").length,
        },
        server_time: new Date().toISOString(),
      });
    }

    if (action === "logs") {
      const { count, level } = body;
      const logs = getRecentLogs((count as number) || 100, level as "info" | "warn" | "error" | undefined);
      return successResponse({ logs, total: logs.length });
    }

    return NextResponse.json({ error: "Invalid action. Use: student, system, logs" }, { status: 400 });
  }, { requireAction: true, allowedActions: ["student", "system", "logs"] });
}
