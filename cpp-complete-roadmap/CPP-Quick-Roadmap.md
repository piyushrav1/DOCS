# C++ Quick Learning Roadmap (Condensed Overview & Milestones)

> **A high-level, visual companion to [`CPP-Complete-Roadmap.md`](CPP-Complete-Roadmap.md) for quick orientation, milestone tracking, and study planning.**

---

## Visual Progression at a Glance

```mermaid
flowchart LR
    B["Beginner\nPhases 0–5\n158 Hours"] --> I["Intermediate\nPhases 6–11, 15–16, 20–22\n484 Hours"]
    I --> A["Advanced\nPhases 12–14, 17–19, 23–24\n332 Hours"]
    A --> E["Expert & Portfolio\nPhases 25–26\n170 Hours"]
    E --> S["Specialization Track\nPhase 27 (Optional)\n90–120 Hours"]
```

---

## Proficiency Milestones & Time Estimates

*(6 study days/week, 1 revision/rest day. **Note:** First-pass learning hours, guided practice, and spaced revision (10%–15%) measure structured curriculum progress—not calendar duration or true mastery, which develops over months/years of real-world debugging and production engineering.)*

### 7-Stage Curriculum Architecture

| Stage | Focus | Phases | Hours |
|---|---|---|---:|
| **1. Foundation** | CS fundamentals & dev environment | Phases 0–1 | 40 |
| **2. Core C++** | Syntax, control flow, functions, data, pointers & OOP | Phases 2–7 | 210 |
| **3. Intermediate C++** | Intermediate features, STL, DSA, Modern C++, errors & I/O | Phases 8–11, 15–16 | 292 |
| **4. Advanced C++** | Architecture, templates, memory, concurrency, networking, perf & patterns | Phases 12–14, 17–19, 24 | 298 |
| **5. Professional Engineering** | Debugging, testing, CI/CD, CMake, package managers & OS/low-level | Phases 20–23 | 134 |
| **6. Expert Concepts** | Object model, ABI, UB/aliasing, assembly & production portfolio | Phases 25–26 | 170 |
| **7. Specialization** | Optional career tracks (12 domains) | Phase 27 | 90–120 / track |

| Milestone | Phases Included | Hours | 1 hr/day | 2 hrs/day | 3 hrs/day | 4 hrs/day | 6 hrs/day |
|---|---|---:|---:|---:|---:|---:|---:|
| **Core Language Foundation** | Phases 0–9 | **337** | ~56 wks | ~28 wks | ~19 wks | ~14 wks | ~9 wks |
| **Intermediate Proficiency** | Phases 0–11, 15–16, 20–22 | **642** | ~107 wks | ~54 wks | ~36 wks | ~27 wks | ~18 wks |
| **Job-Ready C++ Developer** | Phases 0–11, 15–17, 20–22, 24 + 60h Portfolio | **796** | ~133 wks | ~66 wks | ~44 wks | ~33 wks | ~22 wks |
| **Advanced Proficiency** | Phases 0–25 | **1,024** | ~171 wks | ~85 wks | ~57 wks | ~43 wks | ~28 wks |
| **Complete Core Mastery** | Phases 0–26 | **1,144** | ~191 wks | ~95 wks | ~64 wks | ~48 wks | ~32 wks |

---

## Phase-by-Phase Quick Reference (7-Stage Curriculum Structure)

### Stage 1: Foundation (Phases 0–1 — 40 Hours)
- [ ] **Phase 0: CS & Programming Foundations (24h)** 🟢 — CPU/RAM, binary/hex, OS model, Big O.
- [ ] **Phase 1: Intro to C++ & Environment (16h)** 🟢 — GCC/Clang/MSVC, `-g -Wall -Wextra -Wpedantic`, compilation pipeline.

### Stage 2: Core C++ (Phases 2–7 — 210 Hours)
- [ ] **Phase 2: C++ Fundamentals & Syntax (30h)** 🟢 — `{}` init, `const`/`constexpr`, `<cstdint>`, `static_cast`, `auto`. *Project: Unit Converter.*
- [ ] **Phase 3: Control Flow & Program Logic (24h)** 🟢 — `if`/`switch`, loops, short-circuiting, basic recursion. *Projects: Calculator, Guessing Game.*
- [ ] **Phase 4: Functions & Organization (28h)** 🟢 — `const&` params, overloading, lambdas, multi-file headers, early CMake tip.
- [ ] **Phase 5: Arrays, Strings & Data Handling (36h)** 🟢 — `std::array`, `std::vector`, `initializer_list` trap, `std::string_view` safety, `enum class`, `struct`, `optional`/`variant`. *Project: Student System.*
- [ ] **Phase 6: Pointers, References & Memory (42h)** 🟢 — Stack/heap, raw pointers (non-owning), ASan/UBSan quickstart, `unique_ptr`/`shared_ptr`/`weak_ptr`, RAII. *Project: Banking App.*
- [ ] **Phase 7: Object-Oriented Programming (50h)** 🟢 — Classes, Rule of 0/3/5, Static Init Order Fiasco, inheritance, `virtual`/vtables, ctor/dtor dispatch. *Project: Library System.*

