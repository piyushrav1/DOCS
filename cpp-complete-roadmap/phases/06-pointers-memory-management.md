---
id: phase-06
phase: 6
title: "Pointers, References and Memory Management"
stage: "2. Core C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "42"
prerequisites: "Phase 5"
depends_on: ["phase-05"]
learning_outcomes:
  - "Master C++ memory regions (stack, heap, static, code)."
  - "Use references and raw pointers strictly for **non-owning** access, and smart pointers (`std::unique_ptr`, `std::shared_ptr`) for **ownership** via RAII."
  - "Diagnose and eliminate memory leaks, dangling pointers, and undefined behavior."
---

[← Phase 5](./05-arrays-strings-data-handling.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 7 →](./07-object-oriented-programming.md)

# Phase 6: Pointers, References and Memory Management

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-06` |
| **Stage** | 2. Core C++ |
| **Difficulty** | Intermediate |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 42 |
| **Prerequisites** | Phase 5 |

## Table of Contents

- [6.1 Memory Layout: Stack vs Heap — 5 Hours 🟢 Essential](#p06-t01) (`p06-t01`)
- [6.2 Pointers, References & Pointer Arithmetic — 10 Hours 🟢 Essential](#p06-t02) (`p06-t02`)
- [6.3 `const` Correctness with Pointers & References — 4 Hours 🟢 Essential](#p06-t03) (`p06-t03`)
- [6.4 Dynamic Memory Allocation & Pitfalls — 7 Hours 🟢 Essential](#p06-t04) (`p06-t04`)
- [6.5 Smart Pointers & RAII Fundamentals (C++11/14) — 10 Hours 🟢 Essential](#p06-t05) (`p06-t05`)
- [6.6 Phase 6 Mini-Project — 6 Hours 🟢 Essential](#p06-t06) (`p06-t06`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 42 Hours (~3.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 5

### Learning Objectives
- Master C++ memory regions (stack, heap, static, code).
- Use references and raw pointers strictly for **non-owning** access, and smart pointers (`std::unique_ptr`, `std::shared_ptr`) for **ownership** via RAII.
- Diagnose and eliminate memory leaks, dangling pointers, and undefined behavior.

### Topics & Detailed Time Breakdown

<a id="p06-t01"></a>
#### 6.1 Memory Layout: Stack vs Heap — 5 Hours 🟢 Essential <!-- id: p06-t01 -->
- [ ] **Process Memory Segments:** Text/code, data/BSS, stack (automatic, LIFO, fast), heap/free store (dynamic, manual/RAII).
- [ ] **Stack Frames & Overflow:** Frame allocation, lifetime tying to scope.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p06-t01-s01` | Program memory layout (code, static, stack, heap) | Theory | 2.5 |
| `p06-t01-s02` | Stack frames, stack overflow & heap trade-offs | Theory/Code | 2.5 |
| — | **Topic Total** |  | **5.0** |

<a id="p06-t02"></a>
#### 6.2 Pointers, References & Pointer Arithmetic — 10 Hours 🟢 Essential <!-- id: p06-t02 -->
- [ ] **Pointers:** Address-of (`&`), dereference (`*`), `nullptr` (never `NULL` or `0`), `void*`.
- [ ] **References:** Lvalue references (`T&`), aliasing semantics, pointer vs reference comparison.
- [ ] **Pointer Arithmetic & Multi-Level Pointers:** Incrementing pointers, array indexing equivalence, pointers to pointers (`T**`).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p06-t02-s01` | Introduction to pointers, `&`, `*`, and `nullptr` | Coding | 3.0 |
| `p06-t02-s02` | References & pointer vs reference guidelines | Theory/Code | 2.5 |
| `p06-t02-s03` | Pointer arithmetic & `T**` (pointers to pointers) | Coding | 2.5 |
| `p06-t02-s04` | Pointer tracing & debugging exercises | Exercises | 2.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p06-t03"></a>
#### 6.3 `const` Correctness with Pointers & References — 4 Hours 🟢 Essential <!-- id: p06-t03 -->
- [ ] **Pointer Constness:** `const T*` (pointer to const), `T* const` (const pointer), `const T* const`.
- [ ] **East vs West `const`:** Reading declarations right-to-left.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p06-t03-s01` | Pointer to const vs const pointer vs const-to-const | Theory/Code | 2.5 |
| `p06-t03-s02` | `const` correctness refactoring exercises | Exercises | 1.5 |
| — | **Topic Total** |  | **4.0** |

