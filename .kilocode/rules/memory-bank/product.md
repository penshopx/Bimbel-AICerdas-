# Product Context: CerdasAI

## Why This Product Exists

Indonesian students need personalized tutoring that adapts to their learning level, style, and pace. Traditional bimbingan belajar (tutoring centers) are expensive and one-size-fits-all. CerdasAI provides an AI-powered alternative that uses Multi-Agent architecture to deliver personalized STEM education at scale.

## Problems It Solves

1. **Personalization Gap**: Traditional tutoring can't adapt in real-time to each student's level
2. **Accessibility**: Quality STEM tutoring is expensive and geographically limited
3. **Mastery Tracking**: Students don't know which concepts they've truly mastered
4. **Adaptive Learning**: Most apps deliver static content regardless of student ability
5. **Quality Control**: AI-generated content needs verification for academic accuracy

## Key User Experience Goals

- **Chat-First Interface**: Students interact naturally, like talking to a tutor
- **Transparent Pipeline**: Users can see which agents are working on their request
- **Immediate Practice**: Every learning session includes practice questions
- **Progress Visibility**: Clear dashboard showing mastery across competencies
- **Grade-Appropriate**: Different teaching styles for SD (concrete), SMP (transition), SMA (abstract)

## Feature Overview

### 4 Learning Modes
1. **Daily Tutor**: Regular learning sessions with concept + practice
2. **Exam Sprint**: Intensive preparation with diagnostic + drill
3. **Homework Coach**: Step-by-step hints (integrity-preserving)
4. **Remedial**: Targeted fix for specific misconceptions

### Multi-Agent Pipeline
1. ORION-EDU (Orchestrator) - plans the session
2. CURRICULUM-GRAPH - maps prerequisites
3. Subject Agent - generates concept kernel
4. Tutor Agent - adapts explanation to grade level
5. ITEMSMITH - generates practice questions
6. FACT-CHECKER - verifies academic accuracy
7. SAFEGUARD-KIDS - ensures content safety

### Subjects
- Matematika (SD/SMP/SMA) - Full competency graph
- Fisika (SMP/SMA) - Newton's Laws, Kinematics, etc.
- Kimia (SMA) - Mol, Stoichiometry, Acid-Base, Redoks
- Biologi (SMA) - Cell, Genetics, Evolution, Ecology
