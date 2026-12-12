# C++ Quick Learning Roadmap (Condensed Overview & Milestones)

> **A high-level, visual companion to [`CPP-Complete-Roadmap.md`](CPP-Complete-Roadmap.md) for quick orientation, milestone tracking, and study planning.**

---

## Visual Progression at a Glance

```mermaid
flowchart LR
    B["Beginner\nPhases 0–5\n156 Hours"] --> I["Intermediate\nPhases 6–11, 15–16, 20–22\n434 Hours"]
    I --> A["Advanced\nPhases 12–14, 17–19, 23–24\n314 Hours"]
    A --> E["Expert & Portfolio\nPhases 25–26\n166 Hours"]
    E --> S["Specialization Track\nPhase 27 (Optional)\n90–120 Hours"]
```

---

## Proficiency Milestones & Time Estimates

*(6 study days/week, 1 revision/rest day. **Note:** Estimated learning hours measure initial comprehension and guided practice—not calendar duration or mastery, which requires months/years of real-world debugging and spaced repetition.)*

### 7-Stage Curriculum Architecture

| Stage | Focus | Phases | Hours |
|---|---|---|---:|
| **1. Foundation** | CS fundamentals & dev environment | Phases 0–1 | 40 |
| **2. Core C++** | Syntax, control flow, functions, data, pointers & OOP | Phases 2–7 | 206 |
| **3. Intermediate C++** | Intermediate features, STL, DSA, Modern C++, errors & I/O | Phases 8–11, 15–16 | 256 |
| **4. Advanced C++** | Architecture, templates, memory, concurrency, networking, perf & patterns | Phases 12–14, 17–19, 24 | 280 |
| **5. Professional Engineering** | Debugging, testing, CI/CD, CMake, package managers & OS/low-level | Phases 20–23 | 122 |
| **6. Expert Concepts** | Object model, ABI, UB/aliasing, assembly & production portfolio | Phases 25–26 | 166 |
| **7. Specialization** | Optional career tracks (12 domains) | Phase 27 | 90–120 / track |

| Milestone | Phases Included | Hours | 1 hr/day | 2 hrs/day | 3 hrs/day | 4 hrs/day | 6 hrs/day |
|---|---|---:|---:|---:|---:|---:|---:|
| **Core Language Foundation** | Phases 0–9 | **328** | ~55 wks | ~27 wks | ~18 wks | ~14 wks | ~9 wks |
| **Intermediate Proficiency** | Phases 0–11, 15–16, 20–22 | **590** | ~98 wks | ~49 wks | ~33 wks | ~25 wks | ~16 wks |
| **Job-Ready C++ Developer** | Phases 0–11, 15–17, 20–22, 24 + 60h Portfolio | **738** | ~123 wks | ~62 wks | ~41 wks | ~31 wks | ~21 wks |
| **Advanced Proficiency** | Phases 0–25 | **950** | ~158 wks | ~79 wks | ~53 wks | ~40 wks | ~26 wks |
| **Complete Core Mastery** | Phases 0–26 | **1,070** | ~178 wks | ~89 wks | ~59 wks | ~45 wks | ~30 wks |

---

## Phase-by-Phase Quick Reference

### Stage 1: Beginner (Phases 0–5 — 156 Hours)
- [ ] **Phase 0: CS & Programming Foundations (24h)** 🟢 — CPU/RAM, binary/hex, OS model, Big O.
- [ ] **Phase 1: Intro to C++ & Environment (16h)** 🟢 — GCC/Clang/MSVC, `-Wall -Wextra -Wpedantic`, compilation pipeline.
- [ ] **Phase 2: C++ Fundamentals & Syntax (30h)** 🟢 — `{}` init, `const`/`constexpr`, `<cstdint>`, `static_cast`, `auto`. *Project: Unit Converter.*
- [ ] **Phase 3: Control Flow & Program Logic (24h)** 🟢 — `if`/`switch`, loops, short-circuiting, basic recursion. *Projects: Calculator, Guessing Game.*
- [ ] **Phase 4: Functions & Organization (28h)** 🟢 — `const&` params, overloading, lambdas, multi-file headers.
- [ ] **Phase 5: Arrays, Strings & Data Handling (34h)** 🟢 — `std::array`, `std::vector`, `std::string_view`, `enum class`, `struct`, `optional`/`variant`. *Project: Student System.*

