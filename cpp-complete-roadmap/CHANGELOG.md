# Changelog

All notable refinements to the **Complete C++ Learning Roadmap** repository are documented in this file.

> Note: Version labels track local repository curriculum milestones and have not been published as a remote release package.

## [v1.1.0] — Curriculum Refinement, Technical Correction & QA (2026-12-12)

### Technical Corrections
- **Phase 11 (`11.5`):** Refined C++26 wording to clearly distinguish published ISO standards (C++11–C++23) from features voted into the C++26 Working Draft (partial/experimental support: Contracts, `std::execution`, Hazard Pointers/RCU) and experimental proposals (Static Reflection P2996).
- **Phase 5 (`5.2`):** Added *Concept Spotlight: `std::string_view` Lifetime & Null-Termination Safety* explaining `data()` non-null-termination hazards and safe C API interoperability.
- **Phase 7 (`7.5`):** Added *Concept Spotlight: Virtual Dispatch During Construction & Destruction* demonstrating base-vs-derived dispatch rules and pure-virtual UB.
- **Phase 5 (`5.1`):** Added *Concept Spotlight: `std::initializer_list` & Brace-Initialization Pitfalls* (`std::vector<int>{5, 1}` vs `(5, 1)`).
- **Phase 9 (`9.4`):** Added *Concept Spotlight: `std::unordered_map` Invalidation & Reference Stability* distinguishing iterator invalidation on rehash from pointer/reference stability.
- **Phase 17 (`17.5`):** Added *Concept Spotlight: `volatile` vs. `std::atomic`* clarifying MMIO/`sig_atomic_t` semantics vs thread synchronization.
- **Phase 5 (`5.3`) & Phase 11 (`11.3`):** Clarified C++20 designated initializer aggregate and declaration-order rules.

### Newly Introduced Topics
- **Phase 7 (`7.3`):** Static Initialization Order Fiasco & Magic Statics (*Concept Spotlight*, Construct-On-First-Use idiom).
- **Phase 15 (`15.2`) & Phase 20 (`20.1`):** `std::source_location` (`<source_location>`, C++20) and `std::stacktrace` (`<stacktrace>`, C++23).
- **Phase 9 (`9.6`):** `<regex>` (C++11) with compile-time/runtime performance caveats and CTRE alternative note.
- **Phase 17 (`17.2`):** `std::call_once` / `std::once_flag` and `thread_local` concurrent initialization.
- **Phase 15 (`15.2`):** `std::exception_ptr` and `std::nested_exception`.
- **Phase 21 (`21.4`):** C++20 module partitions (`export module Foo:Bar`) and header units (`import <vector>;`).
- **Phase 10 (`10.7`):** Dedicated *Spaced Revision, Retrieval Practice & DSA Assessment* topic (`p10-t07`).

### Dependency & Sequencing Changes
- **D-01:** Added *Concept Spotlight: `noexcept`, Conditional `noexcept`, and Move Safety* (including Basic/Strong/Nothrow guarantees & `std::move_if_noexcept`) in Phase 8 (`8.2`), cross-referenced by Phase 15 (`15.3`).
- **D-02:** Added *Concept Spotlight: AddressSanitizer & UndefinedBehaviorSanitizer Quickstart* with GCC/Clang/MSVC commands in Phase 6 (`6.4`), cross-referenced by Phase 20 (`20.2`).
- **D-03:** Removed the circular `Parallelizable With` reference between Phases 13 and 14; established an acyclic dependency chain (`Phase 11 -> Phase 13 -> Phase 14 -> Phase 17`) and updated YAML `depends_on`, Mermaid diagrams, and phase prerequisites.
- **D-04:** Added an optional 10-line `CMakeLists.txt` early multi-file build tip in Phase 4 (`4.4`).

### New Mini-Projects & Educational Improvements
- Added tailored mini-projects, deliverables, testing criteria, completion criteria, and recommended resources to **11 previously missing phases**: Phases 11, 13, 14, 15, 16, 19, 20, 21, 22, 24, and 25, plus Completion Criteria/Resources on Phase 27.
- Scoped Phase 26 projects `26.3` (Mini Key-Value Storage Engine) and `26.4` (Bytecode Virtual Machine) into explicit, realistic **35-hour MVP scopes** with separated post-MVP stretch extensions.

### Learning-Hour & Revision Adjustments
- Increased spaced-revision allocation from **5%** to **10%–15%** across Beginner, Intermediate, and Advanced/Expert stages.
- Adjusted Core Curriculum total from **1,070h** to **1,144h** (+74h across Phases 5, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 19, 20, 21, 22, 24, 25) and synchronized all 7-stage totals, milestones, and calendar-duration projections.

### Specialization Changes
- **Track 2 (Embedded Systems):** Replaced full POSIX `Phase 23` prerequisite with `Phase 14.1–14.2`, `Phase 21`, and `Phase 23.3` (`<bit>`/intrinsics), and emphasized `volatile` MMIO hardware register semantics vs standard C++ guarantees.
- **Track 3 (Game Development):** Added `Phase 17` (concurrency/job systems) and `Phase 24` (design patterns) to prerequisites.
- **Tracks 1, 4, 5, 6, 7, 8, 9, 10, 11, 12:** Refined prerequisites, clarified non-standard GCC `PBDS` extension status (Track 4), clarified production TLS/DB/observability scope vs Phase 18 (Track 10), and aligned Python/linear-algebra/arena-allocator prerequisites.

### Validation & Resource Improvements
- Upgraded `scripts/validate_roadmap.py` to enforce YAML frontmatter completeness, DAG cycle detection on `depends_on`, contradictory parallelization checks, Mermaid node-hour sync, calendar-duration math verification, and consolidated-vs-modular parity.
- Expanded `CPP-Resources.md` with official GCC, Clang/LLVM, MSVC, `cppreference` Compiler Support Matrix, *C++ Software Design*, and *Crafting Interpreters* links.

## [v1.0.0] — Initial Audited Baseline (2026-12-12)
- Initial consolidated documents (`CPP-Complete-Roadmap.md`, `CPP-Quick-Roadmap.md`, `CPP-Resources.md`), modular `phases/` (00–27) and `specializations/` (12 tracks), baseline validator, and `AUDIT-REPORT.md`.

