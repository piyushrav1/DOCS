---
id: phase-20
phase: 20
title: "Debugging, Testing and Code Quality"
stage: "5. Professional Engineering"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "40"
prerequisites: "Phase 7 (ASan/UBSan quickstart introduced in Phase 6.4; deep tooling & testing studied incrementally from Phase 8 onward)"
depends_on: ["phase-07"]
learning_outcomes:
  - "Diagnose crashes, deadlocks, and undefined behavior using debuggers, core dumps, and sanitizers."
  - "Write automated unit and integration tests using GoogleTest / Catch2 / doctest."
  - "Enforce code quality with `clang-tidy`, `clang-format`, fuzzing, and CI/CD."
---

[← Phase 19](./19-performance-optimization.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 21 →](./21-build-systems-toolchains.md)

# Phase 20: Debugging, Testing and Code Quality

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-20` |
| **Stage** | 5. Professional Engineering |
| **Difficulty** | Intermediate |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 40 |
| **Prerequisites** | Phase 7 (ASan/UBSan quickstart introduced in Phase 6.4; deep tooling & testing studied incrementally from Phase 8 onward) |

## Table of Contents

- [20.1 Debuggers, Diagnostics & Core Dumps — 9 Hours 🟢 Essential](#p20-t01) (`p20-t01`)
- [20.2 Sanitizers & Dynamic Analysis — 7 Hours 🟢 Essential](#p20-t02) (`p20-t02`)
- [20.3 Unit Testing, Mocking & Coverage — 10 Hours 🟢 Essential](#p20-t03) (`p20-t03`)
- [20.4 Static Analysis, Formatting & Fuzzing — 7 Hours 🔵 Recommended](#p20-t04) (`p20-t04`)
- [20.5 Git, GitHub & C++ CI/CD — 4 Hours 🟢 Essential](#p20-t05) (`p20-t05`)
- [20.6 Phase 20 Mini-Project — 3 Hours 🟢 Essential](#p20-t06) (`p20-t06`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 40 Hours (~3.3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 7 (ASan/UBSan quickstart introduced in Phase 6.4; deep tooling & testing studied incrementally from Phase 8 onward)
- **Parallelizable With:** Phases 8–11

### Learning Objectives
- Diagnose crashes, deadlocks, and undefined behavior using debuggers, core dumps, and sanitizers.
- Write automated unit and integration tests using GoogleTest / Catch2 / doctest.
- Enforce code quality with `clang-tidy`, `clang-format`, fuzzing, and CI/CD.

### Topics & Detailed Time Breakdown

<a id="p20-t01"></a>
#### 20.1 Debuggers, Diagnostics & Core Dumps — 9 Hours 🟢 Essential <!-- id: p20-t01 -->
- [ ] **Tools:** GDB, LLDB, Visual Studio Debugger.
- [ ] **Workflow:** Breakpoints, conditional breakpoints, watchpoints, stepping, inspecting registers/memory, stack traces, analyzing core dumps, structured logging (`spdlog`), `std::source_location` (C++20) & `<stacktrace>` (C++23).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p20-t01-s01` | GDB/LLDB/VS Debugger breakpoints, watchpoints & call stacks | Practice | 5.0 |
| `p20-t01-s02` | Core dumps, `spdlog`, `source_location` & `<stacktrace>` diagnostics | Practice | 4.0 |
| — | **Topic Total** |  | **9.0** |

<a id="p20-t02"></a>
#### 20.2 Sanitizers & Dynamic Analysis — 7 Hours 🟢 Essential <!-- id: p20-t02 -->
- [ ] **Sanitizers:** AddressSanitizer (ASan), UndefinedBehaviorSanitizer (UBSan), ThreadSanitizer (TSan), MemorySanitizer (MSan).
- [ ] **Valgrind:** Memcheck for platforms without ASan.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p20-t02-s01` | ASan & UBSan integration in builds | Practice | 3.5 |
| `p20-t02-s02` | TSan for data races & Valgrind Memcheck | Practice | 3.5 |
| — | **Topic Total** |  | **7.0** |

<a id="p20-t03"></a>
#### 20.3 Unit Testing, Mocking & Coverage — 10 Hours 🟢 Essential <!-- id: p20-t03 -->
- [ ] **Frameworks:** GoogleTest + GoogleMock, Catch2, doctest.
- [ ] **Practices:** AAA (Arrange-Act-Assert), test fixtures, parameterized tests, dependency injection for mocking, code coverage (`gcov`/`llvm-cov`).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p20-t03-s01` | GoogleTest / Catch2 / doctest unit tests & fixtures | Coding | 5.0 |
| `p20-t03-s02` | GoogleMock, dependency injection & coverage reporting | Coding | 5.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p20-t04"></a>
#### 20.4 Static Analysis, Formatting & Fuzzing — 7 Hours 🔵 Recommended <!-- id: p20-t04 -->
- [ ] **Linting & Formatting:** `clang-tidy`, `clang-format`, `cppcheck`.
- [ ] **Fuzz Testing:** `libFuzzer` for parser/input robustness.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p20-t04-s01` | Configuring `.clang-format` & `.clang-tidy` | Practice | 3.5 |
| `p20-t04-s02` | Writing & running a `libFuzzer` harness | Coding | 3.5 |
| — | **Topic Total** |  | **7.0** |

<a id="p20-t05"></a>
#### 20.5 Git, GitHub & C++ CI/CD — 4 Hours 🟢 Essential <!-- id: p20-t05 -->
- [ ] **Version Control & CI:** Git branching/PRs, GitHub Actions matrix builds (Linux/Windows/macOS, GCC/Clang/MSVC, ASan + tests).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p20-t05-s01` | GitHub Actions CI pipeline for CMake + CTest + ASan | Practice | 4.0 |
| — | **Topic Total** |  | **4.0** |

<a id="p20-t06"></a>
#### 20.6 Phase 20 Mini-Project — 3 Hours 🟢 Essential <!-- id: p20-t06 -->
- [ ] **Mini-Project: *CI-Verified, Fuzzed & Tested String/Parser Library***
  - **Purpose:** Combine unit testing, mocking, sanitizers, static analysis, fuzzing, and CI into a real engineering workflow.
  - **Prerequisites:** Phase 20.1–20.5.
  - **Required Features & Technical Concepts:** GoogleTest/Catch2 suite, `libFuzzer` target, `.clang-format` + `.clang-tidy` config, and GitHub Actions workflow running Debug + ASan/UBSan + Release builds.
  - **Expected Deliverable & Testing Criteria:** Green CI matrix with $\ge$ 85% line coverage, zero `clang-tidy` errors, and 0 crashes across 1M+ fuzzer iterations.
  - **Optional Extensions:** Add TSan concurrent test job and automated coverage badge upload.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p20-t06-s01` | Library test suite, fuzzer & CI matrix integration | Project | 3.0 |
| — | **Topic Total** |  | **3.0** |

**Phase 20 Total:** 40 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Ship a C++ library whose GitHub Actions CI enforces `clang-format`, `clang-tidy`, unit tests, ASan/UBSan, and a `libFuzzer` smoke run on every push.

### Recommended Resources & Methodology
- **Resources:** GoogleTest Primer, Catch2 docs, Clang-Tidy & LibFuzzer documentation, `spdlog` docs.
- **Methodology:** 15% reading, 50% hands-on debugger/sanitizer/CI labs, 20% mini-project, 15% spaced revision.

---

[← Phase 19](./19-performance-optimization.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 21 →](./21-build-systems-toolchains.md)
