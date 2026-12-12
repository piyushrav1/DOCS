---
id: phase-26
phase: 26
title: "Production-Level Projects and Portfolio Development"
stage: "6. Expert Concepts"
difficulty: "Expert"
priority: "🟣 Advanced"
estimated_hours: "120"
prerequisites: "Phases 0–25"
learning_outcomes:
  - "See phase details below"
---

[← Phase 25](./25-advanced-cpp-internals.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 27 →](./27-specialization-tracks.md)

# Phase 26: Production-Level Projects and Portfolio Development

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-26` |
| **Stage** | 6. Expert Concepts |
| **Difficulty** | Expert |
| **Priority** | 🟣 Advanced |
| **Estimated Hours** | 120 |
| **Prerequisites** | Phases 0–25 |

## Table of Contents

- [26.1 Project 1: Custom Arena & Pool Memory Allocator + Benchmark Suite — 20 Hours 🟣 Advanced](#p26-t01) (`p26-t01`)
- [26.2 Project 2: Asynchronous Multithreaded HTTP Server — 30 Hours 🟣 Advanced](#p26-t02) (`p26-t02`)
- [26.3 Project 3: Mini Key-Value / Log-Structured Storage Engine — 35 Hours 🟣 Advanced](#p26-t03) (`p26-t03`)
- [26.4 Project 4: Bytecode Virtual Machine / Expression Compiler (or Mini-Shell) — 35 Hours 🟣 Advanced](#p26-t04) (`p26-t04`)

---


- **Difficulty Level:** Expert
- **Estimated Duration:** 120 Hours (~10 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2–4 hours/day
- **Prerequisites:** Phases 0–25

> **Portfolio Standard:** Every project in Phase 26 must use CMake, Git/GitHub, unit tests (GoogleTest/Catch2), ASan/UBSan/TSan clean CI, `clang-format`/`clang-tidy`, and a clear README with benchmarks.

### Capstone Projects & Detailed Time Breakdown

<a id="p26-t01"></a>
#### 26.1 Project 1: Custom Arena & Pool Memory Allocator + Benchmark Suite — 20 Hours 🟣 Advanced <!-- id: p26-t01 -->
- **Skills Required:** Alignment, placement `new`, `std::pmr`, Google Benchmark, ASan.
- **Features:** Bump/Arena allocator, fixed-block Pool allocator, STL `std::pmr::memory_resource` adapter, multi-threaded benchmark vs `std::allocator`.
- **Expected Outcome:** Demonstrable 3x–10x speedup on small-object allocation bursts.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p26-t01-s01` | Allocator architecture, alignment & `pmr` adapter | Project | 12.0 |
| `p26-t01-s02` | Unit tests, ASan verification & Google Benchmark suite | Testing | 8.0 |
| — | **Topic Total** |  | **20.0** |

<a id="p26-t02"></a>
#### 26.2 Project 2: Asynchronous Multithreaded HTTP Server — 30 Hours 🟣 Advanced <!-- id: p26-t02 -->
- **Skills Required:** Sockets/Asio, thread pool or coroutines, HTTP parsing (`std::string_view`), `spdlog`.
- **Features:** Non-blocking/async I/O, HTTP/1.1 request routing, static file serving, JSON API endpoint, graceful shutdown.
- **Expected Outcome:** Handles thousands of concurrent connections under `wrk`/`ab` load testing with zero leaks or TSan races.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p26-t02-s01` | Async I/O core, thread pool & HTTP parser | Project | 20.0 |
| `p26-t02-s02` | Load testing, TSan verification & documentation | Testing | 10.0 |
| — | **Topic Total** |  | **30.0** |

<a id="p26-t03"></a>
#### 26.3 Project 3: Mini Key-Value / Log-Structured Storage Engine — 35 Hours 🟣 Advanced <!-- id: p26-t03 -->
- **Skills Required:** File I/O, binary serialization, B+Tree or LSM-Tree (Memtable + SSTable + WAL), checksums.
- **Features:** `put`/`get`/`delete`, Write-Ahead Log (WAL) crash recovery, compaction, range scans.
- **Expected Outcome:** Persistent, crash-safe embedded storage engine with benchmarked read/write throughput.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p26-t03-s01` | WAL, Memtable, SSTable/B+Tree & binary format | Project | 25.0 |
| `p26-t03-s02` | Crash-recovery tests, fuzzing & benchmarks | Testing | 10.0 |
| — | **Topic Total** |  | **35.0** |

<a id="p26-t04"></a>
#### 26.4 Project 4: Bytecode Virtual Machine / Expression Compiler (or Mini-Shell) — 35 Hours 🟣 Advanced <!-- id: p26-t04 -->
- **Skills Required:** Lexer, recursive-descent parser, AST (`std::variant`), bytecode compiler, stack-based VM.
- **Features:** Variables, control flow, functions, closures or arithmetic/logic expressions, disassembler, REPL.
- **Expected Outcome:** Complete, tested language runtime or Unix-style shell demonstrating systems & compiler engineering.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p26-t04-s01` | Lexer, parser, AST & bytecode emitter/VM | Project | 25.0 |
| `p26-t04-s02` | Test suite, fuzzing & performance profiling | Testing | 10.0 |
| — | **Topic Total** |  | **35.0** |

**Phase 26 Total:** 120 Hours

### Learning Resources
- See curated references for Phase 26 in [`CPP-Resources.md`](../CPP-Resources.md).

### Completion Checklist
- [ ] Complete all topics, exercises, and projects in Phase 26 (`phase-26`).

---

[← Phase 25](./25-advanced-cpp-internals.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 27 →](./27-specialization-tracks.md)
