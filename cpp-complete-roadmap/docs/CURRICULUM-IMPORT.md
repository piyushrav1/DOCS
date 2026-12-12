# Curriculum Data Import & Synchronization Specification

**Authoritative Source:** `cpp-complete-roadmap/` Markdown + YAML (`v1.1.0`)  
**Generated Runtime Artifact:** `packages/curriculum/data/v1.1.0.json` + PostgreSQL seed

---

## 1. Source File Inventory & Parsing Rules

| Source File(s) | Extracted Entities | Parsing Strategy |
|---|---|---|
| `phases/00-foundations.md` .. `phases/27-specialization-tracks.md` | `Phase`, `LearningStage`, `Topic`, `Subtopic`, `TopicDependency`, `Project`, `Exercise`, `CompletionCriterion` | Parse YAML frontmatter (`id`, `phase`, `title`, `stage`, `difficulty`, `priority`, `estimated_hours`, `prerequisites`, `depends_on`, `learning_outcomes`). |
| Topic Headings (`#### X.Y Title — N Hours <Priority> <!-- id: pXX-tYY -->`) | `Topic` | Extract `stableId` (`pXX-tYY`), `title`, `estimatedHours`, `priority`. |
| Subtopic Tables (`\| \`pXX-tYY-sZZ\` \| Title \| Type \| Hours \|`) | `Subtopic` | Extract `stableId` (`pXX-tYY-sZZ`), `title`, `workType`, `estimatedHours`. |
| Phase Project / Mini-Project Sections | `Project`, `ProjectMilestone` | Extract project title, hours, prerequisites, features/milestones. |
| `specializations/*.md` (12 files) | `Specialization`, `SpecializationTopic`, `Project` (Capstone) | Parse YAML frontmatter (`id: spec-XX`, `track`, `title`, `estimated_hours`, `prerequisites`) + Topics + Capstone hours. |
| `CPP-Resources.md` | `Resource` | Parse resource tables (Name, URL, Teaches, Stage, Free/Paid) preserving exact URLs and attributions. |

---

## 2. Invariant & Validation Checks During Import

The importer (`scripts/import-curriculum`) MUST abort with non-zero exit if any invariant fails:
1. **Counts:** `28` phases, `12` specializations, `139` topics, `327` subtopics, `39` projects/capstones.
2. **Hours:** Sum of subtopic hours == topic hours; sum of topic hours == phase hours; sum of Phases 0–26 == `1,144.0h`.
3. **IDs:** All `stableId` values match `^phase-\d{2}$`, `^p\d{2}-t\d{2}$`, `^p\d{2}-t\d{2}-s\d{2}$`, or `^spec-\d{2}$`, with zero duplicates.
4. **DAG:** `depends_on` references resolve to existing phase IDs and form a strict Directed Acyclic Graph (0 cycles).
5. **No Silent Drift:** CI runs `validate_roadmap.py` AND compares `packages/curriculum/data/v1.1.0.json` checksum against a fresh import run.

---

## 3. Curriculum Versioning & Progress Preservation

- User progress tables reference `topicStableId` / `subtopicStableId` / `projectStableId` rather than surrogate database UUIDs.
- Upgrading from `1.1.0` to `1.2.0` inserts a new `CurriculumVersion` row without deleting `1.1.0` or user progress rows.
- Renamed topics retain their `stableId` (`pXX-tYY`); any future deprecated/merged IDs will use an explicit `CurriculumIdMapping` table (`oldStableId -> newStableId`) rather than silent deletion.
