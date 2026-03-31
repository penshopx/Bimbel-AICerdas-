import { NextRequest, NextResponse } from "next/server";
import { apiHandler, successResponse } from "@/lib/middleware";
import { generateNotifications, getNotifications, markAsRead, markAllAsRead, getUnreadCount } from "@/lib/notification-engine";

export async function POST(request: NextRequest) {
  return apiHandler(request, async (body) => {
    const { action } = body;

    if (action === "list") {
      const { student_id, unread_only } = body;
      if (!student_id) {
        return NextResponse.json({ error: "student_id required" }, { status: 400 });
      }
      let notifs = getNotifications(student_id as string);
      if (unread_only) {
        notifs = notifs.filter((n) => !n.read);
      }
      return successResponse({
        notifications: notifs,
        total: notifs.length,
        unread: getUnreadCount(student_id as string),
      });
    }

    if (action === "generate") {
      const { student_id } = body;
      if (!student_id) {
        return NextResponse.json({ error: "student_id required" }, { status: 400 });
      }
      const notifs = generateNotifications(student_id as string);
      return successResponse({
        notifications: notifs,
        total: notifs.length,
        unread: getUnreadCount(student_id as string),
      });
    }

    if (action === "read") {
      const { student_id, notification_id } = body;
      if (!student_id || !notification_id) {
        return NextResponse.json({ error: "student_id and notification_id required" }, { status: 400 });
      }
      const success = markAsRead(student_id as string, notification_id as string);
      return successResponse({ success });
    }

    if (action === "read-all") {
      const { student_id } = body;
      if (!student_id) {
        return NextResponse.json({ error: "student_id required" }, { status: 400 });
      }
      markAllAsRead(student_id as string);
      return successResponse({ success: true, unread: 0 });
    }

    return NextResponse.json({ error: "Invalid action. Use: list, generate, read, read-all" }, { status: 400 });
  }, { requireAction: true, allowedActions: ["list", "generate", "read", "read-all"] });
}
