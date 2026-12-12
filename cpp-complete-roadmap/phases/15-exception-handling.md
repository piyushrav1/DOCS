---
id: phase-15
phase: 15
title: "Exception Handling and Error Management"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "22"
prerequisites: "Phase 11"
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
| **Estimated Hours** | 22 |
| **Prerequisites** | Phase 11 |

## Table of Contents

- [15.1 Error Codes, Assertions & Contracts — 5 Hours 🟢 Essential](#p15-t01) (`p15-t01`)
- [15.2 Exceptions & Stack Unwinding — 6 Hours 🟢 Essential](#p15-t02) (`p15-t02`)
- [15.3 Exception Safety Guarantees & `noexcept` — 6 Hours 🔵 Recommended](#p15-t03) (`p15-t03`)
- [15.4 Modern Value-Based Error Handling — 5 Hours 🔵 Recommended](#p15-t04) (`p15-t04`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 22 Hours (~2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 11, Phase 16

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
#### 15.2 Exceptions & Stack Unwinding — 6 Hours 🟢 Essential <!-- id: p15-t02 -->
- [ ] **Mechanics:** `try`, `catch`, `throw`, catching by `const` reference, `std::exception` hierarchy.
- [ ] **Custom Exceptions:** Inheriting from `std::runtime_error` / `std::logic_error`.
- [ ] **Stack Unwinding:** Deterministic destructor execution during unwinding; why destructors must never throw.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p15-t02-s01` | `try`/`catch`/`throw` & `std::exception` hierarchy | Coding | 2.5 |
| `p15-t02-s02` | Custom exception classes & stack unwinding | Coding | 2.5 |
| `p15-t02-s03` | Exception cost & when exceptions are disabled (`-fno-exceptions`) | Theory | 1.0 |
| — | **Topic Total** |  | **6.0** |

<a id="p15-t03"></a>
#### 15.3 Exception Safety Guarantees & `noexcept` — 6 Hours 🔵 Recommended <!-- id: p15-t03 -->
- [ ] **Guarantees:** Nothrow (`noexcept`), Strong (commit-or-rollback, copy-and-swap), Basic (no leaks, valid state), No guarantee.
- [ ] **`noexcept` Specifier & Operator:** Why `noexcept` matters for `std::vector` move reallocation.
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

**Phase 15 Total:** 22 Hours

### Learning Resources
- See curated references for Phase 15 in [`CPP-Resources.md`](../CPP-Resources.md).

### Completion Checklist
- [ ] Complete all topics, exercises, and projects in Phase 15 (`phase-15`).

---

[← Phase 14](./14-advanced-memory-management.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 16 →](./16-file-handling-serialization.md)
