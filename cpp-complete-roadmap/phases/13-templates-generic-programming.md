---
id: phase-13
phase: 13
title: "Templates and Generic Programming"
stage: "4. Advanced C++"
difficulty: "Advanced"
priority: "🟣 Advanced"
estimated_hours: "52"
prerequisites: "Phase 11"
depends_on: ["phase-11"]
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
| **Estimated Hours** | 52 |
| **Prerequisites** | Phase 11 |

## Table of Contents

- [13.1 Function & Class Templates — 10 Hours 🟣 Advanced](#p13-t01) (`p13-t01`)
- [13.2 Variadic Templates, Fold Expressions & Perfect Forwarding — 9 Hours 🟣 Advanced](#p13-t02) (`p13-t02`)
- [13.3 SFINAE & Type Traits — 9 Hours 🟣 Advanced](#p13-t03) (`p13-t03`)
- [13.4 C++20 Concepts & Constraints — 7 Hours 🟣 Advanced](#p13-t04) (`p13-t04`)
- [13.5 CRTP, Expression Templates & Name Lookup — 8 Hours 🟣 Advanced](#p13-t05) (`p13-t05`)
- [13.6 Compile-Time Programming — 5 Hours 🟣 Advanced](#p13-t06) (`p13-t06`)
- [13.7 Phase 13 Mini-Project — 4 Hours 🟣 Advanced](#p13-t07) (`p13-t07`)

---


- **Difficulty Level:** Advanced
- **Estimated Duration:** 52 Hours (~4.3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 12, Phase 15

> **Sequencing Note:** Completing `13.1–13.2` (template basics & variadics) unlocks `14.3–14.4` (`std::allocator_traits` and templated pools).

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

##### Concept Spotlight: C++20 Concepts & Constraint Subsumption

**What it is:** A `concept` is a compile-time predicate constraining template parameters (`<concepts>`, C++20), replacing verbose SFINAE (`std::enable_if`). Subsumption orders overloads so a more specific concept automatically wins over a less specific one.  
**Why it matters:** Concepts turn pages of unreadable template instantiation errors into single-line diagnostics at the call site and eliminate ambiguous overloads cleanly.  
**Prerequisites:** Phase 13.1 (templates), Phase 13.3 (type traits/SFINAE).  
**Example (Requires C++20 or later):**
```cpp
// Requires C++20 or later (Concepts)
#include <concepts>
#include <iostream>

template <typename T>
concept Addable = requires(T a, T b) {
    { a + b } -> std::convertible_to<T>;
};

template <typename T>
concept SignedAddable = Addable<T> && std::signed_integral<T>; // subsumes Addable<T>

template <Addable T>
T combine(T a, T b) { return a + b; }

template <SignedAddable T>
T combine(T a, T b) { return a + b; } // Unambiguously preferred for int!

int main() {
    std::cout << combine(3, 4) << '\n';
}
```
**Common mistakes:** Writing two unrelated `requires` expressions instead of composing named `concept`s (subsumption only works on atomic constraints / named concepts, not arbitrary `std::is_..._v` booleans).  
**Practice:** Rewrite an existing `std::enable_if_t<std::is_integral_v<T>>` function template using `std::integral<T>` and compare error output when passing a `std::string`.  
**Further reading:** [cppreference: Constraints and concepts](https://en.cppreference.com/cpp/language/constraints) and Phase 13.4 above.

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

<a id="p13-t07"></a>
#### 13.7 Phase 13 Mini-Project — 4 Hours 🟣 Advanced <!-- id: p13-t07 -->
- [ ] **Mini-Project: *Generic `FixedVector<T, N>` & Concept-Constrained Formatter***
  - **Purpose:** Apply template parameterization, variadic perfect forwarding, type traits, and C++20 Concepts in a zero-heap-allocation container.
  - **Prerequisites:** Phase 13.1–13.6.
  - **Required Features & Technical Concepts:** Class template with NTTP capacity `N`, `emplace_back` via variadic perfect forwarding, `requires` constraints for `std::copyable`/`std::movable`, and `if constexpr` optimizations for trivially copyable types.
  - **Expected Deliverable & Testing Criteria:** Header-only `FixedVector<T, N>` passing `static_assert` trait checks and runtime ASan/UBSan tests for non-trivial types (`std::string`).
  - **Optional Extensions:** Add C++20 `std::ranges` compatibility and compile-time `constexpr` `FixedVector` support.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p13-t07-s01` | Generic `FixedVector<T, N>` implementation & `static_assert` tests | Project | 4.0 |
| — | **Topic Total** |  | **4.0** |

**Phase 13 Total:** 52 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Build `FixedVector<T, N>` and convert a legacy SFINAE `std::enable_if` API to C++20 Concepts with clean compiler diagnostics on invalid types.

### Recommended Resources & Methodology
- **Resources:** *C++ Templates: The Complete Guide (2nd Ed.)*, *cppreference* `<type_traits>` & `<concepts>`, *C++ Insights* (`cppinsights.io`).
- **Methodology:** 25% reading, 40% template drills & `cppinsights.io` inspection, 20% mini-project, 15% spaced revision.

---

[← Phase 12](./12-advanced-oop-architecture.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 14 →](./14-advanced-memory-management.md)
