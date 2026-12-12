# Complete C++ Learning Roadmap (Absolute Beginner to Expert)

> **A structured, modern, standards-compliant C++ curriculum designed to take a learner with zero programming experience to professional, production-grade C++ engineering and specialized domain mastery.**

---

## Companion Files

- **Full Curriculum (This File):** [`CPP-Complete-Roadmap.md`](CPP-Complete-Roadmap.md)
- **Condensed Overview & Milestones:** [`CPP-Quick-Roadmap.md`](CPP-Quick-Roadmap.md)
- **Curated Learning Resources:** [`CPP-Resources.md`](CPP-Resources.md)

---

## How to Use This Roadmap

### Priority Legend

| Label | Meaning | Guidance |
|---|---|---|
| 🟢 **Essential** | Must learn | Core knowledge required for every C++ developer. Do not skip. |
| 🔵 **Recommended** | Strongly recommended | High-value skills expected in modern C++ engineering and interviews. |
| 🟣 **Advanced** | Advanced proficiency | Required for senior, systems, library, or performance-critical roles. |
| ⚪ **Optional** | Specialization-dependent | Learn based on your target industry track or specific project needs. |

### Difficulty Levels

- **Beginner** (Phases 0–5): Zero prior coding experience assumed. Focuses on mental models, syntax, control flow, functions, and basic data handling.
- **Intermediate** (Phases 6–11, 15–16, 20–22): Memory ownership, OOP, STL, DSA, Modern C++ (C++11–C++26), error handling, file I/O, debugging, testing, and build systems.
- **Advanced** (Phases 12–14, 17–19, 23–24): Architecture, templates/metaprogramming, custom allocators, concurrency, networking, profiling, OS internals, and design patterns.
- **Expert** (Phases 25–26): C++ object model, ABI, UB/aliasing, compiler/assembly internals, and production-grade systems projects.
- **Specialization** (Phase 27): 12 optional post-core career tracks.

---

## Visual Learning Progression

### Core Curriculum Flowchart (Phases 0–26)

```mermaid
flowchart TD
    P0["Phase 0: CS & Foundations (24h)"] --> P1["Phase 1: Intro to C++ (16h)"]
    P1 --> P2["Phase 2: C++ Fundamentals (30h)"]
    P2 --> P3["Phase 3: Control Flow (24h)"]
    P3 --> P4["Phase 4: Functions (28h)"]
    P4 --> P5["Phase 5: Arrays & Strings (36h)"]
    P5 --> P6["Phase 6: Pointers & Memory (42h)"]
    P6 --> P7["Phase 7: OOP (50h)"]
    P7 --> P8["Phase 8: Intermediate C++ (32h)"]
    P8 --> P9["Phase 9: STL (55h)"]

    P9 --> P10["Phase 10: DSA (100h)"]
    P9 --> P11["Phase 11: Modern C++ (50h)"]
    P9 --> P20["Phase 20: Debugging & Testing (40h)"]
    P9 --> P21["Phase 21: Build Systems (33h)"]

    P11 --> P12["Phase 12: Advanced OOP (32h)"]
    P11 --> P13["Phase 13: Templates (52h)"]
    P13 --> P14["Phase 14: Advanced Memory (40h)"]
    P11 --> P15["Phase 15: Error Handling (26h)"]
    P15 --> P16["Phase 16: File I/O & Serialization (29h)"]

    P21 --> P22["Phase 22: Libraries & Pkg Mgrs (27h)"]
    P14 --> P17["Phase 17: Concurrency (58h)"]
    P16 --> P18["Phase 18: Networking (40h)"]
    P17 --> P19["Phase 19: Performance (40h)"]
    P17 --> P23["Phase 23: OS & Low-Level (34h)"]
    P12 --> P24["Phase 24: Design Patterns (36h)"]

    P13 --> P25["Phase 25: C++ Internals (50h)"]
    P19 --> P25
    P23 --> P25
    P24 --> P26["Phase 26: Portfolio Projects (120h)"]
    P25 --> P26
    P26 --> P27["Phase 27: Specialization Tracks"]
```

### Specialization Branches (After Core Curriculum)

```mermaid
flowchart LR
    CORE["Core C++ Mastery (Phases 0-26)"] --> T1["1. Systems Programming (100h)"]
    CORE --> T2["2. Embedded & IoT (100h)"]
    CORE --> T3["3. Game Development (120h)"]
    CORE --> T4["4. Competitive Programming (100h)"]
    CORE --> T5["5. High-Performance Computing (100h)"]
    CORE --> T6["6. Quant Finance & Low-Latency (110h)"]
    CORE --> T7["7. Robotics (110h)"]
    CORE --> T8["8. Computer Vision (90h)"]
    CORE --> T9["9. AI/ML with C++ (100h)"]
    CORE --> T10["10. Networking & Backend (100h)"]
    CORE --> T11["11. Desktop Applications (90h)"]
    CORE --> T12["12. Compiler Development (120h)"]
```

---

## Time Budget, Study Schedules & Milestones

> **Disclaimer — Learning Hours vs. Calendar Duration vs. True Mastery:**
> - **First-Pass Learning Hours** cover conceptual reading, syntax drills, guided coding, and debugging exercises.
> - **Revision & Retrieval Hours** account for spaced repetition, cumulative recall, and periodic coding challenges (10%–15% of study time).
> - **Project Development Hours** reflect building and testing realistic MVPs/mini-projects.
> - **Calendar Duration** depends on your weekly study schedule (6 study days + 1 rest/revision day).
> - **True Mastery** is *not* achieved when you finish a phase's hour budget. Mastery of pointers, concurrency, templates, and architecture develops over months and years of debugging real systems and reading production code.

### 7-Stage Curriculum Architecture

| Stage | Curriculum Focus | Phases Included | Hours |
|---|---|---|---:|
| **1. Foundation** | CS fundamentals, programming logic & dev environment | Phases 0–1 | 40 |
| **2. Core C++** | Syntax, control flow, functions, data, pointers & OOP | Phases 2–7 | 210 |
| **3. Intermediate C++** | Intermediate features, STL, DSA, Modern C++, errors & I/O | Phases 8–11, 15–16 | 292 |
| **4. Advanced C++** | Architecture, templates, custom memory, concurrency, networking, perf & patterns | Phases 12–14, 17–19, 24 | 298 |
| **5. Professional Engineering** | Debugging, testing, CI/CD, CMake, package managers & OS/low-level | Phases 20–23 | 134 |
| **6. Expert Concepts** | Object model, ABI, UB/aliasing, assembly & production portfolio | Phases 25–26 | 170 |
| **7. Specialization** | Optional career tracks (Systems, Embedded, Game, Quant, AI/ML, etc.) | Phase 27 (12 tracks) | 90–120 / track |

### Master Phase Time Summary

| Phase | Title | Difficulty | Hours | Parallelizable With |
|---:|---|---|---:|---|
| 0 | Computer Science and Programming Foundations | Beginner | 24 | — |
| 1 | Introduction to C++ and Development Environment | Beginner | 16 | — |
| 2 | C++ Fundamentals and Basic Syntax | Beginner | 30 | — |
| 3 | Control Flow and Program Logic | Beginner | 24 | — |
| 4 | Functions and Program Organization | Beginner | 28 | — |
| 5 | Arrays, Strings and Data Handling | Beginner | 36 | — |
| 6 | Pointers, References and Memory Management | Intermediate | 42 | — |
| 7 | Object-Oriented Programming | Intermediate | 50 | — |
| 8 | Intermediate C++ Language Features | Intermediate | 32 | Phase 20 (Debugging) |
| 9 | Standard Template Library (STL) | Intermediate | 55 | Phase 20, Phase 21 |
| 10 | Data Structures and Algorithms | Intermediate | 100 | Phase 11, Phase 20, Phase 21 |
| 11 | Modern C++ (C++11, C++14, C++17, C++20, C++23, C++26 Working Draft) | Intermediate | 50 | Phase 10, Phase 20, Phase 21 |
| 12 | Advanced Object-Oriented Design and Software Architecture | Advanced | 32 | Phase 13, Phase 15 |
| 13 | Templates and Generic Programming | Advanced | 52 | Phase 12, Phase 15 |
| 14 | Advanced Memory Management and Resource Management | Advanced | 40 | Phase 12, Phase 15 |
| 15 | Exception Handling and Error Management | Intermediate | 26 | Phase 12, Phase 13 |
| 16 | File Handling, Streams and Serialization | Intermediate | 29 | Phase 12, Phase 13, Phase 22 |
| 17 | Multithreading and Concurrency | Advanced | 58 | Phase 12, Phase 22, Phase 24 |
| 18 | Networking and Socket Programming | Advanced | 40 | Phase 19, Phase 22, Phase 23, Phase 24 |
| 19 | Performance Optimization and Profiling | Advanced | 40 | Phase 18, Phase 23, Phase 24 |
| 20 | Debugging, Testing and Code Quality | Intermediate | 40 | Phase 8–11 |
| 21 | Build Systems, Compilers and Toolchains | Intermediate | 33 | Phase 9–11 |
| 22 | Libraries, Package Managers and Frameworks | Intermediate | 27 | Phase 16, Phase 18 |
| 23 | Operating Systems and Low-Level Programming | Advanced | 34 | Phase 18, Phase 19, Phase 24 |
| 24 | Design Patterns and Software Engineering | Advanced | 36 | Phase 17, Phase 18, Phase 19, Phase 23 |
| 25 | Advanced C++ Internals and Expert Concepts | Expert | 50 | — |
| 26 | Production-Level Projects and Portfolio Development | Expert | 120 | — |
| **Total** | **Core Curriculum (Phases 0–26)** | **All Levels** | **1,144** | — |

### Milestone-Based Hour Breakdown

| Proficiency Milestone | Included Phases | Total Hours |
|---|---|---:|
| **Core Language Foundation** | Phases 0–9 | **337** |
| **Intermediate C++ Proficiency** | Phases 0–11, 15, 16, 20, 21, 22 | **642** |
| **Job-Ready C++ Developer** | Phases 0–11, 15–17, 20–22, 24 + 2 Portfolio Projects (60h from Phase 26) | **796** |
| **Advanced C++ Proficiency** | Phases 0–25 | **1,024** |
| **Complete Core Mastery + Full Portfolio** | Phases 0–26 | **1,144** |
| **Core + One Specialization Track** | Phases 0–26 + 1 Track (90–120h) | **1,234–1,264** |

### Timeline Projections (6 Study Days/Week, 1 Revision/Rest Day)

| Daily Study Commitment | Weekly Hours | Core Language (337h) | Intermediate (642h) | Job-Ready (796h) | Advanced (1,024h) | Complete Core (1,144h) |
|---|---|---:|---:|---:|---:|---:|
| **1 hour/day** | 6 hrs/wk | ~56 weeks (~12.9 mos) | ~107 weeks (~24.6 mos) | ~133 weeks (~30.5 mos) | ~171 weeks (~39.3 mos) | ~191 weeks (~43.9 mos) |
| **2 hours/day** | 12 hrs/wk | ~28 weeks (~6.5 mos) | ~54 weeks (~12.3 mos) | ~66 weeks (~15.3 mos) | ~85 weeks (~19.6 mos) | ~95 weeks (~21.9 mos) |
| **3 hours/day** | 18 hrs/wk | ~19 weeks (~4.3 mos) | ~36 weeks (~8.2 mos) | ~44 weeks (~10.2 mos) | ~57 weeks (~13.1 mos) | ~64 weeks (~14.6 mos) |
| **4 hours/day** | 24 hrs/wk | ~14 weeks (~3.2 mos) | ~27 weeks (~6.2 mos) | ~33 weeks (~7.6 mos) | ~43 weeks (~9.8 mos) | ~48 weeks (~11.0 mos) |
| **6 hours/day** | 36 hrs/wk | ~9 weeks (~2.2 mos) | ~18 weeks (~4.1 mos) | ~22 weeks (~5.1 mos) | ~28 weeks (~6.5 mos) | ~32 weeks (~7.3 mos) |

---

## Learning Methodology & Study Distribution

Do **not** treat passive video watching as your primary learning method. C++ mastery requires writing, compiling, breaking, debugging, and reading real code. Allocate **10%–15% of study time** to evidence-based **spaced revision** (immediate end-of-session review, Day-3/Day-7/Day-21 retrieval practice, cumulative coding recall, and closed-book debugging drills).

| Activity | Beginner (Phases 0–5) | Intermediate (Phases 6–11, 15–16, 20–22) | Advanced & Expert (Phases 12–14, 17–19, 23–26) |
|---|---:|---:|---:|
| **Conceptual Reading & Notes** | 25% | 20% | 15% |
| **Syntax & Small Coding Exercises** | 30% | 20% | 15% |
| **Debugging & Compiler/Tooling Practice** | 15% | 18% | 18% |
| **Reading Existing C++ / STL Code** | 5% | 10% | 15% |
| **Mini-Projects & Production Builds** | 15% | 20% | 22% |
| **Spaced Revision, Retrieval & Assessments** | 10% | 12% | 15% |

---

## PHASE 0: Computer Science and Programming Foundations

- **Difficulty Level:** Beginner
- **Estimated Duration:** 24 Hours (~2 weeks at 2 hrs/day, 6 days/week)
- **Recommended Study Hours/Day:** 1.5–2 hours/day
- **Prerequisites:** None (absolute beginner friendly)
- **Parallelizable With:** —

### Learning Objectives
- Understand how physical hardware (CPU, RAM, storage) executes instructions.
- Convert fluently between binary, decimal, and hexadecimal representations.
- Distinguish compiled languages (like C++) from interpreted languages.
- Analyze basic algorithm efficiency using Big O notation.

### Topics & Detailed Time Breakdown

#### 0.1 How Computers Work & Hardware Architecture — 6 Hours 🟢 Essential
- [ ] **CPU Architecture:** Fetch-decode-execute cycle, registers, ALU, control unit, clock speed.
- [ ] **Memory Hierarchy:** CPU caches (L1/L2/L3), RAM (volatile), SSD/HDD (non-volatile), memory addresses.
- [ ] **Buses & I/O:** How data moves between CPU, RAM, and peripherals.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| CPU fetch-decode-execute cycle & registers | Theory | 2.0 |
| RAM, caches, and storage hierarchy | Theory | 2.0 |
| Memory addressing & buses | Theory | 1.0 |
| Hardware architecture diagramming & quiz | Revision | 1.0 |
| **Topic Total** | | **6.0** |

#### 0.2 Number Systems & Data Representation — 6 Hours 🟢 Essential
- [ ] **Bits and Bytes:** Binary digits, nibbles, bytes, word sizes (32-bit vs 64-bit).
- [ ] **Number Bases:** Binary (base 2), decimal (base 10), hexadecimal (base 16), conversions.
- [ ] **Signed Integers & Text:** Two's complement representation, ASCII and UTF-8 basics.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Bits, bytes, and word sizes | Theory | 1.0 |
| Binary, decimal, and hexadecimal conversions | Practice | 2.5 |
| Two's complement & character encoding (ASCII/UTF-8) | Theory | 1.5 |
| Base-conversion drills & self-test | Exercises | 1.0 |
| **Topic Total** | | **6.0** |

#### 0.3 Operating Systems & Execution Model — 6 Hours 🟢 Essential
- [ ] **OS Fundamentals:** Kernel vs user space, processes, virtual memory basics, file systems.
- [ ] **Programming Paradigms:** Procedural, object-oriented, functional, and generic programming overview.
- [ ] **Compilers vs Interpreters:** Source code, preprocessing, compilation, object files, linking, executables.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Operating system role, processes & file systems | Theory | 2.0 |
| Programming paradigms overview | Theory | 1.5 |
| Compilers vs interpreters; source to executable | Theory | 1.5 |
| Terminal navigation & CLI basics | Practice | 1.0 |
| **Topic Total** | | **6.0** |

#### 0.4 Computational Thinking, Algorithms & Complexity — 6 Hours 🟢 Essential
- [ ] **Algorithmic Thinking:** Decomposition, pseudocode, flowcharts, step-by-step tracing.
- [ ] **Complexity Analysis:** Time complexity vs space complexity, best/average/worst case.
- [ ] **Big O Notation:** $O(1)$, $O(\log n)$, $O(n)$, $O(n \log n)$, $O(n^2)$, $O(2^n)$.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Problem decomposition, pseudocode & flowcharts | Practice | 2.0 |
| Time vs space complexity intuition | Theory | 1.5 |
| Big O notation & growth rate comparisons | Theory | 1.5 |
| Tracing algorithms on paper | Exercises | 1.0 |
| **Topic Total** | | **6.0** |

**Phase 0 Total:** 24 Hours

### Practical Exercises & Mini-Project
- **Exercises:** Convert 20 decimal numbers to binary/hex; trace two's complement addition for negative numbers; write pseudocode for finding the maximum value in a list and determine its Big O complexity.
- **Mini-Project:** *Algorithm Design Notebook* (2h integrated in 0.4) — Write flowcharts and pseudocode for 5 everyday problems (e.g., ATM withdrawal, binary search on a phonebook).

### Expected Learning Outcomes & Completion Criteria
- **Outcomes:** Can explain what happens in RAM and CPU when a program runs, convert hex memory addresses to binary/decimal, and classify simple loops by Big O.
- **Checkpoint:** Score $\ge$ 85% on a self-administered binary/hex conversion + Big O quiz without notes.

### Recommended Resources & Methodology
- **Resources:** *CS50x* (Week 0–1, free), *Teach Yourself Computer Science* overview, *LearnCpp* Chapter 0.
- **Methodology:** 60% conceptual reading & diagramming, 30% pen-and-paper drills, 10% terminal practice.

---

## PHASE 1: Introduction to C++ and Development Environment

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

#### 1.1 C++ History, Standards & C vs C++ — 3 Hours 🟢 Essential
- [ ] **Evolution:** Bjarne Stroustrup, C with Classes, C++98/03, C++11 ("Modern C++"), C++14, C++17, C++20, C++23, C++26.
- [ ] **C vs C++:** Type safety, RAII, templates, STL, OOP; why C++ is *not* just "C with classes."

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| C++ history and ISO standardization timeline | Theory | 1.5 |
| C vs C++ key differences & modern philosophy | Theory | 1.5 |
| **Topic Total** | | **3.0** |

#### 1.2 Toolchains, Compilers & IDEs Setup — 5 Hours 🟢 Essential
- [ ] **Compilers:** GCC (`g++`), Clang (`clang++`), MSVC (`cl.exe`).
- [ ] **Editors/IDEs:** VS Code (with clangd/C++ extension), CLion, or Visual Studio Community.
- [ ] **Compiler Flags & Diagnostics:** `-std=c++20` (or `c++23`), `-g` (debug symbols), `-Wall -Wextra -Wpedantic -Werror` (or `/W4 /permissive- /Zi` on MSVC), and reading compiler error diagnostics cleanly.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Installing GCC/Clang/MSVC toolchain | Practice | 2.0 |
| Configuring IDE/editor, linting & formatting | Practice | 2.0 |
| Testing strict warning flags & C++20 mode | Practice | 1.0 |
| **Topic Total** | | **5.0** |

#### 1.3 First C++ Program & Compilation Pipeline — 4 Hours 🟢 Essential
- [ ] **Anatomy of `main()`:** `#include <iostream>`, `std::cout`, `return 0;`, entry point signatures.
- [ ] **Compilation Pipeline:** Preprocessing $\rightarrow$ Compilation $\rightarrow$ Assembly $\rightarrow$ Linking.
- [ ] **Header vs Source Files:** `.hpp`/`.h` vs `.cpp` roles at a conceptual level.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Anatomy of `main()` and Hello World | Coding | 1.5 |
| Compilation stages (preprocess, compile, assemble, link) | Theory | 1.5 |
| Header vs source files & multi-file compile command | Practice | 1.0 |
| **Topic Total** | | **4.0** |

#### 1.4 Phase 1 Practice & Environment Exercises — 4 Hours 🟢 Essential
- [ ] **CLI Compilation:** Compile with `g++ -std=c++20 -Wall -Wextra main.cpp -o app` and inspect compiler errors.
- [ ] **Compiler Explorer:** Use `godbolt.org` to see how C++ compiles.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Intentional compiler/linker error diagnosis exercises | Exercises | 2.5 |
| Exploring `godbolt.org` & warning-free builds | Practice | 1.5 |
| **Topic Total** | | **4.0** |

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

## PHASE 2: C++ Fundamentals and Basic Syntax

