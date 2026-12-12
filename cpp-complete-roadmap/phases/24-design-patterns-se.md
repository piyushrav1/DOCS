---
id: phase-24
phase: 24
title: "Design Patterns and Software Engineering"
stage: "4. Advanced C++"
difficulty: "Advanced"
priority: "🟣 Advanced"
estimated_hours: "32"
prerequisites: "Phase 12"
learning_outcomes:
  - "Implement classic and modern-C++ idiomatic design patterns without bloated Java-style boilerplate."
  - "Apply Pimpl, RAII, Dependency Injection, DRY, KISS, and YAGNI judiciously."
---

[← Phase 23](./23-os-low-level-programming.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 25 →](./25-advanced-cpp-internals.md)

# Phase 24: Design Patterns and Software Engineering

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-24` |
| **Stage** | 4. Advanced C++ |
| **Difficulty** | Advanced |
| **Priority** | 🟣 Advanced |
| **Estimated Hours** | 32 |
| **Prerequisites** | Phase 12 |

## Table of Contents

- [24.1 Creational Patterns — 7 Hours 🔵 Recommended](#p24-t01) (`p24-t01`)
- [24.2 Structural Patterns — 8 Hours 🟣 Advanced](#p24-t02) (`p24-t02`)
- [24.3 Behavioral Patterns — 9 Hours 🟣 Advanced](#p24-t03) (`p24-t03`)
- [24.4 Engineering Principles & Maintainability — 8 Hours 🔵 Recommended](#p24-t04) (`p24-t04`)

---


- **Difficulty Level:** Advanced
- **Estimated Duration:** 32 Hours (~2.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 12
- **Parallelizable With:** Phase 12

### Learning Objectives
- Implement classic and modern-C++ idiomatic design patterns without bloated Java-style boilerplate.
- Apply Pimpl, RAII, Dependency Injection, DRY, KISS, and YAGNI judiciously.

### Topics & Detailed Time Breakdown

<a id="p24-t01"></a>
#### 24.1 Creational Patterns — 7 Hours 🔵 Recommended <!-- id: p24-t01 -->
- [ ] **Patterns:** Factory Method, Abstract Factory, Builder, Singleton (and why global Singletons are usually an anti-pattern).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p24-t01-s01` | Factory, Abstract Factory & Builder in Modern C++ | Coding | 5.0 |
| `p24-t01-s02` | Singleton pitfalls & dependency injection alternatives | Theory/Code | 2.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p24-t02"></a>
#### 24.2 Structural Patterns — 8 Hours 🟣 Advanced <!-- id: p24-t02 -->
- [ ] **Patterns:** **Pimpl** (Pointer to Implementation — compilation firewall & ABI stability), Adapter, Decorator, Facade, Proxy.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p24-t02-s01` | Pimpl idiom with `std::unique_ptr` | Coding | 3.5 |
| `p24-t02-s02` | Adapter, Decorator, Facade & Proxy | Coding | 4.5 |
| — | **Topic Total** |  | **8.0** |

<a id="p24-t03"></a>
#### 24.3 Behavioral Patterns — 9 Hours 🟣 Advanced <!-- id: p24-t03 -->
- [ ] **Patterns:** Observer (callbacks/`std::function`), Strategy (templates or virtual), Command (undo/redo), Visitor (`std::variant` + `std::visit`), State.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p24-t03-s01` | Observer, Strategy & Command | Coding | 5.0 |
| `p24-t03-s02` | Visitor (`std::visit`) & State machine patterns | Coding | 4.0 |
| — | **Topic Total** |  | **9.0** |

<a id="p24-t04"></a>
#### 24.4 Engineering Principles & Maintainability — 8 Hours 🔵 Recommended <!-- id: p24-t04 -->
- [ ] **Principles:** DRY, KISS, YAGNI, RAII everywhere, API design, documentation, code review practices.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p24-t04-s01` | API design, refactoring & code review exercises | Practice | 8.0 |
| — | **Topic Total** |  | **8.0** |

**Phase 24 Total:** 32 Hours

### Learning Resources
- See curated references for Phase 24 in [`CPP-Resources.md`](../CPP-Resources.md).

### Completion Checklist
- [ ] Complete all topics, exercises, and projects in Phase 24 (`phase-24`).

---

[← Phase 23](./23-os-low-level-programming.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 25 →](./25-advanced-cpp-internals.md)
