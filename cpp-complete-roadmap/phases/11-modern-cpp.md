---
id: phase-11
phase: 11
title: "Modern C++ (C++11, C++14, C++17, C++20, C++23, C++26 Working Draft)"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🔵 Recommended"
estimated_hours: "50"
prerequisites: "Phase 9"
depends_on: ["phase-09"]
learning_outcomes:
  - "Distinguish standardized C++ features across C++11, C++14, C++17, C++20, and C++23."
  - "Apply modern idioms (perfect forwarding, structured bindings, `if constexpr`, concepts, ranges, `std::expected`) in daily code."
  - "Track evolving C++26 proposals accurately without relying on unstandardized/unsupported syntax in production."
---

[← Phase 10](./10-data-structures-algorithms.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 12 →](./12-advanced-oop-architecture.md)

# Phase 11: Modern C++ (C++11, C++14, C++17, C++20, C++23, C++26 Working Draft)

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-11` |
| **Stage** | 3. Intermediate C++ |
| **Difficulty** | Intermediate |
| **Priority** | 🔵 Recommended |
| **Estimated Hours** | 50 |
| **Prerequisites** | Phase 9 |

## Table of Contents

- [11.1 C++11 & C++14 Core Modernization — 10 Hours 🟢 Essential](#p11-t01) (`p11-t01`)
- [11.2 C++17 Essentials — 9 Hours 🟢 Essential](#p11-t02) (`p11-t02`)
- [11.3 C++20 Paradigm Shifts — 15 Hours 🔵 Recommended](#p11-t03) (`p11-t03`)
- [11.4 C++23 Enhancements — 7 Hours 🔵 Recommended](#p11-t04) (`p11-t04`)
- [11.5 C++26 Evolving Landscape — 5 Hours ⚪ Optional](#p11-t05) (`p11-t05`)
- [11.6 Phase 11 Mini-Project — 4 Hours 🔵 Recommended](#p11-t06) (`p11-t06`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 50 Hours (~4.2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 9
- **Parallelizable With:** Phase 10, Phase 20, Phase 21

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
- [ ] **Other Key C++20:** Three-way comparison (`<=>` spaceship operator), `consteval` & `constinit`, designated initializers (aggregates only, declaration order required), `std::format`, `std::span`, `std::jthread` & `std::stop_token`.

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
- [ ] **Standardization Status Distinction (Published Standard vs. Working Draft vs. Experimental Support):**
  - *Published ISO Standards:* C++11, C++14, C++17, C++20, C++23 (officially published ISO standards with broad compiler support).
  - *Voted into the C++26 Working Draft (NOT yet a published ISO standard; compiler/stdlib support varies from experimental to absent):*
    - **Static Reflection (`P2996`):** Adopted into the C++26 Working Draft in **June 2025** (`<meta>`, `^^` reflection operator, `[: :]` splicers). Currently available only via experimental flags/forks (e.g., GCC 16 `-freflection` or experimental Clang `p2996` forks)—**not production-ready**.
    - **Contracts (`P2900`):** Preconditions/postconditions and `contract_assert` voted into the C++26 Working Draft; implementation support remains experimental/incomplete.
    - **`std::execution` (`P2300`):** `sender`/`receiver` asynchronous execution model voted into the C++26 Working Draft; standard-library shipping coverage is still emerging.
    - **Other Working-Draft Additions:** Hazard pointers (`P2530`), RCU, `= delete("reason")`, pack indexing, placeholder `_`, and `<simd>` (`P1928`).
  - *Rule for Production Codebases:* Working-draft adoption means WG21 has accepted the wording into the draft standard—it does **not** mean universal compiler availability or final publication stability.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p11-t05-s01` | Reviewing C++26 working-draft features (`std::execution`, Contracts, RCU) | Theory | 3.0 |
| `p11-t05-s02` | C++26 Working Draft Reflection (`P2996`) & checking `cppreference` compiler support matrices | Theory | 2.0 |
| — | **Topic Total** |  | **5.0** |

<a id="p11-t06"></a>
#### 11.6 Phase 11 Mini-Project — 4 Hours 🔵 Recommended <!-- id: p11-t06 -->
- [ ] **Mini-Project: *C++20/23 Log Analyzer & Modernizer***
  - **Purpose:** Apply modern C++ idioms end-to-end by refactoring a C++98-style log processor into idiomatic C++20/23.
  - **Prerequisites:** Phase 11.1–11.4.
  - **Required Features & Technical Concepts:** `std::string_view`, structured bindings, `if constexpr`, `std::ranges`/`views` filtering pipeline, `std::format`, and `std::expected` error returns.
  - **Expected Deliverable & Testing Criteria:** Warning-free C++20/23 build passing ASan/UBSan with unit assertions on malformed log lines.
  - **Optional Extensions:** Add C++20 `<=>` three-way comparison on log timestamps and a custom C++20 Concept for filter predicates.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p11-t06-s01` | C++20/23 Log Analyzer & Modernizer implementation & tests | Project | 4.0 |
| — | **Topic Total** |  | **4.0** |

**Phase 11 Total:** 50 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Modernize a legacy C++98/03-style codebase into idiomatic C++20/23 using smart pointers, `std::string_view`, structured bindings, `std::ranges`, `std::format`, and `std::expected`, without using unstandardized C++26 working-draft features in production targets.

### Recommended Resources & Methodology
- **Resources:** *Effective Modern C++* (Scott Meyers), *A Tour of C++ (3rd Ed.)*, *cppreference* Compiler Support Matrix (`en.cppreference.com/w/cpp/compiler_support`).
- **Methodology:** 25% reading, 40% refactoring & feature drills, 20% mini-project, 15% spaced revision.

---

[← Phase 10](./10-data-structures-algorithms.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 12 →](./12-advanced-oop-architecture.md)
