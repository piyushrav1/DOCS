---
id: phase-08
phase: 8
title: "Intermediate C++ Language Features"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "32"
prerequisites: "Phase 7"
depends_on: ["phase-07"]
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
| **Estimated Hours** | 32 |
| **Prerequisites** | Phase 7 |

## Table of Contents

- [8.1 Operator Overloading & User-Defined Literals — 8 Hours 🟢 Essential](#p08-t01) (`p08-t01`)
- [8.2 Move Semantics & Value Categories Intro — 10 Hours 🟢 Essential](#p08-t02) (`p08-t02`)
- [8.3 Attributes, Nested Types & Keywords — 5 Hours 🔵 Recommended](#p08-t03) (`p08-t03`)
- [8.4 Preprocessor Directives & Header Hygiene — 4 Hours 🟢 Essential](#p08-t04) (`p08-t04`)
- [8.5 Phase 8 Mini-Project — 5 Hours 🔵 Recommended](#p08-t05) (`p08-t05`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 32 Hours (~2.7 weeks at 2 hrs/day)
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
#### 8.2 Move Semantics & Value Categories Intro — 10 Hours 🟢 Essential <!-- id: p08-t02 -->
- [ ] **Lvalues vs Rvalues:** Conceptual distinction, `std::move` (cast to rvalue, does not move by itself).
- [ ] **Move Operations:** Writing a move constructor and move assignment operator (`noexcept`), moved-from state validity.
- [ ] **`noexcept` & Basic Exception Safety Primer:** Why `noexcept` matters for `std::vector` reallocation (`std::move_if_noexcept`), conditional `noexcept(expr)`, and Basic vs Strong vs Nothrow guarantees (full error-handling treatment in Phase 15).
- [ ] **Copy Elision:** RVO / NRVO and guaranteed copy elision (C++17).

##### Concept Spotlight: `noexcept`, Conditional `noexcept`, and Move Safety

**What it is:** `noexcept` declares that a function will not throw exceptions (calling `std::terminate` if one escapes). `noexcept(expr)` enables conditional non-throwing guarantees based on compile-time conditions.  
**Why it matters:** `std::vector` must preserve the **strong exception guarantee** when growing and reallocating. If your move constructor is *not* `noexcept`, `std::vector` falls back to **copying** elements instead of moving them (`std::move_if_noexcept`), silently destroying performance! Furthermore, resource-owning classes must implement the complete **Rule of Five** (or Rule of Zero) with self-assignment and self-move safety.  
**Prerequisites:** Phase 7.2 (special member functions & Rule of Five), Phase 8.2 (move semantics).  
**Example (Requires C++14 or later — uses `std::exchange`):**
```cpp
// Requires C++14 or later (uses std::exchange)
#include <cassert>
#include <utility>
#include <vector>

struct FastBuffer {
    int* data = nullptr;

    FastBuffer() = default;
    explicit FastBuffer(int v) : data(new int(v)) {}
    ~FastBuffer() { delete data; }

    FastBuffer(const FastBuffer& other)
        : data(other.data ? new int(*other.data) : nullptr) {}

    FastBuffer& operator=(const FastBuffer& other) {
        if (this == &other) return *this;
        int* copy = other.data ? new int(*other.data) : nullptr; // strong exception safety
        delete data;
        data = copy;
        return *this;
    }

    FastBuffer(FastBuffer&& other) noexcept
        : data(std::exchange(other.data, nullptr)) {}

    FastBuffer& operator=(FastBuffer&& other) noexcept {
        if (this == &other) return *this; // self-move safe
        delete data;
        data = std::exchange(other.data, nullptr);
        return *this;
    }
};

template <typename T>
void swap_if_safe(T& a, T& b) noexcept(noexcept(T(std::move(a))) && noexcept(a = std::move(b))) {
    T tmp(std::move(a));
    a = std::move(b);
    b = std::move(tmp);
}

int main() {
    FastBuffer a(10), b(20);
    swap_if_safe(a, b);
    assert(*a.data == 20 && *b.data == 10);
}
```
**Common mistakes:** Omitting `noexcept` on move constructors or move assignment operators, omitting assignment operators when defining custom copy/move constructors (breaking Rule of Five), deleting before allocating in copy assignment (breaking strong exception safety), or failing to guard against self-move (`a = std::move(a)`).  
**Practice:** Create a class logging `"Copy"` and `"Move"`, push 10 elements into a `std::vector`, and compare output with and without `noexcept` on the move constructor.  
**Further reading:** [cppreference: `noexcept` specifier](https://en.cppreference.com/cpp/language/noexcept_spec), [C++ Core Guidelines F.6](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#f6-if-your-function-must-not-throw-declare-it-noexcept).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p08-t02-s01` | Lvalues, rvalues & rvalue references (`T&&`) | Theory/Code | 3.0 |
| `p08-t02-s02` | `std::move`, move constructors & `noexcept` / `move_if_noexcept` | Coding | 5.5 |
| `p08-t02-s03` | Copy elision (RVO/NRVO) | Theory | 1.5 |
| — | **Topic Total** |  | **10.0** |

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

**Phase 8 Total:** 32 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Implement a resource-owning class (e.g., `Buffer` or `Matrix`) with Rule of Five, `noexcept` move operations, and idiomatic `operator+`, `operator==`, and `operator<<`.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 21 & 22 (Operator Overloading & Move Semantics), *cppreference* Named Casts & Attributes.
- **Methodology:** 20% reading, 45% coding & operator drills, 20% mini-project, 15% spaced revision.

---

[← Phase 7](./07-object-oriented-programming.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 9 →](./09-standard-template-library.md)
