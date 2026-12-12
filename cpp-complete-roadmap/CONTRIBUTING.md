# Contributing to the Complete C++ Learning Roadmap

Thank you for helping improve this C++ curriculum! Because this repository is designed to be both a human-readable learning guide and a structured dataset for future interactive roadmap tooling, please follow the standards below.

---

## Ground Rules

1. **Preserve Source-of-Truth Integrity:** Any curriculum updates must remain synchronized across `CPP-Complete-Roadmap.md`, `CPP-Quick-Roadmap.md`, `CPP-Resources.md`, and the modular files in `phases/` and `specializations/`.
2. **Modern, Standards-Compliant C++:** Prefer modern C++ idioms (RAII, smart pointers for ownership, `std::string_view`, `std::span`, `std::expected`, `std::jthread`, etc.) and tag C++11/14/17/20/23/26 features accurately. Mark C++26 Working Draft and experimental features clearly.
3. **Verify URLs:** Never add unverified or broken links. Prefer canonical, authoritative documentation (`en.cppreference.com`, `learncpp.com`, `isocpp.org`, official library docs).

---

## Required Metadata, `depends_on` & Stable IDs

- Every phase file (`phases/XX-*.md`) must include valid YAML frontmatter with:
  - `id`, `phase`, `title`, `stage`, `difficulty`, `priority`, `estimated_hours`, `prerequisites`, `depends_on`, `learning_outcomes`.
- **`depends_on` Specification:**
  - `depends_on` is a YAML list of phase IDs (`"phase-XX"`, e.g., `["phase-06", "phase-11", "phase-13"]`) representing strict direct prerequisites for the phase.
  - Phase 0 uses an empty list: `depends_on: []`.
  - Every ID in `depends_on` must reference a valid phase (`phase-00` through `phase-27`).
- **DAG & Parallelization Rules:**
  - The combined `depends_on` graph across all 28 phases **must remain a Directed Acyclic Graph (DAG)** with **zero cycles**.
  - A phase must **never** list another phase in `Parallelizable With` if either phase directly depends on the other in `depends_on`.
- **Example Phase Frontmatter:**
  ```yaml
  ---
  id: phase-14
  phase: 14
  title: "Advanced Memory Management and Resource Management"
  stage: "4. Advanced C++"
  difficulty: "Advanced"
  priority: "🟣 Advanced"
  estimated_hours: "40"
  prerequisites: "Phase 6, Phase 11, Phase 13 (13.1–13.2 template basics required for 14.3–14.4)"
  depends_on: ["phase-06", "phase-11", "phase-13"]
  learning_outcomes:
    - "Control object alignment, padding, and manual object lifetime safely."
  ---
  ```
- **Stable Topic & Subtopic IDs:**
  - Every major topic must have a unique, stable ID (`pXX-tYY`, e.g., `p06-t02`) and every subtopic row must have a unique ID (`pXX-tYY-sZZ`, e.g., `p06-t02-s01`).
  - Never reuse or reassign existing IDs; if a topic is deprecated, mark it deprecated rather than renumbering existing IDs.
- **When Adding or Moving Topics:**
  1. Check whether the new/moved topic introduces a prerequisite on an earlier or later phase.
  2. Update `prerequisites`, `depends_on`, and `Parallelizable With` in both `CPP-Complete-Roadmap.md` and the affected `phases/XX-*.md` frontmatter.
  3. Update the Mermaid dependency graph in `assets/roadmap-overview.mmd`, `README.md`, and `CPP-Complete-Roadmap.md` so visual edges stay synchronized with `depends_on`.

---

## Mathematical Consistency

- Sum of subtopic hours in every table **must equal** the Topic Total.
- Sum of topic totals in every phase **must equal** the Phase Total.
- Sum of Phases 0–26 **must match** the Stage totals and Grand Total in `README.md`, `CPP-Complete-Roadmap.md`, and `CPP-Quick-Roadmap.md`.

---

## Licensing & Ownership for Contributions

This project is dual-licensed (see [`LICENSE-CC-BY-4.0`](./LICENSE-CC-BY-4.0) and [`LICENSE-MIT`](./LICENSE-MIT)):

1. **Documentation & Curriculum Contributions** (Markdown guides, tables, exercises, diagrams) are accepted under **CC BY 4.0**.
2. **Code & Tooling Contributions** (Python scripts, CI workflows, original C++ code snippets) are accepted under the **MIT License**.
3. **Originality & Third-Party Material:**
   - Only submit original content you authored, or clearly identify any third-party material, its original author, URL, and compatible license in your pull request.
   - Never copy copyrighted prose, diagrams, or code from external tutorials, books, or repositories into this project.

---

## Validation Before Submitting a PR

Run the automated validation and snippet test scripts from the repository root:

```bash
python scripts/validate_roadmap.py
python scripts/test_snippets.py
```

All checks (missing files, broken internal links, duplicate IDs, DAG cycles, contradictory parallelization, missing hour estimates, phase/stage totals, and snippet compilation) must pass with zero errors.
