---
id: phase-07
phase: 7
title: "Object-Oriented Programming"
stage: "2. Core C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "50"
prerequisites: "Phase 6"
depends_on: ["phase-06"]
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
| **Estimated Hours** | 50 |
| **Prerequisites** | Phase 6 |

## Table of Contents

- [7.1 Classes, Objects & Encapsulation — 7 Hours 🟢 Essential](#p07-t01) (`p07-t01`)
- [7.2 Constructors, Destructors & Special Member Functions — 10 Hours 🟢 Essential](#p07-t02) (`p07-t02`)
- [7.3 `const` Member Functions, `static` & `friend` — 6 Hours 🟢 Essential](#p07-t03) (`p07-t03`)
- [7.4 Inheritance & Class Hierarchies — 9 Hours 🟢 Essential](#p07-t04) (`p07-t04`)
- [7.5 Polymorphism, Virtual Functions & Vtables — 10 Hours 🟢 Essential](#p07-t05) (`p07-t05`)
- [7.6 Phase 7 Project — 8 Hours 🟢 Essential](#p07-t06) (`p07-t06`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 50 Hours (~4.2 weeks at 2 hrs/day)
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
#### 7.3 `const` Member Functions, `static` & `friend` — 6 Hours 🟢 Essential <!-- id: p07-t03 -->
- [ ] **`const` Methods:** Logical vs bitwise constness, `const` overloading.
- [ ] **`static` Members:** Class-wide data (`inline static` C++17) and static methods.
- [ ] **Static Initialization Order Fiasco & Magic Statics:** Cross-translation-unit global initialization pitfalls and the Construct-On-First-Use idiom.
- [ ] **`friend`:** Friend functions/classes and when they are appropriate (e.g., `operator<<`).

##### Concept Spotlight: Static Initialization Order Fiasco & Magic Statics

**What it is:** Dynamic initialization of non-local `static` / global variables across separate `.cpp` translation units occurs in an **unspecified order**. Accessing a global defined in `b.cpp` from a global constructor in `a.cpp` causes subtle UB.  
**Why it matters:** Uninitialized or partially constructed globals cause crashes before `main()` even starts.  
**Prerequisites:** Phase 4.4 (multi-file `.cpp`), Phase 7.3 (`static` members).  
**Example (Construct-On-First-Use Idiom):**
```cpp
#include <string>

// Safe: C++11 guarantees thread-safe initialization of function-local statics ("Magic Statics")
const std::string& app_name() {
    static const std::string name = "CppRoadmapApp";
    return name;
}
```
**Common mistakes:** Creating global objects in separate `.cpp` files that depend on each other at startup (or ignoring destruction-order issues if they outlive dependencies). Prefer dependency injection, `constinit`/`constexpr` (C++20), or Construct-On-First-Use.  
**Practice:** Create two `.cpp` files with cross-dependent globals to observe initialization order issues, then fix using a function-local static accessor.  
**Further reading:** [C++ Core Guidelines I.2 / I.3](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#i2-avoid-non-const-global-variables), [cppreference: Storage duration](https://en.cppreference.com/cpp/language/storage_duration).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p07-t03-s01` | `const` member functions & `mutable` | Coding | 2.0 |
| `p07-t03-s02` | `static` data members & Static Init Order Fiasco | Theory/Code | 2.5 |
| `p07-t03-s03` | `friend` declarations & encapsulation trade-offs | Theory/Code | 1.5 |
| — | **Topic Total** |  | **6.0** |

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
#### 7.5 Polymorphism, Virtual Functions & Vtables — 10 Hours 🟢 Essential <!-- id: p07-t05 -->
- [ ] **Virtual Dispatch:** `virtual`, `override` (C++11), `final` (C++11), object slicing.
- [ ] **Abstract Classes:** Pure virtual functions (`= 0`), interfaces, **virtual destructors** (mandatory for polymorphic bases).
- [ ] **Virtual Dispatch in Constructors & Destructors:** Why virtual calls during construction/destruction resolve to the current class, never the derived class.
- [ ] **Under the Hood:** Vtables and `vptr` conceptual model and cost.

##### Concept Spotlight: Virtual Dispatch During Construction & Destruction

**What it is:** Inside a base class constructor or destructor, the derived subobject either has not been constructed yet or has already been destroyed. Therefore, C++ restricts dynamic dispatch to the **currently executing class**.  
**Why it matters:** Calling a virtual `log()` or `init()` method from a base constructor silently invokes `Base::log()` instead of `Derived::log()`, and calling a pure virtual function there causes Undefined Behavior (often a pure-virtual crash).  
**Prerequisites:** Phase 7.4 (inheritance order), Phase 7.5 (`virtual` functions).  
**Example:**
```cpp
#include <iostream>

struct Base {
    Base() { identify(); } // Always calls Base::identify(), never Derived::identify()!
    virtual ~Base() = default;
    virtual void identify() const { std::cout << "Base\n"; }
};

struct Derived : Base {
    void identify() const override { std::cout << "Derived\n"; }
};

int main() {
    Derived d; // Prints "Base"
}
```
**Common mistakes:** Trying to do two-phase polymorphic setup inside a base constructor instead of using a factory function or passing configuration into the constructor.  
**Practice:** Run the snippet above, then refactor it to use a factory function `make_derived()` that calls `identify()` after construction completes.  
**Further reading:** [C++ Core Guidelines C.82](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#c82-dont-call-virtual-functions-in-constructors-and-destructors), [cppreference: `virtual`](https://en.cppreference.com/cpp/language/virtual).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p07-t05-s01` | `virtual`, `override`, `final` & object slicing | Coding | 3.5 |
| `p07-t05-s02` | Pure virtual functions, interfaces & virtual destructors | Coding | 3.5 |
| `p07-t05-s03` | Virtual dispatch in ctors/dtors, vtables & `vptr` | Theory/Code | 3.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p07-t06"></a>
#### 7.6 Phase 7 Project — 8 Hours 🟢 Essential <!-- id: p07-t06 -->
- [ ] **Project:** *Library Management System* (Polymorphic `LibraryItem` hierarchy: `Book`, `Magazine`, `DigitalMedia`; `Member`, `Library` composition; borrowing/returning with smart pointers).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p07-t06-s01` | Library Management System design, implementation & testing | Project | 8.0 |
| — | **Topic Total** |  | **8.0** |

**Phase 7 Total:** 50 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Library Management System compiles cleanly, uses `override` and virtual destructors on polymorphic bases, follows Rule of Zero where possible, and passes ASan.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 14, 15, 24, 25; *A Tour of C++* (Ch. 4–5).
- **Methodology:** 25% reading, 45% coding/exercises, 30% project.

---

[← Phase 6](./06-pointers-memory-management.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 8 →](./08-intermediate-cpp-features.md)
