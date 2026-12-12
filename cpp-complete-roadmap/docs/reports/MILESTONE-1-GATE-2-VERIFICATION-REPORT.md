# Milestone 1 — Gate 2.5 Verification Report: Database & Import Integrity

**Date:** 2026-12-12  
**Branch:** `feature/interactive-learning-platform`  
**Base Commit:** `9cc92b9` (Gate 2)  
**Authoritative Curriculum:** `v1.1.0` (`main` `27e35dd`, `v1.0.0-baseline` `c33a075`)

---

## 1. Database Environment Audit
- **Checked tools & services:** `docker`, `psql`, `pg_isready`, `*postgres*` services, `*docker*` services.
- **Status:** **NOT AVAILABLE** on this Windows host (`docker: NOT FOUND`, `psql: NOT FOUND`, `pg_isready: NOT FOUND`). No SQLite or external hosted database substitute was used.
- **Setup instructions when ready to run live PostgreSQL 16 verification:**
  1. Install Docker Desktop (Windows) or PostgreSQL 16 locally.
  2. Start PostgreSQL: `pnpm db:up` (uses `docker-compose.yml` `postgres:16-alpine` with healthcheck).
  3. Run migrations & check status:
     ```bash
     pnpm db:migrate
     pnpm db:status
     ```
  4. Run seed twice to verify idempotency and post-seed counts:
     ```bash
     pnpm db:seed
     pnpm db:seed
     ```

---

## 2. Independent Source-to-JSON Reconciliation
Added `scripts/import-curriculum/src/reconciliation.test.ts` (3 tests) which reads `packages/curriculum/data/v1.1.0.json` directly from disk and independently scans raw Markdown files (`phases/*.md`, `specializations/*.md`, `CPP-Resources.md`) without calling `runCurriculumImport`:
- **28 Phases:** All `phase-00`..`phase-27` IDs, titles, hours (`phase-27` preserved with `estimatedHours: 0`, `estimatedHoursLabel: "90–120 per track"`), `depends_on` edges, and `provenance.sourceFile` paths match raw Markdown 1:1.
- **139 Topics & 327 Subtopics:** Every `pXX-tYY` and `pXX-tYY-sZZ` ID, title, hour value, and `sourceFile` matches raw Markdown 1:1.
- **12 Specializations, 39 Projects/Capstones, 49 External Resources:** Every `spec-01`..`spec-12` ID/title/hours, all 39 project provenance files, and all 49 external resource URLs in `CPP-Resources.md` match raw Markdown 1:1.
- **No silently omitted records:** Exact count parity confirmed (`28 / 12 / 139 / 327 / 1,144.0h / 39 / 49`).

---

## 3. Prisma Schema & Migration Review
Inspected `prisma/schema.prisma` and `prisma/migrations/0001_init_curriculum/migration.sql`:
- **All 13 models present:** `CurriculumVersion`, `LearningStage`, `Phase`, `Topic`, `Subtopic`, `PhaseDependency`, `TopicDependency`, `Specialization`, `SpecializationTopic`, `Resource`, `Exercise`, `Project`, `ProjectMilestone`.
- **Integrity & versioning constraints:**
  - Unique `(versionId, stableId)` on all versioned curriculum entities; `CurriculumVersion.version` unique.
  - Self-dependency `CHECK` constraints in SQL: `"PhaseDependency_no_self_dep_check"` (`"phaseId" <> "dependsOnPhaseId"`) and `"TopicDependency_no_self_dep_check"` (`"topicId" <> "dependsOnTopicId"`).
  - Non-destructive `ON DELETE RESTRICT` / `ON DELETE SET NULL` foreign keys on curriculum tables (no cascading deletes of prior `CurriculumVersion` rows).
- **Seed idempotency (`scripts/import-curriculum/src/seed.ts`):** Uses a single `prisma.$transaction` with `upsert` keyed by `(versionId, stableId)`, zero `delete`/`deleteMany` calls, and post-seed count verification.

---

## 4. Verification Commands & Results

| Command | Result | Scope / Notes |
|---|---|---|
| `pnpm format:check` | **PASS** | Prettier clean across all files |
| `pnpm lint` | **PASS** | 0 ESLint errors or warnings |
| `pnpm typecheck` | **PASS** | All 5 TypeScript projects passed strict check |
| `pnpm build` | **PASS** | `@cpp-roadmap/curriculum`, `shared`, `api`, `web`, `import-curriculum` |
| `pnpm test` | **PASS** | 5 test files, 13 tests passed (`reconciliation.test.ts`: 3, `importer.test.ts`: 5, `app.test.ts`: 2, `health.test.ts`: 2, `App.test.tsx`: 1) |
| `pnpm db:validate` | **PASS** | `prisma/schema.prisma` valid |
| `pnpm db:generate` | **PASS** | Prisma Client v6.19.3 generated |
| `pnpm curriculum:import` | **PASS** | `sha256=0fe665d62668eec69af9ba67e808c2dc7bef96f9155141b2b5bd16f8032752ac` |
| `pnpm curriculum:import -- --check` | **PASS** | Byte-identical parity with source Markdown |
| `pnpm curriculum:validate` | **PASS** | Python validator passed (`28/12/139/327/1144.0h`, 0 errors) |
| Live `db:migrate`, `db:status`, `db:seed` | **NOT RUN (BLOCKED)** | Docker / PostgreSQL 16 not installed on host |

---

## 5. Remaining Risks & Gate 3 Recommendation
- **Remaining Risk:** Live PostgreSQL 16 migration execution, `CHECK` constraint enforcement in Postgres, and double-seed idempotency against a real PostgreSQL instance are pending until Docker Desktop or PostgreSQL 16 is installed.
- **Recommendation:** All JSON, schema, reconciliation, determinism, and static checks are **100% verified**. Gate 3 (Public Curriculum API) can proceed using `packages/curriculum/data/v1.1.0.json` + Prisma repository abstraction, with live PostgreSQL integration verification run as soon as PostgreSQL 16 is available.

