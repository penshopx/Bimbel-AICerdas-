# Project Brief: CerdasAI - Multi-Agent Tutoring Platform

## Purpose

CerdasAI is an advanced AI-powered tutoring application for Indonesian students (SD, SMP, SMA) that uses a Multi-Agent architecture. The system features an Orchestrator Agent (ORION-EDU) and multiple Specialist Agents working together to deliver personalized, adaptive learning experiences focused on STEM subjects (Matematika, Fisika, Kimia, Biologi).

## Target Users

- Students in SD (grades 1-6), SMP (grades 7-9), SMA (grades 10-12)
- Parents who want to track their children's progress
- Teachers/tutors who want AI-assisted teaching tools

## Core Use Case

Students interact through a chat interface, specifying topics they want to learn. The Multi-Agent system orchestrates a pipeline of specialized agents to:
1. Plan the learning session (ORION-EDU)
2. Map prerequisites (CURRICULUM-GRAPH)
3. Generate concept explanations (Subject Agents + Tutor Agents)
4. Create practice questions (ITEMSMITH)
5. Grade responses (GRADER)
6. Quality-check output (FACT-CHECKER + SAFEGUARD-KIDS)

## Key Requirements

### Must Have
- Multi-Agent architecture with Orchestrator + Specialist Agents
- 4 learning modes: DailyTutor, ExamSprint, HomeworkCoach, Remedial
- Competency-based learning with mastery tracking
- Subject coverage: Matematika, Fisika, Kimia, Biologi (SD/SMP/SMA)
- Adaptive question generation (Level 1-3)
- Quality gates (Fact-Checker, Safeguard-Kids)
- Progress dashboard with mastery visualization

### Architecture
- Orchestrator Agent (ORION-EDU) manages the pipeline
- Subject Agents: MATH-AGENT, PHYS-AGENT, CHEM-AGENT, BIO-AGENT
- Tutor Agents per grade: SD-TUTOR, SMP-TUTOR, SMA-TUTOR
- ITEMSMITH for question generation
- GRADER for evaluation
- Quality gates: FACT-CHECKER, SAFEGUARD-KIDS, HONOR-CODE

## Success Metrics

- Students can start a learning session and receive personalized content
- Multi-agent pipeline executes correctly with quality gates
- Mastery tracking updates based on quiz performance
- Responsive UI works on desktop and mobile

## Constraints

- Framework: Next.js 16 + React 19 + Tailwind CSS 4
- Package manager: Bun
- TypeScript strict mode
- No external AI API in MVP (simulated agent responses)
