# C++ Complete Roadmap — Interactive Learning Platform Specification

This document preserves the permanent product, architecture, curriculum-preservation, security, testing, and milestone specification for transforming **C++ Complete Roadmap v1.1.0** into an interactive learning platform.

> **Execution Rule:** Build incrementally milestone-by-milestone (`Milestone 0` → `Milestone 5`), verifying and reviewing each milestone before proceeding to the next.

## Core Invariants (Must Never Drift)
- **Authoritative Source:** `cpp-complete-roadmap/` (`v1.1.0`, tag `902b1033eedc097835211dfbc8e2191f1af2e7ae` on `main` `27e35ddfcd889ce29b612547009aa694e3b113a3`)
- **Baseline Preserved:** `v1.0.0-baseline` (`c33a075d3dffbc2dc9b5524905d537303e24dcf5`)
- **Curriculum Counts:** `28` phases (`0–27`), `12` specialization tracks, `139` topics, `327` subtopics, `1,144` core learning hours, `39` projects and capstones.
- **Dual License:** CC BY 4.0 for original educational documentation (`LICENSE-CC-BY-4.0`), MIT for original code (`LICENSE-MIT`), third-party resources under their own licenses.
- **Branching Policy:** Develop on `feature/interactive-learning-platform`. Never push, merge into `main`, tag, or change repository visibility without explicit authorization.

## Milestones Summary
1. **Milestone 0:** Repository & curriculum audit (`ARCHITECTURE.md`, `CURRICULUM-IMPORT.md`, `IMPLEMENTATION-PLAN.md`, `TECHNICAL-DECISIONS.md`).
2. **Milestone 1:** Monorepo foundation, PostgreSQL + Prisma schema, curriculum importer, public landing page, React Flow + ELK.js interactive roadmap, expandable curriculum browser, search/filters, topic detail pages, and 12 specialization pages.
3. **Milestone 2:** Better Auth authentication, guest progress + conflict-aware migration, dashboard, topic/subtopic progress, bookmarks, and notes.
4. **Milestone 3:** Topic workspace, exercises, Monaco C++ playground (non-execution by default unless secured sandbox configured), and 39-project/capstone milestone tracking.
5. **Milestone 4:** Prerequisite-aware study planner, configurable revision scheduler, and real-event learning analytics.
6. **Milestone 5:** JSON export/import (with schema validation & conflict preview), CSV export, PDF learning plan export, WCAG 2.2 AA accessibility, Playwright E2E suite, and deployment docs.
