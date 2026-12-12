---
id: phase-07
phase: 7
title: "Object-Oriented Programming"
stage: "2. Core C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "48"
prerequisites: "Phase 6"
learning_outcomes:
  - "Design encapsulated, invariant-preserving C++ classes."
  - "Implement the Rule of Zero, Rule of Three, and Rule of Five correctly."
  - "Apply inheritance and runtime polymorphism cleanly, knowing when to prefer composition."
---

[← Phase 6](./06-pointers-memory-management.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 8 →](./08-intermediate-cpp-features.md)

# Phase 7: Object-Oriented Programming

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-07` |
| **Stage** | 2. Core C++ |
| **Difficulty** | Intermediate |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 48 |
| **Prerequisites** | Phase 6 |

## Table of Contents

- [7.1 Classes, Objects & Encapsulation — 7 Hours 🟢 Essential](#p07-t01) (`p07-t01`)
- [7.2 Constructors, Destructors & Special Member Functions — 10 Hours 🟢 Essential](#p07-t02) (`p07-t02`)
- [7.3 `const` Member Functions, `static` & `friend` — 5 Hours 🟢 Essential](#p07-t03) (`p07-t03`)
- [7.4 Inheritance & Class Hierarchies — 9 Hours 🟢 Essential](#p07-t04) (`p07-t04`)
- [7.5 Polymorphism, Virtual Functions & Vtables — 9 Hours 🟢 Essential](#p07-t05) (`p07-t05`)
- [7.6 Phase 7 Project — 8 Hours 🟢 Essential](#p07-t06) (`p07-t06`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 48 Hours (~4 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 6

### Learning Objectives
- Design encapsulated, invariant-preserving C++ classes.
- Implement the Rule of Zero, Rule of Three, and Rule of Five correctly.
- Apply inheritance and runtime polymorphism cleanly, knowing when to prefer composition.

### Topics & Detailed Time Breakdown

<a id="p07-t01"></a>
#### 7.1 Classes, Objects & Encapsulation — 7 Hours 🟢 Essential <!-- id: p07-t01 -->
- [ ] **Classes vs Structs:** Default access (`private` vs `public`), invariants, member functions.
- [ ] **Access Modifiers:** `public`, `private`, `protected`; getters/setters vs behavioral methods.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p07-t01-s01` | Class anatomy, encapsulation & invariants | Theory/Code | 3.5 |
| `p07-t01-s02` | Member functions, header/source class split | Coding | 3.5 |
| — | **Topic Total** |  | **7.0** |

<a id="p07-t02"></a>
#### 7.2 Constructors, Destructors & Special Member Functions — 10 Hours 🟢 Essential <!-- id: p07-t02 -->
- [ ] **Constructors:** Default, parameterized, delegating constructors, member initializer lists, `explicit`.
- [ ] **Destructors:** Cleanup, deterministic destruction order.
- [ ] **Copy & Move Control:** Copy constructor, copy assignment, move constructor, move assignment, Rule of Zero / Three / Five, `= default`, `= delete`, `this` pointer.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p07-t02-s01` | Constructors, member initializer lists & `explicit` | Coding | 3.0 |
| `p07-t02-s02` | Destructors & RAII class design | Coding | 2.0 |
| `p07-t02-s03` | Copy/move constructors, assignment & Rule of 0/3/5 | Theory/Code | 3.5 |
| `p07-t02-s04` | `this` pointer & self-assignment safety | Exercises | 1.5 |
| — | **Topic Total** |  | **10.0** |

<a id="p07-t03"></a>
#### 7.3 `const` Member Functions, `static` & `friend` — 5 Hours 🟢 Essential <!-- id: p07-t03 -->
- [ ] **`const` Methods:** Logical vs bitwise constness, `const` overloading.
- [ ] **`static` Members:** Class-wide data (`inline static` C++17) and static methods.
- [ ] **`friend`:** Friend functions/classes and when they are appropriate (e.g., `operator<<`).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p07-t03-s01` | `const` member functions & `mutable` | Coding | 2.0 |
| `p07-t03-s02` | `static` data members & member functions | Coding | 1.5 |
| `p07-t03-s03` | `friend` declarations & encapsulation trade-offs | Theory/Code | 1.5 |
| — | **Topic Total** |  | **5.0** |

<a id="p07-t04"></a>
#### 7.4 Inheritance & Class Hierarchies — 9 Hours 🟢 Essential <!-- id: p07-t04 -->
- [ ] **Inheritance Modes:** `public`, `protected`, `private` inheritance; `is-a` vs `has-a` (composition).
- [ ] **Hierarchy Types:** Single, multilevel, hierarchical, multiple inheritance.
- [ ] **Diamond Problem:** Ambiguity and `virtual` base classes.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p07-t04-s01` | Single & multilevel inheritance, constructor/destructor order | Coding | 3.5 |
| `p07-t04-s02` | Multiple inheritance & the diamond problem (`virtual` inheritance) | Theory/Code | 3.0 |
| `p07-t04-s03` | Composition vs inheritance design exercises | Exercises | 2.5 |
| — | **Topic Total** |  | **9.0** |

<a id="p07-t05"></a>
#### 7.5 Polymorphism, Virtual Functions & Vtables — 9 Hours 🟢 Essential <!-- id: p07-t05 -->
- [ ] **Virtual Dispatch:** `virtual`, `override` (C++11), `final` (C++11), object slicing.
- [ ] **Abstract Classes:** Pure virtual functions (`= 0`), interfaces, **virtual destructors** (mandatory for polymorphic bases).
- [ ] **Under the Hood:** Vtables and `vptr` conceptual model and cost.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p07-t05-s01` | `virtual`, `override`, `final` & object slicing | Coding | 3.5 |
| `p07-t05-s02` | Pure virtual functions, interfaces & virtual destructors | Coding | 3.5 |
| `p07-t05-s03` | Vtables, `vptr` & dynamic dispatch cost | Theory | 2.0 |
| — | **Topic Total** |  | **9.0** |

<a id="p07-t06"></a>
#### 7.6 Phase 7 Project — 8 Hours 🟢 Essential <!-- id: p07-t06 -->
- [ ] **Project:** *Library Management System* (Polymorphic `LibraryItem` hierarchy: `Book`, `Magazine`, `DigitalMedia`; `Member`, `Library` composition; borrowing/returning with smart pointers).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p07-t06-s01` | Library Management System design, implementation & testing | Project | 8.0 |
| — | **Topic Total** |  | **8.0** |

**Phase 7 Total:** 48 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Library Management System compiles cleanly, uses `override` and virtual destructors on polymorphic bases, follows Rule of Zero where possible, and passes ASan.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 14, 15, 24, 25; *A Tour of C++* (Ch. 4–5).
- **Methodology:** 25% reading, 45% coding/exercises, 30% project.
---

[← Phase 6](./06-pointers-memory-management.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 8 →](./08-intermediate-cpp-features.md)
