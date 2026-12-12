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
    P0["Phase 0: CS & Programming Foundations (24h)"] --> P1["Phase 1: Intro to C++ & Environment (16h)"]
    P1 --> P2["Phase 2: C++ Fundamentals & Syntax (30h)"]
    P2 --> P3["Phase 3: Control Flow & Logic (24h)"]
    P3 --> P4["Phase 4: Functions & Organization (28h)"]
    P4 --> P5["Phase 5: Arrays, Strings & Data Handling (34h)"]
    P5 --> P6["Phase 6: Pointers, References & Memory (42h)"]
    P6 --> P7["Phase 7: Object-Oriented Programming (48h)"]
    P7 --> P8["Phase 8: Intermediate Language Features (30h)"]
    P8 --> P9["Phase 9: Standard Template Library (52h)"]

    P9 --> P10["Phase 10: Data Structures & Algorithms (80h)"]
    P9 --> P11["Phase 11: Modern C++ C++11 to C++26 (46h)"]
    P9 --> P20["Phase 20: Debugging, Testing & Quality (34h)"]
    P9 --> P21["Phase 21: Build Systems & Toolchains (30h)"]

    P11 --> P12["Phase 12: Advanced OOP & Architecture (32h)"]
    P11 --> P13["Phase 13: Templates & Generic Programming (48h)"]
    P11 --> P14["Phase 14: Advanced Memory Management (36h)"]
    P11 --> P15["Phase 15: Error Handling & Exceptions (22h)"]
    P11 --> P16["Phase 16: File Handling & Serialization (26h)"]

    P21 --> P22["Phase 22: Libraries & Package Managers (24h)"]
    P14 --> P17["Phase 17: Multithreading & Concurrency (56h)"]
    P16 --> P18["Phase 18: Networking & Sockets (40h)"]
    P17 --> P19["Phase 19: Performance & Profiling (36h)"]
    P17 --> P23["Phase 23: OS & Low-Level Programming (34h)"]
    P12 --> P24["Phase 24: Design Patterns & SE (32h)"]

    P13 --> P25["Phase 25: Advanced C++ Internals (46h)"]
    P19 --> P25
    P23 --> P25
    P24 --> P26["Phase 26: Production Portfolio Projects (120h)"]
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
> - **Estimated Learning Hours** represent focused, first-pass study and deliberate coding practice (e.g., ~18–20 hours to learn pointer syntax, ownership semantics, and pass basic exercises).
> - **Calendar Duration** depends on your weekly schedule (6 study days + 1 rest/revision day).
> - **True Mastery** is *not* achieved at the end of a phase's hour budget. Mastery of pointers, concurrency, templates, or architecture develops over months and years of debugging real systems, reading production code, and spaced repetition.

### 7-Stage Curriculum Architecture

| Stage | Curriculum Focus | Phases Included | Hours |
|---|---|---|---:|
| **1. Foundation** | CS fundamentals, programming logic & dev environment | Phases 0–1 | 40 |
| **2. Core C++** | Syntax, control flow, functions, data, pointers & OOP | Phases 2–7 | 206 |
| **3. Intermediate C++** | Intermediate features, STL, DSA, Modern C++, errors & I/O | Phases 8–11, 15–16 | 256 |
| **4. Advanced C++** | Architecture, templates, custom memory, concurrency, networking, perf & patterns | Phases 12–14, 17–19, 24 | 280 |
| **5. Professional Engineering** | Debugging, testing, CI/CD, CMake, package managers & OS/low-level | Phases 20–23 | 122 |
| **6. Expert Concepts** | Object model, ABI, UB/aliasing, assembly & production portfolio | Phases 25–26 | 166 |
| **7. Specialization** | Optional career tracks (Systems, Embedded, Game, Quant, AI/ML, etc.) | Phase 27 (12 tracks) | 90–120 / track |

### Master Phase Time Summary

| Phase | Title | Difficulty | Hours | Parallelizable With |
|---:|---|---|---:|---|
| 0 | Computer Science and Programming Foundations | Beginner | 24 | — |
| 1 | Introduction to C++ and Development Environment | Beginner | 16 | Phase 0 |
| 2 | C++ Fundamentals and Basic Syntax | Beginner | 30 | — |
| 3 | Control Flow and Program Logic | Beginner | 24 | — |
| 4 | Functions and Program Organization | Beginner | 28 | — |
| 5 | Arrays, Strings and Data Handling | Beginner | 34 | — |
| 6 | Pointers, References and Memory Management | Intermediate | 42 | — |
| 7 | Object-Oriented Programming | Intermediate | 48 | — |
| 8 | Intermediate C++ Language Features | Intermediate | 30 | Phase 20 (Debugging) |
| 9 | Standard Template Library (STL) | Intermediate | 52 | Phase 21 (CMake basics) |
| 10 | Data Structures and Algorithms | Intermediate | 80 | Phase 11, Phase 20 |
| 11 | Modern C++ (C++11, C++14, C++17, C++20, C++23, C++26) | Intermediate | 46 | Phase 10, Phase 15 |
| 12 | Advanced Object-Oriented Design and Software Architecture | Advanced | 32 | Phase 24 |
| 13 | Templates and Generic Programming | Advanced | 48 | Phase 14 |
| 14 | Advanced Memory Management and Resource Management | Advanced | 36 | Phase 13 |
| 15 | Exception Handling and Error Management | Intermediate | 22 | Phase 11, Phase 16 |
| 16 | File Handling, Streams and Serialization | Intermediate | 26 | Phase 15, Phase 22 |
| 17 | Multithreading and Concurrency | Advanced | 56 | Phase 23 |
| 18 | Networking and Socket Programming | Advanced | 40 | Phase 22 |
| 19 | Performance Optimization and Profiling | Advanced | 36 | Phase 25 |
| 20 | Debugging, Testing and Code Quality | Intermediate | 34 | Phase 8–11 |
| 21 | Build Systems, Compilers and Toolchains | Intermediate | 30 | Phase 9–11 |
| 22 | Libraries, Package Managers and Frameworks | Intermediate | 24 | Phase 16, Phase 18 |
| 23 | Operating Systems and Low-Level Programming | Advanced | 34 | Phase 17 |
| 24 | Design Patterns and Software Engineering | Advanced | 32 | Phase 12 |
| 25 | Advanced C++ Internals and Expert Concepts | Expert | 46 | Phase 19 |
| 26 | Production-Level Projects and Portfolio Development | Expert | 120 | — |
| **Total** | **Core Curriculum (Phases 0–26)** | **All Levels** | **1,070** | — |

