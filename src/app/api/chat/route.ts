import { NextRequest, NextResponse } from "next/server";
import {
  JenjangChat, StudentProfile, ChatMessage, ChatStep,
  createBotMessage, processOnboardingStep,
  generateStepByStep, generateOptions, generateKeyAndExplanation,
  generateTryoutQuestions, evaluateTryoutResult,
  getOrchestratorName, AGENT_NAMES,
} from "@/agents/chatbot-engine";

interface ChatSession {
  session_id: string;
  student_id: string;
  profile: Partial<StudentProfile>;
  step: ChatStep;
  messages: ChatMessage[];
  currentTeachStep: number;
  tryoutAnswers: Record<number, string>;
  created_at: string;
  updated_at: string;
}

const sessions: Map<string, ChatSession> = new Map();

function getOrCreateSession(sessionId: string, studentId: string, jenjang?: JenjangChat): ChatSession {
  if (!sessions.has(sessionId)) {
    const orchName = jenjang ? getOrchestratorName(jenjang) : { ramah: "Kak Cerdas", icon: "🤖" };
    const welcomeMsg = createBotMessage(
      `Halo! Aku ${orchName.ramah} ${orchName.icon}, siap bantu belajar! Kamu jenjang apa dan kelas berapa?`,
      "text"
    );

    sessions.set(sessionId, {
      session_id: sessionId,
      student_id: studentId,
      profile: jenjang ? { jenjang, gaya: "step-by-step" } : {},
      step: jenjang ? "onboarding" : "onboarding",
      messages: [welcomeMsg],
      currentTeachStep: 0,
      tryoutAnswers: {},
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
  }
  return sessions.get(sessionId)!;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action: "init" | "message" | "option" | "history" | "tryout" | "reset" };

    if (action === "init") {
      const { session_id, student_id, jenjang } = body as {
        session_id: string;
        student_id: string;
        jenjang: JenjangChat;
      };

      const session = getOrCreateSession(session_id, student_id, jenjang);
      return NextResponse.json({
        session_id: session.session_id,
        messages: session.messages,
        step: session.step,
        profile: session.profile,
        agent_names: Object.entries(AGENT_NAMES).map(([key, val]) => ({
          id: key,
          ramah: val.ramah,
          formal: val.formal,
          icon: val.icon,
        })),
      });
    }

    if (action === "message") {
      const { session_id, student_id, jenjang, content } = body as {
        session_id: string;
        student_id: string;
        jenjang: JenjangChat;
        content: string;
      };

      const session = getOrCreateSession(session_id, student_id, jenjang);
      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: "student",
        content,
        type: "text",
        timestamp: new Date().toISOString(),
      };
      session.messages.push(userMsg);

      const botMessages: ChatMessage[] = [];

      if (session.step === "onboarding") {
        const result = processOnboardingStep(session.profile, content, jenjang);
        session.profile = result.updatedProfile;
        botMessages.push(...result.messages);
        if (result.complete) {
          session.step = "teach";
        }
      } else if (session.step === "teach") {
        const topic = session.profile.soal || "topik";
        const mapel = session.profile.mapel || "Matematika";

        if (session.currentTeachStep === 0) {
          const options = generateOptions(topic, mapel, 1);
          botMessages.push(createBotMessage(
            `Sebelum aku bantu, coba pikir dulu:\n\n${options.question}`,
            "options",
            options.options,
            getOrchestratorName(jenjang).ramah
          ));
          session.currentTeachStep = 1;
        } else {
          botMessages.push(generateStepByStep(topic, mapel, jenjang, session.currentTeachStep));
          session.currentTeachStep++;
          if (session.currentTeachStep > 6) {
            session.step = "practice";
          }
        }
      } else if (session.step === "practice") {
        const topic = session.profile.soal || "SPLDV";
        const mapel = session.profile.mapel || "Matematika";
        botMessages.push(createBotMessage("Oke, jawabanmu sudah aku catat. Sekarang aku kasih kunci dan pembahasan.", "text"));
        botMessages.push(...generateKeyAndExplanation(topic, mapel, jenjang));
        session.step = "done";
      }

      session.messages.push(...botMessages);
      session.updated_at = new Date().toISOString();

      return NextResponse.json({
        messages: botMessages,
        step: session.step,
        profile: session.profile,
      });
    }

    if (action === "option") {
      const { session_id, student_id, jenjang, option } = body as {
        session_id: string;
        student_id: string;
        jenjang: JenjangChat;
        option: string;
      };

      const session = getOrCreateSession(session_id, student_id, jenjang);
      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: "student",
        content: option,
        type: "text",
        timestamp: new Date().toISOString(),
      };
      session.messages.push(userMsg);

      const botMessages: ChatMessage[] = [];

      if (session.step === "onboarding") {
        const result = processOnboardingStep(session.profile, option, jenjang);
        session.profile = result.updatedProfile;
        botMessages.push(...result.messages);
        if (result.complete) session.step = "teach";
      } else if (session.step === "teach") {
        const orchName = getOrchestratorName(jenjang);
        if (option === "Sudah paham, lanjut!") {
          const topic = session.profile.soal || "topik";
          const mapel = session.profile.mapel || "Matematika";
          botMessages.push(generateStepByStep(topic, mapel, jenjang, session.currentTeachStep));
          session.currentTeachStep++;
        } else if (option === "Belum paham, jelaskan lagi") {
          botMessages.push(createBotMessage("Oke, coba perhatikan dengan cara yang berbeda ya...\n\nSekarang sudah paham?", "options", ["Sudah paham, lanjut!", "Belum paham, pakai contoh lain"], orchName.ramah));
        } else if (option === "Belum paham, pakai contoh lain") {
          botMessages.push(createBotMessage("Oke, kita pakai contoh lain yang lebih sederhana.\n\nNah, sekarang sudah paham?", "options", ["Sudah paham, lanjut!", "Belum paham, jelaskan lagi"], orchName.ramah));
        }
      }

      session.messages.push(...botMessages);
      session.updated_at = new Date().toISOString();

      return NextResponse.json({
        messages: botMessages,
        step: session.step,
        profile: session.profile,
      });
    }

    if (action === "tryout") {
      const { session_id, student_id, jenjang, mapel, kelas, kesulitan, jumlah_soal } = body as {
        session_id: string;
        student_id: string;
        jenjang: JenjangChat;
        mapel: string;
        kelas: number;
        kesulitan: "dasar" | "sedang" | "sulit";
        jumlah_soal: number;
      };

      const pg = Math.round(jumlah_soal * 0.7);
      const uraian = jumlah_soal - pg;

      const questions = generateTryoutQuestions({
        mapel, kelas, kesulitan, jumlah_soal,
        komposisi: { pg, uraian },
      });

      const session = getOrCreateSession(session_id, student_id, jenjang);
      session.step = "tryout";

      return NextResponse.json({
        questions,
        total: questions.length,
        config: { mapel, kelas, kesulitan, jumlah_soal, komposisi: { pg, uraian } },
      });
    }

    if (action === "history") {
      const { session_id } = body as { session_id: string };
      const session = sessions.get(session_id);
      if (!session) return NextResponse.json({ error: "Session not found" }, { status: 404 });
      return NextResponse.json({
        session_id: session.session_id,
        messages: session.messages,
        step: session.step,
        profile: session.profile,
      });
    }

    if (action === "reset") {
      const { session_id } = body as { session_id: string };
      sessions.delete(session_id);
      return NextResponse.json({ message: "Session reset", session_id });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
