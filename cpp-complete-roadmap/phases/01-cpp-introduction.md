---
id: phase-01
phase: 1
title: "Introduction to C++ and Development Environment"
stage: "1. Foundation"
difficulty: "Beginner"
priority: "🟢 Essential"
estimated_hours: "16"
prerequisites: "Phase 0"
depends_on: ["phase-00"]
learning_outcomes:
  - "Understand C++'s evolution, design philosophy, and differences from C."
  - "Install and configure a modern C++ compiler (GCC, Clang, or MSVC) and IDE/editor."
  - "Compile, link, and run C++ programs from both the command line and an IDE with strict warning flags."
---

[← Phase 0](./00-foundations.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 2 →](./02-cpp-fundamentals.md)

# Phase 1: Introduction to C++ and Development Environment

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-01` |
| **Stage** | 1. Foundation |
| **Difficulty** | Beginner |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 16 |
| **Prerequisites** | Phase 0 |

## Table of Contents

- [1.1 C++ History, Standards & C vs C++ — 3 Hours 🟢 Essential](#p01-t01) (`p01-t01`)
- [1.2 Toolchains, Compilers & IDEs Setup — 5 Hours 🟢 Essential](#p01-t02) (`p01-t02`)
- [1.3 First C++ Program & Compilation Pipeline — 4 Hours 🟢 Essential](#p01-t03) (`p01-t03`)
- [1.4 Phase 1 Practice & Environment Exercises — 4 Hours 🟢 Essential](#p01-t04) (`p01-t04`)

---


- **Difficulty Level:** Beginner
- **Estimated Duration:** 16 Hours (~1.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 1.5–2 hours/day
- **Prerequisites:** Phase 0
- **Parallelizable With:** —

### Learning Objectives
- Understand C++'s evolution, design philosophy, and differences from C.
- Install and configure a modern C++ compiler (GCC, Clang, or MSVC) and IDE/editor.
- Compile, link, and run C++ programs from both the command line and an IDE with strict warning flags.

### Topics & Detailed Time Breakdown

<a id="p01-t01"></a>
#### 1.1 C++ History, Standards & C vs C++ — 3 Hours 🟢 Essential <!-- id: p01-t01 -->
- [ ] **Evolution:** Bjarne Stroustrup, C with Classes, C++98/03, C++11 ("Modern C++"), C++14, C++17, C++20, C++23, C++26.
- [ ] **C vs C++:** Type safety, RAII, templates, STL, OOP; why C++ is *not* just "C with classes."

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p01-t01-s01` | C++ history and ISO standardization timeline | Theory | 1.5 |
| `p01-t01-s02` | C vs C++ key differences & modern philosophy | Theory | 1.5 |
| — | **Topic Total** |  | **3.0** |

<a id="p01-t02"></a>
#### 1.2 Toolchains, Compilers & IDEs Setup — 5 Hours 🟢 Essential <!-- id: p01-t02 -->
- [ ] **Compilers:** GCC (`g++`), Clang (`clang++`), MSVC (`cl.exe`).
- [ ] **Editors/IDEs:** VS Code (with clangd/C++ extension), CLion, or Visual Studio Community.
- [ ] **Compiler Flags & Diagnostics:** `-std=c++20` (or `c++23`), `-g` (debug symbols), `-Wall -Wextra -Wpedantic -Werror` (or `/W4 /permissive- /Zi` on MSVC), and reading compiler error diagnostics cleanly.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p01-t02-s01` | Installing GCC/Clang/MSVC toolchain | Practice | 2.0 |
| `p01-t02-s02` | Configuring IDE/editor, linting & formatting | Practice | 2.0 |
| `p01-t02-s03` | Testing strict warning flags & C++20 mode | Practice | 1.0 |
| — | **Topic Total** |  | **5.0** |

<a id="p01-t03"></a>
#### 1.3 First C++ Program & Compilation Pipeline — 4 Hours 🟢 Essential <!-- id: p01-t03 -->
- [ ] **Anatomy of `main()`:** `#include <iostream>`, `std::cout`, `return 0;`, entry point signatures.
- [ ] **Compilation Pipeline:** Preprocessing $\rightarrow$ Compilation $\rightarrow$ Assembly $\rightarrow$ Linking.
- [ ] **Header vs Source Files:** `.hpp`/`.h` vs `.cpp` roles at a conceptual level.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p01-t03-s01` | Anatomy of `main()` and Hello World | Coding | 1.5 |
| `p01-t03-s02` | Compilation stages (preprocess, compile, assemble, link) | Theory | 1.5 |
| `p01-t03-s03` | Header vs source files & multi-file compile command | Practice | 1.0 |
| — | **Topic Total** |  | **4.0** |

<a id="p01-t04"></a>
#### 1.4 Phase 1 Practice & Environment Exercises — 4 Hours 🟢 Essential <!-- id: p01-t04 -->
- [ ] **CLI Compilation:** Compile with `g++ -std=c++20 -Wall -Wextra main.cpp -o app` and inspect compiler errors.
- [ ] **Compiler Explorer:** Use `godbolt.org` to see how C++ compiles.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p01-t04-s01` | Intentional compiler/linker error diagnosis exercises | Exercises | 2.5 |
| `p01-t04-s02` | Exploring `godbolt.org` & warning-free builds | Practice | 1.5 |
| — | **Topic Total** |  | **4.0** |

**Phase 1 Total:** 16 Hours

### Practical Exercises & Mini-Project
- **Exercises:** Intentionally omit a semicolon, misspell `std::cout`, omit `return` or forget a header; read and interpret every compiler diagnostic.
- **Mini-Project:** *CLI Greeting & System Info Printer* (included in 1.4) — Print formatted text using escape sequences (`\n`, `\t`).

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Successfully compile and run a C++20 program from the terminal with `-Wall -Wextra -Wpedantic` producing zero warnings.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapter 0, *Compiler Explorer* (`godbolt.org`), GCC/Clang/MSVC official installation guides.
- **Methodology:** 30% reading, 70% hands-on setup and terminal compilation.

---

[← Phase 0](./00-foundations.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 2 →](./02-cpp-fundamentals.md)
