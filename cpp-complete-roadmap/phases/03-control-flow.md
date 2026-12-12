---
id: phase-03
phase: 3
title: "Control Flow and Program Logic"
stage: "2. Core C++"
difficulty: "Beginner"
priority: "🟢 Essential"
estimated_hours: "24"
prerequisites: "Phase 2"
depends_on: ["phase-02"]
learning_outcomes:
  - "Write clear, bug-free branching and looping constructs."
  - "Prevent common pitfalls such as dangling `else`, switch fallthrough, off-by-one errors, and infinite loops."
  - "Trace and write basic recursive algorithms."
---

[← Phase 2](./02-cpp-fundamentals.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 4 →](./04-functions.md)

# Phase 3: Control Flow and Program Logic

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-03` |
| **Stage** | 2. Core C++ |
| **Difficulty** | Beginner |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 24 |
| **Prerequisites** | Phase 2 |

## Table of Contents

- [3.1 Conditional Branching — 6 Hours 🟢 Essential](#p03-t01) (`p03-t01`)
- [3.2 Loops & Iteration — 7 Hours 🟢 Essential](#p03-t02) (`p03-t02`)
- [3.3 Control Statements, Short-Circuiting & Basic Recursion — 5 Hours 🟢 Essential](#p03-t03) (`p03-t03`)
- [3.4 Phase 3 Mini-Projects — 6 Hours 🟢 Essential](#p03-t04) (`p03-t04`)

---


- **Difficulty Level:** Beginner
- **Estimated Duration:** 24 Hours (~2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 2

### Learning Objectives
- Write clear, bug-free branching and looping constructs.
- Prevent common pitfalls such as dangling `else`, switch fallthrough, off-by-one errors, and infinite loops.
- Trace and write basic recursive algorithms.

### Topics & Detailed Time Breakdown

<a id="p03-t01"></a>
#### 3.1 Conditional Branching — 6 Hours 🟢 Essential <!-- id: p03-t01 -->
- [ ] **`if` / `else if` / `else`:** Block braces best practices, `if` with initializer (C++17).
- [ ] **`switch` Statements:** Integral/enum conditions, `break`, `[[fallthrough]]` (C++17), `default` case.
- [ ] **Ternary Operator:** `cond ? a : b` and when to prefer `if/else`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p03-t01-s01` | `if`, `else if`, `else` & C++17 init-statement | Coding | 2.0 |
| `p03-t01-s02` | `switch` statements & fallthrough rules | Coding | 2.0 |
| `p03-t01-s03` | Ternary conditional expressions | Coding | 1.0 |
| `p03-t01-s04` | Branching exercises | Exercises | 1.0 |
| — | **Topic Total** |  | **6.0** |

<a id="p03-t02"></a>
#### 3.2 Loops & Iteration — 7 Hours 🟢 Essential <!-- id: p03-t02 -->
- [ ] **`for`, `while`, `do-while`:** Choosing the right loop, sentinel loops, input validation loops.
- [ ] **Nested Loops:** 2D grids, multiplication tables, pattern printing.
- [ ] **Range-Based `for` Loops (C++11):** Preview with initializer lists/strings.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p03-t02-s01` | `for` loops & off-by-one prevention | Coding | 2.0 |
| `p03-t02-s02` | `while` & `do-while` loops (input validation) | Coding | 2.0 |
| `p03-t02-s03` | Nested loops & range-based `for` preview | Coding | 2.0 |
| `p03-t02-s04` | Loop pattern & numeric exercises | Exercises | 1.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p03-t03"></a>
#### 3.3 Control Statements, Short-Circuiting & Basic Recursion — 5 Hours 🟢 Essential <!-- id: p03-t03 -->
- [ ] **Loop Control:** `break` and `continue` (and avoiding `goto`).
- [ ] **Short-Circuit Evaluation:** `&&` and `||` evaluation guarantees and side-effect safety.
- [ ] **Basic Recursion:** Base case, recursive case, call stack visualization (factorial, Fibonacci, GCD).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p03-t03-s01` | `break`, `continue` & loop control | Coding | 1.0 |
| `p03-t03-s02` | Short-circuit evaluation | Theory/Code | 1.5 |
| `p03-t03-s03` | Basic recursion & call stack tracing | Coding | 2.5 |
| — | **Topic Total** |  | **5.0** |

<a id="p03-t04"></a>
#### 3.4 Phase 3 Mini-Projects — 6 Hours 🟢 Essential <!-- id: p03-t04 -->
- [ ] **Mini-Project 1:** *Robust CLI Calculator* (menu loop, input validation, `switch`, division-by-zero guard).
- [ ] **Mini-Project 2:** *Number Guessing Game* (`<random>` Mersenne Twister `std::mt19937`, attempt counter, replay loop).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p03-t04-s01` | Robust CLI Calculator | Project | 3.0 |
| `p03-t04-s02` | Number Guessing Game (with `<random>`) | Project | 3.0 |
| — | **Topic Total** |  | **6.0** |

**Phase 3 Total:** 24 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Both mini-projects handle invalid non-numeric `std::cin` input gracefully without entering infinite loops (`std::cin.clear()`, `std::cin.ignore()`).

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapter 8 (Control Flow), *cppreference* `<random>`.
- **Methodology:** 20% reading, 45% coding drills, 35% mini-projects.

---

[← Phase 2](./02-cpp-fundamentals.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 4 →](./04-functions.md)
