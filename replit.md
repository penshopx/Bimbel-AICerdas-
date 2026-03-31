# CerdasAI

## Overview
CerdasAI is a multi-agent AI-driven educational platform (Bimbingan Belajar) for students from Kindergarten (TK) through Vocational High School (SMK). It uses a pedagogical framework with an Orchestrator Agent (ORION-EDU) coordinating specialist subject agents.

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
