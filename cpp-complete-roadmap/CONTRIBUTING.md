# Contributing to the Complete C++ Learning Roadmap

Thank you for helping improve this C++ curriculum! Because this repository is designed to be both a human-readable learning guide and a structured dataset for future interactive roadmap tooling, please follow the standards below.

---

## Ground Rules

1. **Preserve Source-of-Truth Integrity:** Any curriculum updates must remain synchronized across `CPP-Complete-Roadmap.md`, `CPP-Quick-Roadmap.md`, `CPP-Resources.md`, and the modular files in `phases/` and `specializations/`.
2. **Modern, Standards-Compliant C++:** Prefer modern C++ idioms (RAII, smart pointers for ownership, `std::string_view`, `std::span`, `std::expected`, `std::jthread`, etc.) and tag C++11/14/17/20/23/26 features accurately. Mark evolving C++26 proposals clearly.
3. **Verify URLs:** Never add unverified or broken links. Prefer authoritative documentation (`cppreference.com`, `learncpp.com`, `isocpp.org`, official library docs).

---

## Required Metadata & IDs

- Every phase file (`phases/XX-*.md`) must include valid YAML frontmatter with:
  - `id`, `phase`, `title`, `stage`, `difficulty`, `priority`, `estimated_hours`, `prerequisites`, `learning_outcomes`.
- Every major topic must have a unique, stable ID (`pXX-tYY`, e.g., `p06-t02`) and every subtopic row must have a unique ID (`pXX-tYY-sZZ`, e.g., `p06-t02-s01`).
- Never reuse or reassign existing IDs; if a topic is deprecated, mark it deprecated rather than renumbering existing IDs.

---

## Mathematical Consistency

- Sum of subtopic hours in every table **must equal** the Topic Total.
- Sum of topic totals in every phase **must equal** the Phase Total.
- Sum of Phases 0–26 **must match** the Stage totals and Grand Total in `README.md`, `CPP-Complete-Roadmap.md`, and `CPP-Quick-Roadmap.md`.

---

## Validation Before Submitting a PR

Run the automated validation script from the repository root:

```bash
python scripts/validate_roadmap.py
```

All checks (missing files, broken internal links, duplicate IDs, missing hour estimates, phase/stage totals, and prerequisites) must pass with zero errors.

