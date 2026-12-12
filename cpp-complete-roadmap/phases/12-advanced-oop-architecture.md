---
id: phase-12
phase: 12
title: "Advanced Object-Oriented Design and Software Architecture"
stage: "4. Advanced C++"
difficulty: "Advanced"
priority: "🟣 Advanced"
estimated_hours: "32"
prerequisites: "Phase 11"
depends_on: ["phase-11"]
learning_outcomes:
  - "Apply SOLID principles without over-engineering."
  - "Choose between runtime polymorphism (virtual dispatch), type erasure, and static polymorphism (CRTP/Concepts)."
  - "Structure medium-to-large C++ applications using modular, layered, clean, and event-driven architectures."
---

[← Phase 11](./11-modern-cpp.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 13 →](./13-templates-generic-programming.md)

# Phase 12: Advanced Object-Oriented Design and Software Architecture

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-12` |
| **Stage** | 4. Advanced C++ |
| **Difficulty** | Advanced |
| **Priority** | 🟣 Advanced |
| **Estimated Hours** | 32 |
| **Prerequisites** | Phase 11 |

## Table of Contents

- [12.1 SOLID Principles in Modern C++ — 8 Hours 🟣 Advanced](#p12-t01) (`p12-t01`)
- [12.2 Composition, Type Erasure & Polymorphism Trade-offs — 8 Hours 🟣 Advanced](#p12-t02) (`p12-t02`)
- [12.3 Software Architecture Styles — 10 Hours 🟣 Advanced](#p12-t03) (`p12-t03`)
- [12.4 Phase 12 Architecture Refactoring Project — 6 Hours 🟣 Advanced](#p12-t04) (`p12-t04`)

---


- **Difficulty Level:** Advanced
- **Estimated Duration:** 32 Hours (~2.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 13, Phase 15

### Learning Objectives
- Apply SOLID principles without over-engineering.
- Choose between runtime polymorphism (virtual dispatch), type erasure, and static polymorphism (CRTP/Concepts).
- Structure medium-to-large C++ applications using modular, layered, clean, and event-driven architectures.

### Topics & Detailed Time Breakdown

<a id="p12-t01"></a>
#### 12.1 SOLID Principles in Modern C++ — 8 Hours 🟣 Advanced <!-- id: p12-t01 -->
- [ ] **S:** Single Responsibility Principle (cohesive classes, small interfaces).
- [ ] **O:** Open/Closed Principle (extensibility via interfaces, templates, or std::variant).
- [ ] **L:** Liskov Substitution Principle (behavioral subtyping, preconditions/postconditions).
- [ ] **I:** Interface Segregation Principle (granular pure-virtual interfaces or concepts).
- [ ] **D:** Dependency Inversion Principle (injecting abstractions via constructors/templates).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p12-t01-s01` | SRP, OCP & LSP with C++ examples | Theory/Code | 4.0 |
| `p12-t01-s02` | ISP & DIP in C++ (virtual vs template injection) | Coding | 4.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p12-t02"></a>
#### 12.2 Composition, Type Erasure & Polymorphism Trade-offs — 8 Hours 🟣 Advanced <!-- id: p12-t02 -->
- [ ] **Composition over Inheritance:** Value semantics vs reference/pointer semantics.
- [ ] **Type Erasure:** How `std::function` / `std::any` work; implementing a custom `Drawable` value-type wrapper (Sean Parent's Runtime Polymorphism idiom).
- [ ] **Closed vs Open Sets:** `std::variant` + `std::visit` vs virtual inheritance.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p12-t02-s01` | Value semantics & `std::variant` vs inheritance | Theory/Code | 3.5 |
| `p12-t02-s02` | Custom type erasure wrapper implementation | Coding | 4.5 |
| — | **Topic Total** |  | **8.0** |

<a id="p12-t03"></a>
#### 12.3 Software Architecture Styles — 10 Hours 🟣 Advanced <!-- id: p12-t03 -->
- [ ] **Modular & Layered Architecture:** Physical vs logical design, dependency direction, avoiding circular includes.
- [ ] **Clean / Hexagonal Architecture:** Domain core isolated from I/O, databases, and UI.
- [ ] **Event-Driven Architecture:** Event queues, dispatchers, decoupled subscribers.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p12-t03-s01` | Modular, layered & physical dependency management | Theory | 4.0 |
| `p12-t03-s02` | Hexagonal/Clean & Event-Driven architecture in C++ | Theory/Code | 6.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p12-t04"></a>
#### 12.4 Phase 12 Architecture Refactoring Project — 6 Hours 🟣 Advanced <!-- id: p12-t04 -->
- [ ] **Project:** *Modular Plugin/Event System* — Refactor a monolithic app into Clean/Event-Driven modules with zero circular dependencies.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p12-t04-s01` | Architecture refactoring & dependency diagramming | Project | 6.0 |
| — | **Topic Total** |  | **6.0** |

**Phase 12 Total:** 32 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Refactor a tightly coupled multi-class hierarchy into decoupled Hexagonal/Event-Driven modules using value semantics (`std::variant`/type erasure) and dependency inversion, verified with zero circular `#include` dependencies.

### Recommended Resources & Methodology
- **Resources:** *C++ Core Guidelines* (Interfaces `I.*`, Classes `C.*`), Sean Parent's *Inheritance Is The Base Class of Evil* (GoingNative), *C++ Software Design* (Klaus Iglberger).
- **Methodology:** 25% reading, 30% architecture diagramming & exercises, 30% refactoring project, 15% spaced review.

---

[← Phase 11](./11-modern-cpp.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 13 →](./13-templates-generic-programming.md)
