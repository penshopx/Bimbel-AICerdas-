# CerdasAI

## Overview
CerdasAI is a multi-agent AI-driven educational platform (Bimbingan Belajar) for Indonesian students from TK/PAUD through SMK. Built with Next.js 16, React 19, Tailwind CSS v4, TypeScript. Designed student-first: homepage is a simple portal with jenjang selector → activity picker.

## Recent Major Improvements (Session 6)
- **Homepage complete redesign**: From 1204-line complex page → ~200-line student-first portal. Clean minimal header (CerdasAI logo + "Untuk Guru" + theme toggle). 5 big colorful jenjang cards (TK/SD/SMP/SMA/SMK). After selecting jenjang: 3 activity buttons appear (Tanya AI / Latihan Soal / Tes Kemampuan). Tips for parents/teachers shown for TK/SD. All stats, SOP, agent descriptions, and complex sections removed from front page.
- **Chat page simplified**: Removed Tutor/Review/Dashboard nav links. Jenjang selection screen now shows just robot icon + friendly title + 5 big cards. Removed feature grid and topic preview clutter.
- **OpenAI AI Integration activated**: `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL` configured via Replit blueprint. Real gpt-4o-mini calls working in `/api/chat`.
- **next.config.ts**: Added `allowedDevOrigins` for `*.replit.dev` to fix cross-origin dev warning.

## Recent Major Improvements (Session 5)
- **Homepage — Section "SOP & Template Operasional Bimbel"** (dari File 1: Template End-to-End Leveling TK–SMK):
  - SOP 9 Langkah dalam grid 3-kolom: Parameter Jenjang → Peta Kurikulum → Asesmen+Rubrik → Leveling → Modul Ajar → Monitoring → Rapor → PDCA → Siklus Berikutnya
  - Paket Dokumen Minimum 8 dokumen dengan scope dan deskripsi per dokumen (nomor kode + scope badge)
  - Struktur Folder 9-folder standar ditampilkan sebagai tampilan file explorer (font mono)
  - Instrumen Diagnostik per Jenjang (5 jenjang): kolom LIT/NUM/EXT/decision rule per jenjang dengan warna yang berbeda (biru/amber/hijau/ungu)
- **Homepage — Section "Bimbel Studi ke Luar Negeri"** (dari File 3: Kerangka informasi bimbel ke luar negeri):
  - Alur Besar 7 Tahap: Tentukan negara+intake → Dokumen akademik → Apply kampus → Dokumen imigrasi kampus → Visa → Persiapan keberangkatan → Tiba & izin tinggal
  - Checklist 6 Kategori: A (Identitas) / B (Akademik) / C (Bahasa) / D (Penerimaan+Imigrasi) / E (Keuangan-sangat krusial) / F (Visa+Aplikasi) — setiap kategori 3–4 butir spesifik
  - Apostille vs Legalisasi: card hijau (apostille lebih sederhana) + card amber (legalisasi berantai)
  - 6 Layanan Bimbel LN: Pemetaan Jurusan, Review Dokumen, Guidance Submit, Guidance Visa, Legalisasi+Apostille, Pre-Departure Briefing
  - Footer section: teks penjelasan tentang checklist yang lebih presisi + CTA "Konsultasi via Chatbot"
  - Data source: File 1 (Template End-to-End Leveling) + File 3 (kerangka bimbel studi luar negeri) dari lampiran user

## Recent Major Improvements (Session 4)
- **Homepage — Section Baru "Modul Program Lengkap per Jenjang"**: Ditambahkan section besar berisi kerangka bimbel terstruktur dari 5 file modul yang dilampirkan user, mencakup semua jenjang (TK/PAUD, SD, SMP, SMA, SMK) dengan tampilan 3-kolom per jenjang:
  - **Header card**: nama jenjang + usia + semua paket program sebagai badge tag
  - **Kolom 1 — Domain/Pilar Belajar**: 4–5 domain per jenjang dengan deskripsi detail (TK: 5 domain perkembangan; SD: 4 pilar literasi/numerasi/IPA/English; SMP: 4 mapel inti; SMA: 4 mapel peminatan; SMK: 4 area)
  - **Kolom 2 — Sistem Leveling + Format Pertemuan**: struktur level (L1/L2/L3 · N1/N2/N3 per jenjang), decision rule, durasi, frekuensi, program intervensi
  - **Kolom 3 — Kerangka Kurikulum + Evaluasi**: peta materi per kelas/periode (misal SD: Kelas 1–2 Fondasi, 3–4 Penguatan, 5–6 Kesiapan Evaluasi) + standar latihan, rubrik, siklus review
  - **Checklist Implementasi Cepat 7 Hari**: 6 langkah operasional dengan struktur folder standar dan CTA diagnostik
  - Data source: 5 file modul bimbel dilampirkan user (TK, SD, SMP, SMA, SMK end-to-end implementation frameworks)

## Recent Major Improvements (Session 3)
- **Chatbot Engine** — Expanded from 912 → 1500+ lines: 20+ new topic handlers in `getStepsForTopic` (Kinematika GLB/GLBB, Momentum/Impuls, Energi Mekanik, Gelombang, Trigonometri, Logaritma, Turunan, Integral, Barisan Aritmatika/Geometri, Fungsi/Invers, Statistika, Peluang, Stoikiometri, Termokimia, Redoks, Larutan/Kesetimbangan, Fotosintesis, Respirasi Sel, DNA/RNA, Sistem Pencernaan, Sistem Sirkulasi); 16 new rich key-explanation entries with key formula, steps, common mistakes, and practice problem; real PG questions for 20+ topics via `REAL_PG_QUESTIONS` lookup table (replaces generic placeholders)
- **Dashboard** — Added 4th tab "Learning Path" showing prerequisite chain visualization per mapel (Matematika/Fisika/Kimia/Biologi) with done/active/locked status indicators, progress bars, recommended next topic, and error pattern analysis (top 3 errors per subject with frequency count and solutions); updated Activity tab with session duration, question counts (benar/total), and score delta indicators (▲/▼ pts); expanded ACTIVITY_FEED to 7 sessions; new LEARNING_PATH and ERROR_PATTERNS data constants
- **Leveling Results** — 3 new rich sections added: (1) Per-level breakdown bars showing performance at difficulty levels 1/2/3; (2) Competency Zone Analysis with "Zona Kuat/Berkembang/Perlu Intervensi" per area with specific strength/weakness indicators; (3) Recommended First Topics (3 per jenjang) with subject and rationale for next steps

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
