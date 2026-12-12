# Milestone 1 — Gate 3 Report: Public Curriculum API

**Date:** 2026-12-12  
**Branch:** `feature/interactive-learning-platform`  
**Base Commit:** `fff686b` (Gate 2.5)  
**Authoritative Curriculum:** `v1.1.0` (`main` `27e35dd`)

---

## 1. Gate Objective
Implement a read-only, type-safe, rate-limited, Zod-validated public REST API under `/api/v1` serving the audited C++ curriculum, dependency DAG, React Flow/ELK-compatible roadmap graph, search, and OpenAPI 3.0.3 documentation without requiring PostgreSQL at runtime.

---

## 2. Repository Abstraction & Startup Behavior
- **Interface (`apps/api/src/repositories/CurriculumRepository.ts`):** Read-only repository contract decoupling Express routes from storage.
- **Active Implementation (`JsonCurriculumRepository`):**
  - Configured via `CURRICULUM_DATA_SOURCE=json` (default) and `CURRICULUM_VERSION=1.1.0`.
  - Loads `packages/curriculum/data/v1.1.0.json` once at startup, validates with `CurriculumBundleSchema.parse()`, verifies exact version match (never silently falls back), builds `Map` indexes by `stableId`, and precomputes direct & transitive prerequisite/successor DAG maps.
- **Planned `PrismaCurriculumRepository`:** Deferred until PostgreSQL 16 is available; setting `CURRICULUM_DATA_SOURCE=prisma` fails explicitly at startup rather than substituting SQLite or fake data.

---

## 3. Implemented Endpoints (`/api/v1`)
| Endpoint | Purpose |
|---|---|
| `GET /api/v1/health` | Service & curriculum version health check (Gate 1 preserved) |
| `GET /api/v1/curriculum` | Curriculum overview, counts, and 7 stages |
| `GET /api/v1/curriculum/stages` & `/:id` | Stage listing & stage detail (`1`–`7`) |
| `GET /api/v1/curriculum/phases` & `/:id` | Paginated/filtered phases & phase detail (`phase-00`–`phase-27`) |
| `GET /api/v1/curriculum/topics` & `/:id` | Paginated/filtered topics & topic detail (`pXX-tYY`) |
| `GET /api/v1/curriculum/subtopics` & `/:id` | Paginated/filtered subtopics & subtopic detail (`pXX-tYY-sZZ`) |
| `GET /api/v1/curriculum/specializations` & `/:id` | All 12 tracks & track detail (`spec-01`–`spec-12`) |
| `GET /api/v1/curriculum/projects` & `/:id` | All 39 projects & capstones |
| `GET /api/v1/curriculum/resources` | All 49 verified external resources |
| `GET /api/v1/topics/:id/prerequisites` | Direct & transitive prerequisites |
| `GET /api/v1/topics/:id/successors` | Direct & transitive successors |
| `GET /api/v1/roadmap/graph` | Graph nodes/edges (`level=stage\|phase\|topic`, `includeSubtopics`) |
| `GET /api/v1/search` | Case-insensitive ranked search across all curriculum entities |
| `GET /api/v1/openapi.json` & `/docs` | OpenAPI 3.0.3 JSON spec & HTML endpoint reference |

### Example Request & Response
`GET /api/v1/curriculum`:
```json
{
  "data": {
    "curriculumVersion": "1.1.0",
    "dataSource": "json",
    "counts": {
      "phases": 28,
      "specializations": 12,
      "topics": 139,
      "subtopics": 327,
      "coreHours": 1144,
      "projectsAndCapstones": 39,
      "resources": 49
    }
  },
  "meta": { "curriculumVersion": "1.1.0" }
}
```

### Graph Contract & Subgraph Filtering
- **Nodes:** `id`, `type` (`stage | phase | topic | subtopic`), `label`, `parentId`, `estimatedHours`, `estimatedHoursLabel`, `difficulty`, `priority`, `metadata`.
- **Edges:** `id`, `source`, `target`, `relationshipType` (`hierarchy_stage_phase | hierarchy_phase_topic | hierarchy_topic_subtopic | prerequisite_phase`).
- When a subgraph filter (e.g., `?level=topic&phase=phase-06`) excludes endpoints, only edges whose `source` and `target` are both present in the returned node set are emitted (zero orphan edges).

---

## 4. Security & Performance Controls
- Helmet security headers (`x-content-type-options: nosniff`, `x-powered-by` disabled).
- Read-only CORS (`GET`, `OPTIONS`), `express-rate-limit` (240 req/min), Zod query/param validation (`400 INVALID_PARAMETERS`), structured `404` envelopes, production stack-trace suppression, `Cache-Control: public, max-age=300`, and zero internal `sourceFile` paths exposed in DTOs.

---

## 5. Verification Results
| Check | Result | Details |
|---|---|---|
| `pnpm build` | **PASS** | All 5 TS projects + Vite bundle |
| `pnpm typecheck` | **PASS** | Strict TS check across all workspaces |
| `pnpm lint` | **PASS** | 0 ESLint errors/warnings |
| `pnpm format:check` | **PASS** | Prettier clean |
| `pnpm test` | **PASS** | 6 test files, 20 tests passed (`curriculum.test.ts`: 7 integration/graph/security tests) |
| `pnpm db:validate` & `db:generate` | **PASS** | Prisma schema valid, Client v6.19.3 generated |
| `pnpm curriculum:import -- --check` | **PASS** | `sha256=0fe665d62668eec69af9ba67e808c2dc7bef96f9155141b2b5bd16f8032752ac` |
| `pnpm curriculum:validate` | **PASS** | Python validator passed (0 errors) |
| Live HTTP Smoke Check | **PASS** | `/curriculum` (`28/139/1144`), `/roadmap/graph?level=phase` (`35` nodes, `115` edges), `/search?q=pointers` (`18` hits) |
| Live PostgreSQL `PrismaCurriculumRepository` | **NOT RUN (BLOCKED)** | Docker / PostgreSQL 16 not installed on host |

---

## 6. Recommended Next Action
Review Gate 3 and authorize **Gate 4 — Public Frontend and Roadmap Explorer** (`apps/web` Landing Page, React Flow + ELK.js `/roadmap`, `/curriculum`, `/topics/:id`, `/specializations/:id`, and Global Search).

