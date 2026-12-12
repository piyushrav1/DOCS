---
id: phase-13
phase: 13
title: "Templates and Generic Programming"
stage: "4. Advanced C++"
difficulty: "Advanced"
priority: "🟣 Advanced"
estimated_hours: "48"
prerequisites: "Phase 11"
learning_outcomes:
  - "Write reusable, type-safe function and class templates with clean error messages."
  - "Master variadic templates, fold expressions, SFINAE, type traits, and C++20 Concepts."
  - "Understand template instantiation, ADL, and two-phase name lookup."
---

[← Phase 12](./12-advanced-oop-architecture.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 14 →](./14-advanced-memory-management.md)

# Phase 13: Templates and Generic Programming

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-13` |
| **Stage** | 4. Advanced C++ |
| **Difficulty** | Advanced |
| **Priority** | 🟣 Advanced |
| **Estimated Hours** | 48 |
| **Prerequisites** | Phase 11 |

## Table of Contents

- [13.1 Function & Class Templates — 10 Hours 🟣 Advanced](#p13-t01) (`p13-t01`)
- [13.2 Variadic Templates, Fold Expressions & Perfect Forwarding — 9 Hours 🟣 Advanced](#p13-t02) (`p13-t02`)
- [13.3 SFINAE & Type Traits — 9 Hours 🟣 Advanced](#p13-t03) (`p13-t03`)
- [13.4 C++20 Concepts & Constraints — 7 Hours 🟣 Advanced](#p13-t04) (`p13-t04`)
- [13.5 CRTP, Expression Templates & Name Lookup — 8 Hours 🟣 Advanced](#p13-t05) (`p13-t05`)
- [13.6 Compile-Time Programming — 5 Hours 🟣 Advanced](#p13-t06) (`p13-t06`)

---


- **Difficulty Level:** Advanced
- **Estimated Duration:** 48 Hours (~4 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 14

### Learning Objectives
- Write reusable, type-safe function and class templates with clean error messages.
- Master variadic templates, fold expressions, SFINAE, type traits, and C++20 Concepts.
- Understand template instantiation, ADL, and two-phase name lookup.

### Topics & Detailed Time Breakdown

<a id="p13-t01"></a>
#### 13.1 Function & Class Templates — 10 Hours 🟣 Advanced <!-- id: p13-t01 -->
- [ ] **Basics:** Type parameters, non-type template parameters (NTTPs), template template parameters, default template arguments.
- [ ] **Specialization:** Full specialization, partial specialization (classes only), why function template overloading beats specialization.
- [ ] **Template Argument Deduction:** Deduction rules, CTAD, deduction guides.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p13-t01-s01` | Function & class templates, NTTPs | Coding | 4.0 |
| `p13-t01-s02` | Full & partial specialization | Coding | 3.0 |
| `p13-t01-s03` | Template argument deduction & CTAD guides | Theory/Code | 3.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p13-t02"></a>
#### 13.2 Variadic Templates, Fold Expressions & Perfect Forwarding — 9 Hours 🟣 Advanced <!-- id: p13-t02 -->
- [ ] **Parameter Packs:** `typename... Args`, `sizeof...(Args)`, recursive pack expansion.
- [ ] **Fold Expressions (C++17):** Unary/binary left and right folds (`(args + ...)`).
- [ ] **Perfect Forwarding:** Forwarding references + `std::forward<Args>(args)...` in factory functions.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p13-t02-s01` | Variadic templates & recursive expansion | Coding | 3.5 |
| `p13-t02-s02` | C++17 fold expressions | Coding | 2.5 |
| `p13-t02-s03` | Variadic perfect forwarding factories | Coding | 3.0 |
| — | **Topic Total** |  | **9.0** |

<a id="p13-t03"></a>
#### 13.3 SFINAE & Type Traits — 9 Hours 🟣 Advanced <!-- id: p13-t03 -->
- [ ] **Type Traits (`<type_traits>`):** `std::is_integral_v`, `std::decay_t`, `std::conditional_t`, `std::void_t`.
- [ ] **SFINAE:** Substitution Failure Is Not An Error, `std::enable_if_t`, tag dispatching.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p13-t03-s01` | `<type_traits>` & compile-time type transformations | Coding | 4.0 |
| `p13-t03-s02` | SFINAE, `std::enable_if` & `std::void_t` | Coding | 5.0 |
| — | **Topic Total** |  | **9.0** |

<a id="p13-t04"></a>
#### 13.4 C++20 Concepts & Constraints — 7 Hours 🟣 Advanced <!-- id: p13-t04 -->
- [ ] **Concepts:** Defining `concept`, `requires` clauses, `requires` expressions, standard `<concepts>` header.
- [ ] **Subsumption:** Why Concepts replace SFINAE with readable diagnostics and better overload ordering.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p13-t04-s01` | Defining concepts & `requires` expressions | Coding | 4.0 |
| `p13-t04-s02` | Constraint subsumption & refactoring SFINAE to Concepts | Exercises | 3.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p13-t05"></a>
#### 13.5 CRTP, Expression Templates & Name Lookup — 8 Hours 🟣 Advanced <!-- id: p13-t05 -->
- [ ] **CRTP (Curiously Recurring Template Pattern):** Static polymorphism, mixins, C++23 deducing `this` alternative.
- [ ] **Expression Templates:** Lazy evaluation for math libraries (conceptual & mini-implementation).
- [ ] **Lookup Rules:** Argument-Dependent Lookup (ADL / Koenig lookup) & two-phase name lookup (`typename`, `template` disambiguators).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p13-t05-s01` | CRTP & static polymorphism | Coding | 3.0 |
| `p13-t05-s02` | Expression templates overview | Theory/Code | 2.0 |
| `p13-t05-s03` | ADL & two-phase name lookup | Theory/Code | 3.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p13-t06"></a>
#### 13.6 Compile-Time Programming — 5 Hours 🟣 Advanced <!-- id: p13-t06 -->
- [ ] **Keywords:** `constexpr` functions/containers (C++20 `constexpr std::vector`/`std::string`), `consteval` (immediate functions), `constinit`.
- [ ] **Template Metaprogramming (TMP):** Compile-time loops/tables vs modern `constexpr`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p13-t06-s01` | `constexpr`, `consteval`, `constinit` & compile-time computation | Coding | 5.0 |
| — | **Topic Total** |  | **5.0** |

**Phase 13 Total:** 48 Hours

### Learning Resources
- See curated references for Phase 13 in [`CPP-Resources.md`](../CPP-Resources.md).

### Completion Checklist
- [ ] Complete all topics, exercises, and projects in Phase 13 (`phase-13`).

---

[← Phase 12](./12-advanced-oop-architecture.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 14 →](./14-advanced-memory-management.md)
