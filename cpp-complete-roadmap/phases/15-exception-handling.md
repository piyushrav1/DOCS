---
id: phase-15
phase: 15
title: "Exception Handling and Error Management"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "26"
prerequisites: "Phase 11"
depends_on: ["phase-11"]
learning_outcomes:
  - "Choose appropriately between exceptions, error codes, `std::optional`, and `std::expected`."
  - "Write exception-safe code using RAII and `noexcept`."
---

[← Phase 14](./14-advanced-memory-management.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 16 →](./16-file-handling-serialization.md)

# Phase 15: Exception Handling and Error Management

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-15` |
| **Stage** | 3. Intermediate C++ |
| **Difficulty** | Intermediate |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 26 |
| **Prerequisites** | Phase 11 |

## Table of Contents

- [15.1 Error Codes, Assertions & Contracts — 5 Hours 🟢 Essential](#p15-t01) (`p15-t01`)
- [15.2 Exceptions, Stack Unwinding & Diagnostics — 7 Hours 🟢 Essential](#p15-t02) (`p15-t02`)
- [15.3 Exception Safety Guarantees & `noexcept` — 6 Hours 🔵 Recommended](#p15-t03) (`p15-t03`)
- [15.4 Modern Value-Based Error Handling — 5 Hours 🔵 Recommended](#p15-t04) (`p15-t04`)
- [15.5 Phase 15 Mini-Project — 3 Hours 🔵 Recommended](#p15-t05) (`p15-t05`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 26 Hours (~2.2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 12, Phase 13

### Learning Objectives
- Choose appropriately between exceptions, error codes, `std::optional`, and `std::expected`.
- Write exception-safe code using RAII and `noexcept`.

### Topics & Detailed Time Breakdown

<a id="p15-t01"></a>
#### 15.1 Error Codes, Assertions & Contracts — 5 Hours 🟢 Essential <!-- id: p15-t01 -->
- [ ] **Error Codes:** Return codes, `errno` pitfalls, `std::error_code` / `std::error_condition`.
- [ ] **Assertions:** `<cassert>` `assert()` for programmer bugs (preconditions/invariants) vs runtime error handling; `static_assert` for compile-time checks.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p15-t01-s01` | Error codes & `std::error_code` | Coding | 2.5 |
| `p15-t01-s02` | `assert`, `static_assert` & defensive invariants | Coding | 2.5 |
| — | **Topic Total** |  | **5.0** |

<a id="p15-t02"></a>
#### 15.2 Exceptions, Stack Unwinding & Diagnostics — 7 Hours 🟢 Essential <!-- id: p15-t02 -->
- [ ] **Mechanics:** `try`, `catch`, `throw`, catching by `const` reference, `std::exception` hierarchy.
- [ ] **Custom Exceptions & Propagation:** Inheriting from `std::runtime_error` / `std::logic_error`, `std::exception_ptr` & `std::nested_exception` (propagating exceptions across threads and layered error context).
- [ ] **Modern Diagnostics:** `std::source_location` (`<source_location>`, C++20) and `std::stacktrace` (`<stacktrace>`, C++23 — note partial stdlib/linker flag requirements such as `-lstdc++exp` on some GCC versions).
- [ ] **Stack Unwinding:** Deterministic destructor execution during unwinding; why destructors must never throw.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p15-t02-s01` | `try`/`catch`/`throw` & `std::exception` hierarchy | Coding | 2.5 |
| `p15-t02-s02` | Custom exceptions, `exception_ptr` & `nested_exception` | Coding | 2.5 |
| `p15-t02-s03` | `std::source_location`, `<stacktrace>` & unwinding | Coding | 2.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p15-t03"></a>
#### 15.3 Exception Safety Guarantees & `noexcept` — 6 Hours 🔵 Recommended <!-- id: p15-t03 -->
- [ ] **Guarantees:** Nothrow (`noexcept`), Strong (commit-or-rollback, copy-and-swap), Basic (no leaks, valid state), No guarantee.
- [ ] **`noexcept` Specifier & Operator:** Building on the Phase 8.2 primer—formal rules for `std::terminate`, conditional `noexcept(expr)`, and `std::move_if_noexcept`.
- [ ] **RAII-Based Safety:** Eliminating manual `try/catch` cleanup blocks.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p15-t03-s01` | Nothrow, Strong, Basic safety guarantees & copy-and-swap | Theory/Code | 3.5 |
| `p15-t03-s02` | `noexcept` specifier & RAII exception safety exercises | Coding | 2.5 |
| — | **Topic Total** |  | **6.0** |

<a id="p15-t04"></a>
#### 15.4 Modern Value-Based Error Handling — 5 Hours 🔵 Recommended <!-- id: p15-t04 -->
- [ ] **`std::optional` & `std::expected` (C++23):** Returning `std::expected<Value, Error>`, monadic `.and_then()`, `.transform()`, `.or_else()`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p15-t04-s01` | `std::expected` & monadic error composition | Coding | 5.0 |
| — | **Topic Total** |  | **5.0** |

<a id="p15-t05"></a>
#### 15.5 Phase 15 Mini-Project — 3 Hours 🔵 Recommended <!-- id: p15-t05 -->
- [ ] **Mini-Project: *Resilient Config Parser with `std::expected` & `std::source_location`***
  - **Purpose:** Combine value-based error handling with structured diagnostics and exception-safe RAII resource boundaries.
  - **Prerequisites:** Phase 15.1–15.4.
  - **Required Features & Technical Concepts:** Parse key-value config files returning `std::expected<Config, ParseError>` enriched with `std::source_location` and line numbers, plus `noexcept` move operations.
  - **Expected Deliverable & Testing Criteria:** Unit tests verifying invalid syntax, missing files, and strong safety guarantees without resource leaks under ASan.
  - **Optional Extensions:** Add `std::error_code` OS file-open error mapping and `std::nested_exception` wrapping for boundary adapters.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p15-t05-s01` | Resilient Config Parser implementation & error-path tests | Project | 3.0 |
| — | **Topic Total** |  | **3.0** |

**Phase 15 Total:** 26 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Design an API boundary clearly separating programmer bugs (`assert`) from recoverable domain errors (`std::expected`) and exceptional failures, passing leak-free stack-unwinding tests.

### Recommended Resources & Methodology
- **Resources:** *C++ Core Guidelines* (Error Handling `E.*`), *cppreference* `<expected>`, `<source_location>`, `<exception>`.
- **Methodology:** 20% reading, 45% error-path exercises, 20% mini-project, 15% spaced revision.

---

[← Phase 14](./14-advanced-memory-management.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 16 →](./16-file-handling-serialization.md)
