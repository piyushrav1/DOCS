---
id: phase-05
phase: 5
title: "Arrays, Strings and Data Handling"
stage: "2. Core C++"
difficulty: "Beginner"
priority: "🟢 Essential"
estimated_hours: "34"
prerequisites: "Phase 4"
learning_outcomes:
  - "Prefer `std::array`, `std::vector`, `std::string`, and `std::string_view` over raw C-style arrays and null-terminated strings."
  - "Model domain data cleanly using `enum class`, `struct`, and modern sum types (`std::optional`, `std::variant`)."
---

[← Phase 4](./04-functions.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 6 →](./06-pointers-memory-management.md)

# Phase 5: Arrays, Strings and Data Handling

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-05` |
| **Stage** | 2. Core C++ |
| **Difficulty** | Beginner |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 34 |
| **Prerequisites** | Phase 4 |

## Table of Contents

- [5.1 Arrays & Contiguous Sequences — 9 Hours 🟢 Essential](#p05-t01) (`p05-t01`)
- [5.2 Strings & String Views — 8 Hours 🟢 Essential](#p05-t02) (`p05-t02`)
- [5.3 Enumerations, Structures, Unions & Type Aliases — 7 Hours 🟢 Essential](#p05-t03) (`p05-t03`)
- [5.4 Modern Sum & Optional Types (C++17) — 5 Hours 🔵 Recommended](#p05-t04) (`p05-t04`)
- [5.5 Phase 5 Mini-Project — 5 Hours 🟢 Essential](#p05-t05) (`p05-t05`)

---


- **Difficulty Level:** Beginner
- **Estimated Duration:** 34 Hours (~3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 4

### Learning Objectives
- Prefer `std::array`, `std::vector`, `std::string`, and `std::string_view` over raw C-style arrays and null-terminated strings.
- Model domain data cleanly using `enum class`, `struct`, and modern sum types (`std::optional`, `std::variant`).

### Topics & Detailed Time Breakdown

<a id="p05-t01"></a>
#### 5.1 Arrays & Contiguous Sequences — 9 Hours 🟢 Essential <!-- id: p05-t01 -->
- [ ] **C-Style Arrays:** Fixed-size arrays, array-to-pointer decay, out-of-bounds UB.
- [ ] **`std::array` (C++11):** Fixed-size zero-overhead container, `.size()`, `.at()`.
- [ ] **`std::vector`:** Dynamic arrays, `.push_back()`, `.emplace_back()`, `.size()`, `.capacity()`, `.reserve()`.
- [ ] **Multidimensional Arrays:** 2D `std::vector<std::vector<T>>` vs flattened 1D indexing.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p05-t01-s01` | C-style arrays & array decay pitfalls | Theory/Code | 2.0 |
| `p05-t01-s02` | `std::array` & safe indexing | Coding | 2.0 |
| `p05-t01-s03` | `std::vector` basics, capacity & iteration | Coding | 3.0 |
| `p05-t01-s04` | Multidimensional arrays & matrix exercises | Exercises | 2.0 |
| — | **Topic Total** |  | **9.0** |

<a id="p05-t02"></a>
#### 5.2 Strings & String Views — 8 Hours 🟢 Essential <!-- id: p05-t02 -->
- [ ] **C-Style Strings:** `char[]`, null terminator `'\0'`, `<cstring>` hazards.
- [ ] **`std::string`:** Concatenation, substrings, searching, `std::getline`, SSO (Small String Optimization) concept.
- [ ] **`std::string_view` (C++17):** Non-owning string slices, avoiding copies, dangling view lifetime danger.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p05-t02-s01` | C-style strings & null-termination pitfalls | Theory/Code | 1.5 |
| `p05-t02-s02` | `std::string` operations & `std::getline` | Coding | 3.0 |
| `p05-t02-s03` | `std::string_view` & lifetime rules | Theory/Code | 2.0 |
| `p05-t02-s04` | String parsing & manipulation exercises | Exercises | 1.5 |
| — | **Topic Total** |  | **8.0** |

<a id="p05-t03"></a>
#### 5.3 Enumerations, Structures, Unions & Type Aliases — 7 Hours 🟢 Essential <!-- id: p05-t03 -->
- [ ] **Enumerations:** Unscoped `enum` vs scoped `enum class` (C++11).
- [ ] **Structures (`struct`):** Member variables, aggregate initialization, designated initializers (C++20).
- [ ] **Unions:** C-style `union` mechanics and why `std::variant` is safer.
- [ ] **Type Aliases:** `using` vs `typedef`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p05-t03-s01` | `enum` vs `enum class` | Coding | 1.5 |
| `p05-t03-s02` | `struct`, aggregate init & C++20 designated initializers | Coding | 2.5 |
| `p05-t03-s03` | `union` mechanics & `using` type aliases | Theory/Code | 1.5 |
| `p05-t03-s04` | Data modeling exercises | Exercises | 1.5 |
| — | **Topic Total** |  | **7.0** |

<a id="p05-t04"></a>
#### 5.4 Modern Sum & Optional Types (C++17) — 5 Hours 🔵 Recommended <!-- id: p05-t04 -->
- [ ] **`std::optional`:** Representing nullable/absent values without sentinel values (`-1`, `nullptr`).
- [ ] **`std::variant`:** Type-safe tagged union + `std::visit`.
- [ ] **`std::any`:** Type-safe container for single values of any copy-constructible type (and when to avoid it).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p05-t04-s01` | `std::optional` for optional return values | Coding | 2.0 |
| `p05-t04-s02` | `std::variant` & `std::visit` | Coding | 2.0 |
| `p05-t04-s03` | `std::any` & trade-offs | Theory/Code | 1.0 |
| — | **Topic Total** |  | **5.0** |

<a id="p05-t05"></a>
#### 5.5 Phase 5 Mini-Project — 5 Hours 🟢 Essential <!-- id: p05-t05 -->
- [ ] **Mini-Project:** *Student Management System* (`struct Student`, `enum class Grade`, `std::vector`, `std::optional` search, add/update/list/GPA calculation).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p05-t05-s01` | Student Management System implementation & testing | Project | 5.0 |
| — | **Topic Total** |  | **5.0** |

**Phase 5 Total:** 34 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Complete the Student Management System using `std::vector`, `std::string`, `std::string_view` for read-only string params, `enum class`, and `std::optional` for lookups.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 13, 16, 17; *cppreference* `<vector>`, `<string_view>`, `<optional>`.
- **Methodology:** 25% reading, 45% exercises, 30% project.
---

[← Phase 4](./04-functions.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 6 →](./06-pointers-memory-management.md)