### Milestone-Based Hour Breakdown

| Proficiency Milestone | Included Phases | Total Hours |
|---|---|---:|
| **Core Language Foundation** | Phases 0–9 | **328** |
| **Intermediate C++ Proficiency** | Phases 0–11, 15, 16, 20, 21, 22 | **590** |
| **Job-Ready C++ Developer** | Phases 0–11, 15–17, 20–22, 24 + 2 Portfolio Projects (60h from Phase 26) | **738** |
| **Advanced C++ Proficiency** | Phases 0–25 | **950** |
| **Complete Core Mastery + Full Portfolio** | Phases 0–26 | **1,070** |
| **Core + One Specialization Track** | Phases 0–26 + 1 Track (90–120h) | **1,160–1,190** |

### Timeline Projections (6 Study Days/Week, 1 Revision/Rest Day)

| Daily Study Commitment | Weekly Hours | Core Language (328h) | Intermediate (590h) | Job-Ready (738h) | Advanced (950h) | Complete Core (1,070h) |
|---|---|---:|---:|---:|---:|---:|
| **1 hour/day** | 6 hrs/wk | ~55 weeks (~12.6 mos) | ~98 weeks (~22.6 mos) | ~123 weeks (~28.3 mos) | ~158 weeks (~36.4 mos) | ~178 weeks (~41.0 mos) |
| **2 hours/day** | 12 hrs/wk | ~27 weeks (~6.3 mos) | ~49 weeks (~11.3 mos) | ~62 weeks (~14.2 mos) | ~79 weeks (~18.2 mos) | ~89 weeks (~20.5 mos) |
| **3 hours/day** | 18 hrs/wk | ~18 weeks (~4.2 mos) | ~33 weeks (~7.6 mos) | ~41 weeks (~9.5 mos) | ~53 weeks (~12.2 mos) | ~59 weeks (~13.7 mos) |
| **4 hours/day** | 24 hrs/wk | ~14 weeks (~3.2 mos) | ~25 weeks (~5.7 mos) | ~31 weeks (~7.1 mos) | ~40 weeks (~9.1 mos) | ~45 weeks (~10.3 mos) |
| **6 hours/day** | 36 hrs/wk | ~9 weeks (~2.1 mos) | ~16 weeks (~3.8 mos) | ~21 weeks (~4.7 mos) | ~26 weeks (~6.1 mos) | ~30 weeks (~6.9 mos) |

---

## Learning Methodology & Study Distribution

Do **not** treat passive video watching as your primary learning method. C++ mastery requires writing, compiling, breaking, debugging, and reading real code.

| Activity | Beginner (Phases 0–5) | Intermediate (Phases 6–11, 15–16, 20–22) | Advanced & Expert (Phases 12–14, 17–19, 23–26) |
|---|---:|---:|---:|
| **Conceptual Reading & Notes** | 25% | 20% | 20% |
| **Syntax & Small Coding Exercises** | 35% | 25% | 15% |
| **Debugging & Compiler/Tooling Practice** | 15% | 20% | 20% |
| **Reading Existing C++ / STL Code** | 5% | 10% | 15% |
| **Mini-Projects & Production Builds** | 15% | 20% | 25% |
| **Spaced Revision & Assessments** | 5% | 5% | 5% |

---

## PHASE 0: Computer Science and Programming Foundations

