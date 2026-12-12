# Licensing and Attribution Report (Stage B)

**Date:** 2026-12-12  
**Intended Copyright Holder:** `Piyush Ravi`  
**Authorized Dual-Licensing Model:**
- **Documentation & Original Curriculum Content:** Creative Commons Attribution 4.0 International (**CC BY 4.0**) — [`LICENSE-CC-BY-4.0`](./LICENSE-CC-BY-4.0)
- **Original Source Code & Tooling:** **MIT License** — [`LICENSE-MIT`](./LICENSE-MIT)

---

## 1. Ownership & Authorship Verification

- **Original Educational Content:** The curriculum structure, 28 phase guides, 12 specialization summaries, time-estimation tables, project specifications, Mermaid dependency graphs, and audit/QA reports are original works created for this repository and attributable to `Piyush Ravi`.
- **Original Software & Scripts:** `scripts/validate_roadmap.py`, `scripts/test_snippets.py`, `.github/workflows/ci.yml`, and the 12 original pedagogical C++ code examples (`S1`–`S12` in `Concept Spotlights`) are original standalone code written for this repository.
- **Third-Party References & Inspiration (Excluded from Project Licenses):**
  - Curriculum inspiration references: `roadmap.sh/cpp` and `github.com/nilbuild/developer-roadmap` (no content copied; credited as inspiration only).
  - External links, book titles, conference talks, and third-party library names (`cppreference`, `LearnCpp`, `C++ Core Guidelines`, `Boost`, `Qt`, `Eigen`, `OpenCV`, `GoogleTest`, `Catch2`, `LLVM`, etc.) remain the property and under the respective licenses of their original authors and maintainers.

---

## 2. File & Category Licensing Scope Table

| Category / Files | License Applied | Rationale & Notes |
|---|---|---|
| `README.md`, `DOCS/README.md`, `CPP-Complete-Roadmap.md`, `CPP-Quick-Roadmap.md`, `CPP-Resources.md`, `CONTRIBUTING.md`, `CHANGELOG.md` | **CC BY 4.0** *(Mixed-reference note below)* | Original curriculum documentation & guides. External URLs/book titles referenced in `CPP-Resources.md` remain subject to third-party rights. |
| `phases/00-*.md` … `phases/27-*.md` | **CC BY 4.0** (prose/tables) / **MIT** (original embedded `cpp` code snippets `S1`–`S12`) | **Mixed-content files:** Original prose is CC BY 4.0; original embedded `cpp` snippets written for this repo are dual-available under MIT; external links/C++ standard names remain third-party/public specs. |
| `specializations/*.md` (12 files) | **CC BY 4.0** | Original track outlines & capstone briefs; third-party library/book names remain under their owners' rights. |
| `assets/roadmap-overview.mmd` | **CC BY 4.0** | Original Mermaid dependency diagram authored for this roadmap. |
| `scripts/validate_roadmap.py`, `scripts/test_snippets.py`, `.github/workflows/ci.yml` | **MIT** | Original standalone Python scripts & CI workflow automation. |
| Audit & QA Reports (`AUDIT-REPORT.md`, `CODE-EXAMPLE-AUDIT.md`, etc.) | **CC BY 4.0** | Original technical documentation & audit records. |
| `CODE_OF_CONDUCT.md` (root `DOCS/`) | Contributor Covenant v2.1 (CC BY 4.0 upstream) | Standard Contributor Covenant text — third-party upstream license (`CC BY 4.0` per Contributor Covenant). |
| External websites, books, videos, third-party libraries linked in `CPP-Resources.md` | **Third-Party Licenses (Excluded)** | **Not** covered by `LICENSE-CC-BY-4.0` or `LICENSE-MIT`. Users must consult each external resource's own terms. |

---

## 3. Manual Ownership Review Flags

No copied third-party code blocks, third-party images, or third-party illustrations exist in the repository (`0` raster/vector third-party image files). The following **mixed-reference items** are flagged for ongoing contributor awareness:
1. **`CPP-Resources.md`:** Curated index of 54 third-party URLs/books — the *curated index/descriptions* are original (`CC BY 4.0`), while linked external content belongs to its respective authors.
2. **Embedded C++ Snippets (`S1`–`S12`) inside `CPP-Complete-Roadmap.md` & `phases/*.md`:** Original educational snippets are explicitly licensed under **MIT** so learners may freely reuse them in personal exercises without CC BY 4.0 attribution friction inside code files.
3. **Standard Quotes / Paper Numbers (`P2900`, `P2300`, `P2996`, `P2530`, `P1928`, Core Guidelines IDs `F.6`, `C.82`, `CP.8`, `ES.23`, `I.2`):** Referenced by public ISO/Core Guidelines identifiers with direct links; no copyrighted prose copied verbatim.

