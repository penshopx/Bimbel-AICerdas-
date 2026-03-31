# System Patterns: CerdasAI Multi-Agent Architecture

## Architecture Overview

```
src/
├── app/                         # Next.js App Router
│   ├── layout.tsx               # Root layout + metadata
│   ├── page.tsx                 # Home/landing page
│   ├── globals.css              # Global styles
│   ├── tutor/page.tsx           # Main tutoring interface
│   ├── dashboard/page.tsx       # Progress dashboard
│   └── api/
│       └── agent/route.ts       # Multi-agent API endpoint
├── agents/                      # Agent system
│   ├── index.ts                 # Agent exports
│   ├── orchestrator.ts          # ORION-EDU (Orchestrator)
│   ├── subject-agents.ts        # MATH/PHYS/CHEM/BIO agents
│   ├── tutor-agents.ts          # SD/SMP/SMA tutor agents
│   ├── itemsmith.ts             # Question generator
│   ├── grader.ts                # Evaluation agent
│   └── quality-gates.ts         # Fact-checker & safeguard
├── components/                  # UI components
│   ├── ChatInterface.tsx        # Chat UI with mode selector
│   ├── SubjectSelector.tsx      # Grade + subject picker
│   ├── MasteryDashboard.tsx     # Progress visualization
│   ├── AgentPipeline.tsx        # Pipeline execution viewer
│   └── QuestionCard.tsx         # Question display + answer
├── data/
│   └── competencies.ts          # Competency graph database
└── types/
    └── index.ts                 # TypeScript type definitions
```

## Key Design Patterns

### 1. Multi-Agent Pipeline Pattern
Each learning request flows through a pipeline of specialized agents:
```
Request → ORION-EDU → CURRICULUM-GRAPH → Subject-Agent → Tutor-Agent → ITEMSMITH → Quality Gates → Response
```

### 2. Competency Graph Pattern
Knowledge is modeled as a graph of competencies with prerequisites:
- Each competency has an ID (e.g., MATH.SMP8.ALG.LINEQ2.01)
- Prerequisites form a directed acyclic graph (DAG)
- Mastery scores (0-100) track student progress per competency

### 3. Agent Contract Pattern
Each agent follows a consistent input/output contract:
- Input: structured data (StudentProfile, LearningRequest, etc.)
- Output: structured data (ConceptKernel, PracticeSet, EvaluationReport, etc.)

### 4. Quality Gate Pattern
Content passes through verification gates before reaching students:
- FACT-CHECKER: Academic accuracy
- SAFEGUARD-KIDS: Content safety
- HONOR-CODE: Academic integrity (for homework mode)

## Data Flow

1. User sends message via ChatInterface
2. Frontend calls /api/agent with action: "session"
3. API route orchestrates agents sequentially
4. Each agent returns structured output
5. Results accumulated and returned to frontend
6. UI renders explanation, practice questions, and pipeline visualization

## State Management

- Client state: useState for messages, plan, practice set, answers
- Server state: API routes handle agent orchestration
- Mastery data: In-memory for MVP, ready for database integration
