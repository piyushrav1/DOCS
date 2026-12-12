# Architecture — C++ Complete Roadmap Interactive Learning Platform

**Status:** Milestone 0 (Audit & Architecture Design)  
**Target Branch:** `feature/interactive-learning-platform` (branched from `main` at `27e35dd` / `v1.1.0`)  
**Authoritative Curriculum Source:** `cpp-complete-roadmap/` (`v1.1.0`)

---

## 1. Repository & Baseline Audit

### 1.1 Git Topology
- **Canonical GitHub Remote:** `https://github.com/piyushrav1/DOCS.git` (`PRIVATE`)
- **Clean Staging Clone:** `$env:TEMP\docs-migration-staging` (remote `github` → `piyushrav1/DOCS.git`)
  - `main`: `27e35ddfcd889ce29b612547009aa694e3b113a3` (`v1.1.0` annotated tag `902b1033eedc097835211dfbc8e2191f1af2e7ae`)
  - `verify/v1.1.0-ci`: `cecd6d9fea4b6982071ccf8404fdd45f76c8c77c`
  - `v1.0.0-baseline`: lightweight tag at `c33a075d3dffbc2dc9b5524905d537303e24dcf5`
- **Local Workspace (`z:\TestMeMan\DOCS\`):** Contains legacy v1.0 draft files at root and `z:\TestMeMan\DOCS\cpp-complete-roadmap\` (`master` at `c33a075` with uncommitted v1.1.0 edits). All platform development MUST occur on `feature/interactive-learning-platform` off `main` (`27e35dd`), never modifying `v1.0.0-baseline`, `v1.1.0`, or `main` without explicit authorization.

### 1.2 Curriculum Invariants (`v1.1.0`)
Verified by `cpp-complete-roadmap/scripts/validate_roadmap.py`:
- **Phases:** 28 (`phase-00` through `phase-27`)
- **Specializations:** 12 (`spec-01` through `spec-12`)
- **Topics:** 139 (`pXX-tYY`)
- **Subtopics:** 327 (`pXX-tYY-sZZ`)
- **Core Learning Hours:** `1,144.0h` (Phases 0–26; specializations excluded from core denominator)
- **Projects & Capstones:** 39
- **Validation State:** 0 missing topics, 0 broken internal links, 0 duplicate IDs, 0 dependency cycles, 0 math errors.

### 1.3 Licensing & Attribution Boundaries
- **Original Educational Documentation:** CC BY 4.0 (`LICENSE-CC-BY-4.0`, Copyright © 2026 Piyush Ravi)
- **Original Software & Scripts:** MIT (`LICENSE-MIT`, Copyright © 2026 Piyush Ravi)
- **Third-Party Resources:** External URLs (54 verified in `CPP-Resources.md`) remain under their respective owners' licenses and must retain attribution.

---

## 2. Proposed Monorepo Architecture

All interactive platform code lives inside `cpp-complete-roadmap/` alongside the preserved Markdown curriculum:

```text
cpp-complete-roadmap/
├── phases/                     # Authoritative Markdown (00..27) — READ-ONLY to app runtime
├── specializations/            # Authoritative Markdown (12 tracks) — READ-ONLY to app runtime
├── assets/roadmap-overview.mmd # Authoritative Mermaid progression graph
├── scripts/
│   ├── validate_roadmap.py     # Existing curriculum validator (preserved)
│   ├── test_snippets.py        # Existing multi-compiler CI tester (preserved)
│   └── import-curriculum/      # NEW: Markdown+YAML -> JSON & PostgreSQL importer
├── apps/
│   ├── web/                    # React 19 + TypeScript (strict) + Vite + Tailwind + shadcn/ui
│   └── api/                    # Node.js + Express + TypeScript + Zod + Prisma + Auth
├── packages/
│   ├── curriculum/             # Versioned generated curriculum JSON + DAG helper types
│   ├── shared/                 # Shared DTOs, Zod schemas, progress & planner math
│   └── validation/             # Curriculum invariant & import schema validators
├── prisma/
│   ├── schema.prisma           # PostgreSQL schema (Curriculum + User entities)
│   └── migrations/
├── docs/                       # Platform architecture, import, decisions, & milestone plans
├── docker-compose.yml          # PostgreSQL 16 (+ optional Judge0 sandbox profile)
└── package.json                # pnpm/npm workspaces root
```

---

## 3. System Context & Runtime Data Flow

1. **Build/Seed Time:** `scripts/import-curriculum` parses `phases/*.md`, `specializations/*.md`, `CPP-Resources.md`, and `CPP-Complete-Roadmap.md`, validates all invariants (28/12/139/327/1144.0h/39, acyclic DAG), emits `packages/curriculum/data/v1.1.0.json`, and seeds PostgreSQL via Prisma `upsert` keyed by `curriculumVersion + stableId`.
2. **Public Browsing:** Visitors hit `/api/v1/curriculum/*` (cached, read-only) or fallback static curriculum JSON for instant SSR/SPA rendering without authentication.
3. **Guest Mode:** Unauthenticated learners store progress, notes, bookmarks, and study plans in `localStorage` (`cpp_roadmap_guest_v1`) via Zustand, with conflict-aware migration upon sign-in/registration.
4. **Authenticated Mode:** Session cookies (`HttpOnly`, `SameSite=Lax`, `Secure` in prod) authenticate requests to `/api/v1/progress`, `/api/v1/plans`, `/api/v1/revisions`, `/api/v1/analytics`, and `/api/v1/export/*`.

---

## 4. Database Entity Design (PostgreSQL + Prisma)

### 4.1 Curriculum Entities (Versioned, Immutable per Release)
| Entity | Key Columns & Constraints | Purpose |
|---|---|---|
| `CurriculumVersion` | `id`, `version` (unique, e.g. `"1.1.0"`), `isActive`, `checksum`, `importedAt` | Enables non-destructive future curriculum upgrades |
| `LearningStage` | `id`, `versionId`, `stageNumber`, `title`, `totalHours` | 7 stages (`1. Foundation` .. `7. Specialization`) |
| `Phase` | `id`, `versionId`, `stableId` (`phase-00`..`phase-27`), `phaseNumber`, `stageId`, `title`, `difficulty`, `priority`, `estimatedHours`, `learningOutcomes[]` | Unique `(versionId, stableId)` |
| `Topic` | `id`, `versionId`, `phaseId`, `stableId` (`p00-t01`..), `title`, `difficulty`, `priority`, `estimatedHours`, `description`, `completionCriteria[]`, `orderIndex` | Unique `(versionId, stableId)` |
| `Subtopic` | `id`, `versionId`, `topicId`, `stableId` (`p00-t01-s01`..), `title`, `workType` (`Theory`/`Practice`/`Exercises`/`Revision`/`Project`), `estimatedHours`, `orderIndex` | Unique `(versionId, stableId)` |
| `TopicDependency` | `id`, `versionId`, `phaseId` or `topicId`, `dependsOnPhaseId` or `dependsOnTopicId` | Prevents self-dependency (`CHECK`) and duplicates (`UNIQUE`) |
| `Specialization` | `id`, `versionId`, `stableId` (`spec-01`..`spec-12`), `trackNumber`, `title`, `estimatedHours`, `prerequisitesText` | Unique `(versionId, stableId)` |
| `SpecializationTopic` | `id`, `specializationId`, `topicId` (nullable if track-specific), `title`, `estimatedHours`, `orderIndex` | Prevents double-counting shared core topics |
| `Resource` | `id`, `versionId`, `title`, `url`, `category`, `stageLabel`, `isFree`, `attribution` | Linked via join tables to phases/topics/specs |
| `Exercise` | `id`, `versionId`, `topicId`, `kind` (`CONCEPT`/`MCQ`/`CODE_READ`/`CODING`/`DEBUG`), `prompt`, `isAuthoritative` | Distinguishes source-authored vs supplemental |
| `Project` | `id`, `versionId`, `phaseId` (nullable), `specializationId` (nullable), `stableId`, `title`, `difficulty`, `estimatedHours`, `description` | Covers all 39 projects & capstones |
| `ProjectMilestone` | `id`, `projectId`, `title`, `orderIndex` | Ordered project checklist items |

### 4.2 User Entities (Keyed by `userId` + `stableId` for Version Portability)
- `User`, `Session`, `Account`, `Verification` (managed by Better Auth)
- `UserTopicProgress` (`userId`, `topicStableId`, `status`: `NOT_STARTED | IN_PROGRESS | COMPLETED | NEEDS_REVISION`, `timeSpentMinutes`, `completionMethod`, `completedAt`)
- `UserSubtopicProgress` (`userId`, `subtopicStableId`, `completed`, `completedAt`)
- `UserBookmark` (`userId`, `targetType`, `targetStableId`)
- `UserNote` (`userId`, `targetType`, `targetStableId`, `contentMarkdown`, `updatedAt`)
- `UserLearningPlan` & `LearningPlanItem` (`hoursPerWeek`, `studyDays[]`, `targetDate`, `specializationIds[]`, scheduled items)
- `UserRevision` (`userId`, `topicStableId`, `scheduledFor`, `completedAt`, `intervalDays`)
- `UserExerciseProgress` (`userId`, `exerciseId`, `status`, `userAnswer`, `completedAt`)
- `UserProjectProgress` (`userId`, `projectStableId`, `status`, `milestoneStatesJson`, `repoUrl`, `notes`)
- `LearningActivity` (`userId`, `activityType`, `targetStableId`, `durationMinutes`, `occurredAt`) — real persisted events driving Analytics
- `UserPreferences` (`userId`, `defaultDailyHours`, `revisionIntervalsJson`, `reducedMotion`)

---

## 5. API Architecture (`/api/v1`)

| Group | Endpoints | Auth |
|---|---|---|
| **Health** | `GET /api/v1/health` | Public |
| **Auth** | `ALL /api/v1/auth/*` (register, login, logout, session, reset-password) | Public / Session |
| **Curriculum** | `GET /api/v1/curriculum`, `/stages`, `/phases`, `/phases/:id`, `/topics`, `/topics/:id`, `/specializations`, `/specializations/:id`, `/projects` | Public |
| **Dependencies** | `GET /api/v1/topics/:id/prerequisites`, `/topics/:id/successors`, `/roadmap/graph` | Public |
| **Progress** | `GET /api/v1/progress`, `PUT /api/v1/progress/topics/:id`, `PUT /api/v1/progress/subtopics/:id`, `POST /api/v1/progress/migrate-guest`, `POST /api/v1/progress/reset` | Authenticated |
| **Workspace** | `GET/PUT/DELETE /api/v1/notes`, `/bookmarks`, `PUT /api/v1/exercises/:id`, `PUT /api/v1/projects/:id` | Authenticated |
| **Planner** | `GET/POST/PUT /api/v1/plans`, `GET/POST/PUT /api/v1/revisions` | Authenticated |
| **Analytics** | `GET /api/v1/analytics/overview`, `/activity`, `/progress` | Authenticated |
| **Export/Import** | `GET /api/v1/export/json`, `/export/csv`, `/export/pdf`, `POST /api/v1/import/json` | Authenticated |

All responses use typed DTOs (never raw Prisma models), Zod request/response validation, Helmet headers, strict CORS, and express-rate-limit.

---

## 6. UI Page & Component Plan

- **Design System:** Dark-first developer UI (`#0B0F17` canvas, `#111827` surface, subtle `1px` borders, restrained cyan/emerald/amber/violet status accents matching priority badges, `Inter` + `JetBrains Mono`).
- **Navigation Shell:** Collapsible left sidebar + top search/command bar (`Ctrl+K`) + mobile bottom/drawer nav + accessible list-view toggle for every graph view.
- **Primary Pages:**
  1. `/` — Landing Page (Hero, verified stats, 7 stages, 12 specializations, license/attribution footer)
  2. `/roadmap` — Interactive React Flow + ELK.js Graph Explorer (Phase-level default view, lazy topic/subtopic expansion, dependency highlighting, search, filters, mini-map, detail drawer) + Accessible Tree View toggle
  3. `/curriculum` — Expandable Stage → Phase → Topic → Subtopic accordion browser
  4. `/topics/:id` — Topic Workspace (concepts, subtopics, resources, exercises, Monaco playground, notes, completion criteria, missing-prereq banner)
  5. `/specializations` & `/specializations/:id` — 12 Track Pages with shared-core awareness
  6. `/projects` — 39 Projects & Capstones tracker with milestone checklists
  7. `/dashboard` — Personalized overview, continue learning, weekly activity, streak, upcoming revisions
  8. `/planner` — Prerequisite-aware Study Planner + Revision Scheduler
  9. `/analytics` — Recharts-powered real-event analytics (empty states for new accounts)
  10. `/settings` — Preferences, JSON/CSV/PDF Export, validated JSON Import with conflict preview, Privacy notice

---

## 7. Testing Strategy

- **Unit (Vitest):** Curriculum parser, DAG cycle/reachability engine, progress aggregation (no double-counting), study-plan generator, export/import schema validators.
- **Integration (Vitest + Supertest + Test PostgreSQL):** Auth isolation, ownership checks (403 on cross-user access), transactional progress updates, guest migration, export/import round-trip.
- **E2E (Playwright):** All 16 user journeys (public browse → register → search → topic workspace → subtopic/topic completion → dashboard → planner → revision → bookmark → specialization → project → export/import).
- **Curriculum Integrity Gate (CI):** Assert exact parity (`28` phases, `12` specs, `139` topics, `327` subtopics, `1,144.0h` core hours, `39` projects) against `validate_roadmap.py`.
