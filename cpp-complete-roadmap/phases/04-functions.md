---
id: phase-04
phase: 4
title: "Functions and Program Organization"
stage: "2. Core C++"
difficulty: "Beginner"
priority: "🟢 Essential"
estimated_hours: "28"
prerequisites: "Phase 3"
depends_on: ["phase-03"]
learning_outcomes:
  - "Decompose programs into cohesive, single-responsibility functions."
  - "Understand parameter passing semantics (value, reference, pointer) and return mechanisms."
  - "Use function overloading, lambdas, and multi-file header/source organization cleanly."
---

[← Phase 3](./03-control-flow.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 5 →](./05-arrays-strings-data-handling.md)

# Phase 4: Functions and Program Organization

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-04` |
| **Stage** | 2. Core C++ |
| **Difficulty** | Beginner |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 28 |
| **Prerequisites** | Phase 3 |

## Table of Contents

- [4.1 Function Declarations, Definitions & Parameter Passing — 8 Hours 🟢 Essential](#p04-t01) (`p04-t01`)
- [4.2 Overloading, Default Arguments, `inline` & Recursion — 6 Hours 🟢 Essential](#p04-t02) (`p04-t02`)
- [4.3 Lambdas, Function Pointers, `std::function` & Callables — 8 Hours 🔵 Recommended](#p04-t03) (`p04-t03`)
- [4.4 Multi-File Organization, Headers & Exercises — 6 Hours 🟢 Essential](#p04-t04) (`p04-t04`)

---


- **Difficulty Level:** Beginner
- **Estimated Duration:** 28 Hours (~2.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 3

### Learning Objectives
- Decompose programs into cohesive, single-responsibility functions.
- Understand parameter passing semantics (value, reference, pointer) and return mechanisms.
- Use function overloading, lambdas, and multi-file header/source organization cleanly.

### Topics & Detailed Time Breakdown

<a id="p04-t01"></a>
#### 4.1 Function Declarations, Definitions & Parameter Passing — 8 Hours 🟢 Essential <!-- id: p04-t01 -->
- [ ] **Prototypes vs Definitions:** Forward declarations, return types, `void`.
- [ ] **Parameter Passing:** Pass by value, pass by reference (`&`), pass by `const` reference (`const T&`), pass by pointer (`*` preview).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p04-t01-s01` | Declarations, definitions & return values | Coding | 2.0 |
| `p04-t01-s02` | Pass by value vs reference vs `const` reference | Theory/Code | 3.0 |
| `p04-t01-s03` | Pass by pointer preview & out-parameters vs return values | Theory/Code | 1.5 |
| `p04-t01-s04` | Parameter passing exercises | Exercises | 1.5 |
| — | **Topic Total** |  | **8.0** |

<a id="p04-t02"></a>
#### 4.2 Overloading, Default Arguments, `inline` & Recursion — 6 Hours 🟢 Essential <!-- id: p04-t02 -->
- [ ] **Function Overloading:** Overload resolution rules, `= delete` to forbid unwanted overloads.
- [ ] **Default Arguments & `inline`:** Meaning of `inline` in modern C++ (ODR linkage, not just optimization hint).
- [ ] **Recursive Functions:** Recursive problem solving and stack overflow awareness.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p04-t02-s01` | Function overloading & `= delete` | Coding | 2.0 |
| `p04-t02-s02` | Default arguments & modern `inline` semantics | Theory/Code | 2.0 |
| `p04-t02-s03` | Recursive function design & tracing | Exercises | 2.0 |
| — | **Topic Total** |  | **6.0** |

<a id="p04-t03"></a>
#### 4.3 Lambdas, Function Pointers, `std::function` & Callables — 8 Hours 🔵 Recommended <!-- id: p04-t03 -->
- [ ] **Function Pointers:** Syntax, callbacks, `using` type aliases for readability.
- [ ] **Lambda Expressions (C++11/14):** Syntax `[capture](params) -> ret { body }`, value vs reference captures (`[=]`, `[&]`, `[x, &y]`), generic lambdas (`auto`, C++14).
- [ ] **Function Objects & `std::function`:** Functors (`operator()`), `std::function` type-erased wrapper and its overhead.
- [ ] **Variadic Functions:** C-style `<cstdarg>` awareness vs why variadic templates (Phase 13) are preferred.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p04-t03-s01` | Function pointers & callbacks | Coding | 2.0 |
| `p04-t03-s02` | Lambda expressions & capture lists | Coding | 3.5 |
| `p04-t03-s03` | Function objects (functors) & `std::function` | Theory/Code | 1.5 |
| `p04-t03-s04` | C-style variadics awareness vs modern alternatives | Theory | 1.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p04-t04"></a>
#### 4.4 Multi-File Organization, Headers & Exercises — 6 Hours 🟢 Essential <!-- id: p04-t04 -->
- [ ] **Header Guards:** `#pragma once` and `#ifndef` include guards.
- [ ] **Separating Interface & Implementation:** `.hpp` declarations vs `.cpp` definitions, compiling multiple `.cpp` files together.
- [ ] **Optional Early Build Tip:** Using a minimal 10-line `CMakeLists.txt` (`add_executable(app main.cpp math.cpp)`) so you don't have to retype long `g++` commands in Phases 5–9 (full CMake mastery is covered in Phase 21).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p04-t04-s01` | Header guards & multi-file compilation | Coding | 2.5 |
| `p04-t04-s02` | Refactoring Calculator into multi-file modular architecture | Project | 3.5 |
| — | **Topic Total** |  | **6.0** |

**Phase 4 Total:** 28 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Refactor a single-file program into 3+ `.cpp`/`.hpp` pairs with include guards, `const&` parameters, overloaded helpers, and at least one lambda callback.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 2, 12, 20; *C++ Core Guidelines* (Functions F.1–F.60).
- **Methodology:** 20% reading, 50% exercises, 30% multi-file refactoring.

---

[← Phase 3](./03-control-flow.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 5 →](./05-arrays-strings-data-handling.md)