### Stage 2: Intermediate Core & Tooling (Phases 6–11, 15–16, 20–22 — 434 Hours)
- [ ] **Phase 6: Pointers, References & Memory (42h)** 🟢 — Stack/heap, raw pointers (non-owning), `unique_ptr`/`shared_ptr`/`weak_ptr` (owning), RAII. *Project: Banking App.*
- [ ] **Phase 7: Object-Oriented Programming (48h)** 🟢 — Classes, Rule of 0/3/5, inheritance, `virtual`/vtables. *Project: Library System.*
- [ ] **Phase 8: Intermediate Language Features (30h)** 🟢 — Operator overloading, move semantics intro, attributes. *Project: Matrix/Contact App.*
- [ ] **Phase 9: Standard Template Library (52h)** 🟢 — Containers, iterators/invalidation, `<algorithm>`, `std::span`, `std::ranges`. *Project: Inventory Tracker.*
- [ ] **Phase 10: Data Structures & Algorithms (80h)** 🟢 — Linked lists, hash tables, trees, graphs, DSU, SegTrees, DP.
- [ ] **Phase 11: Modern C++ C++11–C++26 (46h)** 🔵 — Perfect forwarding, structured bindings, `if constexpr`, Concepts, Ranges, Coroutines, Modules, `std::expected`.
- [ ] **Phase 15: Exception Handling & Errors (22h)** 🟢 — Error codes, `assert`, exceptions, `noexcept`, `std::expected`.
- [ ] **Phase 16: File Handling & Serialization (26h)** 🟢 — Streams, binary I/O, `std::format`, `std::filesystem`, JSON/XML/binary.
- [ ] **Phase 20: Debugging, Testing & Quality (34h)** 🟢 — GDB/LLDB, ASan/UBSan/TSan, GoogleTest/Catch2, `clang-tidy`, CI/CD.
- [ ] **Phase 21: Build Systems & Toolchains (30h)** 🟢 — ODR, static/dynamic linking, Modern CMake, Ninja/Meson.
- [ ] **Phase 22: Libraries & Package Managers (24h)** 🔵 — `vcpkg`, `Conan`, `fmt`, `spdlog`, ecosystem orientation.

### Stage 3: Advanced Engineering (Phases 12–14, 17–19, 23–24 — 314 Hours)
- [ ] **Phase 12: Advanced OOP & Architecture (32h)** 🟣 — SOLID, type erasure, Clean & Event-Driven architecture.
- [ ] **Phase 13: Templates & Generic Programming (48h)** 🟣 — Variadic templates, fold expressions, SFINAE, Concepts, CRTP, `consteval`.
- [ ] **Phase 14: Advanced Memory Management (36h)** 🟣 — Alignment, placement `new`, `std::pmr`, Arena/Pool allocators, cache locality.
- [ ] **Phase 17: Multithreading & Concurrency (56h)** 🟣 — `std::jthread`, mutexes, condition variables, thread pools, atomics/memory model, lock-free.
- [ ] **Phase 18: Networking & Sockets (40h)** 🔵 — TCP/UDP, OS sockets, HTTP/REST, Boost.Asio, gRPC/Protobuf.
- [ ] **Phase 19: Performance & Profiling (36h)** 🟣 — Google Benchmark, cache lines, false sharing, `perf`/FlameGraphs, LTO/PGO, SIMD.
- [ ] **Phase 23: OS & Low-Level Programming (34h)** 🟣 — Syscalls, `mmap`, IPC, `<bit>`/intrinsics. *Project: Mini-Shell.*
- [ ] **Phase 24: Design Patterns & SE (32h)** 🟣 — Pimpl, Factory, Strategy, Observer, Visitor, DI, DRY/KISS/YAGNI.

### Stage 4: Expert & Portfolio (Phases 25–26 — 166 Hours)
- [ ] **Phase 25: Advanced C++ Internals (46h)** 🟣 — Object model, value categories, ABI, strict aliasing/`bit_cast`, assembly reading.
- [ ] **Phase 26: Production Portfolio Projects (120h)** 🟣 — Custom Allocator (20h), Async HTTP Server (30h), Mini KV Storage Engine (35h), Bytecode VM/Compiler (35h).

### Stage 5: Optional Specialization Tracks (Phase 27 — 90–120 Hours Each)
Choose **one** track aligned with your target domain:
1. Systems Programming (100h) | 2. Embedded & IoT (100h) | 3. Game Development (120h) | 4. Competitive Programming (100h) | 5. High-Performance Computing (100h) | 6. Quant Finance & Low-Latency (110h) | 7. Robotics (110h) | 8. Computer Vision (90h) | 9. AI/ML with C++ (100h) | 10. Networking & Backend (100h) | 11. Desktop Applications (90h) | 12. Compiler Development (120h)

---

## Companion Files
- Full detailed breakdown: [`CPP-Complete-Roadmap.md`](CPP-Complete-Roadmap.md)
- Curated books, sites, tools & talks: [`CPP-Resources.md`](CPP-Resources.md)