- **Difficulty Level:** Beginner
- **Estimated Duration:** 24 Hours (~2 weeks at 2 hrs/day, 6 days/week)
- **Recommended Study Hours/Day:** 1.5–2 hours/day
- **Prerequisites:** None (absolute beginner friendly)
- **Parallelizable With:** Phase 1 (environment setup)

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
- **Parallelizable With:** Phase 0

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
- [ ] **Compiler Flags:** `-std=c++20` (or `c++23`), `-Wall -Wextra -Wpedantic -Werror` (or `/W4 /permissive-` on MSVC).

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
- **Estimated Duration:** 34 Hours (~3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 4

### Learning Objectives
- Prefer `std::array`, `std::vector`, `std::string`, and `std::string_view` over raw C-style arrays and null-terminated strings.
- Model domain data cleanly using `enum class`, `struct`, and modern sum types (`std::optional`, `std::variant`).

### Topics & Detailed Time Breakdown

#### 5.1 Arrays & Contiguous Sequences — 9 Hours 🟢 Essential
- [ ] **C-Style Arrays:** Fixed-size arrays, array-to-pointer decay, out-of-bounds UB.
- [ ] **`std::array` (C++11):** Fixed-size zero-overhead container, `.size()`, `.at()`.
- [ ] **`std::vector`:** Dynamic arrays, `.push_back()`, `.emplace_back()`, `.size()`, `.capacity()`, `.reserve()`.
- [ ] **Multidimensional Arrays:** 2D `std::vector<std::vector<T>>` vs flattened 1D indexing.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| C-style arrays & array decay pitfalls | Theory/Code | 2.0 |
| `std::array` & safe indexing | Coding | 2.0 |
| `std::vector` basics, capacity & iteration | Coding | 3.0 |
| Multidimensional arrays & matrix exercises | Exercises | 2.0 |
| **Topic Total** | | **9.0** |

#### 5.2 Strings & String Views — 8 Hours 🟢 Essential
- [ ] **C-Style Strings:** `char[]`, null terminator `'\0'`, `<cstring>` hazards.
- [ ] **`std::string`:** Concatenation, substrings, searching, `std::getline`, SSO (Small String Optimization) concept.
- [ ] **`std::string_view` (C++17):** Non-owning string slices, avoiding copies, dangling view lifetime danger.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| C-style strings & null-termination pitfalls | Theory/Code | 1.5 |
| `std::string` operations & `std::getline` | Coding | 3.0 |
| `std::string_view` & lifetime rules | Theory/Code | 2.0 |
| String parsing & manipulation exercises | Exercises | 1.5 |
| **Topic Total** | | **8.0** |

#### 5.3 Enumerations, Structures, Unions & Type Aliases — 7 Hours 🟢 Essential
- [ ] **Enumerations:** Unscoped `enum` vs scoped `enum class` (C++11).
- [ ] **Structures (`struct`):** Member variables, aggregate initialization, designated initializers (C++20).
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

**Phase 5 Total:** 34 Hours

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

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `new`/`delete` and `new[]`/`delete[]` mechanics | Coding | 2.5 |
| Memory leaks, dangling pointers & double-free | Theory/Code | 2.5 |
| Detecting leaks with AddressSanitizer (ASan) | Practice | 2.0 |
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
- **Estimated Duration:** 48 Hours (~4 weeks at 2 hrs/day)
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

#### 7.3 `const` Member Functions, `static` & `friend` — 5 Hours 🟢 Essential
- [ ] **`const` Methods:** Logical vs bitwise constness, `const` overloading.
- [ ] **`static` Members:** Class-wide data (`inline static` C++17) and static methods.
- [ ] **`friend`:** Friend functions/classes and when they are appropriate (e.g., `operator<<`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `const` member functions & `mutable` | Coding | 2.0 |
| `static` data members & member functions | Coding | 1.5 |
| `friend` declarations & encapsulation trade-offs | Theory/Code | 1.5 |
| **Topic Total** | | **5.0** |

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

#### 7.5 Polymorphism, Virtual Functions & Vtables — 9 Hours 🟢 Essential
- [ ] **Virtual Dispatch:** `virtual`, `override` (C++11), `final` (C++11), object slicing.
- [ ] **Abstract Classes:** Pure virtual functions (`= 0`), interfaces, **virtual destructors** (mandatory for polymorphic bases).
- [ ] **Under the Hood:** Vtables and `vptr` conceptual model and cost.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `virtual`, `override`, `final` & object slicing | Coding | 3.5 |
| Pure virtual functions, interfaces & virtual destructors | Coding | 3.5 |
| Vtables, `vptr` & dynamic dispatch cost | Theory | 2.0 |
| **Topic Total** | | **9.0** |

#### 7.6 Phase 7 Project — 8 Hours 🟢 Essential
- [ ] **Project:** *Library Management System* (Polymorphic `LibraryItem` hierarchy: `Book`, `Magazine`, `DigitalMedia`; `Member`, `Library` composition; borrowing/returning with smart pointers).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Library Management System design, implementation & testing | Project | 8.0 |
| **Topic Total** | | **8.0** |

**Phase 7 Total:** 48 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Library Management System compiles cleanly, uses `override` and virtual destructors on polymorphic bases, follows Rule of Zero where possible, and passes ASan.

### Recommended Resources & Methodology
- **Resources:** *LearnCpp* Chapters 14, 15, 24, 25; *A Tour of C++* (Ch. 4–5).
- **Methodology:** 25% reading, 45% coding/exercises, 30% project.

---

## PHASE 8: Intermediate C++ Language Features

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 30 Hours (~2.5 weeks at 2 hrs/day)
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

#### 8.2 Move Semantics & Value Categories Intro — 8 Hours 🟢 Essential
- [ ] **Lvalues vs Rvalues:** Conceptual distinction, `std::move` (cast to rvalue, does not move by itself).
- [ ] **Move Operations:** Writing a move constructor and move assignment operator (`noexcept`), moved-from state validity.
- [ ] **Copy Elision:** RVO / NRVO and guaranteed copy elision (C++17).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Lvalues, rvalues & rvalue references (`T&&`) | Theory/Code | 3.0 |
| `std::move`, move constructors & `noexcept` | Coding | 3.5 |
| Copy elision (RVO/NRVO) | Theory | 1.5 |
| **Topic Total** | | **8.0** |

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

**Phase 8 Total:** 30 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Implement a resource-owning class (e.g., `Buffer` or `Matrix`) with Rule of Five, `noexcept` move operations, and idiomatic `operator+`, `operator==`, and `operator<<`.

---

## PHASE 9: Standard Template Library (STL)

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 52 Hours (~4.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 8
- **Parallelizable With:** Phase 21 (CMake basics)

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

#### 9.4 Iterators & Invalidation Rules — 7 Hours 🟢 Essential
- [ ] **Iterator Categories:** Input, Output, Forward, Bidirectional, Random Access, Contiguous (C++20).
- [ ] **Invalidation:** When `vector`, `deque`, `map`, `unordered_map` invalidate iterators/references.
- [ ] **Iterator Adapters:** `std::back_inserter`, `reverse_iterator`, `std::move_iterator`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Iterator hierarchy & categories | Theory/Code | 2.5 |
| Container-specific iterator invalidation rules | Theory/Code | 2.5 |
| Iterator adapters (`back_inserter`, reverse, stream) | Coding | 2.0 |
| **Topic Total** | | **7.0** |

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

#### 9.6 `std::span` & `std::ranges` / Views (C++20) — 5 Hours 🔵 Recommended
- [ ] **`std::span`:** Non-owning view over contiguous memory (`vector`, `array`, C-array).
- [ ] **`std::ranges` & Views:** Lazy range pipelines (`views::filter`, `views::transform`, `views::take`), projections.
- [ ] **Core Utilities:** `std::pair`, `std::tuple`, `std::exchange`, `<chrono>` (`steady_clock`, `duration`, C++20 calendar/timezones), `std::byte`, and why C++11 disallowed Copy-on-Write (CoW) for `std::string`.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::span` for container-agnostic interfaces | Coding | 2.0 |
| `std::ranges` algorithms & lazy `views` pipelines | Coding | 3.0 |
| **Topic Total** | | **5.0** |

#### 9.7 Phase 9 Project — 5 Hours 🟢 Essential
- [ ] **Project:** *File-Based Inventory or Expense Tracker* (Uses `unordered_map`, `vector`, `sort`, `ranges` filtering, and `priority_queue` for top-N queries).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Inventory / Expense Tracker implementation | Project | 5.0 |
| **Topic Total** | | **5.0** |

**Phase 9 Total:** 52 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Given 10 problem scenarios, select the right STL container and algorithm with exact time/space complexity and zero iterator invalidation bugs.

---

## PHASE 10: Data Structures and Algorithms

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 80 Hours (~6.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2–3 hours/day
- **Prerequisites:** Phase 9
- **Parallelizable With:** Phase 11, Phase 20

> **Note:** DSA is *not* a replacement for learning the C++ language. This phase builds algorithmic problem-solving and from-scratch implementation skills using C++.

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

#### 10.6 Algorithmic Paradigms & Problem-Solving Techniques — 18 Hours 🟢 Essential
- [ ] **Core Paradigms:** Recursion & backtracking, greedy algorithms, divide and conquer.
- [ ] **Dynamic Programming:** Memoization (top-down), tabulation (bottom-up), 1D/2D/knapsack/LCS patterns.
- [ ] **Array & String Techniques:** Sliding window, two pointers, prefix sums, bit manipulation, KMP/Rabin-Karp string matching.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Two pointers, sliding window & prefix sums | Exercises | 4.0 |
| Backtracking, greedy & divide and conquer | Exercises | 4.5 |
| Dynamic programming (memoization & tabulation) | Exercises | 6.0 |
| Bit manipulation & string matching (KMP/Rabin-Karp) | Exercises | 3.5 |
| **Topic Total** | | **18.0** |

**Phase 10 Total:** 80 Hours

### Practical Exercises & Project
- **Project:** *DSA Library & Benchmark Suite* (included across 10.1–10.5) — Implement custom Vector, LinkedList, HashMap, BST, Trie, and Graph algorithms with test cases.

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Solve 30–50 curated medium-level algorithmic problems (arrays, trees, graphs, DP) in C++ with clean time/space complexity analysis.

---

## PHASE 11: Modern C++ (C++11, C++14, C++17, C++20, C++23, C++26)

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 46 Hours (~4 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 9
- **Parallelizable With:** Phase 10, Phase 15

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
- [ ] **Other Key C++20:** Three-way comparison (`<=>` spaceship operator), `consteval` & `constinit`, designated initializers, `std::format`, `std::span`, `std::jthread` & `std::stop_token`.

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
- [ ] **Status Awareness (Standardized vs In-Progress vs Compiler Support):**
  - *Adopted/Standardized for C++26:* Contracts (assertions/pre/post-conditions), `std::execution` (`sender`/`receiver` async model), hazard pointers & RCU, `= delete("reason")`, pack indexing, placeholder `_`.
  - *Evolving / Experimental:* Static Reflection (P2996).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Reviewing C++26 adopted papers (`std::execution`, Contracts, RCU) | Theory | 3.0 |
| Static reflection (P2996) & checking compiler support matrices | Theory | 2.0 |
| **Topic Total** | | **5.0** |

**Phase 11 Total:** 46 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Modernize a legacy C++98/03-style codebase into idiomatic C++20/23 using smart pointers, `std::string_view`, structured bindings, `std::ranges`, `std::format`, and `std::expected`.

---

## PHASE 12: Advanced Object-Oriented Design and Software Architecture

- **Difficulty Level:** Advanced
- **Estimated Duration:** 32 Hours (~2.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 24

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

---

## PHASE 13: Templates and Generic Programming

- **Difficulty Level:** Advanced
- **Estimated Duration:** 48 Hours (~4 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 14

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

**Phase 13 Total:** 48 Hours

---

## PHASE 14: Advanced Memory Management and Resource Management

- **Difficulty Level:** Advanced
- **Estimated Duration:** 36 Hours (~3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 6, Phase 13 (basics)
- **Parallelizable With:** Phase 13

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

**Phase 14 Total:** 36 Hours

---
## PHASE 15: Exception Handling and Error Management

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 22 Hours (~2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11
- **Parallelizable With:** Phase 11, Phase 16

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

#### 15.2 Exceptions & Stack Unwinding — 6 Hours 🟢 Essential
- [ ] **Mechanics:** `try`, `catch`, `throw`, catching by `const` reference, `std::exception` hierarchy.
- [ ] **Custom Exceptions:** Inheriting from `std::runtime_error` / `std::logic_error`.
- [ ] **Stack Unwinding:** Deterministic destructor execution during unwinding; why destructors must never throw.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `try`/`catch`/`throw` & `std::exception` hierarchy | Coding | 2.5 |
| Custom exception classes & stack unwinding | Coding | 2.5 |
| Exception cost & when exceptions are disabled (`-fno-exceptions`) | Theory | 1.0 |
| **Topic Total** | | **6.0** |

#### 15.3 Exception Safety Guarantees & `noexcept` — 6 Hours 🔵 Recommended
- [ ] **Guarantees:** Nothrow (`noexcept`), Strong (commit-or-rollback, copy-and-swap), Basic (no leaks, valid state), No guarantee.
- [ ] **`noexcept` Specifier & Operator:** Why `noexcept` matters for `std::vector` move reallocation.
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

**Phase 15 Total:** 22 Hours

---

## PHASE 16: File Handling, Streams and Serialization

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 26 Hours (~2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11, Phase 15
- **Parallelizable With:** Phase 15, Phase 22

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

**Phase 16 Total:** 26 Hours

---

## PHASE 17: Multithreading and Concurrency

- **Difficulty Level:** Advanced
- **Estimated Duration:** 56 Hours (~4.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2–3 hours/day
- **Prerequisites:** Phase 14, Phase 15
- **Parallelizable With:** Phase 23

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

#### 17.2 Mutexes, Locks & Deadlock Prevention — 10 Hours 🟢 Essential
- [ ] **Race Conditions & Mutual Exclusion:** `std::mutex`, `std::recursive_mutex`, `std::shared_mutex` (readers-writer lock, C++17).
- [ ] **RAII Lock Wrappers:** `std::lock_guard`, `std::unique_lock`, `std::scoped_lock` (C++17 deadlock-free multi-lock).
- [ ] **Hazards:** Deadlocks, livelocks, starvation, lock ordering.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Data races, `std::mutex` & `lock_guard` | Coding | 3.5 |
| `unique_lock`, `scoped_lock` & `shared_mutex` | Coding | 3.5 |
| Deadlock, starvation & ThreadSanitizer (TSan) verification | Practice | 3.0 |
| **Topic Total** | | **10.0** |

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

#### 17.5 Atomics & C++ Memory Model — 10 Hours 🟣 Advanced
- [ ] **Atomics:** `std::atomic<T>`, `is_lock_free()`, compare-and-swap (`compare_exchange_weak`/`strong`).
- [ ] **Memory Ordering:** `memory_order_seq_cst`, `acquire`/`release`, `relaxed`, happens-before relationships.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| `std::atomic` & CAS loops | Coding | 4.5 |
| C++ memory model & acquire-release semantics | Theory/Code | 5.5 |
| **Topic Total** | | **10.0** |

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

**Phase 17 Total:** 56 Hours

---

## PHASE 18: Networking and Socket Programming

- **Difficulty Level:** Advanced
- **Estimated Duration:** 40 Hours (~3.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 16, Phase 17
- **Parallelizable With:** Phase 22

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

---

## PHASE 19: Performance Optimization and Profiling

- **Difficulty Level:** Advanced
- **Estimated Duration:** 36 Hours (~3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 14, Phase 17
- **Parallelizable With:** Phase 25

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
- [ ] **Concurrency Bottleneck:** False sharing (`std::hardware_destructive_interference_size`, `alignas(64)`).
- [ ] **Branch Prediction:** Branchless programming, `[[likely]]`/`[[unlikely]]` (C++20).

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
- [ ] **SIMD:** Auto-vectorization, compiler intrinsics (SSE/AVX/NEON) overview, `std::experimental::simd` / C++26 `std::simd` status.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Inlining, LTO, PGO & Compiler Explorer analysis | Practice | 6.0 |
| Auto-vectorization & SIMD intrinsics basics | Coding | 6.0 |
| **Topic Total** | | **12.0** |

**Phase 19 Total:** 36 Hours

---

## PHASE 20: Debugging, Testing and Code Quality

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 34 Hours (~3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 7 (can be studied incrementally from Phase 8 onward)
- **Parallelizable With:** Phases 8–11

### Learning Objectives
- Diagnose crashes, deadlocks, and undefined behavior using debuggers, core dumps, and sanitizers.
- Write automated unit and integration tests using GoogleTest / Catch2 / doctest.
- Enforce code quality with `clang-tidy`, `clang-format`, fuzzing, and CI/CD.

### Topics & Detailed Time Breakdown

#### 20.1 Debuggers & Core Dumps — 8 Hours 🟢 Essential
- [ ] **Tools:** GDB, LLDB, Visual Studio Debugger.
- [ ] **Workflow:** Breakpoints, conditional breakpoints, watchpoints, stepping, inspecting registers/memory, stack traces, analyzing core dumps.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| GDB/LLDB/VS Debugger breakpoints, watchpoints & call stacks | Practice | 5.0 |
| Post-mortem core dump analysis & logging (`spdlog` basics) | Practice | 3.0 |
| **Topic Total** | | **8.0** |

#### 20.2 Sanitizers & Dynamic Analysis — 7 Hours 🟢 Essential
- [ ] **Sanitizers:** AddressSanitizer (ASan), UndefinedBehaviorSanitizer (UBSan), ThreadSanitizer (TSan), MemorySanitizer (MSan).
- [ ] **Valgrind:** Memcheck for platforms without ASan.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| ASan & UBSan integration in builds | Practice | 3.5 |
| TSan for data races & Valgrind Memcheck | Practice | 3.5 |
| **Topic Total** | | **7.0** |

#### 20.3 Unit Testing, Mocking & Coverage — 9 Hours 🟢 Essential
- [ ] **Frameworks:** GoogleTest + GoogleMock, Catch2, doctest.
- [ ] **Practices:** AAA (Arrange-Act-Assert), test fixtures, parameterized tests, dependency injection for mocking, code coverage (`gcov`/`llvm-cov`).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| GoogleTest / Catch2 / doctest unit tests & fixtures | Coding | 5.0 |
| Mocking interfaces & measuring code coverage | Coding | 4.0 |
| **Topic Total** | | **9.0** |

#### 20.4 Static Analysis, Formatting & Fuzzing — 6 Hours 🔵 Recommended
- [ ] **Linting & Formatting:** `clang-tidy`, `clang-format`, `cppcheck`.
- [ ] **Fuzz Testing:** `libFuzzer` for parser/input robustness.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Configuring `.clang-format` & `.clang-tidy` | Practice | 3.0 |
| Writing a `libFuzzer` target | Coding | 3.0 |
| **Topic Total** | | **6.0** |

#### 20.5 Git, GitHub & C++ CI/CD — 4 Hours 🟢 Essential
- [ ] **Version Control & CI:** Git branching/PRs, GitHub Actions matrix builds (Linux/Windows/macOS, GCC/Clang/MSVC, ASan + tests).

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| GitHub Actions CI pipeline for CMake + CTest + ASan | Practice | 4.0 |
| **Topic Total** | | **4.0** |

**Phase 20 Total:** 34 Hours

---

## PHASE 21: Build Systems, Compilers and Toolchains

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 30 Hours (~2.5 weeks at 2 hrs/day)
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

#### 21.4 Compilers, Flags, PCH & Cross-Compilation — 6 Hours 🔵 Recommended
- [ ] **Ecosystem:** GCC, Clang, MSVC, LLVM architecture; precompiled headers (PCH), C++20 modules build support, cross-compilation toolchains.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Compiler flags, PCH & C++20 modules build setup | Practice | 4.0 |
| Cross-compilation toolchain concepts | Theory | 2.0 |
| **Topic Total** | | **6.0** |

**Phase 21 Total:** 30 Hours

---

## PHASE 22: Libraries, Package Managers and Frameworks

- **Difficulty Level:** Intermediate
- **Estimated Duration:** 24 Hours (~2 weeks at 2 hrs/day)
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

**Phase 22 Total:** 24 Hours

---

## PHASE 23: Operating Systems and Low-Level Programming

- **Difficulty Level:** Advanced
- **Estimated Duration:** 34 Hours (~3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 14, Phase 17
- **Parallelizable With:** Phase 17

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

---

## PHASE 24: Design Patterns and Software Engineering

- **Difficulty Level:** Advanced
- **Estimated Duration:** 32 Hours (~2.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 12
- **Parallelizable With:** Phase 12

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

**Phase 24 Total:** 32 Hours

---

## PHASE 25: Advanced C++ Internals and Expert Concepts

- **Difficulty Level:** Expert
- **Estimated Duration:** 46 Hours (~4 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2–3 hours/day
- **Prerequisites:** Phase 13, Phase 19, Phase 23
- **Parallelizable With:** Phase 19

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

**Phase 25 Total:** 46 Hours

---

## PHASE 26: Production-Level Projects and Portfolio Development

- **Difficulty Level:** Expert
- **Estimated Duration:** 120 Hours (~10 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2–4 hours/day
- **Prerequisites:** Phases 0–25

> **Portfolio Standard:** Every project in Phase 26 must use CMake, Git/GitHub, unit tests (GoogleTest/Catch2), ASan/UBSan/TSan clean CI, `clang-format`/`clang-tidy`, and a clear README with benchmarks.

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

#### 26.3 Project 3: Mini Key-Value / Log-Structured Storage Engine — 35 Hours 🟣 Advanced
- **Skills Required:** File I/O, binary serialization, B+Tree or LSM-Tree (Memtable + SSTable + WAL), checksums.
- **Features:** `put`/`get`/`delete`, Write-Ahead Log (WAL) crash recovery, compaction, range scans.
- **Expected Outcome:** Persistent, crash-safe embedded storage engine with benchmarked read/write throughput.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| WAL, Memtable, SSTable/B+Tree & binary format | Project | 25.0 |
| Crash-recovery tests, fuzzing & benchmarks | Testing | 10.0 |
| **Topic Total** | | **35.0** |

#### 26.4 Project 4: Bytecode Virtual Machine / Expression Compiler (or Mini-Shell) — 35 Hours 🟣 Advanced
- **Skills Required:** Lexer, recursive-descent parser, AST (`std::variant`), bytecode compiler, stack-based VM.
- **Features:** Variables, control flow, functions, closures or arithmetic/logic expressions, disassembler, REPL.
- **Expected Outcome:** Complete, tested language runtime or Unix-style shell demonstrating systems & compiler engineering.

| Subtopic | Type | Estimated Hours |
|---|---|---:|
| Lexer, parser, AST & bytecode emitter/VM | Project | 25.0 |
| Test suite, fuzzing & performance profiling | Testing | 10.0 |
| **Topic Total** | | **35.0** |

**Phase 26 Total:** 120 Hours

---

## PHASE 27: Specialization Tracks (Optional Post-Core)

> **Important:** Core C++ mastery ends at Phase 26. Choose **one** (or at most two) specialization tracks below based on your career goals.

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
- **Prerequisites:** Phases 0–25 (especially Phases 14, 17, 23).
- **Topics:** Linux kernel interfaces & `io_uring` (25h), Filesystems & block/network drivers concepts (20h), Daemons, systemd, seccomp & namespaces/containers (25h), Observability & `perf`/eBPF (10h).
- **Capstone (20h):** *High-Performance `io_uring` File Copy / Log Aggregator Daemon*.
- **Resources:** *The Linux Programming Interface* (Michael Kerrisk), `man7.org`, `liburing` docs.

### Track 2: Embedded Systems and IoT — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–9, 14, 21, 23 (note: `-fno-exceptions -fno-rtti`, zero heap allocation).
- **Topics:** Bare-metal startup, linker scripts & memory-mapped I/O (25h), Peripherals (GPIO, UART, SPI, I2C, PWM, DMA, interrupts) (25h), Real-Time OS (FreeRTOS tasks, queues, ISRs) (20h), Hardware debugging (JTAG/SWD, logic analyzer) (10h).
- **Capstone (20h):** *FreeRTOS Sensor Telemetry Node* on STM32 or ESP32 with DMA + UART/MQTT.
- **Resources:** *Real-Time C++* (Christopher Kormanyos), FreeRTOS documentation, ARM Cortex-M manuals.

### Track 3: Game Development — 120 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 19, 21.
- **Topics:** Game loop, fixed timestep, math (vectors, matrices, quaternions) (20h), Rendering pipeline with SDL2/SFML + OpenGL or Vulkan basics (35h), Entity-Component-System (ECS) & Data-Oriented Design (25h), Physics/Collision, Audio & Dear ImGui editor tools (15h).
- **Capstone (25h):** *2D/3D Mini Game Engine* with ECS, sprite/mesh renderer, and ImGui scene inspector (or Unreal Engine C++ gameplay module).
- **Resources:** *Game Programming Patterns* (Robert Nystrom), `learnopengl.com`, *Real-Time Rendering*.

### Track 4: Competitive Programming — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–10.
- **Topics:** Fast I/O & C++ template boilerplate (10h), Advanced Trees & Range Queries (Lazy SegTree, HLD, Treap) (25h), Advanced Graphs (Flows, Max-Flow/Min-Cut, SCC, Bridges) (25h), Number Theory, Combinatorics & String Algorithms (Z-algo, Suffix Automaton) (20h), Timed Contest Simulation (20h).
- **Capstone (included in 20h):** *100+ Rated Problems & 10 Virtual Contests* on Codeforces/AtCoder.
- **Resources:** *CP-Algorithms* (`cp-algorithms.com`), *Competitive Programmer's Handbook* (Antti Laaksonen), USACO Guide.

### Track 5: High-Performance Computing (HPC) — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17, 19.
- **Topics:** Shared-memory parallelism with OpenMP & `oneTBB` (25h), Distributed computing with MPI (25h), GPU programming with CUDA / HIP / SYCL (25h), Numerical linear algebra (BLAS, LAPACK, Eigen) & roofline modeling (10h).
- **Capstone (15h):** *Parallel 2D/3D Heat/Fluid Simulation* benchmarked across CPU SIMD + OpenMP + CUDA.
- **Resources:** *Using OpenMP*, NVIDIA CUDA C++ Programming Guide, Eigen documentation.

### Track 6: Quantitative Finance and Low-Latency Trading — 110 Hours ⚪ Optional
- **Prerequisites:** Phases 0–19, 25.
- **Topics:** Ultra-low-latency C++ (zero allocation hot paths, cache warming, `RDTSC`, branchless code) (25h), Lock-free SPSC/MPMC ring buffers & Disruptor pattern (20h), Networking internals (kernel bypass, DPDK/Solarflare concepts, multicast market data) (25h), Financial domain (Limit Order Book, FIX/ITCH/OUCH protocols, matching engines) (20h).
- **Capstone (20h):** *Sub-Microsecond Limit Order Book & Matching Engine* with latency histogram benchmarking (p50/p99/p99.9).
- **Resources:** Carl Cook's CppCon talk (*When a Microsecond Is an Eternity*), Fedor Pikus's concurrency talks, *Designing Data-Intensive Applications*.

### Track 7: Robotics — 110 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17, 21 (plus linear algebra).
- **Topics:** ROS 2 C++ (`rclcpp` nodes, topics, services, actions, TF2) (30h), Kinematics, Dynamics & Control (PID, MPC) with Eigen (25h), Perception & Point Clouds (PCL, LiDAR) (20h), Localization & SLAM basics (EKF, Particle Filter) (15h).
- **Capstone (20h):** *Autonomous Mobile Robot Navigation Node* in ROS 2 + Gazebo simulation.
- **Resources:** Official ROS 2 Documentation (`docs.ros.org`), Eigen documentation, *Probabilistic Robotics*.

### Track 8: Computer Vision — 90 Hours ⚪ Optional
- **Prerequisites:** Phases 0–11, 19, 21.
- **Topics:** Image representation, color spaces, filtering & morphology with OpenCV (`cv::Mat`) (25h), Feature detection/matching (ORB, SIFT), homography & camera calibration (25h), Optical flow, object tracking & real-time video pipelines (20h).
- **Capstone (20h):** *Real-Time Visual Odometry / Document Scanner* in C++ + OpenCV at 60 FPS.
- **Resources:** OpenCV Official Tutorials (`docs.opencv.org`), *Learning OpenCV 3/4*.

### Track 9: AI/ML with C++ — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17, 19.
- **Topics:** Tensor operations & automatic differentiation concepts with Eigen / `std::mdspan` (20h), Python-C++ interoperability with `pybind11` (20h), High-performance inference with ONNX Runtime & LibTorch C++ API (30h), Quantization, batching & GPU inference (TensorRT concepts) (10h).
- **Capstone (20h):** *Low-Latency C++ Inference Server* wrapping an ONNX/LibTorch vision or LLM model with `pybind11` bindings.
- **Resources:** `pybind11` docs, ONNX Runtime C++ API docs, PyTorch C++ (LibTorch) docs.

### Track 10: Networking and Backend Development — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–22, 24.
- **Topics:** High-concurrency Boost.Asio / Boost.Beast HTTP & WebSocket services (30h), gRPC & Protobuf microservices (20h), Database drivers (PostgreSQL `libpqxx`, Redis `hiredis`/`redis-plus-plus`) & connection pooling (20h), Observability (structured logging, Prometheus metrics, Docker/K8s deployment) (10h).
- **Capstone (20h):** *Distributed Rate-Limited API Gateway or Chat Microservice* in C++20 + gRPC + Redis.
- **Resources:** Boost.Asio & Boost.Beast docs, gRPC C++ Quickstart.

### Track 11: Desktop Application Development — 90 Hours ⚪ Optional
- **Prerequisites:** Phases 0–12, 16, 17, 21.
- **Topics:** Qt 6 Core (Signals & Slots, Meta-Object Compiler, Event Loop) (25h), Qt Widgets & QML/Qt Quick UI design (25h), Multithreaded UI responsiveness (`QThread`, worker patterns) (15h), Cross-platform installers & packaging (CMake/CPack) (10h).
- **Capstone (15h):** *Cross-Platform Markdown Editor or Audio/Media Organizer* in Qt 6.
- **Resources:** Official Qt 6 Documentation (`doc.qt.io`), Dear ImGui repository.

### Track 12: Compiler Development — 120 Hours ⚪ Optional
- **Prerequisites:** Phases 0–13, 21, 25.
- **Topics:** Lexical analysis, recursive-descent & Pratt parsing, AST design (25h), Semantic analysis, type checking & symbol tables (20h), SSA Intermediate Representation & LLVM C++ API (35h), Optimization passes (DCE, constant folding, loop invariant code motion) & code generation (20h).
- **Capstone (20h):** *Statically Typed Toy Language Compiler* targeting LLVM IR and native executables.
- **Resources:** LLVM Kaleidoscope Tutorial (`llvm.org/docs/tutorial`), *Crafting Interpreters* (Robert Nystrom), *Engineering a Compiler*.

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
| Advanced | Modular Plugin/Event System | 12 | Phases 0–12 | 6.0 | Clean architecture, SOLID, type erasure |
| Advanced | Thread Pool + Async Chat Server | 17–18 | Phases 0–18 | 10.5 | `mutex`, `condition_variable`, Asio |
| Advanced | Mini-Shell | 23 | Phases 0–23 | 10.0 | POSIX/Win32 syscalls, pipes, signals |
| Expert | Custom Arena/Pool Allocator | 26 | Phases 0–25 | 20.0 | Alignment, `pmr`, Google Benchmark |
| Expert | Async Multithreaded HTTP Server | 26 | Phases 0–25 | 30.0 | Asio/coroutines, HTTP, TSan, load testing |
| Expert | Mini Key-Value Storage Engine | 26 | Phases 0–25 | 35.0 | WAL, SSTable/B+Tree, binary I/O |
| Expert | Bytecode VM / Expression Compiler | 26 | Phases 0–25 | 35.0 | Lexer, parser, AST, VM, fuzzing |

---

## Master Progress Checklist

### Core Foundations & Language (Phases 0–9 — 328 Hours)
- [ ] **Phase 0 (24h):** CS Foundations, binary/hex, OS execution model, Big O
- [ ] **Phase 1 (16h):** Toolchain setup (GCC/Clang/MSVC), `-Wall -Wextra -Wpedantic`, compilation pipeline
- [ ] **Phase 2 (30h):** Variables, `{}` init, `const`/`constexpr`, `<cstdint>`, `static_cast`, `auto`
- [ ] **Phase 3 (24h):** Branching, loops, short-circuiting, basic recursion, Calculator & Guessing Game
- [ ] **Phase 4 (28h):** Functions, `const&`, overloading, lambdas, `std::function`, multi-file headers
- [ ] **Phase 5 (34h):** `std::array`, `std::vector`, `std::string_view`, `enum class`, `struct`, `optional`/`variant`, Student System
- [ ] **Phase 6 (42h):** Stack vs heap, pointers/references, `const` pointers, `unique_ptr`/`shared_ptr`/`weak_ptr`, RAII, Banking App
- [ ] **Phase 7 (48h):** Classes, Rule of 0/3/5, inheritance, diamond problem, `virtual`/vtables, Library System
- [ ] **Phase 8 (30h):** Operator overloading, move semantics intro, attributes, preprocessor hygiene
- [ ] **Phase 9 (52h):** STL containers, iterators & invalidation, `<algorithm>`, `<numeric>`, `std::span`, `std::ranges`

### Intermediate Engineering & Modern C++ (Phases 10–11, 15–16, 20–22 — 262 Hours)
- [ ] **Phase 10 (80h):** Linear structures, hash tables, trees/heaps/tries, graphs, DSU/SegTree, DP & patterns
- [ ] **Phase 11 (46h):** C++11/14/17/20/23 mastery + C++26 awareness
- [ ] **Phase 15 (22h):** Error codes, `assert`, exceptions, safety guarantees, `noexcept`, `std::expected`
- [ ] **Phase 16 (26h):** File/binary streams, `std::format`/`print`, `std::filesystem`, JSON/XML/binary serialization
- [ ] **Phase 20 (34h):** GDB/LLDB, ASan/UBSan/TSan, GoogleTest/Catch2, `clang-tidy`/`clang-format`, CI/CD
- [ ] **Phase 21 (30h):** Translation units, ODR, static/dynamic linking, Modern CMake, Ninja, PCH
- [ ] **Phase 22 (24h):** `vcpkg`/`Conan`, `fmt`/`spdlog`/`nlohmann/json`, ecosystem orientation

### Advanced & Expert Mastery (Phases 12–14, 17–19, 23–26 — 480 Hours)
- [ ] **Phase 12 (32h):** SOLID in C++, composition, type erasure, Clean/Event-Driven architecture
- [ ] **Phase 13 (48h):** Templates, variadic/fold expressions, SFINAE, Concepts, CRTP, ADL, `consteval`
- [ ] **Phase 14 (36h):** Alignment/padding, placement `new`, `std::pmr`, custom Arena/Pool allocators, cache locality
- [ ] **Phase 17 (56h):** `std::jthread`, mutexes, condition variables, thread pools, atomics/memory model, lock-free
- [ ] **Phase 18 (40h):** TCP/UDP sockets, HTTP/REST, Boost.Asio async networking, gRPC/Protobuf
- [ ] **Phase 19 (36h):** Google Benchmark, CPU caches, false sharing, `perf`/FlameGraphs, LTO/PGO, SIMD
- [ ] **Phase 23 (34h):** Syscalls, virtual memory/`mmap`, IPC, `<bit>`/intrinsics, Mini-Shell
- [ ] **Phase 24 (32h):** Creational, Structural (Pimpl), Behavioral patterns, DI, DRY/KISS/YAGNI
- [ ] **Phase 25 (46h):** Object model, value categories, ABI/name mangling, UB/strict aliasing, assembly reading
- [ ] **Phase 26 (120h):** 4 Production-level portfolio projects with tests, sanitizers & benchmarks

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
