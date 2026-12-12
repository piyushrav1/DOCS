# Complete C++ Learning Roadmap (Beginner to Expert)

> **An open-source, modular, modern C++ curriculum taking a complete beginner with zero prior programming experience to professional, production-grade C++ engineering and specialized domain mastery.**

---

## Project Overview

This repository provides a structured, standards-compliant C++ learning curriculum organized both as **consolidated reference documents** and as **modular, metadata-rich phase and specialization files** ready for independent study or future interactive roadmap web rendering.

- **Core Curriculum:** **27 Core Phases (Phases 0–26)** totaling **1,144 estimated learning hours** (including 10%–15% spaced revision).
- **Optional Specializations:** **12 Industry Tracks (Phase 27)** ranging from **90 to 120 hours** each.
- **Standards Coverage:** Modern C++11, C++14, C++17, C++20, C++23, and C++26 Working Draft features clearly distinguished.
- **Audited Against:** [roadmap.sh/cpp](https://roadmap.sh/cpp), [github.com/nilbuild/developer-roadmap](https://github.com/nilbuild/developer-roadmap), [cppreference](https://en.cppreference.com/), and the [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines).

### Who Should Use This Roadmap?
- **Absolute Beginners:** Start at Phase 0 (computer architecture, binary/hex, Big O) with zero prior coding experience assumed.
- **Self-Taught / CS Students:** Bridge gaps in modern C++ (C++11–C++23), RAII, smart pointers, CMake, sanitizers, and testing.
- **Working Developers:** Use Phases 12–26 and the 12 optional specialization tracks (`Phase 27`) for systems, concurrency, internals, and portfolio engineering.

> **Learning Hours vs. Calendar Duration vs. Mastery:**
> Estimated learning hours reflect focused first-pass study, guided coding practice, and spaced revision—not calendar duration or true mastery. Mastery of pointers, concurrency, templates, and architecture develops over months and years of debugging real systems and reading production code.

---

## Learning Progression (7-Stage Architecture)

| Stage | Focus | Phases | Estimated Hours |
|---|---|---|---:|
| **1. Foundation** | CS fundamentals, binary/hex, OS model & dev environment | Phases 0–1 | 40 |
| **2. Core C++** | Syntax, control flow, functions, data, pointers & OOP | Phases 2–7 | 210 |
| **3. Intermediate C++** | Intermediate features, STL, DSA, Modern C++, errors & I/O | Phases 8–11, 15–16 | 292 |
| **4. Advanced C++** | Architecture, templates, custom memory, concurrency, networking, perf & patterns | Phases 12–14, 17–19, 24 | 298 |
| **5. Professional Engineering** | Debugging, testing, CI/CD, CMake, package managers & OS/low-level | Phases 20–23 | 134 |
| **6. Expert Concepts** | Object model, ABI, UB/aliasing, assembly & production portfolio | Phases 25–26 | 170 |
| **7. Specialization** | Optional career tracks (12 domains) | Phase 27 | 90–120 / track |
| **Total Core** | **Phases 0–26** | **27 Phases** | **1,144** |

### Visual Dependency Graph

See [`assets/roadmap-overview.mmd`](./assets/roadmap-overview.mmd) for the standalone Mermaid source.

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

---

## How to Use & Track Progress

1. **Choose your view:**
   - Read [`CPP-Quick-Roadmap.md`](./CPP-Quick-Roadmap.md) for a condensed milestone & schedule overview.
   - Read [`CPP-Complete-Roadmap.md`](./CPP-Complete-Roadmap.md) for the single-file consolidated curriculum, 27 core projects, 12 specialization capstones (39 total builds), and full Coverage Audit.
   - Work phase-by-phase using the modular files in [`phases/`](./phases/00-foundations.md) and [`specializations/`](./specializations/systems-programming.md).
2. **Track your learning progress:**
   - Fork or clone the repository and check off `[x]` topic boxes inside each phase file (`phases/XX-*.md`) and the Master Progress Checklist in `CPP-Complete-Roadmap.md` or `CPP-Quick-Roadmap.md`.
   - Verify each phase against its **Completion Criteria** checkpoint before advancing.
3. **Follow priority labels:**
   - 🟢 **Essential** — Core knowledge required for every C++ developer.
   - 🔵 **Recommended** — High-value modern engineering skills.
   - 🟣 **Advanced** — Senior, systems, library, or performance-critical topics.
   - ⚪ **Optional** — Specialization-dependent.
4. **Practice deliberately:** Compile with strict warnings (`-Wall -Wextra -Wpedantic`), test with sanitizers (ASan/UBSan/TSan), and build every mini-project without relying on passive tutorial watching.

---

## Repository Navigation

### Consolidated Documents
- [`CPP-Complete-Roadmap.md`](./CPP-Complete-Roadmap.md) — Complete single-file curriculum + Coverage Audit
- [`CPP-Quick-Roadmap.md`](./CPP-Quick-Roadmap.md) — Condensed overview, milestones & timeline projections
- [`CPP-Resources.md`](./CPP-Resources.md) — Curated books, references, talks & repositories
- [`AUDIT-REPORT.md`](./AUDIT-REPORT.md) — Deep technical and educational audit + resolution status
- [`CURRICULUM-REFINEMENT-REPORT.md`](./CURRICULUM-REFINEMENT-REPORT.md) — Complete refinement & validation summary
- [`CHANGELOG.md`](./CHANGELOG.md) — Versioned change log
- [`CONTRIBUTING.md`](./CONTRIBUTING.md) — Contribution & validation guidelines

### Modular Phases (`phases/`)
| Phase | Title | Difficulty | Hours | File |
|---:|---|---|---:|---|
| 0 | Computer Science and Programming Foundations | Beginner | 24 | [00-foundations.md](./phases/00-foundations.md) |
| 1 | Introduction to C++ and Development Environment | Beginner | 16 | [01-cpp-introduction.md](./phases/01-cpp-introduction.md) |
| 2 | C++ Fundamentals and Basic Syntax | Beginner | 30 | [02-cpp-fundamentals.md](./phases/02-cpp-fundamentals.md) |
| 3 | Control Flow and Program Logic | Beginner | 24 | [03-control-flow.md](./phases/03-control-flow.md) |
| 4 | Functions and Program Organization | Beginner | 28 | [04-functions.md](./phases/04-functions.md) |
| 5 | Arrays, Strings and Data Handling | Beginner | 36 | [05-arrays-strings-data-handling.md](./phases/05-arrays-strings-data-handling.md) |
| 6 | Pointers, References and Memory Management | Intermediate | 42 | [06-pointers-memory-management.md](./phases/06-pointers-memory-management.md) |
| 7 | Object-Oriented Programming | Intermediate | 50 | [07-object-oriented-programming.md](./phases/07-object-oriented-programming.md) |
| 8 | Intermediate C++ Language Features | Intermediate | 32 | [08-intermediate-cpp-features.md](./phases/08-intermediate-cpp-features.md) |
| 9 | Standard Template Library (STL) | Intermediate | 55 | [09-standard-template-library.md](./phases/09-standard-template-library.md) |
| 10 | Data Structures and Algorithms | Intermediate | 100 | [10-data-structures-algorithms.md](./phases/10-data-structures-algorithms.md) |
| 11 | Modern C++ (C++11–C++26 Working Draft) | Intermediate | 50 | [11-modern-cpp.md](./phases/11-modern-cpp.md) |
| 12 | Advanced OOP & Software Architecture | Advanced | 32 | [12-advanced-oop-architecture.md](./phases/12-advanced-oop-architecture.md) |
| 13 | Templates and Generic Programming | Advanced | 52 | [13-templates-generic-programming.md](./phases/13-templates-generic-programming.md) |
| 14 | Advanced Memory & Resource Management | Advanced | 40 | [14-advanced-memory-management.md](./phases/14-advanced-memory-management.md) |
| 15 | Exception Handling and Error Management | Intermediate | 26 | [15-exception-handling.md](./phases/15-exception-handling.md) |
| 16 | File Handling, Streams and Serialization | Intermediate | 29 | [16-file-handling-serialization.md](./phases/16-file-handling-serialization.md) |
| 17 | Multithreading and Concurrency | Advanced | 58 | [17-multithreading-concurrency.md](./phases/17-multithreading-concurrency.md) |
| 18 | Networking and Socket Programming | Advanced | 40 | [18-networking-sockets.md](./phases/18-networking-sockets.md) |
| 19 | Performance Optimization and Profiling | Advanced | 40 | [19-performance-optimization.md](./phases/19-performance-optimization.md) |
| 20 | Debugging, Testing and Code Quality | Intermediate | 40 | [20-debugging-testing-quality.md](./phases/20-debugging-testing-quality.md) |
| 21 | Build Systems, Compilers and Toolchains | Intermediate | 33 | [21-build-systems-toolchains.md](./phases/21-build-systems-toolchains.md) |
| 22 | Libraries, Package Managers and Frameworks | Intermediate | 27 | [22-libraries-package-managers.md](./phases/22-libraries-package-managers.md) |
| 23 | Operating Systems and Low-Level Programming | Advanced | 34 | [23-os-low-level-programming.md](./phases/23-os-low-level-programming.md) |
| 24 | Design Patterns and Software Engineering | Advanced | 36 | [24-design-patterns-se.md](./phases/24-design-patterns-se.md) |
| 25 | Advanced C++ Internals and Expert Concepts | Expert | 50 | [25-advanced-cpp-internals.md](./phases/25-advanced-cpp-internals.md) |
| 26 | Production-Level Projects and Portfolio | Expert | 120 | [26-production-projects-portfolio.md](./phases/26-production-projects-portfolio.md) |
| 27 | Specialization Tracks Overview | Specialization | 90–120 / track | [27-specialization-tracks.md](./phases/27-specialization-tracks.md) |

### Specialization Tracks (`specializations/`)
1. [Systems Programming (100h)](./specializations/systems-programming.md)
2. [Embedded Systems and IoT (100h)](./specializations/embedded-systems.md)
3. [Game Development (120h)](./specializations/game-development.md)
4. [Competitive Programming (100h)](./specializations/competitive-programming.md)
5. [High-Performance Computing (100h)](./specializations/high-performance-computing.md)
6. [Quantitative Finance and Low-Latency Trading (110h)](./specializations/quantitative-finance.md)
7. [Robotics (110h)](./specializations/robotics.md)
8. [Computer Vision (90h)](./specializations/computer-vision.md)
9. [AI/ML with C++ (100h)](./specializations/ai-ml.md)
10. [Networking and Backend Development (100h)](./specializations/networking-backend.md)
11. [Desktop Application Development (90h)](./specializations/desktop-development.md)
12. [Compiler Development (120h)](./specializations/compiler-development.md)

---

## Validation

Run the repository integrity validator and embedded C++ snippet compiler suite before submitting any changes:

```bash
python scripts/validate_roadmap.py
python scripts/test_snippets.py
```

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for full contribution rules.

---

## Licensing & Attribution

This project uses a **dual-licensing model** (Copyright © 2026 Piyush Ravi):

1. **Documentation & Original Curriculum Content — [CC BY 4.0](./LICENSE-CC-BY-4.0):**
   - Covers all original Markdown documents (`README.md`, `CPP-Complete-Roadmap.md`, `CPP-Quick-Roadmap.md`, `CPP-Resources.md` index/descriptions, `phases/*.md`, `specializations/*.md`, audit/refinement reports) and original diagrams (`assets/roadmap-overview.mmd`).
   - Full legal terms: [`LICENSE-CC-BY-4.0`](./LICENSE-CC-BY-4.0) (https://creativecommons.org/licenses/by/4.0/).
2. **Original Source Code & Tooling — [MIT License](./LICENSE-MIT):**
   - Covers original standalone software, validation scripts (`scripts/validate_roadmap.py`, `scripts/test_snippets.py`), CI workflows (`.github/workflows/ci.yml`), and **original embedded C++ code examples** (`S1`–`S12` in *Concept Spotlights*).
   - Full legal terms: [`LICENSE-MIT`](./LICENSE-MIT) (https://opensource.org/license/mit).
3. **Third-Party Content Exclusion:**
   - External resources, linked websites, books, videos, third-party libraries (`Boost`, `Qt`, `Eigen`, `OpenCV`, etc.), and inspiration references (`roadmap.sh/cpp`, `nilbuild/developer-roadmap`) remain subject to their respective owners' copyrights and licenses and are **not** covered by this repository's licenses.
4. **How to Attribute:**
   - For documentation reuse under CC BY 4.0, credit: *"C++ Complete Roadmap by Piyush Ravi, licensed under CC BY 4.0"*, provide a link to this repository and the CC BY 4.0 license, and indicate if changes were made.
5. **Contributor Licensing:**
   - Contributors must ensure their submissions are original (or properly licensed and explicitly attributed) and agree to license documentation contributions under **CC BY 4.0** and code contributions under **MIT** as specified in [`CONTRIBUTING.md`](./CONTRIBUTING.md). See [`LICENSING-AND-ATTRIBUTION-REPORT.md`](./LICENSING-AND-ATTRIBUTION-REPORT.md) for the file-by-file scope table.

