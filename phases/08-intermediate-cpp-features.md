---
id: phase-08
phase: 8
title: "Intermediate C++ Language Features"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "30"
prerequisites: "Phase 7"
learning_outcomes:
  - "Overload operators idiomatically (arithmetic, comparison, stream, subscript)."
  - "Understand move semantics and rvalue references at a practical level."
  - "Use modern C++ attributes, user-defined literals, and clean preprocessor practices."
---

[← Phase 7](./07-object-oriented-programming.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 9 →](./09-standard-template-library.md)

# Phase 8: Intermediate C++ Language Features

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-08` |
| **Stage** | 3. Intermediate C++ |
| **Difficulty** | Intermediate |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 30 |
| **Prerequisites** | Phase 7 |

## Table of Contents

- [8.1 Operator Overloading & User-Defined Literals — 8 Hours 🟢 Essential](#p08-t01) (`p08-t01`)
- [8.2 Move Semantics & Value Categories Intro — 8 Hours 🟢 Essential](#p08-t02) (`p08-t02`)
- [8.3 Attributes, Nested Types & Keywords — 5 Hours 🔵 Recommended](#p08-t03) (`p08-t03`)
- [8.4 Preprocessor Directives & Header Hygiene — 4 Hours 🟢 Essential](#p08-t04) (`p08-t04`)
- [8.5 Phase 8 Mini-Project — 5 Hours 🔵 Recommended](#p08-t05) (`p08-t05`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 30 Hours (~2.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 7
- **Parallelizable With:** Phase 20 (Debugging basics)

### Learning Objectives
- Overload operators idiomatically (arithmetic, comparison, stream, subscript).
- Understand move semantics and rvalue references at a practical level.
- Use modern C++ attributes, user-defined literals, and clean preprocessor practices.

### Topics & Detailed Time Breakdown

<a id="p08-t01"></a>
#### 8.1 Operator Overloading & User-Defined Literals — 8 Hours 🟢 Essential <!-- id: p08-t01 -->
- [ ] **Member vs Non-Member Operators:** `operator+`, `operator==`, `operator<=>` (C++20 preview), `operator<<`/`>>`, `operator[]`, `operator()`.
- [ ] **Conversion Operators:** `explicit operator bool() const`.
- [ ] **User-Defined Literals (C++11):** `operator""_km`, standard literals (`"abc"s`, `10ms`).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p08-t01-s01` | Arithmetic, relational & stream (`<<`, `>>`) overloading | Coding | 3.5 |
| `p08-t01-s02` | Subscript (`[]`), call (`()`), and `explicit` conversion operators | Coding | 2.5 |
| `p08-t01-s03` | User-defined literals & exercises | Coding | 2.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p08-t02"></a>
#### 8.2 Move Semantics & Value Categories Intro — 8 Hours 🟢 Essential <!-- id: p08-t02 -->
- [ ] **Lvalues vs Rvalues:** Conceptual distinction, `std::move` (cast to rvalue, does not move by itself).
- [ ] **Move Operations:** Writing a move constructor and move assignment operator (`noexcept`), moved-from state validity.
- [ ] **Copy Elision:** RVO / NRVO and guaranteed copy elision (C++17).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p08-t02-s01` | Lvalues, rvalues & rvalue references (`T&&`) | Theory/Code | 3.0 |
| `p08-t02-s02` | `std::move`, move constructors & `noexcept` | Coding | 3.5 |
| `p08-t02-s03` | Copy elision (RVO/NRVO) | Theory | 1.5 |
| — | **Topic Total** |  | **8.0** |

<a id="p08-t03"></a>
#### 8.3 Attributes, Nested Types & Keywords — 5 Hours 🔵 Recommended <!-- id: p08-t03 -->
- [ ] **Attributes:** `[[nodiscard]]`, `[[maybe_unused]]`, `[[deprecated]]`, `[[fallthrough]]`.
- [ ] **Keywords & Nested Types:** Nested classes, `mutable`, `explicit` on multi-arg constructors, C++ Core Guidelines GSL (`gsl::not_null`, `gsl::owner`).
- [ ] **All Four C++ Named Casts:** `static_cast`, `dynamic_cast` (RTTI), `const_cast`, `reinterpret_cast` (when each is valid vs dangerous).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p08-t03-s01` | Standard attributes (`[[nodiscard]]`, etc.) | Coding | 2.0 |
| `p08-t03-s02` | Nested types & `mutable` / `explicit` nuances | Coding | 3.0 |
| — | **Topic Total** |  | **5.0** |

<a id="p08-t04"></a>
#### 8.4 Preprocessor Directives & Header Hygiene — 4 Hours 🟢 Essential <!-- id: p08-t04 -->
- [ ] **Preprocessor:** `#define`, `#ifdef`/`#ifndef`/`#if`, `#include` mechanics.
- [ ] **Macro Pitfalls:** Why `constexpr`, `inline` functions, and templates replace function-like macros.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p08-t04-s01` | Conditional compilation & include mechanics | Theory/Code | 2.0 |
| `p08-t04-s02` | Replacing unsafe macros with `constexpr`/templates | Exercises | 2.0 |
| — | **Topic Total** |  | **4.0** |

<a id="p08-t05"></a>
#### 8.5 Phase 8 Mini-Project — 5 Hours 🔵 Recommended <!-- id: p08-t05 -->
- [ ] **Mini-Project:** *Contact Management System* OR *Custom `Vector2D` / `Matrix` Class* (full Rule of 5, operator overloading, `std::move`, `[[nodiscard]]`).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p08-t05-s01` | Implementation & unit assertions | Project | 5.0 |
| — | **Topic Total** |  | **5.0** |

**Phase 8 Total:** 30 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Implement a resource-owning class (e.g., `Buffer` or `Matrix`) with Rule of Five, `noexcept` move operations, and idiomatic `operator+`, `operator==`, and `operator<<`.

### Learning Resources
- See curated references for Phase 8 in [`CPP-Resources.md`](../CPP-Resources.md).

---

[← Phase 7](./07-object-oriented-programming.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 9 →](./09-standard-template-library.md)
