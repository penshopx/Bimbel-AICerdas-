import { NextRequest, NextResponse } from "next/server";
import {
  orionEduCreatePlan,
  getSubjectConcept,
  getTutorExplanation,
  generatePracticeSet,
  factCheck,
  safeguardCheck,
  applySafeguardRevision,
  gradeResponses,
} from "@/agents";
import {
  StudentProfile,
  LearningRequest,
  AgentMessage,
  SessionResult,
  Question,
} from "@/types";
import { getContentModule } from "@/data/content";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, profile, request: learningRequest, answers, questions } = body as {
      action: "plan" | "session" | "grade";
      profile: StudentProfile;
      request: LearningRequest;
      answers?: Record<string, string>;
      questions?: Question[];
    };

    if (action === "plan") {
      const plan = orionEduCreatePlan(profile, learningRequest);
      return NextResponse.json({ learning_plan: plan });
    }

    if (action === "session") {
      const messages: AgentMessage[] = [];
      const sessionId = `session-${Date.now()}`;

      // Step 1: ORION-EDU creates the plan
      const plan = orionEduCreatePlan(profile, learningRequest);
      messages.push({
        role: "agent",
        agent_name: "ORION-EDU",
        content: `Rencana pembelajaran dibuat: ${plan.goal_statement}`,
        timestamp: new Date().toISOString(),
        metadata: { plan },
      });

      // Step 2: Subject Agent generates concept kernel
      const conceptKernel = getSubjectConcept(
        learningRequest.topic,
        learningRequest.subject,
        profile.grade_class
      );
      messages.push({
        role: "agent",
        agent_name: `${learningRequest.subject.toUpperCase()}-AGENT`,
        content: `Concept kernel untuk "${learningRequest.topic}" berhasil dibuat.`,
        timestamp: new Date().toISOString(),
        metadata: { concept_kernel: conceptKernel },
      });

      // Step 3: Tutor Agent creates explanation
      const tutorOutput = getTutorExplanation(
        profile.grade_level,
        learningRequest.topic,
        conceptKernel
      );

      // Check if we have a real content module for this topic
      const contentModule = getContentModule(
        profile.jenjang,
        profile.grade_class,
        learningRequest.subject,
        learningRequest.topic
      );
      const contentMateri = contentModule?.materi_inti || null;

      messages.push({
        role: "agent",
        agent_name: `${profile.grade_level}-TUTOR`,
        content: `Penjelasan sesuai level ${profile.grade_level} telah disiapkan.${contentMateri ? " (materi konten tersedia)" : ""}`,
        timestamp: new Date().toISOString(),
        metadata: { tutor_output: tutorOutput, has_content: !!contentMateri },
      });

      // Step 4: ITEMSMITH generates practice set
      const practiceSet = generatePracticeSet(learningRequest.topic);
      messages.push({
        role: "agent",
        agent_name: "ITEMSMITH",
        content: `${practiceSet.questions.length} soal latihan + ${practiceSet.quick_check.length} quick check dihasilkan.`,
        timestamp: new Date().toISOString(),
        metadata: { practice_set: practiceSet },
      });

      // Step 5: FACT-CHECKER quality gate
      const factCheckResult = factCheck(conceptKernel, practiceSet);
      messages.push({
        role: "agent",
        agent_name: "FACT-CHECKER",
        content: `Status: ${factCheckResult.status}${factCheckResult.issues.length > 0 ? " — " + factCheckResult.issues.join("; ") : ""}`,
        timestamp: new Date().toISOString(),
        metadata: { result: factCheckResult },
      });

      // Step 6: SAFEGUARD-KIDS quality gate
      // Use content module materi_inti if available, otherwise use tutor explanation
      const rawExplanation = contentMateri || tutorOutput.explanation_script;
      const safeguardResult = safeguardCheck(rawExplanation);
      let finalExplanation = rawExplanation;
      if (safeguardResult.status === "REVISE") {
        finalExplanation = applySafeguardRevision(
          finalExplanation,
          safeguardResult.issues
        );
      }
      messages.push({
        role: "agent",
        agent_name: "SAFEGUARD-KIDS",
        content: `Status: ${safeguardResult.status}`,
        timestamp: new Date().toISOString(),
        metadata: { result: safeguardResult },
      });

      const sessionResult: SessionResult = {
        session_id: sessionId,
        student_id: profile.student_id,
        learning_plan: plan,
        concept_kernel: conceptKernel,
        practice_set: practiceSet,
        messages,
        quality_gate: {
          fact_check: factCheckResult.status,
          safeguard: safeguardResult.status,
        },
      };

      return NextResponse.json({
        session_result: sessionResult,
        explanation: finalExplanation,
        tutor_notes: tutorOutput,
      });
    }

    if (action === "grade") {
      if (!questions || !answers) {
        return NextResponse.json(
          { error: "Questions and answers are required for grading" },
          { status: 400 }
        );
      }
      const report = gradeResponses(questions, answers);
      return NextResponse.json({ evaluation_report: report });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Agent API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
