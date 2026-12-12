# Implementation Plan — Interactive C++ Learning Platform

**Branch:** `feature/interactive-learning-platform`  
**Execution Model:** Milestone-by-milestone with explicit verification and review gates before advancing.

---

## Milestone 0 — Repository & Curriculum Audit (Current)
- **Deliverables:** `docs/INTERACTIVE-PLATFORM-SPEC.md`, `docs/ARCHITECTURE.md`, `docs/CURRICULUM-IMPORT.md`, `docs/IMPLEMENTATION-PLAN.md`, `docs/TECHNICAL-DECISIONS.md`.
- **Gate:** User review & approval before scaffolding `apps/`, `packages/`, or `prisma/`.

## Milestone 1 — Foundation, Curriculum Importer & Public Explorer
- **Scope:**
  - Initialize workspace (`package.json`, TypeScript strict, ESLint, Prettier, Vitest, Docker Compose PostgreSQL).
  - Build `prisma/schema.prisma` + initial migration + `scripts/import-curriculum` + `packages/curriculum`.
  - Build Express `/api/v1` curriculum & dependency-DAG endpoints + Swagger/OpenAPI spec.
  - Build React + Tailwind + shadcn/ui shell, Landing Page (`/`), Interactive React Flow + ELK.js Roadmap (`/roadmap`) + Accessible Tree (`/curriculum`), Global Search & Filters, Topic Detail Pages (`/topics/:id`), and Specialization Pages (`/specializations/:id`).
- **Acceptance:** `28/12/139/327/1144.0h/39` verified in DB and UI; zero auth required for public browsing; DAG prerequisites highlighted.

## Milestone 2 — Authentication, Guest Mode & Progress Tracking
- **Scope:**
  - Integrate Better Auth (email/password, secure sessions, password recovery, rate limiting).
  - Implement Guest `localStorage` store + conflict-aware Guest-to-Account migration endpoint.
  - Implement Topic/Subtopic progress, Bookmarks, Notes, Dashboard (`/dashboard`), and strict server-side user ownership checks.
- **Acceptance:** Cross-user access returns `403`; progress persists across refresh/devices; core vs specialization hours never double-counted.

## Milestone 3 — Topic Workspace, Practice & Project Tracking
- **Scope:**
  - Full Topic Workspace (resources with attributions, exercises, completion criteria).
  - Monaco Editor C++ playground (non-execution mode by default with clear banner; optional isolated Judge0 adapter behind env flag + rate limits).
  - Project & Capstone tracker for all 39 projects with milestones and user repo URLs.
- **Acceptance:** Exercises & 39 project milestones persist; no arbitrary server-side code execution.

## Milestone 4 — Study Planner, Revision Scheduler & Analytics
- **Scope:**
  - Prerequisite-aware Study Planner (`/planner`) with realistic date validation.
  - Configurable Revision Scheduler + dashboard reminders.
  - Recharts Analytics Dashboard (`/analytics`) driven strictly by persisted `LearningActivity` events.
- **Acceptance:** Plans respect topological DAG order; empty states shown for new users without fake data.

## Milestone 5 — Export/Import, Accessibility, Security & E2E Polish
- **Scope:**
  - Versioned JSON Export + Preview/Conflict-aware JSON Import, CSV Export, PDF Study Plan Export.
  - WCAG 2.2 AA pass (keyboard nav, reduced motion, contrast, list alternative).
  - Playwright E2E suite (all 16 journeys), performance measurements, `.env.example`, `DEPLOYMENT.md`, CI workflow updates.
- **Acceptance:** Typecheck, lint, unit, integration, E2E, curriculum validator, and production builds all pass with zero critical security issues.