<a id="p06-t04"></a>
#### 6.4 Dynamic Memory Allocation & Pitfalls — 7 Hours 🟢 Essential <!-- id: p06-t04 -->
- [ ] **Manual Allocation:** `new` / `delete`, `new[]` / `delete[]` (understanding mechanics, even though smart pointers are preferred).
- [ ] **Memory Bugs:** Memory leaks, dangling pointers, double-free, use-after-free, buffer overflows, Undefined Behavior (UB).
- [ ] **Sanitizer Quickstart (ASan & UBSan):** Enabling compiler runtime checks early (advanced sanitizer tooling, TSan, MSan, and Valgrind are covered in Phase 20).

##### Concept Spotlight: AddressSanitizer & UndefinedBehaviorSanitizer Quickstart

**What it is:** Compiler-inserted runtime checks (`-fsanitize=address,undefined` on GCC/Clang; `/fsanitize=address` on MSVC) that catch memory errors and undefined behavior immediately when your program runs.  
**Why it matters:** Memory leaks, out-of-bounds writes, and use-after-free bugs often appear to "work" silently without sanitizers—turning into catastrophic crashes later.  
**Prerequisites:** Phase 1.2 (compiler flags), Phase 6.4 (dynamic allocation & UB).  
**Example & Compilation:**
```cpp
#include <iostream>
int main() {
    int* p = new int{42};
    delete p;
    // std::cout << *p << '\n'; // Triggers ASan heap-use-after-free if uncommented
    return 0;
}
```
```bash
# GCC / Clang (Linux/macOS/MinGW-Clang):
g++ -std=c++20 -g -O1 -fsanitize=address,undefined main.cpp -o app && ./app
# MSVC (Developer Command Prompt):
cl /std:c++20 /Zi /fsanitize=address main.cpp
```
**Common mistakes:** Running sanitizers without `-g` (missing file/line numbers in stack traces) or treating "it compiled without warnings" as proof of memory safety.  
**Practice:** Intentionally create a 1-byte heap buffer overflow and a missing `delete`, observe the ASan report, then fix both.  
**Further reading:** [Clang AddressSanitizer Docs](https://clang.llvm.org/docs/AddressSanitizer.html), Phase 20.2 (Sanitizers & Dynamic Analysis).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p06-t04-s01` | `new`/`delete` and `new[]`/`delete[]` mechanics | Coding | 2.5 |
| `p06-t04-s02` | Memory leaks, dangling pointers & double-free | Theory/Code | 2.5 |
| `p06-t04-s03` | Sanitizer Quickstart (ASan & UBSan compilation & diagnosis) | Practice | 2.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p06-t05"></a>
#### 6.5 Smart Pointers & RAII Fundamentals (C++11/14) — 10 Hours 🟢 Essential <!-- id: p06-t05 -->
- [ ] **RAII (Resource Acquisition Is Initialization):** Tying resource lifetime to object scope.
- [ ] **`std::unique_ptr`:** Exclusive ownership, `std::make_unique` (C++14), `std::move` ownership transfer.
- [ ] **`std::shared_ptr` & `std::weak_ptr`:** Reference counting, `std::make_shared`, breaking cyclic references with `weak_ptr`.
- [ ] **Ownership Rules:** Raw pointers/references = non-owning observers; smart pointers = owning.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p06-t05-s01` | RAII principle & object lifetime | Theory/Code | 2.0 |
| `p06-t05-s02` | `std::unique_ptr` & `std::make_unique` | Coding | 3.5 |
| `p06-t05-s03` | `std::shared_ptr`, `std::weak_ptr` & cycle breaking | Coding | 3.0 |
| `p06-t05-s04` | Smart pointer ownership refactoring exercises | Exercises | 1.5 |
| — | **Topic Total** |  | **10.0** |

<a id="p06-t06"></a>
#### 6.6 Phase 6 Mini-Project — 6 Hours 🟢 Essential <!-- id: p06-t06 -->
- [ ] **Mini-Project:** *Simple Banking Application* (Dynamic account registry using `std::unique_ptr`, transaction history, deposit/withdraw/transfer, zero memory leaks verified with ASan).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p06-t06-s01` | Simple Banking Application implementation & ASan verification | Project | 6.0 |
| — | **Topic Total** |  | **6.0** |

**Phase 6 Total:** 42 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Pass AddressSanitizer (`-fsanitize=address,undefined`) with zero leaks or UB on the Banking Application, using zero raw `new`/`delete` calls.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 12 & 22; *C++ Core Guidelines* (Resource Management R.1–R.37).
- **Methodology:** 25% reading, 40% exercises + sanitizer runs, 35% project.

---

[← Phase 5](./05-arrays-strings-data-handling.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 7 →](./07-object-oriented-programming.md)
