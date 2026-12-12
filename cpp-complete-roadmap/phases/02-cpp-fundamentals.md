---
id: phase-02
phase: 2
title: "C++ Fundamentals and Basic Syntax"
stage: "2. Core C++"
difficulty: "Beginner"
priority: "🟢 Essential"
estimated_hours: "30"
prerequisites: "Phase 1"
depends_on: ["phase-01"]
learning_outcomes:
  - "Declare, initialize, and manipulate variables and constants safely using modern brace initialization."
  - "Choose appropriate primitive types and understand overflow, precision, and implicit/explicit conversions."
  - "Use `std::cin`, `std::cout`, namespaces, `auto`, `const`, and `constexpr` correctly."
---

[← Phase 1](./01-cpp-introduction.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 3 →](./03-control-flow.md)

# Phase 2: C++ Fundamentals and Basic Syntax

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-02` |
| **Stage** | 2. Core C++ |
| **Difficulty** | Beginner |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 30 |
| **Prerequisites** | Phase 1 |

## Table of Contents

- [2.1 Variables, Constants & Type Modifiers — 7 Hours 🟢 Essential](#p02-t01) (`p02-t01`)
- [2.2 Primitive Data Types & Type Conversion — 6 Hours 🟢 Essential](#p02-t02) (`p02-t02`)
- [2.3 Operators, Precedence & Expressions — 6 Hours 🟢 Essential](#p02-t03) (`p02-t03`)
- [2.4 Input/Output, Namespaces, Scope & Type Inference — 6 Hours 🟢 Essential](#p02-t04) (`p02-t04`)
- [2.5 Phase 2 Mini-Projects & Exercises — 5 Hours 🟢 Essential](#p02-t05) (`p02-t05`)

---


- **Difficulty Level:** Beginner
- **Estimated Duration:** 30 Hours (~2.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 1

### Learning Objectives
- Declare, initialize, and manipulate variables and constants safely using modern brace initialization.
- Choose appropriate primitive types and understand overflow, precision, and implicit/explicit conversions.
- Use `std::cin`, `std::cout`, namespaces, `auto`, `const`, and `constexpr` correctly.

### Topics & Detailed Time Breakdown

<a id="p02-t01"></a>
#### 2.1 Variables, Constants & Type Modifiers — 7 Hours 🟢 Essential <!-- id: p02-t01 -->
- [ ] **Initialization:** Copy (`=`), direct (`()`), uniform/brace initialization (`{}` — narrowing prevention).
- [ ] **Constants:** `const` (runtime constant), `constexpr` (compile-time constant, C++11).
- [ ] **Type Modifiers:** `signed`, `unsigned`, `short`, `long`, `long long`; fixed-width integers (`<cstdint>`: `int32_t`, `uint64_t`, `size_t`).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p02-t01-s01` | Variable declaration & initialization styles (`{}` vs `=`) | Coding | 2.0 |
| `p02-t01-s02` | `const` vs `constexpr` & avoiding magic numbers | Theory/Code | 2.0 |
| `p02-t01-s03` | Type modifiers & `<cstdint>` fixed-width types | Theory/Code | 2.0 |
| `p02-t01-s04` | Variable & constant drills | Exercises | 1.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p02-t02"></a>
#### 2.2 Primitive Data Types & Type Conversion — 6 Hours 🟢 Essential <!-- id: p02-t02 -->
- [ ] **Primitives:** `bool`, `char`, `int`, `float`, `double`, `void`, `wchar_t`, `char8_t` (C++20).
- [ ] **Floating Point:** IEEE 754 precision limits, why `0.1 + 0.2 != 0.3`.
- [ ] **Conversions:** Implicit promotions/conversions, narrowing, `static_cast<T>(expr)` vs C-style casts.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p02-t02-s01` | Integral, boolean, and character types (`sizeof`) | Coding | 1.5 |
| `p02-t02-s02` | Floating-point types & IEEE 754 precision pitfalls | Theory/Code | 2.0 |
| `p02-t02-s03` | Implicit conversions & `static_cast` | Coding | 1.5 |
| `p02-t02-s04` | Type conversion exercises | Exercises | 1.0 |
| — | **Topic Total** |  | **6.0** |

<a id="p02-t03"></a>
#### 2.3 Operators, Precedence & Expressions — 6 Hours 🟢 Essential <!-- id: p02-t03 -->
- [ ] **Operators:** Arithmetic, compound assignment, increment/decrement (`++i` vs `i++`), relational, logical, bitwise (`&`, `|`, `^`, `~`, `<<`, `>>`).
- [ ] **Precedence & Associativity:** Evaluation order pitfalls vs precedence.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p02-t03-s01` | Arithmetic, relational & logical operators | Coding | 2.0 |
| `p02-t03-s02` | Increment/decrement & compound assignment | Coding | 1.0 |
| `p02-t03-s03` | Bitwise operators basics | Coding | 1.5 |
| `p02-t03-s04` | Operator precedence & expression drills | Exercises | 1.5 |
| — | **Topic Total** |  | **6.0** |

<a id="p02-t04"></a>
#### 2.4 Input/Output, Namespaces, Scope & Type Inference — 6 Hours 🟢 Essential <!-- id: p02-t04 -->
- [ ] **I/O & Comments:** `std::cout`, `std::cin`, `std::endl` vs `'\n'`, single-line and block comments.
- [ ] **Namespaces:** `std::`, defining custom namespaces, why `using namespace std;` is avoided in headers/large files.
- [ ] **Scope & Lifetime:** Block scope, local vs global variables (and why mutable globals are avoided), shadowing.
- [ ] **Type Inference:** `auto` and `decltype` (C++11) basics.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p02-t04-s01` | `std::cin` / `std::cout` & comments | Coding | 1.5 |
| `p02-t04-s02` | Namespaces & avoiding `using namespace std;` | Theory/Code | 1.5 |
| `p02-t04-s03` | Scope, lifetime & variable shadowing | Theory/Code | 1.5 |
| `p02-t04-s04` | `auto` and `decltype` basics | Coding | 1.5 |
| — | **Topic Total** |  | **6.0** |

<a id="p02-t05"></a>
#### 2.5 Phase 2 Mini-Projects & Exercises — 5 Hours 🟢 Essential <!-- id: p02-t05 -->
- [ ] **Mini-Project:** *Unit Converter CLI* (Temperature, Distance, Weight, Data Size).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p02-t05-s01` | Unit Converter CLI implementation | Project | 3.5 |
| `p02-t05-s02` | Code review, refactoring with `constexpr` & `static_cast` | Revision | 1.5 |
| — | **Topic Total** |  | **5.0** |

**Phase 2 Total:** 30 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Build a warning-free Unit Converter using fixed-width/appropriate types, `constexpr` conversion factors, `static_cast`, and clean I/O.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 1–5, *cppreference* Fundamental Types.
- **Methodology:** 25% reading, 50% small coding exercises, 25% mini-project & debugging.

---

[← Phase 1](./01-cpp-introduction.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 3 →](./03-control-flow.md)
