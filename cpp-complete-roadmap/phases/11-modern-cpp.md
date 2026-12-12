---
id: phase-11
phase: 11
title: "Modern C++ (C++11, C++14, C++17, C++20, C++23, C++26)"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🔵 Recommended"
estimated_hours: "46"
prerequisites: "Phase 9"
learning_outcomes:
  - "Distinguish standardized C++ features across C++11, C++14, C++17, C++20, and C++23."
  - "Apply modern idioms (perfect forwarding, structured bindings, `if constexpr`, concepts, ranges, `std::expected`) in daily code."
  - "Track evolving C++26 proposals accurately without relying on unstandardized/unsupported syntax in production."
---

[← Phase 10](./10-data-structures-algorithms.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 12 →](./12-advanced-oop-architecture.md)

# Phase 11: Modern C++ (C++11, C++14, C++17, C++20, C++23, C++26)

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-11` |
| **Stage** | 3. Intermediate C++ |
| **Difficulty** | Intermediate |
| **Priority** | 🔵 Recommended |
| **Estimated Hours** | 46 |
| **Prerequisites** | Phase 9 |

## Table of Contents

- [11.1 C++11 & C++14 Core Modernization — 10 Hours 🟢 Essential](#p11-t01) (`p11-t01`)
- [11.2 C++17 Essentials — 9 Hours 🟢 Essential](#p11-t02) (`p11-t02`)
- [11.3 C++20 Paradigm Shifts — 15 Hours 🔵 Recommended](#p11-t03) (`p11-t03`)
- [11.4 C++23 Enhancements — 7 Hours 🔵 Recommended](#p11-t04) (`p11-t04`)
- [11.5 C++26 Evolving Landscape — 5 Hours ⚪ Optional](#p11-t05) (`p11-t05`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 46 Hours (~4 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 9
- **Parallelizable With:** Phase 10, Phase 15

### Learning Objectives
- Distinguish standardized C++ features across C++11, C++14, C++17, C++20, and C++23.
- Apply modern idioms (perfect forwarding, structured bindings, `if constexpr`, concepts, ranges, `std::expected`) in daily code.
- Track evolving C++26 proposals accurately without relying on unstandardized/unsupported syntax in production.

### Topics & Detailed Time Breakdown

<a id="p11-t01"></a>
#### 11.1 C++11 & C++14 Core Modernization — 10 Hours 🟢 Essential <!-- id: p11-t01 -->
- [ ] **C++11:** Move semantics, rvalue references, forwarding references (`T&&` in deduced contexts), `std::forward`, `nullptr`, `constexpr`, `auto`, range-`for`, lambdas, smart pointers.
- [ ] **C++14:** Generic lambdas, init-captures (`[x = std::move(y)]`), `auto` return type deduction, `std::make_unique`, relaxed `constexpr`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p11-t01-s01` | Forwarding references & `std::forward` (perfect forwarding) | Theory/Code | 4.0 |
| `p11-t01-s02` | C++11/14 lambda improvements & init-captures | Coding | 3.0 |
| `p11-t01-s03` | `constexpr` evolution & type deduction nuances | Coding | 3.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p11-t02"></a>
#### 11.2 C++17 Essentials — 9 Hours 🟢 Essential <!-- id: p11-t02 -->
- [ ] **Language:** Structured bindings (`auto [k, v]`), `if constexpr`, `if`/`switch` initializers, CTAD (Class Template Argument Deduction), inline variables, fold expressions.
- [ ] **Library:** `std::string_view`, `std::optional`, `std::variant`, `std::any`, `std::filesystem`, parallel algorithms (`std::execution`).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p11-t02-s01` | Structured bindings, CTAD & `if constexpr` | Coding | 3.5 |
| `p11-t02-s02` | Fold expressions & inline variables | Coding | 2.5 |
| `p11-t02-s03` | C++17 library overview & refactoring exercises | Exercises | 3.0 |
| — | **Topic Total** |  | **9.0** |

<a id="p11-t03"></a>
#### 11.3 C++20 Paradigm Shifts — 15 Hours 🔵 Recommended <!-- id: p11-t03 -->
- [ ] **The Big Four:** **Concepts** (`requires`, `concept`), **Ranges** (`std::ranges`, `std::views`), **Coroutines** (`co_await`, `co_yield`, `co_return`), **Modules** (`export module`, `import`).
- [ ] **Other Key C++20:** Three-way comparison (`<=>` spaceship operator), `consteval` & `constinit`, designated initializers, `std::format`, `std::span`, `std::jthread` & `std::stop_token`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p11-t03-s01` | Concepts & constraints basics | Coding | 3.5 |
| `p11-t03-s02` | Ranges & views pipelines | Coding | 3.0 |
| `p11-t03-s03` | Coroutines overview & generator pattern | Theory/Code | 3.0 |
| `p11-t03-s04` | Modules (`import`/`export`), `<=>`, `consteval`/`constinit` | Theory/Code | 3.5 |
| `p11-t03-s05` | `std::format`, `std::jthread` & designated initializers | Coding | 2.0 |
| — | **Topic Total** |  | **15.0** |

<a id="p11-t04"></a>
#### 11.4 C++23 Enhancements — 7 Hours 🔵 Recommended <!-- id: p11-t04 -->
- [ ] **Library:** `std::expected<T, E>` (monadic error handling), `std::print` / `std::println`, `std::mdspan`, `std::flat_map` / `std::flat_set`, `std::ranges::to`.
- [ ] **Language:** Deducing `this` (explicit object parameters), `if consteval`, multidimensional subscript `operator[]`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p11-t04-s01` | `std::expected` & `std::print` | Coding | 3.0 |
| `p11-t04-s02` | Deducing `this` & `if consteval` | Theory/Code | 2.5 |
| `p11-t04-s03` | `std::mdspan`, `ranges::to` & compiler support check | Theory/Code | 1.5 |
| — | **Topic Total** |  | **7.0** |

<a id="p11-t05"></a>
#### 11.5 C++26 Evolving Landscape — 5 Hours ⚪ Optional <!-- id: p11-t05 -->
- [ ] **Status Awareness (Standardized vs In-Progress vs Compiler Support):**
  - *Adopted/Standardized for C++26:* Contracts (assertions/pre/post-conditions), `std::execution` (`sender`/`receiver` async model), hazard pointers & RCU, `= delete("reason")`, pack indexing, placeholder `_`.
  - *Evolving / Experimental:* Static Reflection (P2996).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p11-t05-s01` | Reviewing C++26 adopted papers (`std::execution`, Contracts, RCU) | Theory | 3.0 |
| `p11-t05-s02` | Static reflection (P2996) & checking compiler support matrices | Theory | 2.0 |
| — | **Topic Total** |  | **5.0** |

**Phase 11 Total:** 46 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Modernize a legacy C++98/03-style codebase into idiomatic C++20/23 using smart pointers, `std::string_view`, structured bindings, `std::ranges`, `std::format`, and `std::expected`.

### Learning Resources
- See curated references for Phase 11 in [`CPP-Resources.md`](../CPP-Resources.md).

---

[← Phase 10](./10-data-structures-algorithms.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 12 →](./12-advanced-oop-architecture.md)