- **Difficulty Level:** Beginner
- **Estimated Duration:** 30 Hours (~2.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 1

### Learning Objectives
- Declare, initialize, and manipulate variables and constants safely using modern brace initialization.
- Choose appropriate primitive types and understand overflow, precision, and implicit/explicit conversions.
- Use `std::cin`, `std::cout`, namespaces, `auto`, `const`, and `constexpr` correctly.

### Topics & Detailed Time Breakdown

#### 2.1 Variables, Constants & Type Modifiers — 7 Hours 🟢 Essential
- [ ] **Initialization:** Copy (`=`), direct (`()`), uniform/brace initialization (`{}` — narrowing prevention).
- [ ] **Constants:** `const` (runtime constant), `constexpr` (compile-time constant, C++11).
- [ ] **Type Modifiers:** `signed`, `unsigned`, `short`, `long`, `long long`; fixed-width integers (`<cstdint>`: `int32_t`, `uint64_t`, `size_t`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Variable declaration & initialization styles (`{}` vs `=`) | Coding | 2.0 |
| `const` vs `constexpr` & avoiding magic numbers | Theory/Code | 2.0 |
| Type modifiers & `<cstdint>` fixed-width types | Theory/Code | 2.0 |
| Variable & constant drills | Exercises | 1.0 |
| **Topic Total** | | **7.0** |

#### 2.2 Primitive Data Types & Type Conversion — 6 Hours 🟢 Essential
- [ ] **Primitives:** `bool`, `char`, `int`, `float`, `double`, `void`, `wchar_t`, `char8_t` (C++20).
- [ ] **Floating Point:** IEEE 754 precision limits, why `0.1 + 0.2 != 0.3`.
- [ ] **Conversions:** Implicit promotions/conversions, narrowing, `static_cast<T>(expr)` vs C-style casts.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Integral, boolean, and character types (`sizeof`) | Coding | 1.5 |
| Floating-point types & IEEE 754 precision pitfalls | Theory/Code | 2.0 |
| Implicit conversions & `static_cast` | Coding | 1.5 |
| Type conversion exercises | Exercises | 1.0 |
| **Topic Total** | | **6.0** |

#### 2.3 Operators, Precedence & Expressions — 6 Hours 🟢 Essential
- [ ] **Operators:** Arithmetic, compound assignment, increment/decrement (`++i` vs `i++`), relational, logical, bitwise (`&`, `|`, `^`, `~`, `<<`, `>>`).
- [ ] **Precedence & Associativity:** Evaluation order pitfalls vs precedence.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Arithmetic, relational & logical operators | Coding | 2.0 |
| Increment/decrement & compound assignment | Coding | 1.0 |
| Bitwise operators basics | Coding | 1.5 |
| Operator precedence & expression drills | Exercises | 1.5 |
| **Topic Total** | | **6.0** |

#### 2.4 Input/Output, Namespaces, Scope & Type Inference — 6 Hours 🟢 Essential
- [ ] **I/O & Comments:** `std::cout`, `std::cin`, `std::endl` vs `'\n'`, single-line and block comments.
- [ ] **Namespaces:** `std::`, defining custom namespaces, why `using namespace std;` is avoided in headers/large files.
- [ ] **Scope & Lifetime:** Block scope, local vs global variables (and why mutable globals are avoided), shadowing.
- [ ] **Type Inference:** `auto` and `decltype` (C++11) basics.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::cin` / `std::cout` & comments | Coding | 1.5 |
| Namespaces & avoiding `using namespace std;` | Theory/Code | 1.5 |
| Scope, lifetime & variable shadowing | Theory/Code | 1.5 |
| `auto` and `decltype` basics | Coding | 1.5 |
| **Topic Total** | | **6.0** |

#### 2.5 Phase 2 Mini-Projects & Exercises — 5 Hours 🟢 Essential
- [ ] **Mini-Project:** *Unit Converter CLI* (Temperature, Distance, Weight, Data Size).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Unit Converter CLI implementation | Project | 3.5 |
| Code review, refactoring with `constexpr` & `static_cast` | Revision | 1.5 |
| **Topic Total** | | **5.0** |

**Phase 2 Total:** 30 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Build a warning-free Unit Converter using fixed-width/appropriate types, `constexpr` conversion factors, `static_cast`, and clean I/O.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 1–5, *cppreference* Fundamental Types.
- **Methodology:** 25% reading, 50% small coding exercises, 25% mini-project & debugging.

---

## PHASE 3: Control Flow and Program Logic

- **Difficulty Level:** Beginner
- **Estimated Duration:** 24 Hours (~2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 2

### Learning Objectives
- Write clear, bug-free branching and looping constructs.
- Prevent common pitfalls such as dangling `else`, switch fallthrough, off-by-one errors, and infinite loops.
- Trace and write basic recursive algorithms.

### Topics & Detailed Time Breakdown

#### 3.1 Conditional Branching — 6 Hours 🟢 Essential
- [ ] **`if` / `else if` / `else`:** Block braces best practices, `if` with initializer (C++17).
- [ ] **`switch` Statements:** Integral/enum conditions, `break`, `[[fallthrough]]` (C++17), `default` case.
- [ ] **Ternary Operator:** `cond ? a : b` and when to prefer `if/else`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `if`, `else if`, `else` & C++17 init-statement | Coding | 2.0 |
| `switch` statements & fallthrough rules | Coding | 2.0 |
| Ternary conditional expressions | Coding | 1.0 |
| Branching exercises | Exercises | 1.0 |
| **Topic Total** | | **6.0** |

#### 3.2 Loops & Iteration — 7 Hours 🟢 Essential
- [ ] **`for`, `while`, `do-while`:** Choosing the right loop, sentinel loops, input validation loops.
- [ ] **Nested Loops:** 2D grids, multiplication tables, pattern printing.
- [ ] **Range-Based `for` Loops (C++11):** Preview with initializer lists/strings.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `for` loops & off-by-one prevention | Coding | 2.0 |
| `while` & `do-while` loops (input validation) | Coding | 2.0 |
| Nested loops & range-based `for` preview | Coding | 2.0 |
| Loop pattern & numeric exercises | Exercises | 1.0 |
| **Topic Total** | | **7.0** |

#### 3.3 Control Statements, Short-Circuiting & Basic Recursion — 5 Hours 🟢 Essential
- [ ] **Loop Control:** `break` and `continue` (and avoiding `goto`).
- [ ] **Short-Circuit Evaluation:** `&&` and `||` evaluation guarantees and side-effect safety.
- [ ] **Basic Recursion:** Base case, recursive case, call stack visualization (factorial, Fibonacci, GCD).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `break`, `continue` & loop control | Coding | 1.0 |
| Short-circuit evaluation | Theory/Code | 1.5 |
| Basic recursion & call stack tracing | Coding | 2.5 |
| **Topic Total** | | **5.0** |

#### 3.4 Phase 3 Mini-Projects — 6 Hours 🟢 Essential
- [ ] **Mini-Project 1:** *Robust CLI Calculator* (menu loop, input validation, `switch`, division-by-zero guard).
- [ ] **Mini-Project 2:** *Number Guessing Game* (`<random>` Mersenne Twister `std::mt19937`, attempt counter, replay loop).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Robust CLI Calculator | Project | 3.0 |
| Number Guessing Game (with `<random>`) | Project | 3.0 |
| **Topic Total** | | **6.0** |

**Phase 3 Total:** 24 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Both mini-projects handle invalid non-numeric `std::cin` input gracefully without entering infinite loops (`std::cin.clear()`, `std::cin.ignore()`).

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapter 8 (Control Flow), *cppreference* `<random>`.
- **Methodology:** 20% reading, 45% coding drills, 35% mini-projects.

---

## PHASE 4: Functions and Program Organization

- **Difficulty Level:** Beginner
- **Estimated Duration:** 28 Hours (~2.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 3

### Learning Objectives
- Decompose programs into cohesive, single-responsibility functions.
- Understand parameter passing semantics (value, reference, pointer) and return mechanisms.
- Use function overloading, lambdas, and multi-file header/source organization cleanly.

### Topics & Detailed Time Breakdown

#### 4.1 Function Declarations, Definitions & Parameter Passing — 8 Hours 🟢 Essential
- [ ] **Prototypes vs Definitions:** Forward declarations, return types, `void`.
- [ ] **Parameter Passing:** Pass by value, pass by reference (`&`), pass by `const` reference (`const T&`), pass by pointer (`*` preview).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Declarations, definitions & return values | Coding | 2.0 |
| Pass by value vs reference vs `const` reference | Theory/Code | 3.0 |
| Pass by pointer preview & out-parameters vs return values | Theory/Code | 1.5 |
| Parameter passing exercises | Exercises | 1.5 |
| **Topic Total** | | **8.0** |

#### 4.2 Overloading, Default Arguments, `inline` & Recursion — 6 Hours 🟢 Essential
- [ ] **Function Overloading:** Overload resolution rules, `= delete` to forbid unwanted overloads.
- [ ] **Default Arguments & `inline`:** Meaning of `inline` in modern C++ (ODR linkage, not just optimization hint).
- [ ] **Recursive Functions:** Recursive problem solving and stack overflow awareness.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Function overloading & `= delete` | Coding | 2.0 |
| Default arguments & modern `inline` semantics | Theory/Code | 2.0 |
| Recursive function design & tracing | Exercises | 2.0 |
| **Topic Total** | | **6.0** |

#### 4.3 Lambdas, Function Pointers, `std::function` & Callables — 8 Hours 🔵 Recommended
- [ ] **Function Pointers:** Syntax, callbacks, `using` type aliases for readability.
- [ ] **Lambda Expressions (C++11/14):** Syntax `[capture](params) -> ret { body }`, value vs reference captures (`[=]`, `[&]`, `[x, &y]`), generic lambdas (`auto`, C++14).
- [ ] **Function Objects & `std::function`:** Functors (`operator()`), `std::function` type-erased wrapper and its overhead.
- [ ] **Variadic Functions:** C-style `<cstdarg>` awareness vs why variadic templates (Phase 13) are preferred.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Function pointers & callbacks | Coding | 2.0 |
| Lambda expressions & capture lists | Coding | 3.5 |
| Function objects (functors) & `std::function` | Theory/Code | 1.5 |
| C-style variadics awareness vs modern alternatives | Theory | 1.0 |
| **Topic Total** | | **8.0** |

#### 4.4 Multi-File Organization, Headers & Exercises — 6 Hours 🟢 Essential
- [ ] **Header Guards:** `#pragma once` and `#ifndef` include guards.
- [ ] **Separating Interface & Implementation:** `.hpp` declarations vs `.cpp` definitions, compiling multiple `.cpp` files together.
- [ ] **Optional Early Build Tip:** Using a minimal 10-line `CMakeLists.txt` (`add_executable(app main.cpp math.cpp)`) so you don't have to retype long `g++` commands in Phases 5–9 (full CMake mastery is covered in Phase 21).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Header guards & multi-file compilation | Coding | 2.5 |
| Refactoring Calculator into multi-file modular architecture | Project | 3.5 |
| **Topic Total** | | **6.0** |

**Phase 4 Total:** 28 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Refactor a single-file program into 3+ `.cpp`/`.hpp` pairs with include guards, `const&` parameters, overloaded helpers, and at least one lambda callback.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 2, 12, 20; *C++ Core Guidelines* (Functions F.1–F.60).
- **Methodology:** 20% reading, 50% exercises, 30% multi-file refactoring.

---

## PHASE 5: Arrays, Strings and Data Handling

- **Difficulty Level:** Beginner
- **Estimated Duration:** 36 Hours (~3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 4

### Learning Objectives
- Prefer `std::array`, `std::vector`, `std::string`, and `std::string_view` over raw C-style arrays and null-terminated strings.
- Model domain data cleanly using `enum class`, `struct`, and modern sum types (`std::optional`, `std::variant`).

### Topics & Detailed Time Breakdown

#### 5.1 Arrays & Contiguous Sequences — 10 Hours 🟢 Essential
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

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| C-style arrays & array decay pitfalls | Theory/Code | 2.0 |
| `std::array` & safe indexing | Coding | 2.0 |
| `std::vector` basics, capacity & `std::initializer_list` trap | Coding | 4.0 |
| Multidimensional arrays & matrix exercises | Exercises | 2.0 |
| **Topic Total** | | **10.0** |

#### 5.2 Strings & String Views — 9 Hours 🟢 Essential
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

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| C-style strings & null-termination pitfalls | Theory/Code | 1.5 |
| `std::string` operations & `std::getline` | Coding | 3.0 |
| `std::string_view`, lifetime rules & C-interop safety | Theory/Code | 3.0 |
| String parsing & manipulation exercises | Exercises | 1.5 |
| **Topic Total** | | **9.0** |

#### 5.3 Enumerations, Structures, Unions & Type Aliases — 7 Hours 🟢 Essential
- [ ] **Enumerations:** Unscoped `enum` vs scoped `enum class` (C++11).
- [ ] **Structures (`struct`):** Member variables, aggregate initialization, designated initializers (C++20 — aggregates only, members must appear in **declaration order** unlike C99).
- [ ] **Unions:** C-style `union` mechanics and why `std::variant` is safer.
- [ ] **Type Aliases:** `using` vs `typedef`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `enum` vs `enum class` | Coding | 1.5 |
| `struct`, aggregate init & C++20 designated initializers | Coding | 2.5 |
| `union` mechanics & `using` type aliases | Theory/Code | 1.5 |
| Data modeling exercises | Exercises | 1.5 |
| **Topic Total** | | **7.0** |

#### 5.4 Modern Sum & Optional Types (C++17) — 5 Hours 🔵 Recommended
- [ ] **`std::optional`:** Representing nullable/absent values without sentinel values (`-1`, `nullptr`).
- [ ] **`std::variant`:** Type-safe tagged union + `std::visit`.
- [ ] **`std::any`:** Type-safe container for single values of any copy-constructible type (and when to avoid it).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::optional` for optional return values | Coding | 2.0 |
| `std::variant` & `std::visit` | Coding | 2.0 |
| `std::any` & trade-offs | Theory/Code | 1.0 |
| **Topic Total** | | **5.0** |

#### 5.5 Phase 5 Mini-Project — 5 Hours 🟢 Essential
- [ ] **Mini-Project:** *Student Management System* (`struct Student`, `enum class Grade`, `std::vector`, `std::optional` search, add/update/list/GPA calculation).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Student Management System implementation & testing | Project | 5.0 |
| **Topic Total** | | **5.0** |

**Phase 5 Total:** 36 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Complete the Student Management System using `std::vector`, `std::string`, `std::string_view` for read-only string params, `enum class`, and `std::optional` for lookups.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 13, 16, 17; *cppreference* `<vector>`, `<string_view>`, `<optional>`.
- **Methodology:** 25% reading, 45% exercises, 30% project.

---

## PHASE 6: Pointers, References and Memory Management

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 42 Hours (~3.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 5

### Learning Objectives
- Master C++ memory regions (stack, heap, static, code).
- Use references and raw pointers strictly for **non-owning** access, and smart pointers (`std::unique_ptr`, `std::shared_ptr`) for **ownership** via RAII.
- Diagnose and eliminate memory leaks, dangling pointers, and undefined behavior.

### Topics & Detailed Time Breakdown

#### 6.1 Memory Layout: Stack vs Heap — 5 Hours 🟢 Essential
- [ ] **Process Memory Segments:** Text/code, data/BSS, stack (automatic, LIFO, fast), heap/free store (dynamic, manual/RAII).
- [ ] **Stack Frames & Overflow:** Frame allocation, lifetime tying to scope.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Program memory layout (code, static, stack, heap) | Theory | 2.5 |
| Stack frames, stack overflow & heap trade-offs | Theory/Code | 2.5 |
| **Topic Total** | | **5.0** |

#### 6.2 Pointers, References & Pointer Arithmetic — 10 Hours 🟢 Essential
- [ ] **Pointers:** Address-of (`&`), dereference (`*`), `nullptr` (never `NULL` or `0`), `void*`.
- [ ] **References:** Lvalue references (`T&`), aliasing semantics, pointer vs reference comparison.
- [ ] **Pointer Arithmetic & Multi-Level Pointers:** Incrementing pointers, array indexing equivalence, pointers to pointers (`T**`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Introduction to pointers, `&`, `*`, and `nullptr` | Coding | 3.0 |
| References & pointer vs reference guidelines | Theory/Code | 2.5 |
| Pointer arithmetic & `T**` (pointers to pointers) | Coding | 2.5 |
| Pointer tracing & debugging exercises | Exercises | 2.0 |
| **Topic Total** | | **10.0** |

#### 6.3 `const` Correctness with Pointers & References — 4 Hours 🟢 Essential
- [ ] **Pointer Constness:** `const T*` (pointer to const), `T* const` (const pointer), `const T* const`.
- [ ] **East vs West `const`:** Reading declarations right-to-left.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Pointer to const vs const pointer vs const-to-const | Theory/Code | 2.5 |
| `const` correctness refactoring exercises | Exercises | 1.5 |
| **Topic Total** | | **4.0** |

#### 6.4 Dynamic Memory Allocation & Pitfalls — 7 Hours 🟢 Essential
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

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `new`/`delete` and `new[]`/`delete[]` mechanics | Coding | 2.5 |
| Memory leaks, dangling pointers & double-free | Theory/Code | 2.5 |
| Sanitizer Quickstart (ASan & UBSan compilation & diagnosis) | Practice | 2.0 |
| **Topic Total** | | **7.0** |

#### 6.5 Smart Pointers & RAII Fundamentals (C++11/14) — 10 Hours 🟢 Essential
- [ ] **RAII (Resource Acquisition Is Initialization):** Tying resource lifetime to object scope.
- [ ] **`std::unique_ptr`:** Exclusive ownership, `std::make_unique` (C++14), `std::move` ownership transfer.
- [ ] **`std::shared_ptr` & `std::weak_ptr`:** Reference counting, `std::make_shared`, breaking cyclic references with `weak_ptr`.
- [ ] **Ownership Rules:** Raw pointers/references = non-owning observers; smart pointers = owning.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| RAII principle & object lifetime | Theory/Code | 2.0 |
| `std::unique_ptr` & `std::make_unique` | Coding | 3.5 |
| `std::shared_ptr`, `std::weak_ptr` & cycle breaking | Coding | 3.0 |
| Smart pointer ownership refactoring exercises | Exercises | 1.5 |
| **Topic Total** | | **10.0** |

#### 6.6 Phase 6 Mini-Project — 6 Hours 🟢 Essential
- [ ] **Mini-Project:** *Simple Banking Application* (Dynamic account registry using `std::unique_ptr`, transaction history, deposit/withdraw/transfer, zero memory leaks verified with ASan).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Simple Banking Application implementation & ASan verification | Project | 6.0 |
| **Topic Total** | | **6.0** |

**Phase 6 Total:** 42 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Pass AddressSanitizer (`-fsanitize=address,undefined`) with zero leaks or UB on the Banking Application, using zero raw `new`/`delete` calls.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 12 & 22; *C++ Core Guidelines* (Resource Management R.1–R.37).
- **Methodology:** 25% reading, 40% exercises + sanitizer runs, 35% project.

---

## PHASE 7: Object-Oriented Programming

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 50 Hours (~4.2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 6

### Learning Objectives
- Design encapsulated, invariant-preserving C++ classes.
- Implement the Rule of Zero, Rule of Three, and Rule of Five correctly.
- Apply inheritance and runtime polymorphism cleanly, knowing when to prefer composition.

### Topics & Detailed Time Breakdown

#### 7.1 Classes, Objects & Encapsulation — 7 Hours 🟢 Essential
- [ ] **Classes vs Structs:** Default access (`private` vs `public`), invariants, member functions.
- [ ] **Access Modifiers:** `public`, `private`, `protected`; getters/setters vs behavioral methods.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Class anatomy, encapsulation & invariants | Theory/Code | 3.5 |
| Member functions, header/source class split | Coding | 3.5 |
| **Topic Total** | | **7.0** |

#### 7.2 Constructors, Destructors & Special Member Functions — 10 Hours 🟢 Essential
- [ ] **Constructors:** Default, parameterized, delegating constructors, member initializer lists, `explicit`.
- [ ] **Destructors:** Cleanup, deterministic destruction order.
- [ ] **Copy & Move Control:** Copy constructor, copy assignment, move constructor, move assignment, Rule of Zero / Three / Five, `= default`, `= delete`, `this` pointer.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Constructors, member initializer lists & `explicit` | Coding | 3.0 |
| Destructors & RAII class design | Coding | 2.0 |
| Copy/move constructors, assignment & Rule of 0/3/5 | Theory/Code | 3.5 |
| `this` pointer & self-assignment safety | Exercises | 1.5 |
| **Topic Total** | | **10.0** |

#### 7.3 `const` Member Functions, `static` & `friend` — 6 Hours 🟢 Essential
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

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `const` member functions & `mutable` | Coding | 2.0 |
| `static` data members & Static Init Order Fiasco | Theory/Code | 2.5 |
| `friend` declarations & encapsulation trade-offs | Theory/Code | 1.5 |
| **Topic Total** | | **6.0** |

#### 7.4 Inheritance & Class Hierarchies — 9 Hours 🟢 Essential
- [ ] **Inheritance Modes:** `public`, `protected`, `private` inheritance; `is-a` vs `has-a` (composition).
- [ ] **Hierarchy Types:** Single, multilevel, hierarchical, multiple inheritance.
- [ ] **Diamond Problem:** Ambiguity and `virtual` base classes.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Single & multilevel inheritance, constructor/destructor order | Coding | 3.5 |
| Multiple inheritance & the diamond problem (`virtual` inheritance) | Theory/Code | 3.0 |
| Composition vs inheritance design exercises | Exercises | 2.5 |
| **Topic Total** | | **9.0** |

#### 7.5 Polymorphism, Virtual Functions & Vtables — 10 Hours 🟢 Essential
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

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `virtual`, `override`, `final` & object slicing | Coding | 3.5 |
| Pure virtual functions, interfaces & virtual destructors | Coding | 3.5 |
| Virtual dispatch in ctors/dtors, vtables & `vptr` | Theory/Code | 3.0 |
| **Topic Total** | | **10.0** |

#### 7.6 Phase 7 Project — 8 Hours 🟢 Essential
- [ ] **Project:** *Library Management System* (Polymorphic `LibraryItem` hierarchy: `Book`, `Magazine`, `DigitalMedia`; `Member`, `Library` composition; borrowing/returning with smart pointers).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Library Management System design, implementation & testing | Project | 8.0 |
| **Topic Total** | | **8.0** |

**Phase 7 Total:** 50 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Library Management System compiles cleanly, uses `override` and virtual destructors on polymorphic bases, follows Rule of Zero where possible, and passes ASan.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 14, 15, 24, 25; *A Tour of C++* (Ch. 4–5).
- **Methodology:** 25% reading, 45% coding/exercises, 30% project.

---

## PHASE 8: Intermediate C++ Language Features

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

#### 8.1 Operator Overloading & User-Defined Literals — 8 Hours 🟢 Essential
- [ ] **Member vs Non-Member Operators:** `operator+`, `operator==`, `operator<=>` (C++20 preview), `operator<<`/`>>`, `operator[]`, `operator()`.
- [ ] **Conversion Operators:** `explicit operator bool() const`.
- [ ] **User-Defined Literals (C++11):** `operator""_km`, standard literals (`"abc"s`, `10ms`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Arithmetic, relational & stream (`<<`, `>>`) overloading | Coding | 3.5 |
| Subscript (`[]`), call (`()`), and `explicit` conversion operators | Coding | 2.5 |
| User-defined literals & exercises | Coding | 2.0 |
| **Topic Total** | | **8.0** |

#### 8.2 Move Semantics & Value Categories Intro — 10 Hours 🟢 Essential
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

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Lvalues, rvalues & rvalue references (`T&&`) | Theory/Code | 3.0 |
| `std::move`, move constructors & `noexcept` / `move_if_noexcept` | Coding | 5.5 |
| Copy elision (RVO/NRVO) | Theory | 1.5 |
| **Topic Total** | | **10.0** |

#### 8.3 Attributes, Nested Types & Keywords — 5 Hours 🔵 Recommended
- [ ] **Attributes:** `[[nodiscard]]`, `[[maybe_unused]]`, `[[deprecated]]`, `[[fallthrough]]`.
- [ ] **Keywords & Nested Types:** Nested classes, `mutable`, `explicit` on multi-arg constructors, C++ Core Guidelines GSL (`gsl::not_null`, `gsl::owner`).
- [ ] **All Four C++ Named Casts:** `static_cast`, `dynamic_cast` (RTTI), `const_cast`, `reinterpret_cast` (when each is valid vs dangerous).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Standard attributes (`[[nodiscard]]`, etc.) | Coding | 2.0 |
| Nested types & `mutable` / `explicit` nuances | Coding | 3.0 |
| **Topic Total** | | **5.0** |

#### 8.4 Preprocessor Directives & Header Hygiene — 4 Hours 🟢 Essential
- [ ] **Preprocessor:** `#define`, `#ifdef`/`#ifndef`/`#if`, `#include` mechanics.
- [ ] **Macro Pitfalls:** Why `constexpr`, `inline` functions, and templates replace function-like macros.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Conditional compilation & include mechanics | Theory/Code | 2.0 |
| Replacing unsafe macros with `constexpr`/templates | Exercises | 2.0 |
| **Topic Total** | | **4.0** |

#### 8.5 Phase 8 Mini-Project — 5 Hours 🔵 Recommended
- [ ] **Mini-Project:** *Contact Management System* OR *Custom `Vector2D` / `Matrix` Class* (full Rule of 5, operator overloading, `std::move`, `[[nodiscard]]`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Implementation & unit assertions | Project | 5.0 |
| **Topic Total** | | **5.0** |

**Phase 8 Total:** 32 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Implement a resource-owning class (e.g., `Buffer` or `Matrix`) with Rule of Five, `noexcept` move operations, and idiomatic `operator+`, `operator==`, and `operator<<`.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 21 & 22 (Operator Overloading & Move Semantics), *cppreference* Named Casts & Attributes.
- **Methodology:** 20% reading, 45% coding & operator drills, 20% mini-project, 15% spaced revision.

---

## PHASE 9: Standard Template Library (STL)

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 55 Hours (~4.6 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 8
- **Parallelizable With:** Phase 20, Phase 21 (CMake basics)

### Learning Objectives
- Select the optimal STL container for any access, insertion, and memory pattern.
- Understand iterator categories and container-specific iterator invalidation rules.
- Compose STL algorithms, comparators, and C++20 `std::ranges` pipelines instead of hand-writing raw loops.

### Topics & Detailed Time Breakdown

#### 9.1 Sequence Containers — 10 Hours 🟢 Essential
- [ ] **`std::vector`:** Contiguous growth, reallocation, `reserve` vs `resize`, `shrink_to_fit`.
- [ ] **`std::array`:** Stack-allocated fixed arrays.
- [ ] **`std::deque`:** Double-ended chunked array, $O(1)$ front/back push.
- [ ] **`std::list` & `std::forward_list`:** Doubly/singly linked lists, splice, cache-locality trade-offs.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::vector` internals & reallocation | Coding | 3.5 |
| `std::array` & `std::deque` | Coding | 3.0 |
| `std::list` & `std::forward_list` vs `vector` performance | Theory/Code | 3.5 |
| **Topic Total** | | **10.0** |

#### 9.2 Container Adapters & `std::bitset` — 5 Hours 🟢 Essential
- [ ] **Adapters:** `std::stack`, `std::queue`, `std::priority_queue` (custom comparators).
- [ ] **`std::bitset`:** Compile-time fixed-size bitsets and bit operations.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `stack`, `queue`, `priority_queue` & underlying containers | Coding | 3.5 |
| `std::bitset` & bitflag patterns | Coding | 1.5 |
| **Topic Total** | | **5.0** |

#### 9.3 Associative & Unordered Containers — 10 Hours 🟢 Essential
- [ ] **Ordered (Red-Black Tree):** `std::set`, `std::multiset`, `std::map`, `std::multimap` ($O(\log n)$).
- [ ] **Unordered (Hash Table):** `std::unordered_set`, `std::unordered_multiset`, `std::unordered_map`, `std::unordered_multimap` ($O(1)$ avg).
- [ ] **Custom Keys:** Writing `operator<` / `std::hash` specialization, `try_emplace` (C++17), `contains` (C++20).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `set`, `multiset`, `map`, `multimap` | Coding | 4.0 |
| `unordered_set`, `unordered_map` & hash collisions | Coding | 3.5 |
| Custom key comparators & hashers | Exercises | 2.5 |
| **Topic Total** | | **10.0** |

#### 9.4 Iterators & Invalidation Rules — 8 Hours 🟢 Essential
- [ ] **Iterator Categories:** Input, Output, Forward, Bidirectional, Random Access, Contiguous (C++20).
- [ ] **Invalidation vs Reference Stability:** Distinguishing iterator invalidation from pointer/reference stability across `vector`, `deque`, `map`, and `unordered_map`.
- [ ] **Iterator Adapters:** `std::back_inserter`, `reverse_iterator`, `std::move_iterator`.

##### Concept Spotlight: `std::unordered_map` Invalidation & Reference Stability

**What it is:** In node-based associative/unordered containers (`std::unordered_map`, `std::map`), erasing an element invalidates only iterators/references to the erased element. On **rehash** (`insert`/`emplace` exceeding `max_load_factor`), `std::unordered_map` invalidates **all iterators**, **but pointers and references to existing elements remain valid**.  
**Why it matters:** Storing a `const Value&` or `Value*` to an element inside `std::unordered_map` remains valid across insertions (unlike `std::vector`, where reallocation invalidates *everything*), whereas storing an `iterator` breaks on rehash! Conversely, `std::deque` `push_front`/`push_back` invalidates *iterators* while preserving *references*.  
**Prerequisites:** Phase 9.1 (`vector`, `deque`), Phase 9.3 (`unordered_map`).  
**Example:**
```cpp
#include <unordered_map>
#include <cassert>

int main() {
    std::unordered_map<int, int> m{{1, 100}};
    int& ref = m[1];
    auto it = m.find(1);
    assert(it != m.end() && it->second == 100); // `it` is valid before rehash
    m.rehash(1024); // Invalidates `it` (do not dereference `it` after this!),
                    // but `ref` remains valid per the C++ standard.
    assert(ref == 100);
}
```
**Common mistakes:** Holding `std::vector` iterators/references across `push_back`, or holding `std::unordered_map` iterators across `insert` without calling `reserve()`.  
**Practice:** Write a small test demonstrating `vector` reference invalidation vs `unordered_map` reference stability across rehash under ASan.  
**Further reading:** [cppreference: `std::unordered_map`](https://en.cppreference.com/cpp/container/unordered_map), [Iterator Invalidation Rules](https://en.cppreference.com/cpp/container#Iterator_invalidation).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Iterator hierarchy & categories | Theory/Code | 2.5 |
| Container iterator invalidation vs pointer/reference stability | Theory/Code | 3.5 |
| Iterator adapters (`back_inserter`, reverse, stream) | Coding | 2.0 |
| **Topic Total** | | **8.0** |

#### 9.5 STL Algorithms & Numeric Utilities — 10 Hours 🟢 Essential
- [ ] **Non-Modifying & Modifying:** `find`, `find_if`, `count_if`, `all_of`/`any_of`, `transform`, `copy_if`, `std::erase_if` (C++20).
- [ ] **Sorting, Binary Search & Partitioning:** `sort`, `stable_sort`, `partial_sort`, `nth_element`, `lower_bound`, `upper_bound`, `partition`.
- [ ] **Heap, Set & Numeric:** `make_heap`, `set_intersection`, `accumulate`, `reduce` (C++17), `iota`, `min_element`/`max_element`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Searching, counting, transforming & erase-remove idiom | Coding | 3.5 |
| Sorting, partitioning & binary search algorithms | Coding | 3.5 |
| Heap, set & `<numeric>` algorithms + complexity | Coding | 3.0 |
| **Topic Total** | | **10.0** |

#### 9.6 `std::span`, `std::ranges` & Core Utilities — 7 Hours 🔵 Recommended
- [ ] **`std::span` (C++20):** Non-owning view over contiguous memory (`vector`, `array`, C-array).
- [ ] **`std::ranges` & Views (C++20):** Lazy range pipelines (`views::filter`, `views::transform`, `views::take`), projections.
- [ ] **Core Utilities:** `std::pair`, `std::tuple`, `std::exchange`, `<chrono>` (`steady_clock`, `duration`, C++20 calendar/timezones), `std::byte`, and why C++11 disallowed Copy-on-Write (CoW) for `std::string`.
- [ ] **Regular Expressions (`<regex>`, C++11):** `std::regex`, `std::smatch`, `std::regex_search` / `regex_match` — pattern matching use cases and why `std::regex` has slow compile/runtime performance (prefer string algorithms or CTRE in hot paths).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::span` for container-agnostic interfaces | Coding | 2.0 |
| `std::ranges` algorithms & lazy `views` pipelines | Coding | 3.0 |
| `<chrono>`, `<tuple>`, and `<regex>` (with performance caveats) | Coding | 2.0 |
| **Topic Total** | | **7.0** |

#### 9.7 Phase 9 Project — 5 Hours 🟢 Essential
- [ ] **Project:** *File-Based Inventory or Expense Tracker* (Uses `unordered_map`, `vector`, `sort`, `ranges` filtering, and `priority_queue` for top-N queries).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Inventory / Expense Tracker implementation | Project | 5.0 |
| **Topic Total** | | **5.0** |

**Phase 9 Total:** 55 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Given 10 problem scenarios, select the right STL container and algorithm with exact time/space complexity and zero iterator invalidation bugs.

### Recommended Resources & Methodology
- **Resources:** *cppreference* Containers/Algorithms/Ranges, *A Tour of C++ (3rd Ed.)* (Ch. 10–13), CppCon *105 STL Algorithms in Less Than an Hour* (Jonathan Boccara).
- **Methodology:** 20% reading, 45% STL & ranges coding drills, 20% mini-project, 15% spaced revision.

---

## PHASE 10: Data Structures and Algorithms

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 100 Hours (~5.5 weeks at 3 hrs/day)
- **Recommended Study Hours/Day:** 2–3 hours/day
- **Prerequisites:** Phase 9
- **Parallelizable With:** Phase 11, Phase 20, Phase 21

> **Note:** DSA is *not* a replacement for learning the C++ language. This phase builds algorithmic problem-solving and from-scratch implementation skills using C++.

### Learning Objectives
- Implement foundational linear, hash-based, tree, heap, trie, and graph data structures from scratch in modern C++.
- Prove time and space complexity bounds and select optimal algorithmic paradigms (DP, greedy, backtracking, two pointers, sliding window, range queries).

### Topics & Detailed Time Breakdown

#### 10.1 Linear Structures From Scratch — 12 Hours 🟢 Essential
- [ ] **Dynamic Array:** Implementing a simplified `Vector<T>` with amortized $O(1)$ growth.
- [ ] **Linked Lists:** Singly and doubly linked lists (using `unique_ptr` or raw nodes), cycle detection.
- [ ] **Stacks & Queues:** Array-backed circular queue, min-stack, monotonic stack/queue.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Custom dynamic array & amortized analysis | Coding | 4.0 |
| Singly & doubly linked lists | Coding | 4.0 |
| Stacks, circular queues & monotonic stack/queue | Coding | 4.0 |
| **Topic Total** | | **12.0** |

#### 10.2 Hashing & Hash Tables — 8 Hours 🟢 Essential
- [ ] **Hash Functions:** Uniformity, load factor, rehashing.
- [ ] **Collision Resolution:** Separate chaining vs open addressing (linear/quadratic probing).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Hash functions & collision theory | Theory | 2.5 |
| Implementing a hash table with chaining/probing | Coding | 5.5 |
| **Topic Total** | | **8.0** |

#### 10.3 Trees, Heaps & Tries — 16 Hours 🟢 Essential
- [ ] **Binary Trees & Traversals:** Preorder, inorder, postorder (recursive & iterative), level-order.
- [ ] **Binary Search Trees (BST):** Insert, delete, search, LCA.
- [ ] **Balanced Trees:** AVL rotations, Red-Black tree invariants (conceptual + `std::map` backing).
- [ ] **Heaps & Tries:** Binary heap (`heapify`, heapsort), prefix tree (Trie) for autocomplete.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Binary trees & DFS/BFS traversals | Coding | 4.0 |
| Binary Search Trees (BST) | Coding | 4.0 |
| Balanced trees (AVL / Red-Black concepts) | Theory/Code | 4.0 |
| Binary heaps & Tries | Coding | 4.0 |
| **Topic Total** | | **16.0** |

#### 10.4 Graph Algorithms — 16 Hours 🟢 Essential
- [ ] **Representations:** Adjacency list, adjacency matrix, edge list; directed, undirected, weighted.
- [ ] **Traversals & Connectivity:** BFS, DFS, connected components, cycle detection, topological sort (Kahn's & DFS).
- [ ] **Shortest Paths & MST:** Dijkstra, Bellman-Ford, Floyd-Warshall, Kruskal's & Prim's MST.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Graph representations, BFS & DFS | Coding | 4.0 |
| Topological sort & cycle detection | Coding | 3.0 |
| Shortest paths (Dijkstra, Bellman-Ford, Floyd-Warshall) | Coding | 5.0 |
| Minimum Spanning Trees (Kruskal, Prim) | Coding | 4.0 |
| **Topic Total** | | **16.0** |

#### 10.5 Advanced Competitive/Systems Data Structures — 10 Hours 🔵 Recommended
- [ ] **Disjoint Set Union (DSU):** Path compression & union by rank/size.
- [ ] **Range Query Structures:** Segment tree (point/range update), Fenwick tree (BIT), Sparse table ($O(1)$ RMQ).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Disjoint Set Union (Union-Find) | Coding | 2.5 |
| Segment trees & lazy propagation | Coding | 4.0 |
| Fenwick trees (BIT) & Sparse tables | Coding | 3.5 |
| **Topic Total** | | **10.0** |

#### 10.6 Algorithmic Paradigms & Problem-Solving Techniques — 26 Hours 🟢 Essential
- [ ] **Core Paradigms:** Recursion & backtracking, greedy algorithms, divide and conquer.
- [ ] **Dynamic Programming:** Memoization (top-down), tabulation (bottom-up), 1D/2D/knapsack/LCS patterns.
- [ ] **Array & String Techniques:** Sliding window, two pointers, prefix sums, bit manipulation, KMP/Rabin-Karp string matching.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Two pointers, sliding window & prefix sums | Exercises | 6.0 |
| Backtracking, greedy & divide and conquer | Exercises | 6.5 |
| Dynamic programming (memoization & tabulation) | Exercises | 8.5 |
| Bit manipulation & string matching (KMP/Rabin-Karp) | Exercises | 5.0 |
| **Topic Total** | | **26.0** |

#### 10.7 Spaced Revision, Retrieval Practice & DSA Assessment — 12 Hours 🟢 Essential
- [ ] **Cumulative Recall:** Re-implementing core structures (HashMap, BST, Dijkstra, 1D/2D DP) from memory without reference.
- [ ] **Timed Problem Sets & Complexity Audit:** Solving mixed unseen problems and proving time/space bounds.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Closed-book structure & algorithm re-implementation | Revision | 6.0 |
| Timed mixed-problem assessment & complexity review | Assessment | 6.0 |
| **Topic Total** | | **12.0** |

**Phase 10 Total:** 100 Hours

### Practical Exercises & Project
- **Project:** *DSA Library & Benchmark Suite* (included across 10.1–10.5) — Implement custom Vector, LinkedList, HashMap, BST, Trie, and Graph algorithms with test cases.

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Solve 30–50 curated medium-level algorithmic problems (arrays, trees, graphs, DP) in C++ with clean time/space complexity analysis, and pass closed-book implementations of BFS/DFS, Dijkstra, and Binary Search without syntax errors.

### Recommended Resources & Methodology
- **Resources:** *CP-Algorithms* (`cp-algorithms.com`), *Competitive Programmer's Handbook*, *cppreference* `<algorithm>`.
- **Methodology:** 15% theory, 55% problem-solving & from-scratch implementation, 15% debugging/profiling, 15% spaced retrieval practice.

---

## PHASE 11: Modern C++ (C++11, C++14, C++17, C++20, C++23, C++26 Working Draft)

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 50 Hours (~4.2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 9
- **Parallelizable With:** Phase 10, Phase 20, Phase 21

### Learning Objectives
- Distinguish standardized C++ features across C++11, C++14, C++17, C++20, and C++23.
- Apply modern idioms (perfect forwarding, structured bindings, `if constexpr`, concepts, ranges, `std::expected`) in daily code.
- Track evolving C++26 proposals accurately without relying on unstandardized/unsupported syntax in production.

### Topics & Detailed Time Breakdown

#### 11.1 C++11 & C++14 Core Modernization — 10 Hours 🟢 Essential
- [ ] **C++11:** Move semantics, rvalue references, forwarding references (`T&&` in deduced contexts), `std::forward`, `nullptr`, `constexpr`, `auto`, range-`for`, lambdas, smart pointers.
- [ ] **C++14:** Generic lambdas, init-captures (`[x = std::move(y)]`), `auto` return type deduction, `std::make_unique`, relaxed `constexpr`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Forwarding references & `std::forward` (perfect forwarding) | Theory/Code | 4.0 |
| C++11/14 lambda improvements & init-captures | Coding | 3.0 |
| `constexpr` evolution & type deduction nuances | Coding | 3.0 |
| **Topic Total** | | **10.0** |

#### 11.2 C++17 Essentials — 9 Hours 🟢 Essential
- [ ] **Language:** Structured bindings (`auto [k, v]`), `if constexpr`, `if`/`switch` initializers, CTAD (Class Template Argument Deduction), inline variables, fold expressions.
- [ ] **Library:** `std::string_view`, `std::optional`, `std::variant`, `std::any`, `std::filesystem`, parallel algorithms (`std::execution`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Structured bindings, CTAD & `if constexpr` | Coding | 3.5 |
| Fold expressions & inline variables | Coding | 2.5 |
| C++17 library overview & refactoring exercises | Exercises | 3.0 |
| **Topic Total** | | **9.0** |

#### 11.3 C++20 Paradigm Shifts — 15 Hours 🔵 Recommended
- [ ] **The Big Four:** **Concepts** (`requires`, `concept`), **Ranges** (`std::ranges`, `std::views`), **Coroutines** (`co_await`, `co_yield`, `co_return`), **Modules** (`export module`, `import`).
- [ ] **Other Key C++20:** Three-way comparison (`<=>` spaceship operator), `consteval` & `constinit`, designated initializers (aggregates only, declaration order required), `std::format`, `std::span`, `std::jthread` & `std::stop_token`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Concepts & constraints basics | Coding | 3.5 |
| Ranges & views pipelines | Coding | 3.0 |
| Coroutines overview & generator pattern | Theory/Code | 3.0 |
| Modules (`import`/`export`), `<=>`, `consteval`/`constinit` | Theory/Code | 3.5 |
| `std::format`, `std::jthread` & designated initializers | Coding | 2.0 |
| **Topic Total** | | **15.0** |

#### 11.4 C++23 Enhancements — 7 Hours 🔵 Recommended
- [ ] **Library:** `std::expected<T, E>` (monadic error handling), `std::print` / `std::println`, `std::mdspan`, `std::flat_map` / `std::flat_set`, `std::ranges::to`.
- [ ] **Language:** Deducing `this` (explicit object parameters), `if consteval`, multidimensional subscript `operator[]`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::expected` & `std::print` | Coding | 3.0 |
| Deducing `this` & `if consteval` | Theory/Code | 2.5 |
| `std::mdspan`, `ranges::to` & compiler support check | Theory/Code | 1.5 |
| **Topic Total** | | **7.0** |

#### 11.5 C++26 Evolving Landscape — 5 Hours ⚪ Optional
- [ ] **Standardization Status Distinction (Published Standard vs. Working Draft vs. Experimental Support):**
  - *Published ISO Standards:* C++11, C++14, C++17, C++20, C++23 (officially published ISO standards with broad compiler support).
  - *Voted into the C++26 Working Draft (NOT yet a published ISO standard; compiler/stdlib support varies from experimental to absent):*
    - **Static Reflection (`P2996`):** Adopted into the C++26 Working Draft in **June 2025** (`<meta>`, `^^` reflection operator, `[: :]` splicers). Currently available only via experimental flags/forks (e.g., GCC 16 `-freflection` or experimental Clang `p2996` forks)—**not production-ready**.
    - **Contracts (`P2900`):** Preconditions/postconditions and `contract_assert` voted into the C++26 Working Draft; implementation support remains experimental/incomplete.
    - **`std::execution` (`P2300`):** `sender`/`receiver` asynchronous execution model voted into the C++26 Working Draft; standard-library shipping coverage is still emerging.
    - **Other Working-Draft Additions:** Hazard pointers (`P2530`), RCU, `= delete("reason")`, pack indexing, placeholder `_`, and `<simd>` (`P1928`).
  - *Rule for Production Codebases:* Working-draft adoption means WG21 has accepted the wording into the draft standard—it does **not** mean universal compiler availability or final publication stability.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Reviewing C++26 working-draft features (`std::execution`, Contracts, RCU) | Theory | 3.0 |
| C++26 Working Draft Reflection (`P2996`) & checking `cppreference` compiler support matrices | Theory | 2.0 |
| **Topic Total** | | **5.0** |

#### 11.6 Phase 11 Mini-Project — 4 Hours 🔵 Recommended
- [ ] **Mini-Project: *C++20/23 Log Analyzer & Modernizer***
  - **Purpose:** Apply modern C++ idioms end-to-end by refactoring a C++98-style log processor into idiomatic C++20/23.
  - **Prerequisites:** Phase 11.1–11.4.
  - **Required Features & Technical Concepts:** `std::string_view`, structured bindings, `if constexpr`, `std::ranges`/`views` filtering pipeline, `std::format`, and `std::expected` error returns.
  - **Expected Deliverable & Testing Criteria:** Warning-free C++20/23 build passing ASan/UBSan with unit assertions on malformed log lines.
  - **Optional Extensions:** Add C++20 `<=>` three-way comparison on log timestamps and a custom C++20 Concept for filter predicates.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| C++20/23 Log Analyzer & Modernizer implementation & tests | Project | 4.0 |
| **Topic Total** | | **4.0** |

**Phase 11 Total:** 50 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Modernize a legacy C++98/03-style codebase into idiomatic C++20/23 using smart pointers, `std::string_view`, structured bindings, `std::ranges`, `std::format`, and `std::expected`, without using unstandardized C++26 working-draft features in production targets.

### Recommended Resources & Methodology
- **Resources:** *Effective Modern C++* (Scott Meyers), *A Tour of C++ (3rd Ed.)*, *cppreference* Compiler Support Matrix (`en.cppreference.com/w/cpp/compiler_support`).
- **Methodology:** 25% reading, 40% refactoring & feature drills, 20% mini-project, 15% spaced revision.

---

## PHASE 12: Advanced Object-Oriented Design and Software Architecture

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

#### 12.1 SOLID Principles in Modern C++ — 8 Hours 🟣 Advanced
- [ ] **S:** Single Responsibility Principle (cohesive classes, small interfaces).
- [ ] **O:** Open/Closed Principle (extensibility via interfaces, templates, or std::variant).
- [ ] **L:** Liskov Substitution Principle (behavioral subtyping, preconditions/postconditions).
- [ ] **I:** Interface Segregation Principle (granular pure-virtual interfaces or concepts).
- [ ] **D:** Dependency Inversion Principle (injecting abstractions via constructors/templates).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| SRP, OCP & LSP with C++ examples | Theory/Code | 4.0 |
| ISP & DIP in C++ (virtual vs template injection) | Coding | 4.0 |
| **Topic Total** | | **8.0** |

#### 12.2 Composition, Type Erasure & Polymorphism Trade-offs — 8 Hours 🟣 Advanced
- [ ] **Composition over Inheritance:** Value semantics vs reference/pointer semantics.
- [ ] **Type Erasure:** How `std::function` / `std::any` work; implementing a custom `Drawable` value-type wrapper (Sean Parent's Runtime Polymorphism idiom).
- [ ] **Closed vs Open Sets:** `std::variant` + `std::visit` vs virtual inheritance.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Value semantics & `std::variant` vs inheritance | Theory/Code | 3.5 |
| Custom type erasure wrapper implementation | Coding | 4.5 |
| **Topic Total** | | **8.0** |

#### 12.3 Software Architecture Styles — 10 Hours 🟣 Advanced
- [ ] **Modular & Layered Architecture:** Physical vs logical design, dependency direction, avoiding circular includes.
- [ ] **Clean / Hexagonal Architecture:** Domain core isolated from I/O, databases, and UI.
- [ ] **Event-Driven Architecture:** Event queues, dispatchers, decoupled subscribers.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Modular, layered & physical dependency management | Theory | 4.0 |
| Hexagonal/Clean & Event-Driven architecture in C++ | Theory/Code | 6.0 |
| **Topic Total** | | **10.0** |

#### 12.4 Phase 12 Architecture Refactoring Project — 6 Hours 🟣 Advanced
- [ ] **Project:** *Modular Plugin/Event System* — Refactor a monolithic app into Clean/Event-Driven modules with zero circular dependencies.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Architecture refactoring & dependency diagramming | Project | 6.0 |
| **Topic Total** | | **6.0** |

**Phase 12 Total:** 32 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Refactor a tightly coupled multi-class hierarchy into decoupled Hexagonal/Event-Driven modules using value semantics (`std::variant`/type erasure) and dependency inversion, verified with zero circular `#include` dependencies.

### Recommended Resources & Methodology
- **Resources:** *C++ Core Guidelines* (Interfaces `I.*`, Classes `C.*`), Sean Parent's *Inheritance Is The Base Class of Evil* (GoingNative), *C++ Software Design* (Klaus Iglberger).
- **Methodology:** 25% reading, 30% architecture diagramming & exercises, 30% refactoring project, 15% spaced review.

---

## PHASE 13: Templates and Generic Programming

- **Difficulty Level:** Advanced
- **Estimated Duration:** 52 Hours (~4.3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 12, Phase 15

> **Sequencing Note:** Completing `13.1–13.2` (template basics & variadics) unlocks `14.3–14.4` (`std::allocator_traits` and templated pools).

### Learning Objectives
- Write reusable, type-safe function and class templates with clean error messages.
- Master variadic templates, fold expressions, SFINAE, type traits, and C++20 Concepts.
- Understand template instantiation, ADL, and two-phase name lookup.

### Topics & Detailed Time Breakdown

#### 13.1 Function & Class Templates — 10 Hours 🟣 Advanced
- [ ] **Basics:** Type parameters, non-type template parameters (NTTPs), template template parameters, default template arguments.
- [ ] **Specialization:** Full specialization, partial specialization (classes only), why function template overloading beats specialization.
- [ ] **Template Argument Deduction:** Deduction rules, CTAD, deduction guides.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Function & class templates, NTTPs | Coding | 4.0 |
| Full & partial specialization | Coding | 3.0 |
| Template argument deduction & CTAD guides | Theory/Code | 3.0 |
| **Topic Total** | | **10.0** |

#### 13.2 Variadic Templates, Fold Expressions & Perfect Forwarding — 9 Hours 🟣 Advanced
- [ ] **Parameter Packs:** `typename... Args`, `sizeof...(Args)`, recursive pack expansion.
- [ ] **Fold Expressions (C++17):** Unary/binary left and right folds (`(args + ...)`).
- [ ] **Perfect Forwarding:** Forwarding references + `std::forward<Args>(args)...` in factory functions.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Variadic templates & recursive expansion | Coding | 3.5 |
| C++17 fold expressions | Coding | 2.5 |
| Variadic perfect forwarding factories | Coding | 3.0 |
| **Topic Total** | | **9.0** |

#### 13.3 SFINAE & Type Traits — 9 Hours 🟣 Advanced
- [ ] **Type Traits (`<type_traits>`):** `std::is_integral_v`, `std::decay_t`, `std::conditional_t`, `std::void_t`.
- [ ] **SFINAE:** Substitution Failure Is Not An Error, `std::enable_if_t`, tag dispatching.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `<type_traits>` & compile-time type transformations | Coding | 4.0 |
| SFINAE, `std::enable_if` & `std::void_t` | Coding | 5.0 |
| **Topic Total** | | **9.0** |

#### 13.4 C++20 Concepts & Constraints — 7 Hours 🟣 Advanced
- [ ] **Concepts:** Defining `concept`, `requires` clauses, `requires` expressions, standard `<concepts>` header.
- [ ] **Subsumption:** Why Concepts replace SFINAE with readable diagnostics and better overload ordering.

##### Concept Spotlight: C++20 Concepts & Constraint Subsumption

**What it is:** A `concept` is a compile-time predicate constraining template parameters (`<concepts>`, C++20), replacing verbose SFINAE (`std::enable_if`). Subsumption orders overloads so a more specific concept automatically wins over a less specific one.  
**Why it matters:** Concepts turn pages of unreadable template instantiation errors into single-line diagnostics at the call site and eliminate ambiguous overloads cleanly.  
**Prerequisites:** Phase 13.1 (templates), Phase 13.3 (type traits/SFINAE).  
**Example (Requires C++20 or later):**
```cpp
// Requires C++20 or later (Concepts)
#include <concepts>
#include <iostream>

template <typename T>
concept Addable = requires(T a, T b) {
    { a + b } -> std::convertible_to<T>;
};

template <typename T>
concept SignedAddable = Addable<T> && std::signed_integral<T>; // subsumes Addable<T>

template <Addable T>
T combine(T a, T b) { return a + b; }

template <SignedAddable T>
T combine(T a, T b) { return a + b; } // Unambiguously preferred for int!

int main() {
    std::cout << combine(3, 4) << '\n';
}
```
**Common mistakes:** Writing two unrelated `requires` expressions instead of composing named `concept`s (subsumption only works on atomic constraints / named concepts, not arbitrary `std::is_..._v` booleans).  
**Practice:** Rewrite an existing `std::enable_if_t<std::is_integral_v<T>>` function template using `std::integral<T>` and compare error output when passing a `std::string`.  
**Further reading:** [cppreference: Constraints and concepts](https://en.cppreference.com/cpp/language/constraints) and Phase 13.4 above.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Defining concepts & `requires` expressions | Coding | 4.0 |
| Constraint subsumption & refactoring SFINAE to Concepts | Exercises | 3.0 |
| **Topic Total** | | **7.0** |

#### 13.5 CRTP, Expression Templates & Name Lookup — 8 Hours 🟣 Advanced
- [ ] **CRTP (Curiously Recurring Template Pattern):** Static polymorphism, mixins, C++23 deducing `this` alternative.
- [ ] **Expression Templates:** Lazy evaluation for math libraries (conceptual & mini-implementation).
- [ ] **Lookup Rules:** Argument-Dependent Lookup (ADL / Koenig lookup) & two-phase name lookup (`typename`, `template` disambiguators).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| CRTP & static polymorphism | Coding | 3.0 |
| Expression templates overview | Theory/Code | 2.0 |
| ADL & two-phase name lookup | Theory/Code | 3.0 |
| **Topic Total** | | **8.0** |

#### 13.6 Compile-Time Programming — 5 Hours 🟣 Advanced
- [ ] **Keywords:** `constexpr` functions/containers (C++20 `constexpr std::vector`/`std::string`), `consteval` (immediate functions), `constinit`.
- [ ] **Template Metaprogramming (TMP):** Compile-time loops/tables vs modern `constexpr`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `constexpr`, `consteval`, `constinit` & compile-time computation | Coding | 5.0 |
| **Topic Total** | | **5.0** |

#### 13.7 Phase 13 Mini-Project — 4 Hours 🟣 Advanced
- [ ] **Mini-Project: *Generic `FixedVector<T, N>` & Concept-Constrained Formatter***
  - **Purpose:** Apply template parameterization, variadic perfect forwarding, type traits, and C++20 Concepts in a zero-heap-allocation container.
  - **Prerequisites:** Phase 13.1–13.6.
  - **Required Features & Technical Concepts:** Class template with NTTP capacity `N`, `emplace_back` via variadic perfect forwarding, `requires` constraints for `std::copyable`/`std::movable`, and `if constexpr` optimizations for trivially copyable types.
  - **Expected Deliverable & Testing Criteria:** Header-only `FixedVector<T, N>` passing `static_assert` trait checks and runtime ASan/UBSan tests for non-trivial types (`std::string`).
  - **Optional Extensions:** Add C++20 `std::ranges` compatibility and compile-time `constexpr` `FixedVector` support.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Generic `FixedVector<T, N>` implementation & `static_assert` tests | Project | 4.0 |
| **Topic Total** | | **4.0** |

**Phase 13 Total:** 52 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Build `FixedVector<T, N>` and convert a legacy SFINAE `std::enable_if` API to C++20 Concepts with clean compiler diagnostics on invalid types.

### Recommended Resources & Methodology
- **Resources:** *C++ Templates: The Complete Guide (2nd Ed.)*, *cppreference* `<type_traits>` & `<concepts>`, *C++ Insights* (`cppinsights.io`).
- **Methodology:** 25% reading, 40% template drills & `cppinsights.io` inspection, 20% mini-project, 15% spaced revision.

---

## PHASE 14: Advanced Memory Management and Resource Management

- **Difficulty Level:** Advanced
- **Estimated Duration:** 40 Hours (~3.3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 6, Phase 11, Phase 13 (13.1–13.2 template basics required for 14.3–14.4)
- **Parallelizable With:** Phase 12, Phase 15

> **Sequencing Note:** Topics `14.1–14.2` (alignment, padding, placement `new`, lifetime) build directly on Phase 6 & 11; topics `14.3–14.4` (`std::allocator_traits`, `std::pmr`, templated pools) build on Phase 13.1–13.2.

### Learning Objectives
- Control object alignment, padding, and manual object lifetime safely.
- Build custom memory allocators (arena, pool, free-list) and use `std::pmr`.
- Optimize memory access patterns for CPU cache locality.

### Topics & Detailed Time Breakdown

#### 14.1 Object Lifetime, Storage Duration, Alignment & Padding — 7 Hours 🟣 Advanced
- [ ] **Storage Duration:** Automatic, static, thread-local (`thread_local`), dynamic.
- [ ] **Alignment & Padding:** `alignof`, `alignas`, struct member ordering to minimize padding, `offsetof`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Storage duration & object lifetime rules | Theory | 3.0 |
| Struct padding, `alignof`, `alignas` & layout optimization | Coding | 4.0 |
| **Topic Total** | | **7.0** |

#### 14.2 Placement `new` & Manual Lifetime — 6 Hours 🟣 Advanced
- [ ] **Placement `new`:** Constructing objects in pre-allocated raw buffers, explicit destructor calls (`ptr->~T()`).
- [ ] **`std::launder` & `std::start_lifetime_as` (C++23):** Avoiding pointer optimization UB.

##### Concept Spotlight: Aligned Placement `new`, Explicit Destruction & `std::launder`

**What it is:** Placement `new` (`new (addr) T(args...)`, `<new>`) constructs an object at an already-allocated, properly aligned memory address without calling the global heap allocator.  
**Why it matters:** Arena allocators, fixed pools, `std::optional`, and `std::variant` rely on separating raw storage allocation from object lifetime. Calling `delete` on placement-`new` storage is UB; you must call `ptr->~T()` manually and use `std::launder` (C++17) when reusing storage for a new object through an old pointer.  
**Prerequisites:** Phase 14.1 (`alignas`, `alignof`, object lifetime).  
**Example (Requires C++17 or later — uses `std::byte` and `std::launder`):**
```cpp
// Requires C++17 or later (uses std::byte and std::launder)
#include <cassert>
#include <cstddef>
#include <new>

struct Packet {
    const int id; // const member makes std::launder important on reuse
    explicit Packet(int i) : id(i) {}
};

int main() {
    alignas(Packet) std::byte storage[sizeof(Packet)];
    Packet* p1 = ::new (static_cast<void*>(storage)) Packet(1);
    assert(p1->id == 1);
    p1->~Packet(); // Must destroy explicitly; never call `delete p1`

    ::new (static_cast<void*>(storage)) Packet(2);
    Packet* p2 = std::launder(reinterpret_cast<Packet*>(storage));
    assert(p2->id == 2);
    p2->~Packet();
}
```
**Common mistakes:** Forgetting `alignas(T)` on the backing byte buffer (misaligned UB), calling `delete` instead of `~T()`, or reading through a pre-existing pointer after reconstructing a `const`-membered object without `std::launder`.  
**Practice:** Construct and destroy three `std::string` objects sequentially inside a single `alignas(std::string) std::byte` buffer under ASan/UBSan.  
**Further reading:** [cppreference: `std::launder`](https://en.cppreference.com/cpp/utility/launder) and Phase 14.3–14.4 (`std::pmr` & custom allocators).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Placement `new` & explicit destruction | Coding | 4.0 |
| `std::launder` & lifetime-starting primitives | Theory/Code | 2.0 |
| **Topic Total** | | **6.0** |

#### 14.3 STL Allocators & `std::pmr` (C++17) — 8 Hours 🟣 Advanced
- [ ] **Allocator Concept:** `std::allocator_traits`, stateless vs stateful allocators.
- [ ] **`std::pmr` (`<memory_resource>`):** `monotonic_buffer_resource`, `synchronized_pool_resource`, `unsynchronized_pool_resource`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::allocator_traits` & minimal custom STL allocator | Coding | 4.0 |
| `std::pmr` memory resources & arena patterns | Coding | 4.0 |
| **Topic Total** | | **8.0** |

#### 14.4 Custom Memory Allocators — 9 Hours 🟣 Advanced
- [ ] **Linear / Arena Allocator:** Bump-pointer allocation, bulk reset.
- [ ] **Pool Allocator:** Fixed-size block free-list for $O(1)$ alloc/free.
- [ ] **General-Purpose Free-List:** Coalescing blocks, fragmentation trade-offs.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Implementing an Arena (bump) allocator | Coding | 3.0 |
| Implementing a fixed-size Pool allocator | Coding | 3.5 |
| Free-list & fragmentation analysis | Theory/Code | 2.5 |
| **Topic Total** | | **9.0** |

#### 14.5 Cache Locality & Memory Profiling — 6 Hours 🟣 Advanced
- [ ] **Data-Oriented Design Basics:** AoS (Array of Structures) vs SoA (Structure of Arrays), spatial & temporal locality.
- [ ] **Profiling:** Measuring allocations and cache misses.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| AoS vs SoA & cache-friendly data structures | Coding | 4.0 |
| Allocation profiling & benchmarking | Practice | 2.0 |
| **Topic Total** | | **6.0** |

#### 14.6 Phase 14 Mini-Project — 4 Hours 🟣 Advanced
- [ ] **Mini-Project: *Arena vs. Pool Allocator Prototype & `std::pmr` Comparison***
  - **Purpose:** Verify manual object lifetime, alignment, and allocator performance on real workloads.
  - **Prerequisites:** Phase 14.1–14.5.
  - **Required Features & Technical Concepts:** Aligned bump/arena allocator (`alignas`), fixed-size free-list pool allocator, placement `new` / explicit `~T()`, and `std::pmr::monotonic_buffer_resource` test harness.
  - **Expected Deliverable & Testing Criteria:** Zero leaks, zero misalignment UB under UBSan/ASan, and measured allocation throughput comparison vs `std::allocator`.
  - **Optional Extensions:** Wrap the Arena allocator as a custom `std::pmr::memory_resource` subclass.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Arena/Pool prototype implementation, ASan/UBSan & timing tests | Project | 4.0 |
| **Topic Total** | | **4.0** |

**Phase 14 Total:** 40 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Pass ASan and UBSan (`-fsanitize=address,undefined`) on manual placement `new` and custom Arena/Pool allocator code with zero alignment or lifetime violations.

### Recommended Resources & Methodology
- **Resources:** *cppreference* `<memory_resource>` & Object Lifetime, CppCon talks on `std::pmr` (Pablo Halpern) & Data-Oriented Design (Mike Acton).
- **Methodology:** 20% reading, 40% allocator coding & sanitizer checks, 25% mini-project, 15% spaced revision.

---
## PHASE 15: Exception Handling and Error Management

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 26 Hours (~2.2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 12, Phase 13

### Learning Objectives
- Choose appropriately between exceptions, error codes, `std::optional`, and `std::expected`.
- Write exception-safe code using RAII and `noexcept`.

### Topics & Detailed Time Breakdown

#### 15.1 Error Codes, Assertions & Contracts — 5 Hours 🟢 Essential
- [ ] **Error Codes:** Return codes, `errno` pitfalls, `std::error_code` / `std::error_condition`.
- [ ] **Assertions:** `<cassert>` `assert()` for programmer bugs (preconditions/invariants) vs runtime error handling; `static_assert` for compile-time checks.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Error codes & `std::error_code` | Coding | 2.5 |
| `assert`, `static_assert` & defensive invariants | Coding | 2.5 |
| **Topic Total** | | **5.0** |

#### 15.2 Exceptions, Stack Unwinding & Diagnostics — 7 Hours 🟢 Essential
- [ ] **Mechanics:** `try`, `catch`, `throw`, catching by `const` reference, `std::exception` hierarchy.
- [ ] **Custom Exceptions & Propagation:** Inheriting from `std::runtime_error` / `std::logic_error`, `std::exception_ptr` & `std::nested_exception` (propagating exceptions across threads and layered error context).
- [ ] **Modern Diagnostics:** `std::source_location` (`<source_location>`, C++20) and `std::stacktrace` (`<stacktrace>`, C++23 — note partial stdlib/linker flag requirements such as `-lstdc++exp` on some GCC versions).
- [ ] **Stack Unwinding:** Deterministic destructor execution during unwinding; why destructors must never throw.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `try`/`catch`/`throw` & `std::exception` hierarchy | Coding | 2.5 |
| Custom exceptions, `exception_ptr` & `nested_exception` | Coding | 2.5 |
| `std::source_location`, `<stacktrace>` & unwinding | Coding | 2.0 |
| **Topic Total** | | **7.0** |

#### 15.3 Exception Safety Guarantees & `noexcept` — 6 Hours 🔵 Recommended
- [ ] **Guarantees:** Nothrow (`noexcept`), Strong (commit-or-rollback, copy-and-swap), Basic (no leaks, valid state), No guarantee.
- [ ] **`noexcept` Specifier & Operator:** Building on the Phase 8.2 primer—formal rules for `std::terminate`, conditional `noexcept(expr)`, and `std::move_if_noexcept`.
- [ ] **RAII-Based Safety:** Eliminating manual `try/catch` cleanup blocks.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Nothrow, Strong, Basic safety guarantees & copy-and-swap | Theory/Code | 3.5 |
| `noexcept` specifier & RAII exception safety exercises | Coding | 2.5 |
| **Topic Total** | | **6.0** |

#### 15.4 Modern Value-Based Error Handling — 5 Hours 🔵 Recommended
- [ ] **`std::optional` & `std::expected` (C++23):** Returning `std::expected<Value, Error>`, monadic `.and_then()`, `.transform()`, `.or_else()`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::expected` & monadic error composition | Coding | 5.0 |
| **Topic Total** | | **5.0** |

#### 15.5 Phase 15 Mini-Project — 3 Hours 🔵 Recommended
- [ ] **Mini-Project: *Resilient Config Parser with `std::expected` & `std::source_location`***
  - **Purpose:** Combine value-based error handling with structured diagnostics and exception-safe RAII resource boundaries.
  - **Prerequisites:** Phase 15.1–15.4.
  - **Required Features & Technical Concepts:** Parse key-value config files returning `std::expected<Config, ParseError>` enriched with `std::source_location` and line numbers, plus `noexcept` move operations.
  - **Expected Deliverable & Testing Criteria:** Unit tests verifying invalid syntax, missing files, and strong safety guarantees without resource leaks under ASan.
  - **Optional Extensions:** Add `std::error_code` OS file-open error mapping and `std::nested_exception` wrapping for boundary adapters.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Resilient Config Parser implementation & error-path tests | Project | 3.0 |
| **Topic Total** | | **3.0** |

**Phase 15 Total:** 26 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Design an API boundary clearly separating programmer bugs (`assert`) from recoverable domain errors (`std::expected`) and exceptional failures, passing leak-free stack-unwinding tests.

### Recommended Resources & Methodology
- **Resources:** *C++ Core Guidelines* (Error Handling `E.*`), *cppreference* `<expected>`, `<source_location>`, `<exception>`.
- **Methodology:** 20% reading, 45% error-path exercises, 20% mini-project, 15% spaced revision.

---

## PHASE 16: File Handling, Streams and Serialization

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 29 Hours (~2.4 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11, Phase 15
- **Parallelizable With:** Phase 12, Phase 13, Phase 22

### Learning Objectives
- Read and write text and binary files safely using C++ streams and `std::filesystem`.
- Serialize and deserialize structured data using JSON, XML, and binary formats.

### Topics & Detailed Time Breakdown

#### 16.1 File Streams & Binary I/O — 7 Hours 🟢 Essential
- [ ] **Streams:** `std::ifstream`, `std::ofstream`, `std::fstream`, open modes (`std::ios::binary`, `app`, `trunc`), error state flags (`eof`, `fail`, `bad`).
- [ ] **Binary Files:** `read()` / `write()`, endianness awareness, avoiding direct raw-struct dumps with pointers/padding.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Text file I/O & stream state checking | Coding | 3.5 |
| Binary file I/O & endianness/portability | Coding | 3.5 |
| **Topic Total** | | **7.0** |

#### 16.2 String Streams, Manipulators & Formatting — 5 Hours 🟢 Essential
- [ ] **String Streams:** `std::istringstream`, `std::ostringstream`, parsing CSV/config lines.
- [ ] **Formatting:** `<iomanip>` (`setw`, `setprecision`) vs C++20 `std::format` & C++23 `std::print`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::stringstream` parsing & `<iomanip>` | Coding | 2.5 |
| `std::format` & `std::print` formatting | Coding | 2.5 |
| **Topic Total** | | **5.0** |

#### 16.3 `std::filesystem` & Memory-Mapped Files — 6 Hours 🔵 Recommended
- [ ] **`std::filesystem` (C++17):** `path`, `directory_iterator`, `recursive_directory_iterator`, `exists`, `file_size`, `create_directories`.
- [ ] **Memory-Mapped Files:** Concept and OS-level `mmap` / `MapViewOfFile` for high-throughput file reads.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::filesystem` paths & directory traversal | Coding | 3.5 |
| Memory-mapped files overview & exercise | Theory/Code | 2.5 |
| **Topic Total** | | **6.0** |

#### 16.4 Serialization Concepts & Formats — 8 Hours 🔵 Recommended
- [ ] **Concepts:** Schema evolution, versioning, text vs binary trade-offs.
- [ ] **Formats:** JSON (`nlohmann/json` or `glaze`), XML (concept/`pugixml`), Binary (Protobuf / FlatBuffers / custom length-prefixed).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Serialization theory & custom binary serializer | Coding | 4.0 |
| JSON & XML parsing/serialization in C++ | Coding | 4.0 |
| **Topic Total** | | **8.0** |

#### 16.5 Phase 16 Mini-Project — 3 Hours 🔵 Recommended
- [ ] **Mini-Project: *Binary/JSON Snapshot & `std::filesystem` Directory Indexer***
  - **Purpose:** Combine filesystem traversal, safe binary framing, and JSON serialization.
  - **Prerequisites:** Phase 16.1–16.4.
  - **Required Features & Technical Concepts:** Recursively index a directory tree (`std::filesystem`), serialize metadata to both a versioned binary file (length-prefixed strings, explicit fixed-width fields) and JSON, and print a summary table via `std::format`.
  - **Expected Deliverable & Testing Criteria:** Round-trip verification confirming identical deserialized records from both binary and JSON snapshots.
  - **Optional Extensions:** Add memory-mapped file checksum computation for large files.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Directory Indexer & round-trip serialization tests | Project | 3.0 |
| **Topic Total** | | **3.0** |

**Phase 16 Total:** 29 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Serialize and deserialize a non-trivial record collection to both JSON and portable binary format with stream error checking and `std::filesystem` path safety.

### Recommended Resources & Methodology
- **Resources:** *cppreference* `<filesystem>`, `<fstream>`, `<format>`, `nlohmann/json` documentation.
- **Methodology:** 20% reading, 45% I/O exercises, 20% mini-project, 15% spaced revision.

---

## PHASE 17: Multithreading and Concurrency

- **Difficulty Level:** Advanced
- **Estimated Duration:** 58 Hours (~4.8 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2–3 hours/day
- **Prerequisites:** Phase 14, Phase 15
- **Parallelizable With:** Phase 12, Phase 22, Phase 24

### Learning Objectives
- Write data-race-free concurrent C++ programs using `std::jthread`, mutexes, and condition variables.
- Understand the C++ memory model, `std::atomic`, and memory orderings (`relaxed`, `acquire`/`release`, `seq_cst`).
- Implement a thread pool and evaluate lock-free data structures and parallel algorithms.

### Topics & Detailed Time Breakdown

#### 17.1 Processes, Threads & Lifecycle — 8 Hours 🟢 Essential
- [ ] **Fundamentals:** Processes vs threads, context switching, hardware concurrency (`std::thread::hardware_concurrency()`).
- [ ] **Thread Management:** `std::thread` (`join`, `detach`), `std::jthread` & `std::stop_token` (C++20 cooperative cancellation).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Processes vs threads & `std::thread` lifecycle | Coding | 4.0 |
| `std::jthread`, `std::stop_token` & passing arguments safely | Coding | 4.0 |
| **Topic Total** | | **8.0** |

#### 17.2 Mutexes, Locks & Deadlock Prevention — 11 Hours 🟢 Essential
- [ ] **Race Conditions & Mutual Exclusion:** `std::mutex`, `std::recursive_mutex`, `std::shared_mutex` (readers-writer lock, C++17).
- [ ] **RAII Lock Wrappers:** `std::lock_guard`, `std::unique_lock`, `std::scoped_lock` (C++17 deadlock-free multi-lock).
- [ ] **One-Time & Thread-Local Init:** `std::call_once` / `std::once_flag` (`<mutex>`) and `thread_local` storage duration in concurrent workloads.
- [ ] **Hazards:** Deadlocks, livelocks, starvation, lock ordering.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Data races, `std::mutex` & `lock_guard` | Coding | 3.5 |
| `unique_lock`, `scoped_lock`, `shared_mutex` & `call_once`/`thread_local` | Coding | 4.5 |
| Deadlock, starvation & ThreadSanitizer (TSan) verification | Practice | 3.0 |
| **Topic Total** | | **11.0** |

#### 17.3 Synchronization Primitives — 8 Hours 🔵 Recommended
- [ ] **Condition Variables:** `std::condition_variable`, spurious wakeups, producer-consumer queues.
- [ ] **C++20 Primitives:** `std::counting_semaphore`, `std::latch`, `std::barrier`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Condition variables & bounded producer-consumer queue | Coding | 5.0 |
| Semaphores, latches & barriers (C++20) | Coding | 3.0 |
| **Topic Total** | | **8.0** |

#### 17.4 Futures, Promises & Thread Pools — 8 Hours 🔵 Recommended
- [ ] **Async Tasks:** `std::future`, `std::promise`, `std::packaged_task`, `std::async` (launch policies).
- [ ] **Thread Pool:** Implementing a fixed-size work-queue thread pool returning `std::future`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::future`, `std::promise` & `std::async` | Coding | 3.5 |
| Building a reusable C++ Thread Pool | Project | 4.5 |
| **Topic Total** | | **8.0** |

#### 17.5 Atomics, `volatile` Misconceptions & C++ Memory Model — 11 Hours 🟣 Advanced
- [ ] **Atomics:** `std::atomic<T>`, `is_lock_free()`, compare-and-swap (`compare_exchange_weak`/`strong`).
- [ ] **Memory Ordering:** `memory_order_seq_cst`, `acquire`/`release`, `relaxed`, happens-before relationships.
- [ ] **`volatile` vs `std::atomic`:** Why `volatile` is strictly for Memory-Mapped I/O (MMIO) and `sig_atomic_t`, never thread synchronization.

##### Concept Spotlight: `volatile` vs. `std::atomic`

**What it is:** `volatile` instructs the compiler not to optimize away or cache reads/writes to an object (essential for hardware MMIO registers or `sig_atomic_t` in signal handlers). `std::atomic<T>` (`<atomic>`, C++11) guarantees indivisible operations and cross-thread memory visibility/ordering.  
**Why it matters:** Using `volatile bool ready = false;` for thread synchronization is a **data race (Undefined Behavior)** in C++11+ and fails on multi-core CPUs with store buffers and weak memory models (ARM64).  
**Prerequisites:** Phase 17.1–17.2 (threads & data races).  
**Example:**
```cpp
#include <atomic>
#include <thread>

std::atomic<bool> ready{false}; // SAFE for inter-thread signaling
// volatile bool ready = false; // DATA RACE! Not atomic, emits no CPU memory fences

int payload = 0;

void producer() {
    payload = 42;
    ready.store(true, std::memory_order_release);
}

void consumer() {
    while (!ready.load(std::memory_order_acquire)) {}
    // payload == 42 is guaranteed by acquire-release synchronization
}
```
**Common mistakes:** Assuming `volatile` prevents CPU reordering or makes `++counter` atomic, or assuming `volatile` alone replaces hardware-specific memory barriers required by certain embedded MMIO peripherals (always consult your MCU/architecture documentation).  
**Practice:** Run a `volatile int counter` multi-threaded increment under `-fsanitize=thread` (TSan) to observe the data race report, then fix with `std::atomic<int>`.  
**Further reading:** [cppreference: `std::atomic`](https://en.cppreference.com/cpp/atomic/atomic), [C++ Core Guidelines CP.8](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#cp8-dont-try-to-use-volatile-for-synchronization).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::atomic` & CAS loops | Coding | 4.5 |
| C++ memory model & acquire-release semantics | Theory/Code | 5.5 |
| `volatile` (MMIO/signals) vs `std::atomic` verification | Theory/Code | 1.0 |
| **Topic Total** | | **11.0** |

#### 17.6 Lock-Free Structures, Parallel Algorithms & Coroutines — 12 Hours 🟣 Advanced
- [ ] **Lock-Free Programming:** SPSC ring buffer, ABA problem, hazard pointers overview.
- [ ] **Parallel STL (C++17):** `std::execution::par`, `par_unseq` with `std::sort`/`std::transform_reduce`.
- [ ] **Coroutines (C++20):** Cooperative multitasking vs OS threads, async task types.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Lock-free SPSC queue & ABA problem | Coding | 5.0 |
| Parallel STL algorithms (`<execution>`) | Coding | 3.0 |
| C++20 coroutines for async concurrency | Theory/Code | 4.0 |
| **Topic Total** | | **12.0** |

**Phase 17 Total:** 58 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Pass ThreadSanitizer (`-fsanitize=thread`) with zero data races on both the reusable Thread Pool (17.4) and the lock-free SPSC ring buffer (17.6), and explain why `volatile` cannot replace `std::atomic`.

### Recommended Resources & Methodology
- **Resources:** *C++ Concurrency in Action (2nd Ed.)* (Anthony Williams), *cppreference* `<thread>`, `<atomic>`, `<mutex>`.
- **Methodology:** 20% theory/memory-model diagrams, 40% concurrent coding & TSan drills, 25% thread-pool/SPSC builds, 15% spaced revision.

---

## PHASE 18: Networking and Socket Programming

- **Difficulty Level:** Advanced
- **Estimated Duration:** 40 Hours (~3.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 16, Phase 17
- **Parallelizable With:** Phase 19, Phase 22, Phase 23, Phase 24

### Learning Objectives
- Understand TCP/IP, UDP, DNS, and client-server socket lifecycles.
- Build synchronous and asynchronous networked C++ applications using OS sockets and Asio / Boost.Asio.

### Topics & Detailed Time Breakdown

#### 18.1 Networking Fundamentals — 6 Hours 🔵 Recommended
- [ ] **Protocols:** OSI/TCP-IP layers, IPv4/IPv6, ports, DNS, TCP (3-way handshake, reliable stream) vs UDP (datagrams).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| TCP/IP, UDP, DNS & packet framing concepts | Theory | 6.0 |
| **Topic Total** | | **6.0** |

#### 18.2 OS Sockets & Client-Server Architecture — 10 Hours 🔵 Recommended
- [ ] **Socket APIs:** POSIX sockets (`socket`, `bind`, `listen`, `accept`, `connect`, `send`, `recv`) / Winsock2 differences.
- [ ] **I/O Multiplexing:** Blocking vs non-blocking, `select`/`poll`/`epoll` concepts, TCP framing (length-prefixing).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| TCP/UDP client-server with OS sockets | Coding | 6.0 |
| Non-blocking I/O & message framing | Coding | 4.0 |
| **Topic Total** | | **10.0** |

#### 18.3 HTTP Fundamentals, REST & WebSockets — 7 Hours 🔵 Recommended
- [ ] **HTTP/1.1 & REST:** Request/response structure, headers, status codes, JSON-over-HTTP.
- [ ] **WebSockets:** Full-duplex upgrade handshake and framing concepts.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| HTTP request/response parsing & REST client/server | Coding | 5.0 |
| WebSocket protocol concepts | Theory | 2.0 |
| **Topic Total** | | **7.0** |

#### 18.4 Asynchronous Networking with Asio / Boost.Asio — 11 Hours 🟣 Advanced
- [ ] **Asio Model:** `io_context`, proactor pattern, async callbacks vs C++20 `co_await` coroutines (`asio::awaitable`).
- [ ] **Project:** Multi-client asynchronous TCP chat server.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Asio `io_context`, timers & async TCP sockets | Coding | 5.0 |
| Multi-client async chat server (with Asio coroutines) | Project | 6.0 |
| **Topic Total** | | **11.0** |

#### 18.5 RPC, Protobuf & gRPC — 6 Hours ⚪ Optional
- [ ] **Serialization & RPC:** Defining `.proto` schemas, generating C++ stubs, unary & streaming RPCs with gRPC.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Protobuf schema + basic gRPC C++ service | Coding | 6.0 |
| **Topic Total** | | **6.0** |

**Phase 18 Total:** 40 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Run the multi-client asynchronous TCP chat server (`18.4`) under concurrent clients with clean graceful shutdown, length-prefixed message framing, and zero ASan/TSan errors.

### Recommended Resources & Methodology
- **Resources:** Standalone Asio / Boost.Asio documentation, Beej's Guide to Network Programming (socket concepts), gRPC C++ Quickstart.
- **Methodology:** 20% protocol theory, 40% socket/Asio exercises, 25% async chat server project, 15% spaced revision.

---

## PHASE 19: Performance Optimization and Profiling

- **Difficulty Level:** Advanced
- **Estimated Duration:** 40 Hours (~3.3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 14, Phase 17
- **Parallelizable With:** Phase 18, Phase 23, Phase 24

### Learning Objectives
- Measure before optimizing using rigorous microbenchmarking and CPU/memory profilers.
- Eliminate cache misses, false sharing, unnecessary allocations, and branch mispredictions.
- Leverage compiler optimizations and SIMD vectorization.

### Topics & Detailed Time Breakdown

#### 19.1 Benchmarking & Measurement Methodology — 6 Hours 🔵 Recommended
- [ ] **Pitfalls:** Dead-code elimination, warm-up, variance, `-O2` / `-O3` / `-march=native`.
- [ ] **Google Benchmark:** `benchmark::DoNotOptimize`, `ClobberMemory`, complexity reporting.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Benchmarking methodology & Google Benchmark setup | Coding | 6.0 |
| **Topic Total** | | **6.0** |

#### 19.2 CPU Architecture, Caches & False Sharing — 10 Hours 🟣 Advanced
- [ ] **Cache Hierarchy:** L1/L2/L3 cache lines (64 bytes), prefetching, TLB misses.
- [ ] **Concurrency Bottleneck:** False sharing (`alignas(64)` and C++17 `std::hardware_destructive_interference_size` — noting GCC 12+ / modern libc++ availability caveats due to cross-CPU ABI differences).
- [ ] **Branch Prediction:** Branchless programming, `[[likely]]`/`[[unlikely]]` (C++20).

##### Concept Spotlight: Eliminating False Sharing on Cache Lines

**What it is:** False sharing occurs when two threads on different CPU cores modify *independent* variables that happen to reside on the **same 64-byte CPU cache line**, forcing the hardware cache-coherency protocol to bounce ownership back and forth.  
**Why it matters:** A multi-threaded loop with zero locks and zero shared logical data can run *slower* than a single thread if counters sit adjacent in memory.  
**Prerequisites:** Phase 14.1 (`alignas`), Phase 17.1 (`std::thread`).  
**Example:**
```cpp
#include <cstdint>

//BAD: c1 and c2 likely share a 64-byte cache line -> severe false sharing across cores
struct UnpaddedCounters {
    std::uint64_t c1 = 0;
    std::uint64_t c2 = 0;
};

// GOOD: Each thread-owned counter occupies its own cache line (64B typical x86-64/ARM64;
// C++17 provides std::hardware_destructive_interference_size on GCC 12+ / modern stdlibs)
struct PaddedCounters {
    alignas(64) std::uint64_t c1 = 0;
    alignas(64) std::uint64_t c2 = 0;
};
```
**Common mistakes:** Assuming "no shared variables means no contention," or relying unconditionally on `std::hardware_destructive_interference_size` when targeting older toolchains (GCC < 12 / older libc++) where it was omitted for ABI stability reasons. (Note: under MSVC `/W4 /WX`, `alignas(64)` triggers informational warning `C4324` *"structure was padded due to alignment specifier"*—this padding is intentional here.)  
**Practice:** Benchmark two threads incrementing `UnpaddedCounters` vs `PaddedCounters` 100M times each and observe the throughput difference.  
**Further reading:** [cppreference: `hardware_destructive_interference_size`](https://en.cppreference.com/cpp/thread/hardware_destructive_interference_size) and Phase 19.3 (`perf` & profiling).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Cache lines, spatial/temporal locality & AoS vs SoA | Coding | 4.0 |
| False sharing & `alignas(64)` experiments | Coding | 3.0 |
| Branch prediction & branchless techniques | Coding | 3.0 |
| **Topic Total** | | **10.0** |

#### 19.3 Profiling Tools — 8 Hours 🟣 Advanced
- [ ] **Profilers:** Linux `perf` + FlameGraphs, Valgrind Callgrind / Cachegrind, Tracy Profiler, Intel VTune / Visual Studio Profiler.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Sampling vs instrumentation profiling & FlameGraphs | Practice | 5.0 |
| Diagnosing & optimizing a real bottleneck | Exercises | 3.0 |
| **Topic Total** | | **8.0** |

#### 19.4 Compiler Optimizations & SIMD Vectorization — 12 Hours 🟣 Advanced
- [ ] **Compiler Optimizations:** Inlining, LTO (Link-Time Optimization), PGO (Profile-Guided Optimization), devirtualization.
- [ ] **SIMD:** Auto-vectorization, compiler intrinsics (SSE/AVX/NEON) overview, `std::experimental::simd` / C++26 Working Draft `<simd>` (`P1928`, partial/evolving support).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Inlining, LTO, PGO & Compiler Explorer analysis | Practice | 6.0 |
| Auto-vectorization & SIMD intrinsics basics | Coding | 6.0 |
| **Topic Total** | | **12.0** |

#### 19.5 Phase 19 Mini-Project — 4 Hours 🟣 Advanced
- [ ] **Mini-Project: *Cache-Aware AoS-to-SoA Particle Simulation Optimization Report***
  - **Purpose:** Practice measure-first optimization using Google Benchmark, profiler FlameGraphs/counters, and SIMD/cache-line layout tuning.
  - **Prerequisites:** Phase 19.1–19.4.
  - **Required Features & Technical Concepts:** Baseline AoS particle update loop, SoA refactored layout, `alignas(64)` false-sharing fix for multi-threaded reduction, and before/after Google Benchmark + profiler comparison.
  - **Expected Deliverable & Testing Criteria:** Reproducible benchmark report demonstrating measurable speedup and reduced cache-miss rate without altering numerical output.
  - **Optional Extensions:** Add PGO (Profile-Guided Optimization) or explicit AVX2/NEON intrinsics comparison.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| AoS-to-SoA optimization & Google Benchmark report | Project | 4.0 |
| **Topic Total** | | **4.0** |

**Phase 19 Total:** 40 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Produce a reproducible before/after Google Benchmark + profiler FlameGraph report proving measurable cache/throughput improvement with identical functional test results.

### Recommended Resources & Methodology
- **Resources:** Google Benchmark docs, Brendan Gregg's *Systems Performance* / FlameGraphs, Agner Fog's Optimization Manuals, *Compiler Explorer* (`godbolt.org`).
- **Methodology:** 20% hardware/compiler theory, 40% benchmarking & profiling labs, 25% optimization mini-project, 15% spaced revision.

---

## PHASE 20: Debugging, Testing and Code Quality

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 40 Hours (~3.3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 7 (ASan/UBSan quickstart introduced in Phase 6.4; deep tooling & testing studied incrementally from Phase 8 onward)
- **Parallelizable With:** Phases 8–11

### Learning Objectives
- Diagnose crashes, deadlocks, and undefined behavior using debuggers, core dumps, and sanitizers.
- Write automated unit and integration tests using GoogleTest / Catch2 / doctest.
- Enforce code quality with `clang-tidy`, `clang-format`, fuzzing, and CI/CD.

### Topics & Detailed Time Breakdown

#### 20.1 Debuggers, Diagnostics & Core Dumps — 9 Hours 🟢 Essential
- [ ] **Tools:** GDB, LLDB, Visual Studio Debugger.
- [ ] **Workflow:** Breakpoints, conditional breakpoints, watchpoints, stepping, inspecting registers/memory, stack traces, analyzing core dumps, structured logging (`spdlog`), `std::source_location` (C++20) & `<stacktrace>` (C++23).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| GDB/LLDB/VS Debugger breakpoints, watchpoints & call stacks | Practice | 5.0 |
| Core dumps, `spdlog`, `source_location` & `<stacktrace>` diagnostics | Practice | 4.0 |
| **Topic Total** | | **9.0** |

#### 20.2 Sanitizers & Dynamic Analysis — 7 Hours 🟢 Essential
- [ ] **Sanitizers:** AddressSanitizer (ASan), UndefinedBehaviorSanitizer (UBSan), ThreadSanitizer (TSan), MemorySanitizer (MSan).
- [ ] **Valgrind:** Memcheck for platforms without ASan.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| ASan & UBSan integration in builds | Practice | 3.5 |
| TSan for data races & Valgrind Memcheck | Practice | 3.5 |
| **Topic Total** | | **7.0** |

#### 20.3 Unit Testing, Mocking & Coverage — 10 Hours 🟢 Essential
- [ ] **Frameworks:** GoogleTest + GoogleMock, Catch2, doctest.
- [ ] **Practices:** AAA (Arrange-Act-Assert), test fixtures, parameterized tests, dependency injection for mocking, code coverage (`gcov`/`llvm-cov`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| GoogleTest / Catch2 / doctest unit tests & fixtures | Coding | 5.0 |
| GoogleMock, dependency injection & coverage reporting | Coding | 5.0 |
| **Topic Total** | | **10.0** |

#### 20.4 Static Analysis, Formatting & Fuzzing — 7 Hours 🔵 Recommended
- [ ] **Linting & Formatting:** `clang-tidy`, `clang-format`, `cppcheck`.
- [ ] **Fuzz Testing:** `libFuzzer` for parser/input robustness.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Configuring `.clang-format` & `.clang-tidy` | Practice | 3.5 |
| Writing & running a `libFuzzer` harness | Coding | 3.5 |
| **Topic Total** | | **7.0** |

#### 20.5 Git, GitHub & C++ CI/CD — 4 Hours 🟢 Essential
- [ ] **Version Control & CI:** Git branching/PRs, GitHub Actions matrix builds (Linux/Windows/macOS, GCC/Clang/MSVC, ASan + tests).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| GitHub Actions CI pipeline for CMake + CTest + ASan | Practice | 4.0 |
| **Topic Total** | | **4.0** |

#### 20.6 Phase 20 Mini-Project — 3 Hours 🟢 Essential
- [ ] **Mini-Project: *CI-Verified, Fuzzed & Tested String/Parser Library***
  - **Purpose:** Combine unit testing, mocking, sanitizers, static analysis, fuzzing, and CI into a real engineering workflow.
  - **Prerequisites:** Phase 20.1–20.5.
  - **Required Features & Technical Concepts:** GoogleTest/Catch2 suite, `libFuzzer` target, `.clang-format` + `.clang-tidy` config, and GitHub Actions workflow running Debug + ASan/UBSan + Release builds.
  - **Expected Deliverable & Testing Criteria:** Green CI matrix with $\ge$ 85% line coverage, zero `clang-tidy` errors, and 0 crashes across 1M+ fuzzer iterations.
  - **Optional Extensions:** Add TSan concurrent test job and automated coverage badge upload.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Library test suite, fuzzer & CI matrix integration | Project | 3.0 |
| **Topic Total** | | **3.0** |

**Phase 20 Total:** 40 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Ship a C++ library whose GitHub Actions CI enforces `clang-format`, `clang-tidy`, unit tests, ASan/UBSan, and a `libFuzzer` smoke run on every push.

### Recommended Resources & Methodology
- **Resources:** GoogleTest Primer, Catch2 docs, Clang-Tidy & LibFuzzer documentation, `spdlog` docs.
- **Methodology:** 15% reading, 50% hands-on debugger/sanitizer/CI labs, 20% mini-project, 15% spaced revision.

---

## PHASE 21: Build Systems, Compilers and Toolchains

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 33 Hours (~2.8 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 8
- **Parallelizable With:** Phases 9–11

### Learning Objectives
- Understand translation units, ODR, linkage, and static vs dynamic libraries.
- Write clean, modern target-based `CMakeLists.txt` files and use Ninja/Make/Meson.

### Topics & Detailed Time Breakdown

#### 21.1 Compilation Pipeline, Translation Units & ODR — 7 Hours 🟢 Essential
- [ ] **Deep Dive:** Preprocessing, AST/IR, object files (`.o`/`.obj`), symbol tables (`nm`, `objdump`), linker resolution.
- [ ] **ODR & Linkage:** One Definition Rule, internal vs external linkage, `inline` variables/functions.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Translation units, symbol tables & linker errors | Theory/Practice | 4.0 |
| ODR, internal/external linkage & header guards | Theory/Code | 3.0 |
| **Topic Total** | | **7.0** |

#### 21.2 Static vs Dynamic Linking & Libraries — 6 Hours 🟢 Essential
- [ ] **Libraries:** Static archives (`.a`/`.lib`) vs shared libraries (`.so`/`.dll`/`.dylib`), symbol visibility (`__declspec(dllexport)` / `__attribute__((visibility("default")))`), RPATH.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Building & linking static and shared libraries | Practice | 6.0 |
| **Topic Total** | | **6.0** |

#### 21.3 CMake, Make, Ninja & Meson — 11 Hours 🟢 Essential
- [ ] **Modern CMake:** `target_link_libraries`, `PUBLIC`/`PRIVATE`/`INTERFACE`, `FetchContent`, `find_package`, `CTest`, presets (`CMakePresets.json`).
- [ ] **Alternatives:** `Make` fundamentals, `Ninja` (fast backend), `Meson` overview.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Modern target-based CMake & CTest | Practice | 7.0 |
| `CMakePresets.json`, `FetchContent` & `find_package` | Practice | 2.0 |
| Make, Ninja & Meson overview | Theory/Practice | 2.0 |
| **Topic Total** | | **11.0** |

#### 21.4 Compilers, Flags, Modules & Cross-Compilation — 7 Hours 🔵 Recommended
- [ ] **Ecosystem:** GCC, Clang, MSVC, LLVM architecture; precompiled headers (PCH), cross-compilation toolchains.
- [ ] **C++20 Modules in Practice:** Module interfaces (`export module`), **module partitions** (`export module Foo:Bar`), **header units** (`import <vector>;`), and current CMake (`3.28+` `FILE_SET CXX_MODULES`) / Ninja build requirements.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Compiler flags, PCH & C++20 modules/partitions/header units | Practice | 5.0 |
| Cross-compilation toolchain concepts | Theory | 2.0 |
| **Topic Total** | | **7.0** |

#### 21.5 Phase 21 Mini-Project — 2 Hours 🟢 Essential
- [ ] **Mini-Project: *Multi-Target CMake Preset Build (Static + Shared + Tests)***
  - **Purpose:** Consolidate target-based CMake, symbol visibility, `CMakePresets.json`, and `CTest`.
  - **Prerequisites:** Phase 21.1–21.4.
  - **Required Features & Technical Concepts:** Separate static core library, shared plugin library with explicit export macros, executable target, and `CMakePresets.json` (`debug-asan`, `release`) using Ninja.
  - **Expected Deliverable & Testing Criteria:** Clean build and `ctest` pass on both static and shared configurations without exposing private headers.
  - **Optional Extensions:** Add `CMakeLists.txt` `install()` rules and CPack archive generation.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Multi-target CMake preset project & CTest verification | Project | 2.0 |
| **Topic Total** | | **2.0** |

**Phase 21 Total:** 33 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Author a clean target-based `CMakeLists.txt` + `CMakePresets.json` building a static library, a shared library with explicit symbol visibility, and a `ctest` executable with zero `include_directories` global pollution.

### Recommended Resources & Methodology
- **Resources:** *Professional CMake* (Craig Scott), Official CMake Documentation (`cmake.org/documentation`), GCC/Clang/MSVC compiler flag references.
- **Methodology:** 20% linker/ODR theory, 50% hands-on build labs, 15% mini-project, 15% spaced revision.

---

## PHASE 22: Libraries, Package Managers and Frameworks

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 27 Hours (~2.3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 21
- **Parallelizable With:** Phase 16, Phase 18

### Learning Objectives
- Manage third-party C++ dependencies cleanly using `vcpkg` and `Conan`.
- Know the C++ library ecosystem and **which specializations** require each library (never try to learn all of them).

### Topics & Detailed Time Breakdown

#### 22.1 Package Managers: `vcpkg` & `Conan` — 8 Hours 🟢 Essential
- [ ] **`vcpkg`:** Manifest mode (`vcpkg.json`), CMake toolchain integration.
- [ ] **`Conan`:** `conanfile.txt` / `conanfile.py`, profiles, CMake integration.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `vcpkg` manifest mode + CMake project | Practice | 4.0 |
| `Conan` profiles + CMake project | Practice | 4.0 |
| **Topic Total** | | **8.0** |

#### 22.2 Essential Everyday Libraries — 8 Hours 🔵 Recommended
- [ ] **`fmt` & `spdlog`:** Fast formatting & structured async logging (General/Backend/Systems).
- [ ] **`nlohmann/json`:** Ergonomic JSON parsing/serialization (General/Backend).
- [ ] **Boost Overview:** Modular library collection (`Boost.Asio`, `Boost.Beast`, `Boost.Test`, `Boost.MP11`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Integrating `fmt`, `spdlog` & `nlohmann/json` | Coding | 5.0 |
| Navigating Boost libraries safely | Theory/Code | 3.0 |
| **Topic Total** | | **8.0** |

#### 22.3 Domain Ecosystem Orientation — 8 Hours ⚪ Optional
*Do not learn every library below. Read their purpose, prerequisites, and match them to your target specialization:*

| Library | Purpose | Prerequisites | Priority & Target Specialization |
|---|---|---|---|
| **GoogleTest / Catch2** | Unit testing & mocking | Phases 0–9, 21 | 🟢 Essential — All C++ developers |
| **fmt / spdlog** | Formatting & fast logging | Phases 0–9, 21 | 🔵 Recommended — General / Backend / Systems |
| **Boost** | Foundational utilities, Asio, Beast | Phases 0–13 | 🔵 Recommended — Systems / Networking / Quant |
| **Asio / Boost.Asio** | Async networking & I/O | Phases 17–18 | ⚪ Optional — Networking / Backend / Trading |
| **Protobuf / gRPC** | Binary RPC & schemas | Phases 16, 18, 21 | ⚪ Optional — Distributed Backend / Microservices |
| **Qt** | Cross-platform GUI & app framework | Phases 7, 17, 21 | ⚪ Optional — Desktop Application Development |
| **Dear ImGui** | Immediate-mode GUI for tools/engines | Phases 6–9, Graphics API | ⚪ Optional — Game Engines / Tools / Profilers |
| **SFML / SDL** | 2D graphics, audio, input, windowing | Phases 6–9, 21 | ⚪ Optional — Game Development / Graphics |
| **OpenCV** | Computer vision & image processing | Phases 9, Linear Algebra | ⚪ Optional — Computer Vision / Robotics |
| **Eigen** | Header-only linear algebra & matrices | Phases 9, 13 | ⚪ Optional — Robotics / CV / HPC / ML / Quant |
| **pybind11** | Seamless C++ $\leftrightarrow$ Python bindings | Phases 9, 13, Python | ⚪ Optional — AI/ML / Scientific Computing |
| **ONNX Runtime** | High-speed ML model inference in C++ | Phases 9, 14, 21 | ⚪ Optional — AI/ML Deployment / Edge |
| **oneTBB** | Task-based parallelism & concurrent containers | Phase 17 | ⚪ Optional — HPC / Game Engines / Finance |

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Evaluating & integrating 1–2 domain libraries via `vcpkg` | Practice | 8.0 |
| **Topic Total** | | **8.0** |

#### 22.4 Phase 22 Mini-Project — 3 Hours 🔵 Recommended
- [ ] **Mini-Project: *Cross-Platform CLI Tool Packaged with `vcpkg` & `Conan`***
  - **Purpose:** Verify reproducible third-party dependency management without vendoring raw libraries.
  - **Prerequisites:** Phase 22.1–22.3.
  - **Required Features & Technical Concepts:** Build a JSON-to-formatted-report CLI utility using `fmt`, `spdlog`, and `nlohmann/json`, consuming dependencies via both `vcpkg.json` manifest mode and a `conanfile.txt` profile.
  - **Expected Deliverable & Testing Criteria:** Clean out-of-source CMake build using `find_package()` with zero manual `-I`/`-L` paths.
  - **Optional Extensions:** Integrate `GoogleTest` via the package manager and pin exact dependency versions.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `vcpkg` & `Conan` packaged CLI tool build & verification | Project | 3.0 |
| **Topic Total** | | **3.0** |

**Phase 22 Total:** 27 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Consume and build at least 3 third-party C++ libraries cleanly via `vcpkg` manifest mode and `Conan` using `find_package()` in CMake, and justify which ecosystem libraries belong to which career tracks.

### Recommended Resources & Methodology
- **Resources:** `vcpkg.io`, `docs.conan.io`, `{fmt}`, `spdlog`, and `nlohmann/json` official documentation.
- **Methodology:** 20% ecosystem orientation, 45% package-manager integration labs, 20% mini-project, 15% spaced revision.

---

## PHASE 23: Operating Systems and Low-Level Programming

- **Difficulty Level:** Advanced
- **Estimated Duration:** 34 Hours (~2.8 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 14, Phase 17
- **Parallelizable With:** Phase 18, Phase 19, Phase 24

### Learning Objectives
- Interact directly with OS kernels via POSIX / Win32 system calls.
- Understand virtual memory, IPC mechanisms, signals, and low-level hardware/bit manipulation.

### Topics & Detailed Time Breakdown

#### 23.1 System Calls, POSIX / Win32 & Processes — 10 Hours 🟣 Advanced
- [ ] **Syscalls:** User-kernel mode switch, file descriptors / handles, `fork`/`exec`/`wait` (POSIX) or `CreateProcess` (Win32).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| POSIX/Win32 file descriptors & process spawning | Coding | 10.0 |
| **Topic Total** | | **10.0** |

#### 23.2 Virtual Memory, `mmap` & IPC — 10 Hours 🟣 Advanced
- [ ] **Virtual Memory:** Page tables, page faults, `mmap` / `VirtualAlloc`.
- [ ] **IPC:** Pipes, Unix domain sockets, shared memory (`shm_open`), signals (`SIGINT`, `SIGSEGV`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Virtual memory, `mmap` & shared memory | Theory/Code | 6.0 |
| Pipes, signals & IPC patterns | Coding | 4.0 |
| **Topic Total** | | **10.0** |

#### 23.3 Low-Level Bit Ops, Intrinsics & Mini-Shell Project — 14 Hours 🟣 Advanced
- [ ] **Low-Level:** Bitfields, `<bit>` (C++20 `std::popcount`, `std::rotl`), inline assembly awareness vs compiler intrinsics.
- [ ] **Project:** *Mini-Shell* (Command parsing, pipelines `|`, I/O redirection `>`, `<`, process spawning, signal handling).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `<bit>` utilities & compiler intrinsics | Coding | 4.0 |
| Mini-Shell implementation (POSIX or Win32) | Project | 10.0 |
| **Topic Total** | | **14.0** |

**Phase 23 Total:** 34 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Pass functional tests on the Mini-Shell (`23.3`) supporting pipelines, I/O redirection, and `SIGINT` handling without zombie processes or file-descriptor leaks.

### Recommended Resources & Methodology
- **Resources:** *Operating Systems: Three Easy Pieces (OSTEP)*, *The Linux Programming Interface* (or Win32 API docs), *cppreference* `<bit>`.
- **Methodology:** 20% OS theory, 35% syscall/IPC drills, 30% Mini-Shell project, 15% spaced revision.

---

## PHASE 24: Design Patterns and Software Engineering

- **Difficulty Level:** Advanced
- **Estimated Duration:** 36 Hours (~3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 12
- **Parallelizable With:** Phase 17, Phase 18, Phase 19, Phase 23

### Learning Objectives
- Implement classic and modern-C++ idiomatic design patterns without bloated Java-style boilerplate.
- Apply Pimpl, RAII, Dependency Injection, DRY, KISS, and YAGNI judiciously.

### Topics & Detailed Time Breakdown

#### 24.1 Creational Patterns — 7 Hours 🔵 Recommended
- [ ] **Patterns:** Factory Method, Abstract Factory, Builder, Singleton (and why global Singletons are usually an anti-pattern).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Factory, Abstract Factory & Builder in Modern C++ | Coding | 5.0 |
| Singleton pitfalls & dependency injection alternatives | Theory/Code | 2.0 |
| **Topic Total** | | **7.0** |

#### 24.2 Structural Patterns — 8 Hours 🟣 Advanced
- [ ] **Patterns:** **Pimpl** (Pointer to Implementation — compilation firewall & ABI stability), Adapter, Decorator, Facade, Proxy.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Pimpl idiom with `std::unique_ptr` | Coding | 3.5 |
| Adapter, Decorator, Facade & Proxy | Coding | 4.5 |
| **Topic Total** | | **8.0** |

#### 24.3 Behavioral Patterns — 9 Hours 🟣 Advanced
- [ ] **Patterns:** Observer (callbacks/`std::function`), Strategy (templates or virtual), Command (undo/redo), Visitor (`std::variant` + `std::visit`), State.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Observer, Strategy & Command | Coding | 5.0 |
| Visitor (`std::visit`) & State machine patterns | Coding | 4.0 |
| **Topic Total** | | **9.0** |

#### 24.4 Engineering Principles & Maintainability — 8 Hours 🔵 Recommended
- [ ] **Principles:** DRY, KISS, YAGNI, RAII everywhere, API design, documentation, code review practices.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| API design, refactoring & code review exercises | Practice | 8.0 |
| **Topic Total** | | **8.0** |

#### 24.5 Phase 24 Mini-Project — 4 Hours 🔵 Recommended
- [ ] **Mini-Project: *Extensible Document/Canvas Engine with Undo/Redo & Pimpl Boundary***
  - **Purpose:** Apply modern C++ creational, structural, and behavioral patterns without bloated inheritance hierarchies.
  - **Prerequisites:** Phase 24.1–24.4.
  - **Required Features & Technical Concepts:** Pimpl compilation firewall (`std::unique_ptr`), Command pattern undo/redo stack, Observer event notifications (`std::function`), and `std::variant` + `std::visit` Visitor dispatch.
  - **Expected Deliverable & Testing Criteria:** Unit tests verifying undo/redo state transitions, observer callbacks, and clean header isolation.
  - **Optional Extensions:** Add Strategy-based export formats (JSON/SVG text).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Extensible Engine with Pimpl, Command & Visitor patterns | Project | 4.0 |
| **Topic Total** | | **4.0** |

**Phase 24 Total:** 36 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Implement Pimpl with `std::unique_ptr` (remembering out-of-line destructor definition in `.cpp`) and demonstrate value-based Visitor/Strategy alternatives alongside classic patterns.

### Recommended Resources & Methodology
- **Resources:** *C++ Software Design* (Klaus Iglberger), *Game Programming Patterns* (Robert Nystrom), *C++ Core Guidelines*.
- **Methodology:** 20% reading, 40% pattern drills, 25% mini-project, 15% spaced revision.

---

## PHASE 25: Advanced C++ Internals and Expert Concepts

- **Difficulty Level:** Expert
- **Estimated Duration:** 50 Hours (~4.2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2–3 hours/day
- **Prerequisites:** Phase 13, Phase 19, Phase 23
- **Parallelizable With:** —

### Learning Objectives
- Reason accurately about the C++ Abstract Machine, object model, and value categories.
- Avoid subtle Undefined Behavior (strict aliasing, lifetime, evaluation order).
- Read x86-64/ARM64 assembly generated by GCC/Clang/MSVC to verify zero-overhead abstractions.

### Topics & Detailed Time Breakdown

#### 25.1 C++ Object Model & Value Categories — 10 Hours 🟣 Advanced
- [ ] **Value Categories:** `glvalue`, `prvalue`, `xvalue`, `lvalue`, `rvalue` taxonomy.
- [ ] **Object Model:** Object representation vs value representation, trivially copyable types, standard-layout types, implicit-lifetime types (C++20/23).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Complete value category taxonomy (`lvalue`/`prvalue`/`xvalue`) | Theory/Code | 5.0 |
| Object representation, triviality & implicit lifetime | Theory/Code | 5.0 |
| **Topic Total** | | **10.0** |

#### 25.2 ABI, Name Mangling, Vtables & Type Erasure — 9 Hours 🟣 Advanced
- [ ] **ABI:** Calling conventions, struct layout, Itanium C++ ABI vs MSVC ABI, why ABI breaks happen.
- [ ] **Internals:** Name mangling (`c++filt`), vtable layout, RTTI (`typeid`, `dynamic_cast`), custom type erasure internals (SBO — Small Buffer Optimization).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| ABI, calling conventions & name mangling | Theory/Practice | 4.5 |
| Vtables, RTTI & SBO type erasure internals | Coding | 4.5 |
| **Topic Total** | | **9.0** |

#### 25.3 Undefined, Unspecified & Implementation-Defined Behavior — 9 Hours 🟣 Advanced
- [ ] **Categories:** UB (time-travel optimizations), unspecified behavior, implementation-defined behavior.
- [ ] **Strict Aliasing:** Type punning safely with `std::memcpy` / `std::bit_cast` (C++20) instead of `reinterpret_cast`.

##### Concept Spotlight: Safe Type Punning with `std::bit_cast` vs. Strict Aliasing UB

**What it is:** C++'s strict aliasing rule forbids accessing an object of one type (e.g., `float`) through a pointer or reference to an unrelated type (e.g., `uint32_t*`), making `*reinterpret_cast<uint32_t*>(&f)` Undefined Behavior. `std::bit_cast<To>(from)` (`<bit>`, C++20) safely reinterprets object representations at runtime or compile time (`constexpr`).  
**Why it matters:** Compilers assume strict aliasing holds and may optimize away or miscompile `reinterpret_cast` type punning under `-O2`/`-O3`.  
**Prerequisites:** Phase 25.1 (object representation, triviality).  
**Example (Requires C++20 or later — uses `std::bit_cast`):**
```cpp
// Requires C++20 or later (uses std::bit_cast)
#include <bit>
#include <cstdint>
#include <iostream>

int main() {
    constexpr float f = 1.0f;
    // UNDEFINED BEHAVIOR: std::uint32_t bad = *reinterpret_cast<const std::uint32_t*>(&f);
    constexpr auto bits = std::bit_cast<std::uint32_t>(f); // Safe & constexpr!
    std::cout << std::hex << bits << '\n'; // 3f800000 on IEEE-754 little/big-endian
}
```
**Common mistakes:** Thinking `union` type punning is standard C++ (it is UB in C++ for inactive members, unlike C99) or using `reinterpret_cast` instead of `std::bit_cast` / `std::memcpy`.  
**Practice:** Inspect `std::bit_cast<std::uint32_t>(f)` vs `std::memcpy` under `-O2` on `godbolt.org` to verify both compile down to zero instructions (`mov` / `vmovd`).  
**Further reading:** [cppreference: `std::bit_cast`](https://en.cppreference.com/cpp/numeric/bit_cast) and Phase 25.5 (`godbolt.org` assembly verification).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| UB vs unspecified vs implementation-defined behavior | Theory | 4.5 |
| Strict aliasing & safe type punning (`std::bit_cast`) | Coding | 4.5 |
| **Topic Total** | | **9.0** |

#### 25.4 Evaluation Order, Coroutine & Linker Internals — 10 Hours 🟣 Advanced
- [ ] **Evaluation Order:** Sequenced-before rules (C++17 guarantees), unsequenced UB.
- [ ] **Coroutine Internals:** Compiler-generated state machines, `promise_type`, `coroutine_handle`, HALO (Heap Allocation eLision Optimization).
- [ ] **Linker/Loader:** ELF / PE format basics, dynamic relocation, PLT/GOT.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Sequencing & evaluation order rules | Theory | 3.0 |
| Coroutine frame internals & custom `Task<T>` | Coding | 4.5 |
| ELF/PE & dynamic loader internals | Theory | 2.5 |
| **Topic Total** | | **10.0** |

#### 25.5 Assembly Fundamentals & Compiler Explorer Mastery — 8 Hours 🟣 Advanced
- [ ] **Assembly Reading:** x86-64 registers, stack frames, `call`/`ret`, reading `-O2` output on `godbolt.org` to verify zero-overhead abstractions.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Reading x86-64/ARM64 assembly & `godbolt.org` analysis | Practice | 8.0 |
| **Topic Total** | | **8.0** |

#### 25.6 Phase 25 Mini-Project — 4 Hours 🟣 Advanced
- [ ] **Mini-Project: *ABI, Type-Erasure & Zero-Overhead Assembly Verification Report***
  - **Purpose:** Prove deep understanding of the C++ object model, ABI, strict aliasing, and compiler code generation.
  - **Prerequisites:** Phase 25.1–25.5.
  - **Required Features & Technical Concepts:** Small-Buffer-Optimized (SBO) type-erased `AnyCallable` or `Drawable` wrapper, `std::bit_cast` type-punning utility, `c++filt` symbol/ABI inspection, and annotated `-O2` x86-64/ARM64 assembly verification via `godbolt.org`.
  - **Expected Deliverable & Testing Criteria:** Compilable, UBSan-clean implementation plus a written Markdown analysis comparing virtual dispatch vs SBO type erasure vs template assembly output.
  - **Optional Extensions:** Inspect coroutine frame allocation elision (HALO) assembly under Clang/GCC.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| SBO type-erasure implementation & assembly analysis report | Project | 4.0 |
| **Topic Total** | | **4.0** |

**Phase 25 Total:** 50 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Correctly classify arbitrary expressions into `lvalue`/`prvalue`/`xvalue`, eliminate strict-aliasing UB with `std::bit_cast`/`std::memcpy`, and verify zero-overhead abstraction in `-O2` assembly output.

### Recommended Resources & Methodology
- **Resources:** *Compiler Explorer* (`godbolt.org`), *Itanium C++ ABI* specification, *cppreference* Value Categories & Object Model, CppCon talks by Chandler Carruth & Timur Doumler.
- **Methodology:** 25% specification/internals reading, 35% `godbolt.org` & ABI experiments, 25% mini-project, 15% spaced revision.

---

## PHASE 26: Production-Level Projects and Portfolio Development

- **Difficulty Level:** Expert
- **Estimated Duration:** 120 Hours (~10 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2–4 hours/day
- **Prerequisites:** Phases 0–25

> **Portfolio Standard:** Every project in Phase 26 must use CMake, Git/GitHub, unit tests (GoogleTest/Catch2), ASan/UBSan/TSan clean CI, `clang-format`/`clang-tidy`, and a clear README with benchmarks.

### Learning Objectives
- Architect, build, test, fuzz, and benchmark four production-grade C++ systems projects end-to-end.
- Ship clean, CI-verified, sanitizer-clean repositories suitable for senior engineering portfolio review.

### Capstone Projects & Detailed Time Breakdown

#### 26.1 Project 1: Custom Arena & Pool Memory Allocator + Benchmark Suite — 20 Hours 🟣 Advanced
- **Skills Required:** Alignment, placement `new`, `std::pmr`, Google Benchmark, ASan.
- **Features:** Bump/Arena allocator, fixed-block Pool allocator, STL `std::pmr::memory_resource` adapter, multi-threaded benchmark vs `std::allocator`.
- **Expected Outcome:** Demonstrable 3x–10x speedup on small-object allocation bursts.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Allocator architecture, alignment & `pmr` adapter | Project | 12.0 |
| Unit tests, ASan verification & Google Benchmark suite | Testing | 8.0 |
| **Topic Total** | | **20.0** |

#### 26.2 Project 2: Asynchronous Multithreaded HTTP Server — 30 Hours 🟣 Advanced
- **Skills Required:** Sockets/Asio, thread pool or coroutines, HTTP parsing (`std::string_view`), `spdlog`.
- **Features:** Non-blocking/async I/O, HTTP/1.1 request routing, static file serving, JSON API endpoint, graceful shutdown.
- **Expected Outcome:** Handles thousands of concurrent connections under `wrk`/`ab` load testing with zero leaks or TSan races.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Async I/O core, thread pool & HTTP parser | Project | 20.0 |
| Load testing, TSan verification & documentation | Testing | 10.0 |
| **Topic Total** | | **30.0** |

#### 26.3 Project 3: Mini Key-Value Storage Engine (MVP Scope) — 35 Hours 🟣 Advanced
- **Skills Required:** File I/O, binary serialization, in-memory index, append-only log, checksums.
- **MVP Scope (Required within 35h):**
  - *In-Memory Storage & Indexing:* `std::unordered_map` / sorted index supporting `put(key, val)`, `get(key)`, `del(key)`, and prefix/range scan.
  - *Persistence:* Append-only Write-Ahead / Log file with CRC32/hash checksums and startup replay recovery.
  - *Simple Querying & Testing:* CLI/API test harness verifying crash-restart recovery and read/write benchmarks.
- **Optional Stretch Extensions (Post-MVP, +15–25h):** Log compaction/SSTable merging, B+Tree page manager, multi-threaded reader-writer locking, or ACID transactions.
- **Expected Outcome:** Persistent, crash-safe embedded key-value MVP engine with benchmarked throughput and ASan/UBSan-clean tests.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| In-memory index, binary record framing & append-only log MVP | Project | 25.0 |
| Crash-recovery tests, fuzzing & throughput benchmarks | Testing | 10.0 |
| **Topic Total** | | **35.0** |

#### 26.4 Project 4: Bytecode Virtual Machine / Expression Language (MVP Scope) — 35 Hours 🟣 Advanced
- **Skills Required:** Lexer, recursive-descent/Pratt parser, bytecode representation, stack-based VM.
- **MVP Scope (Required within 35h):**
  - *Instruction Set & Bytecode:* Compact opcode enum (`OP_CONST`, `OP_ADD`, `OP_JMP`, `OP_CALL`, `OP_RET`), constant pool, and disassembler.
  - *Lexer / Parser:* Tokenizing and compiling arithmetic, variables, `if`/`while`, and simple functions into bytecode.
  - *VM Execution & Error Handling:* Stack-based interpreter loop, runtime bounds/stack-underflow checks, clear line-numbered errors.
  - *Testing:* GoogleTest suite covering valid programs, syntax errors, and runtime errors.
- **Optional Stretch Extensions (Post-MVP, +15–25h):** Closures/upvalues, mark-and-sweep garbage collector, computed-goto dispatch optimization, or JIT compilation.
- **Expected Outcome:** Complete, fuzzed, well-tested bytecode VM and REPL demonstrating compiler & runtime fundamentals.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Instruction set, lexer/parser & stack-based VM MVP | Project | 25.0 |
| Unit test suite, `libFuzzer` & profiler benchmarks | Testing | 10.0 |
| **Topic Total** | | **35.0** |

**Phase 26 Total:** 120 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Complete all 4 Phase 26 projects meeting their MVP scopes with CMake builds, $\ge$ 80% test coverage on core logic, clean ASan/UBSan/TSan CI runs, and documented benchmarks.

### Recommended Resources & Methodology
- **Resources:** *Crafting Interpreters* (Robert Nystrom — bytecode VM design), *Database Internals* (Alex Petrov), *cppreference*, Google Benchmark docs.
- **Methodology:** 10% design & architecture specs, 65% iterative MVP implementation, 15% testing/fuzzing/benchmarking, 10% code review & documentation.

---

## PHASE 27: Specialization Tracks (Optional Post-Core)

> **Important:** Core C++ mastery ends at Phase 26. Choose **one** (or at most two) specialization tracks below based on your career goals.

### Learning Objectives
- Transition from general C++ mastery to deep domain engineering in your chosen industry specialization.
- Deliver a realistic, benchmarked or hardware/domain-validated capstone project using industry-standard tooling.

### Track Summary Table

| # | Specialization Track | Hours | Key Tools / Libraries |
|---:|---|---:|---|
| 1 | Systems Programming | 100 | Linux/POSIX, `io_uring`, eBPF, QEMU, `perf` |
| 2 | Embedded Systems and IoT | 100 | Bare-metal C++, FreeRTOS, STM32/ESP32, HAL, JTAG/SWD |
| 3 | Game Development | 120 | SDL/SFML, OpenGL/Vulkan, ECS, ImGui, Unreal C++ |
| 4 | Competitive Programming | 100 | Fast I/O, PBDS, Graph/DP/Segment Trees, Codeforces |
| 5 | High-Performance Computing (HPC) | 100 | OpenMP, MPI, CUDA/SYCL, SIMD, BLAS/Eigen |
| 6 | Quantitative Finance & Low-Latency Trading | 110 | Kernel bypass, lock-free queues, RDTSC, Order Books |
| 7 | Robotics | 110 | ROS 2, Eigen, PCL, Kinematics, SLAM |
| 8 | Computer Vision | 90 | OpenCV, Eigen, Image Filtering, Feature Detection, ONNX |
| 9 | AI/ML with C++ | 100 | `pybind11`, ONNX Runtime, LibTorch, TensorRT, Eigen |
| 10 | Networking and Backend Development | 100 | Boost.Asio/Beast, gRPC, Protobuf, Redis/Postgres clients |
| 11 | Desktop Application Development | 90 | Qt 6 (Widgets/QML), Dear ImGui, Cross-platform packaging |
| 12 | Compiler Development | 120 | LLVM/Clang APIs, SSA IR, Register Allocation, MLIR |

---

### Track 1: Systems Programming — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–25 (especially Phases 14, 17, 18, 23).
- **Topics:** Linux kernel interfaces & `io_uring` (25h), Filesystems & block/network drivers concepts (20h), Daemons, systemd, seccomp & namespaces/containers (25h), Observability & `perf`/eBPF (10h).
- **Capstone (20h):** *High-Performance `io_uring` File Copy / Log Aggregator Daemon*.
- **Resources:** *The Linux Programming Interface* (Michael Kerrisk), `man7.org`, `liburing` docs.

### Track 2: Embedded Systems and IoT — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–9, 14.1–14.2 (alignment & placement `new`), 21 (cross-compilation), and 23.3 (`<bit>` & intrinsics). Full POSIX `fork`/`mmap` from Phase 23.1–23.2 is **not** required for bare-metal/RTOS firmware. Note: commonly built with `-fno-exceptions -fno-rtti` and zero dynamic heap allocation.
- **Topics:** Bare-metal startup, linker scripts, hardware registers, **`volatile` & Memory-Mapped I/O (MMIO)** (25h — clearly distinguishing standard C++ guarantees from hardware-specific memory barriers/datasheet requirements), Peripherals & Interrupts (GPIO, UART, SPI, I2C, PWM, DMA, ISR safety) (25h), Real-Time OS (FreeRTOS tasks, queues, deterministic fixed-pool memory) (20h), Hardware debugging (JTAG/SWD, logic analyzer) (10h).
- **Capstone (20h):** *FreeRTOS Sensor Telemetry Node* on STM32 or ESP32 with DMA + UART/MQTT and zero dynamic allocation.
- **Resources:** *Real-Time C++* (Christopher Kormanyos), FreeRTOS documentation, ARM Cortex-M manuals.

### Track 3: Game Development — 120 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17 (concurrency/job systems), 19 (cache/SIMD), 21, 24 (architecture & design patterns: ECS/Command/Observer/State).
- **Topics:** Game loop, fixed timestep, input handling & math (vectors, matrices, quaternions) (20h), Rendering pipeline with SDL2/SFML + OpenGL or Vulkan basics (35h), Entity-Component-System (ECS), resource management & Data-Oriented Design (25h), Physics/Collision, Audio & Dear ImGui editor tools (15h).
- **Capstone (25h):** *2D/3D Mini Game Engine* with ECS, sprite/mesh renderer, resource manager, and ImGui scene inspector (or Unreal Engine C++ gameplay module).
- **Resources:** *Game Programming Patterns* (Robert Nystrom), `learnopengl.com`, *Real-Time Rendering*.

### Track 4: Competitive Programming — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–10 (builds beyond core Phase 10 DSA without repeating basic trees/graphs).
- **Topics:** Fast I/O (`ios::sync_with_stdio(false)`) & GNU `libstdc++` PBDS (`<ext/pb_ds/assoc_container.hpp>`, noting non-standard GCC extension status) (10h), Advanced Trees & Range Queries (Lazy SegTree, HLD, Treap) (25h), Advanced Graphs (Flows, Max-Flow/Min-Cut, SCC, Bridges) (25h), Number Theory, Combinatorics & String Algorithms (Z-algo, Suffix Automaton) (20h), Timed Contest Simulation (20h).
- **Capstone (included in 20h):** *100+ Rated Problems & 10 Virtual Contests* on Codeforces/AtCoder.
- **Resources:** *CP-Algorithms* (`cp-algorithms.com`), *Competitive Programmer's Handbook* (Antti Laaksonen), USACO Guide.

### Track 5: High-Performance Computing (HPC) — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17, 19, 21.
- **Topics:** Shared-memory parallelism with OpenMP & `oneTBB` (25h), Distributed computing with MPI (25h), GPU programming with CUDA / HIP / SYCL (25h), Numerical linear algebra (BLAS, LAPACK, Eigen) & roofline modeling (10h).
- **Capstone (15h):** *Parallel 2D/3D Heat/Fluid Simulation* benchmarked across CPU SIMD + OpenMP + CUDA.
- **Resources:** *Using OpenMP*, NVIDIA CUDA C++ Programming Guide, Eigen documentation.

### Track 6: Quantitative Finance and Low-Latency Trading — 110 Hours ⚪ Optional
- **Prerequisites:** Phases 0–19, 23 (OS/syscalls & `<bit>`/intrinsics), 25.
- **Topics:** Ultra-low-latency C++ (zero allocation hot paths, cache warming, `RDTSC` timestamping, branchless code) (25h), Lock-free SPSC/MPMC ring buffers & Disruptor pattern (20h), Networking internals (kernel bypass, DPDK/Solarflare concepts, multicast market data) (25h), Financial domain (Limit Order Book, FIX/ITCH/OUCH protocols, matching engines) (20h).
- **Capstone (20h):** *Sub-Microsecond Limit Order Book & Matching Engine* with latency histogram benchmarking (p50/p99/p99.9).
- **Resources:** Carl Cook's CppCon talk (*When a Microsecond Is an Eternity*), Fedor Pikus's concurrency talks, *Designing Data-Intensive Applications*.

### Track 7: Robotics — 110 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17, 21 (plus linear algebra & calculus basics).
- **Topics:** ROS 2 C++ (`rclcpp` nodes, topics, services, actions, TF2) (30h), Kinematics, Dynamics & Control (PID, MPC) with Eigen (25h), Perception & Point Clouds (PCL, LiDAR) (20h), Localization & SLAM basics (EKF, Particle Filter) (15h).
- **Capstone (20h):** *Autonomous Mobile Robot Navigation Node* in ROS 2 + Gazebo simulation.
- **Resources:** Official ROS 2 Documentation (`docs.ros.org`), Eigen documentation, *Probabilistic Robotics*.

### Track 8: Computer Vision — 90 Hours ⚪ Optional
- **Prerequisites:** Phases 0–11, 14 (buffer layout/alignment), 19, 21 (plus linear algebra basics).
- **Topics:** Image representation, color spaces, filtering & morphology with OpenCV (`cv::Mat`) (25h), Feature detection/matching (ORB, SIFT), homography & camera calibration (25h), Optical flow, object tracking & real-time video pipelines (20h).
- **Capstone (20h):** *Real-Time Visual Odometry / Document Scanner* in C++ + OpenCV at 60 FPS.
- **Resources:** OpenCV Official Tutorials (`docs.opencv.org`), *Learning OpenCV 3/4*.

### Track 9: AI/ML with C++ — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17, 19, 21 (plus basic Python & linear algebra for `pybind11` and ML tensor workflows).
- **Topics:** Tensor operations & automatic differentiation concepts with Eigen / `std::mdspan` (20h), Python-C++ interoperability with `pybind11` (20h), High-performance inference with ONNX Runtime & LibTorch C++ API (distinguishing production inference vs Python-first training) (30h), Quantization, batching & GPU inference (TensorRT concepts) (10h).
- **Capstone (20h):** *Low-Latency C++ Inference Server* wrapping an ONNX/LibTorch vision or LLM model with `pybind11` bindings.
- **Resources:** `pybind11` docs, ONNX Runtime C++ API docs, PyTorch C++ (LibTorch) docs.

### Track 10: Networking and Backend Development — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–22, 24 (builds beyond Phase 18 core sockets/Asio into production services).
- **Topics:** Production Boost.Asio / Boost.Beast HTTP/TLS (OpenSSL) & WebSocket services (30h), Production gRPC & Protobuf microservices (interceptors, health checks, streaming) (20h), Database drivers (PostgreSQL `libpqxx`, Redis `hiredis`/`redis-plus-plus`) & connection pooling (20h), Observability & deployment (structured logging, Prometheus metrics, Docker/K8s) (10h).
- **Capstone (20h):** *Distributed Rate-Limited API Gateway or Chat Microservice* in C++20 + gRPC + Redis + TLS.
- **Resources:** Boost.Asio & Boost.Beast docs, gRPC C++ Quickstart.

### Track 11: Desktop Application Development — 90 Hours ⚪ Optional
- **Prerequisites:** Phases 0–12, 16, 17, 21, 24 (Observer/Command/MVC patterns).
- **Topics:** Qt 6 Core with CMake (Signals & Slots, Meta-Object Compiler, Event Loop) (25h), Qt Widgets & QML/Qt Quick UI design (25h), Multithreaded UI responsiveness (`QThread`, worker patterns) (15h), Cross-platform installers & packaging (CMake/CPack) (10h).
- **Capstone (15h):** *Cross-Platform Markdown Editor or Audio/Media Organizer* in Qt 6.
- **Resources:** Official Qt 6 Documentation (`doc.qt.io`), Dear ImGui repository.

### Track 12: Compiler Development — 120 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14 (especially `10` graph/tree algorithms, `13` templates, `14` arena allocators for AST nodes), 21, 25.
- **Topics:** Lexical analysis, recursive-descent & Pratt parsing, AST design (25h), Semantic analysis, type checking & symbol tables (20h), SSA Intermediate Representation & LLVM C++ API (35h), Optimization passes (DCE, constant folding, loop invariant code motion) & code generation (20h).
- **Capstone (20h):** *Statically Typed Toy Language Compiler* targeting LLVM IR and native executables.
- **Resources:** LLVM Kaleidoscope Tutorial (`llvm.org/docs/tutorial`), *Crafting Interpreters* (Robert Nystrom), *Engineering a Compiler*.

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Select one primary specialization track, fulfill its listed core prerequisites, complete all track topics, and ship its Capstone Project with tests and documentation.

### Recommended Resources & Methodology
- **Resources:** Track-specific authoritative manuals listed in each specialization file and in [`CPP-Resources.md`](CPP-Resources.md).
- **Methodology:** 20% domain reading, 30% targeted API/tool drills, 40% capstone build, 10% spaced review & benchmarking.

---

## Project-Based Learning Summary

| Level | Project | Phase | Prerequisites | Est. Hours | Key Skills Practiced |
|---|---|---:|---|---:|---|
| Beginner | Unit Converter CLI | 2 | Phases 0–2 | 3.5 | Types, `constexpr`, `static_cast`, I/O |
| Beginner | Robust CLI Calculator | 3 | Phases 0–3 | 3.0 | `switch`, loops, input validation |
| Beginner | Number Guessing Game | 3 | Phases 0–3 | 3.0 | `<random>`, loops, state |
| Beginner | Student Management System | 5 | Phases 0–5 | 5.0 | `struct`, `vector`, `string_view`, `optional` |
| Intermediate | Simple Banking Application | 6 | Phases 0–6 | 6.0 | `unique_ptr`, RAII, ASan clean |
| Intermediate | Library Management System | 7 | Phases 0–7 | 8.0 | Inheritance, `virtual`/`override`, composition |
| Intermediate | Contact Management / `Matrix` | 8 | Phases 0–8 | 5.0 | Rule of 5, operator overloading, `std::move` |
| Intermediate | File-Based Inventory / Expense Tracker | 9 | Phases 0–9 | 5.0 | `unordered_map`, algorithms, `ranges` |
| Intermediate | DSA Library & Benchmark Suite | 10 | Phases 0–10 | 20+ | Trees, graphs, hash maps, complexity |
| Intermediate | C++20/23 Log Analyzer & Modernizer | 11 | Phases 0–11 | 4.0 | `ranges`, `format`, `expected`, `string_view` |
| Intermediate | Resilient Config Parser | 15 | Phases 0–15 | 3.0 | `std::expected`, `std::source_location`, RAII |
| Intermediate | Binary/JSON Snapshot & FS Indexer | 16 | Phases 0–16 | 3.0 | `std::filesystem`, binary framing, JSON |
| Intermediate | CI-Verified, Fuzzed & Tested Library | 20 | Phases 0–20 | 3.0 | GoogleTest, `libFuzzer`, ASan, GitHub Actions |
| Intermediate | Multi-Target CMake Preset Build | 21 | Phases 0–21 | 2.0 | Static/shared targets, `CMakePresets`, CTest |
| Intermediate | `vcpkg` & `Conan` Packaged CLI Tool | 22 | Phases 0–22 | 3.0 | `fmt`, `spdlog`, `nlohmann/json`, `find_package` |
| Advanced | Modular Plugin/Event System | 12 | Phases 0–12 | 6.0 | Clean architecture, SOLID, type erasure |
| Advanced | Generic `FixedVector<T, N>` | 13 | Phases 0–13 | 4.0 | Templates, NTTP, perfect forwarding, Concepts |
| Advanced | Arena vs. Pool Allocator Prototype | 14 | Phases 0–14 | 4.0 | Alignment, placement `new`, `std::pmr` |
| Advanced | Thread Pool + Async Chat Server | 17–18 | Phases 0–18 | 10.5 | `mutex`, `condition_variable`, Asio |
| Advanced | Cache-Aware AoS-to-SoA Report | 19 | Phases 0–19 | 4.0 | Google Benchmark, cache lines, FlameGraphs |
| Advanced | Mini-Shell | 23 | Phases 0–23 | 10.0 | POSIX/Win32 syscalls, pipes, signals |
| Advanced | Extensible Document Engine (Pimpl/Command) | 24 | Phases 0–24 | 4.0 | Pimpl, Command undo/redo, `std::visit` |
| Expert | ABI, Type-Erasure & Assembly Report | 25 | Phases 0–25 | 4.0 | SBO type erasure, `std::bit_cast`, `godbolt` |
| Expert | Custom Arena/Pool Allocator Suite | 26 | Phases 0–25 | 20.0 | Alignment, `pmr`, Google Benchmark |
| Expert | Async Multithreaded HTTP Server | 26 | Phases 0–25 | 30.0 | Asio/coroutines, HTTP, TSan, load testing |
| Expert | Mini Key-Value Storage Engine (MVP) | 26 | Phases 0–25 | 35.0 | In-memory index, append-only log, checksums |
| Expert | Bytecode VM / Language Runtime (MVP) | 26 | Phases 0–25 | 35.0 | Lexer, parser, opcode VM, `libFuzzer` |

---

## Master Progress Checklist

### Core Foundations & Language (Phases 0–9 — 337 Hours)
- [ ] **Phase 0 (24h):** CS Foundations, binary/hex, OS execution model, Big O
- [ ] **Phase 1 (16h):** Toolchain setup (GCC/Clang/MSVC), `-Wall -Wextra -Wpedantic`, compilation pipeline
- [ ] **Phase 2 (30h):** Variables, `{}` init, `const`/`constexpr`, `<cstdint>`, `static_cast`, `auto`
- [ ] **Phase 3 (24h):** Branching, loops, short-circuiting, basic recursion, Calculator & Guessing Game
- [ ] **Phase 4 (28h):** Functions, `const&`, overloading, lambdas, `std::function`, multi-file headers
- [ ] **Phase 5 (36h):** `std::array`, `std::vector`, `initializer_list` trap, `std::string_view` safety, `enum class`, `struct`, `optional`/`variant`, Student System
- [ ] **Phase 6 (42h):** Stack vs heap, pointers/references, `const` pointers, ASan/UBSan quickstart, `unique_ptr`/`shared_ptr`/`weak_ptr`, RAII, Banking App
- [ ] **Phase 7 (50h):** Classes, Rule of 0/3/5, Static Init Order Fiasco, inheritance, `virtual`/vtables, ctor/dtor dispatch rules, Library System
- [ ] **Phase 8 (32h):** Operator overloading, move semantics + `noexcept` primer, attributes, named casts, preprocessor hygiene
- [ ] **Phase 9 (55h):** STL containers, iterators & reference stability, `<algorithm>`, `<numeric>`, `std::span`, `std::ranges`, `<regex>`

### Intermediate Engineering & Modern C++ (Phases 10–11, 15–16, 20–22 — 305 Hours)
- [ ] **Phase 10 (100h):** Linear structures, hash tables, trees/heaps/tries, graphs, DSU/SegTree, DP, spaced retrieval & assessment
- [ ] **Phase 11 (50h):** C++11/14/17/20/23 mastery + C++26 working-draft awareness + Log Analyzer Mini-Project
- [ ] **Phase 15 (26h):** Error codes, `assert`, exceptions, `source_location`/`<stacktrace>`, `noexcept`, `std::expected`, Config Parser
- [ ] **Phase 16 (29h):** File/binary streams, `std::format`/`print`, `std::filesystem`, JSON/XML/binary serialization, FS Indexer
- [ ] **Phase 20 (40h):** GDB/LLDB, ASan/UBSan/TSan, GoogleTest/GoogleMock/Catch2, `clang-tidy`/`libFuzzer`, CI/CD Mini-Project
- [ ] **Phase 21 (33h):** Translation units, ODR, static/dynamic linking, Modern CMake, Ninja, module partitions, CMake Preset Mini-Project
- [ ] **Phase 22 (27h):** `vcpkg`/`Conan`, `fmt`/`spdlog`/`nlohmann/json`, ecosystem orientation & Packaged CLI Mini-Project

### Advanced & Expert Mastery (Phases 12–14, 17–19, 23–26 — 502 Hours)
- [ ] **Phase 12 (32h):** SOLID in C++, composition, type erasure, Clean/Event-Driven architecture
- [ ] **Phase 13 (52h):** Templates, variadic/fold expressions, SFINAE, Concepts, CRTP, ADL, `consteval`, `FixedVector<T, N>`
- [ ] **Phase 14 (40h):** Alignment/padding, placement `new`, `std::pmr`, custom Arena/Pool allocators, cache locality + Benchmark Mini-Project
- [ ] **Phase 17 (58h):** `std::jthread`, mutexes, `call_once`, `thread_local`, condition variables, thread pools, atomics/`volatile`/memory model, lock-free
- [ ] **Phase 18 (40h):** TCP/UDP sockets, HTTP/REST, Boost.Asio async networking, gRPC/Protobuf
- [ ] **Phase 19 (40h):** Google Benchmark, CPU caches, false sharing, `perf`/FlameGraphs, LTO/PGO, SIMD + AoS-to-SoA Report
- [ ] **Phase 23 (34h):** Syscalls, virtual memory/`mmap`, IPC, `<bit>`/intrinsics, Mini-Shell
- [ ] **Phase 24 (36h):** Creational, Structural (Pimpl), Behavioral patterns, DI, DRY/KISS/YAGNI + Document Engine Mini-Project
- [ ] **Phase 25 (50h):** Object model, value categories, ABI/name mangling, UB/strict aliasing, assembly reading + Verification Report
- [ ] **Phase 26 (120h):** 4 Production-level portfolio projects (MVP scopes) with tests, sanitizers & benchmarks

### Optional Specialization (Phase 27)
- [ ] Selected Specialization Track completed with Capstone Project

---

## Coverage Audit (Against Authoritative References)

Before finalizing this roadmap, a systematic coverage audit was conducted against:
1. **[roadmap.sh/cpp](https://roadmap.sh/cpp)** & **[github.com/nilbuild/developer-roadmap](https://github.com/nilbuild/developer-roadmap)**
2. **[cppreference](https://en.cppreference.com/w/)**
3. **[C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)**

### Audit Results

| Reference Source | Core Topics Checked | Status in This Roadmap |
|---|---|---|
| **roadmap.sh/cpp** | Environment/compilers, control flow, functions/scope, pointers/refs, OOP/inheritance/vtables, RAII/smart pointers, exceptions, `auto`, all 4 named casts, RTTI, STL containers/iterators/algorithms, `<chrono>`, templates/specialization/variadics/SFINAE/ADL, lambdas, name mangling/macros, Rule of 0/3/5, Copy-and-Swap, Pimpl, CRTP, UB, C++11–23, concurrency, GDB/WinDbg/VS, CMake/Make/Ninja, vcpkg/Conan, profilers, GoogleTest/Catch2, ecosystem libraries | **100% Covered** — Expanded with Phase 0 CS foundations, Phase 10 DSA, Phase 14 custom allocators, Phase 23 OS/syscalls, Phase 26 production projects, and 12 specialization tracks. |
| **cppreference** | Language core (value categories, object lifetime, storage duration, ODR, linkage, two-phase lookup, strict aliasing, `bit_cast`), C++11–23 standard library (`<vector>`, `<ranges>`, `<format>`, `<expected>`, `<filesystem>`, `<atomic>`, `<jthread>`, `<chrono>`, `<tuple>`, `<optional>`, `<variant>`, `<any>`, `<source_location>`, `<bit>`), C++26 status | **100% Covered** — Standard version tags and experimental/evolving C++26 status clearly distinguished. |
| **C++ Core Guidelines** | Philosophy (`P`), Interfaces (`I`), Functions (`F`), Classes (`C`), Enums (`Enum`), Resource Mgmt (`R`), Expressions/Statements (`ES`), Performance (`Per`), Concurrency (`CP`), Error Handling (`E`), Constants (`Con`), Templates (`T`), C-style (`CPL`), Source Files (`SF`), Standard Library (`SL`), GSL (`not_null`, `owner`) | **100% Covered** — Integrated into Phases 2–25 rather than isolated as abstract rules. |
