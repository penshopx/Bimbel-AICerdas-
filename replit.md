# CerdasAI

## Overview
CerdasAI is a multi-agent AI-driven educational platform (Bimbingan Belajar) for Indonesian students from TK/PAUD through SMK. It features 7 coordinating AI agents, 14 subjects, 200+ competency nodes, spaced repetition, and a full Socratic chatbot experience across all jenjang.

## Recent Major Improvements (Session 2)
- **Homepage** — Full redesign: agent architecture pipeline visualization, 5-step how-it-works, 6-feature grid, 5-jenjang pedagogy cards, 14-subject matrix, skill graph preview, BimTest highlight section, 4-column footer with links
- **Leveling/Diagnostik** — Jenjang-specific question sets: TK (10 observasi/literasi/numerasi), SD (10), SMP (10), SMA (10), SMK (10 business/vocation focused); answer explanations with color feedback; animated progress dots; detailed results with level badges; answer recap grid; 3-action buttons at end
- **Dashboard** — 4-stat summary row, 4-subject cards, 3-tab interface (Skill Graph/Spaced Review/Activity Feed), weekly bar chart, streak tracker, recommendations engine with priority colors and action buttons, 8-icon quick actions grid, overall mastery distribution chart
- **Chat Page** — New jenjang cards with subject/grade preview, 6-tip feature grid, topic preview tags, session info bar with live step indicator and message count, tryout progress bar, 3 tryout size options (10/20/30), done state with next actions, richer re-explanation per subject
- **BimTest Page** — 3-tab interface (Program Structure/Readiness Meter/Daily Mission); readiness meter per mapel with progress bars and gap indicators; daily mission preview with urgency colors; step-by-step configuration with Dipilih badges; program fase timeline

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **UI:** React 19 + Tailwind CSS v4
- **Language:** TypeScript
- **Package Manager:** npm (node_modules installed)
- **State:** In-memory store (src/lib/store.ts)
- **AI Architecture:** Custom multi-agent system

## Project Structure
```
src/
  app/          - Next.js App Router pages and API routes
  agents/       - AI agent logic (orchestrator, subject agents, grader, etc.)
  components/   - Reusable UI components
  data/         - Static curriculum and competency data
  lib/          - Utilities (store, analytics, recommendation engines)
  types/        - TypeScript type definitions
```

## Running the App
- **Dev server:** `npm run dev -- --port 5000 --hostname 0.0.0.0`
- **Build:** `npm run build`
- **Production:** `npm run start -- --port 5000 --hostname 0.0.0.0`
- **Port:** 5000

## Key Features
- Diagnostic leveling assessment
- Interactive Socratic AI chatbot
- Multi-subject specialist agents (Math, Physics, Chemistry, Biology, etc.)
- Mastery tracking with spaced repetition
- Support for TK, SD, SMP, SMA, SMK education levels

## Notes
- No external database — uses in-memory store designed for future DB migration
- No external API keys required for base functionality