### Stage 3: Intermediate C++ (Phases 8–11, 15–16 — 292 Hours)
- [ ] **Phase 8: Intermediate Language Features (32h)** 🟢 — Operator overloading, move semantics + `noexcept` primer, attributes, 4 named casts. *Project: Matrix/Contact App.*
- [ ] **Phase 9: Standard Template Library (55h)** 🟢 — Containers, iterators & reference stability, `<algorithm>`, `std::span`, `std::ranges`, `<regex>`. *Project: Inventory Tracker.*
- [ ] **Phase 10: Data Structures & Algorithms (100h)** 🟢 — Linked lists, hash tables, trees, graphs, DSU, SegTrees, DP, spaced retrieval & assessment.
- [ ] **Phase 11: Modern C++ C++11–C++26 Draft (50h)** 🔵 — Perfect forwarding, structured bindings, `if constexpr`, Concepts, Ranges, Coroutines, Modules, `std::expected`. *Project: Log Analyzer.*
- [ ] **Phase 15: Exception Handling & Errors (26h)** 🟢 — Error codes, `assert`, exceptions, `source_location`/`<stacktrace>`, `noexcept`, `std::expected`. *Project: Config Parser.*
- [ ] **Phase 16: File Handling & Serialization (29h)** 🟢 — Streams, binary I/O, `std::format`, `std::filesystem`, JSON/XML/binary. *Project: Directory Indexer.*

### Stage 4: Advanced C++ (Phases 12–14, 17–19, 24 — 298 Hours)
- [ ] **Phase 12: Advanced OOP & Architecture (32h)** 🟣 — SOLID, type erasure, Clean & Event-Driven architecture. *Project: Modular Plugin System.*
- [ ] **Phase 13: Templates & Generic Programming (52h)** 🟣 — Variadic templates, fold expressions, SFINAE, Concepts, CRTP, `consteval`. *Project: `FixedVector<T, N>`.*
- [ ] **Phase 14: Advanced Memory Management (40h)** 🟣 — Alignment, placement `new`, `std::pmr`, Arena/Pool allocators, cache locality. *Project: Allocator Benchmark.*
- [ ] **Phase 17: Multithreading & Concurrency (58h)** 🟣 — `std::jthread`, mutexes, `call_once`/`thread_local`, condition variables, thread pools, atomics/`volatile`/memory model, lock-free.
- [ ] **Phase 18: Networking & Sockets (40h)** 🔵 — TCP/UDP, OS sockets, HTTP/REST, Boost.Asio, gRPC/Protobuf. *Project: Async Chat Server.*
- [ ] **Phase 19: Performance & Profiling (40h)** 🟣 — Google Benchmark, cache lines, false sharing, `perf`/FlameGraphs, LTO/PGO, SIMD. *Project: AoS-to-SoA Report.*
- [ ] **Phase 24: Design Patterns & SE (36h)** 🟣 — Pimpl, Factory, Strategy, Observer, Visitor, DI, DRY/KISS/YAGNI. *Project: Extensible Engine.*

### Stage 5: Professional Engineering (Phases 20–23 — 134 Hours)
- [ ] **Phase 20: Debugging, Testing & Quality (40h)** 🟢 — GDB/LLDB, ASan/UBSan/TSan, GoogleTest/GoogleMock/Catch2, `clang-tidy`, `libFuzzer`, CI/CD. *Project: Fuzzed CI Library.*
- [ ] **Phase 21: Build Systems & Toolchains (33h)** 🟢 — ODR, static/dynamic linking, Modern CMake, Ninja/Meson, module partitions. *Project: Multi-Target CMake Build.*
- [ ] **Phase 22: Libraries & Package Managers (27h)** 🔵 — `vcpkg`, `Conan`, `fmt`, `spdlog`, ecosystem orientation. *Project: Packaged CLI Tool.*
- [ ] **Phase 23: OS & Low-Level Programming (34h)** 🟣 — Syscalls, `mmap`, IPC, `<bit>`/intrinsics. *Project: Mini-Shell.*

### Stage 6: Expert Concepts & Portfolio (Phases 25–26 — 170 Hours)
- [ ] **Phase 25: Advanced C++ Internals (50h)** 🟣 — Object model, value categories, ABI, strict aliasing/`bit_cast`, assembly reading. *Project: Verification Report.*
- [ ] **Phase 26: Production Portfolio Projects (120h)** 🟣 — Custom Allocator (20h), Async HTTP Server (30h), Mini KV Engine MVP (35h), Bytecode VM MVP (35h).

### Stage 7: Optional Specialization Tracks (Phase 27 — 90–120 Hours Each)
Choose **one** track aligned with your target domain:
1. Systems Programming (100h) | 2. Embedded & IoT (100h) | 3. Game Development (120h) | 4. Competitive Programming (100h) | 5. High-Performance Computing (100h) | 6. Quant Finance & Low-Latency (110h) | 7. Robotics (110h) | 8. Computer Vision (90h) | 9. AI/ML with C++ (100h) | 10. Networking & Backend (100h) | 11. Desktop Applications (90h) | 12. Compiler Development (120h)

---

## Companion Files
- Full detailed breakdown: [`CPP-Complete-Roadmap.md`](CPP-Complete-Roadmap.md)
- Curated books, sites, tools & talks: [`CPP-Resources.md`](CPP-Resources.md)
