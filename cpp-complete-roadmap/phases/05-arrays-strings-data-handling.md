---
id: phase-05
phase: 5
title: "Arrays, Strings and Data Handling"
stage: "2. Core C++"
difficulty: "Beginner"
priority: "🟢 Essential"
estimated_hours: "36"
prerequisites: "Phase 4"
depends_on: ["phase-04"]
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
| **Estimated Hours** | 36 |
| **Prerequisites** | Phase 4 |

## Table of Contents

- [5.1 Arrays & Contiguous Sequences — 10 Hours 🟢 Essential](#p05-t01) (`p05-t01`)
- [5.2 Strings & String Views — 9 Hours 🟢 Essential](#p05-t02) (`p05-t02`)
- [5.3 Enumerations, Structures, Unions & Type Aliases — 7 Hours 🟢 Essential](#p05-t03) (`p05-t03`)
- [5.4 Modern Sum & Optional Types (C++17) — 5 Hours 🔵 Recommended](#p05-t04) (`p05-t04`)
- [5.5 Phase 5 Mini-Project — 5 Hours 🟢 Essential](#p05-t05) (`p05-t05`)

---


- **Difficulty Level:** Beginner
- **Estimated Duration:** 36 Hours (~3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 4

### Learning Objectives
- Prefer `std::array`, `std::vector`, `std::string`, and `std::string_view` over raw C-style arrays and null-terminated strings.
- Model domain data cleanly using `enum class`, `struct`, and modern sum types (`std::optional`, `std::variant`).

### Topics & Detailed Time Breakdown

<a id="p05-t01"></a>
#### 5.1 Arrays & Contiguous Sequences — 10 Hours 🟢 Essential <!-- id: p05-t01 -->
- [ ] **C-Style Arrays:** Fixed-size arrays, array-to-pointer decay, out-of-bounds UB.
- [ ] **`std::array` (C++11):** Fixed-size zero-overhead container, `.size()`, `.at()`.
- [ ] **`std::vector`:** Dynamic arrays, `.push_back()`, `.emplace_back()`, `.size()`, `.capacity()`, `.reserve()`.
- [ ] **Multidimensional Arrays:** 2D `std::vector<std::vector<T>>` vs flattened 1D indexing.
- [ ] **`std::initializer_list` & Brace-Init Overload Trap:** Understanding why `std::vector<int>{5, 1}` creates 2 elements while `std::vector<int>(5, 1)` creates 5 elements.

##### Concept Spotlight: `std::initializer_list` & Brace-Initialization Pitfalls

**What it is:** In C++, `{}` uniform initialization prevents narrowing conversions, but when a class has a constructor taking `std::initializer_list<T>`, brace syntax strongly prefers that overload over other constructors.  
**Why it matters:** Writing `std::vector<int> v{5, 1}` when intending "5 copies of `1`" silently creates `{5, 1}` instead—a classic bug in numeric and container code.  
**Prerequisites:** Phase 2.1 (`{}` initialization), Phase 5.1 (`std::vector`).  
**Example:**
```cpp
#include <vector>
#include <iostream>

int main() {
    std::vector<int> a(5, 1); // 5 elements: {1, 1, 1, 1, 1}
    std::vector<int> b{5, 1}; // 2 elements: {5, 1} (calls initializer_list<int>)
    // int x{3.5};            // Compile error: narrowing conversion prevented by {}
    std::cout << a.size() << " vs " << b.size() << '\n';
}
```
**Common mistakes:** Mixing `{}` and `()` indiscriminately on `std::vector`, `std::string` (`std::string{65, 'a'}` vs `(65, 'a')`), or generic template factories (`std::make_unique<std::vector<int>>(5, 1)` uses `()`).  
**Practice:** Write a small test printing `.size()` and elements for `std::vector<int>{10}`, `(10)`, `{10, 2}`, and `(10, 2)`.  
**Further reading:** [cppreference: `std::initializer_list`](https://en.cppreference.com/cpp/utility/initializer_list), [C++ Core Guidelines ES.23](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#es23-prefer-the--initializer-syntax).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p05-t01-s01` | C-style arrays & array decay pitfalls | Theory/Code | 2.0 |
| `p05-t01-s02` | `std::array` & safe indexing | Coding | 2.0 |
| `p05-t01-s03` | `std::vector` basics, capacity & `std::initializer_list` trap | Coding | 4.0 |
| `p05-t01-s04` | Multidimensional arrays & matrix exercises | Exercises | 2.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p05-t02"></a>
#### 5.2 Strings & String Views — 9 Hours 🟢 Essential <!-- id: p05-t02 -->
- [ ] **C-Style Strings:** `char[]`, null terminator `'\0'`, `<cstring>` hazards.
- [ ] **`std::string`:** Concatenation, substrings, searching, `std::getline`, SSO (Small String Optimization) concept.
- [ ] **`std::string_view` (C++17):** Non-owning string slices, avoiding copies, dangling view lifetime danger, and `data()` null-termination hazards.

##### Concept Spotlight: `std::string_view` Lifetime & Null-Termination Safety

**What it is:** `std::string_view` (`<string_view>`, C++17) is a lightweight `(pointer, length)` non-owning view over contiguous characters.  
**Why it matters:** It avoids heap allocations on read-only string parameters, but because it can slice substrings without copying, it does **not** own memory and is **not** guaranteed to be null-terminated (`'\0'`).  
**Prerequisites:** Phase 4.1 (`const&`), Phase 5.2 (`std::string`).  
**Example:**
```cpp
// Requires C++17 or later (uses <string_view>)
#include <cstdio>
#include <string>
#include <string_view>

void log_c_api(std::string_view sv) {
    // UNSAFE: std::printf("%s\n", sv.data()); // sv may NOT be null-terminated!
    std::string owned(sv);                     // Safe: guarantees '\0' for C APIs
    std::printf("%s\n", owned.c_str());
}

int main() {
    std::string full = "hello_world";
    std::string_view slice = std::string_view{full}.substr(0, 5); // "hello" (no '\0' at [5])
    log_c_api(slice);
}
```
**Common mistakes:** Returning a `std::string_view` bound to a temporary `std::string` (dangling view = UB), or passing `sv.data()` directly to `printf`/`fopen`/`atoi`.  
**Practice:** Write a `trim_whitespace(std::string_view)` function and verify with a sliced string that `sv.data()` reads past the slice unless converted to `std::string` or bounded by `sv.size()`.  
**Further reading:** [cppreference: `std::basic_string_view`](https://en.cppreference.com/cpp/string/basic_string_view), [LearnCpp: `std::string_view`](https://www.learncpp.com/cpp-tutorial/introduction-to-stdstring_view/).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p05-t02-s01` | C-style strings & null-termination pitfalls | Theory/Code | 1.5 |
| `p05-t02-s02` | `std::string` operations & `std::getline` | Coding | 3.0 |
| `p05-t02-s03` | `std::string_view`, lifetime rules & C-interop safety | Theory/Code | 3.0 |
| `p05-t02-s04` | String parsing & manipulation exercises | Exercises | 1.5 |
| — | **Topic Total** |  | **9.0** |

<a id="p05-t03"></a>
#### 5.3 Enumerations, Structures, Unions & Type Aliases — 7 Hours 🟢 Essential <!-- id: p05-t03 -->
- [ ] **Enumerations:** Unscoped `enum` vs scoped `enum class` (C++11).
- [ ] **Structures (`struct`):** Member variables, aggregate initialization, designated initializers (C++20 — aggregates only, members must appear in **declaration order** unlike C99).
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

**Phase 5 Total:** 36 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Complete the Student Management System using `std::vector`, `std::string`, `std::string_view` for read-only string params, `enum class`, and `std::optional` for lookups.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 13, 16, 17; *cppreference* `<vector>`, `<string_view>`, `<optional>`.
- **Methodology:** 25% reading, 45% exercises, 30% project.

---

[← Phase 4](./04-functions.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 6 →](./06-pointers-memory-management.md)
