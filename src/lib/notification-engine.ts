import { getStudent, getSessionsByStudent } from "./store";

export interface Notification {
  id: string;
  student_id: string;
  type: "review_due" | "tryout_reminder" | "achievement" | "parent_alert" | "streak" | "low_score";
  title: string;
  message: string;
  priority: "high" | "medium" | "low";
  read: boolean;
  created_at: string;
  action_url?: string;
}

const notifications: Map<string, Notification[]> = new Map();

function addNotification(studentId: string, notif: Omit<Notification, "id" | "student_id" | "read" | "created_at">): void {
  const list = notifications.get(studentId) || [];
  list.unshift({
    ...notif,
    id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    student_id: studentId,
    read: false,
    created_at: new Date().toISOString(),
  });
  notifications.set(studentId, list.slice(0, 50));
}

export function generateNotifications(studentId: string): Notification[] {
  const student = getStudent(studentId);
  if (!student) return [];

  const sessions = getSessionsByStudent(studentId);
  const now = new Date();

  // Check due reviews
  for (const [compId, schedule] of Object.entries(student.review_schedule || {})) {
    if (new Date(schedule.next_review) <= now) {
      addNotification(studentId, {
        type: "review_due",
        title: "Review Dijadwalkan",
        message: `Kompetensi ${compId} perlu diulang hari ini`,
        priority: "high",
        action_url: "/review",
      });
    }
  }

  // Check streak
  const todaySessions = sessions.filter((s) => {
    const sessionDate = new Date(s.started_at).toDateString();
    return sessionDate === now.toDateString();
  });

  if (todaySessions.length === 0) {
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdaySessions = sessions.filter((s) => {
      const sessionDate = new Date(s.started_at).toDateString();
      return sessionDate === yesterday.toDateString();
    });

    if (yesterdaySessions.length > 0) {
      addNotification(studentId, {
        type: "streak",
        title: "Jaga Streak!",
        message: "Kamu belajar kemarin. Lanjutkan hari ini!",
        priority: "medium",
        action_url: "/chat",
      });
    }
  }

  // Check low score pattern
  const recentScores = sessions
    .filter((s) => s.score !== undefined)
    .slice(-5)
    .map((s) => s.score!);

  if (recentScores.length >= 3 && recentScores.every((s) => s < 50)) {
    addNotification(studentId, {
      type: "low_score",
      title: "Perlu Perhatian",
      message: "Skor beberapa sesi terakhir di bawah 50%. Mungkin perlu pendekatan berbeda.",
      priority: "high",
      action_url: "/review",
    });
  }

  // Achievement: first session
  if (sessions.length === 1) {
    addNotification(studentId, {
      type: "achievement",
      title: "Sesi Pertama!",
      message: "Selamat! Kamu sudah menyelesaikan sesi belajar pertama.",
      priority: "low",
    });
  }

  return getNotifications(studentId);
}

export function getNotifications(studentId: string): Notification[] {
  return notifications.get(studentId) || [];
}

export function markAsRead(studentId: string, notificationId: string): boolean {
  const list = notifications.get(studentId) || [];
  const notif = list.find((n) => n.id === notificationId);
  if (notif) {
    notif.read = true;
    return true;
  }
  return false;
}

export function markAllAsRead(studentId: string): void {
  const list = notifications.get(studentId) || [];
  for (const n of list) {
    n.read = true;
  }
}

export function getUnreadCount(studentId: string): number {
  return (notifications.get(studentId) || []).filter((n) => !n.read).length;
}
