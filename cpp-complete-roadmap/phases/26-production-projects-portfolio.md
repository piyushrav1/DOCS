---
id: phase-26
phase: 26
title: "Production-Level Projects and Portfolio Development"
stage: "6. Expert Concepts"
difficulty: "Expert"
priority: "🟣 Advanced"
estimated_hours: "120"
prerequisites: "Phases 0–25"
depends_on: ["phase-00", "phase-01", "phase-02", "phase-03", "phase-04", "phase-05", "phase-06", "phase-07", "phase-08", "phase-09", "phase-10", "phase-11", "phase-12", "phase-13", "phase-14", "phase-15", "phase-16", "phase-17", "phase-18", "phase-19", "phase-20", "phase-21", "phase-22", "phase-23", "phase-24", "phase-25"]
learning_outcomes:
  - "Architect, build, test, fuzz, and benchmark four production-grade C++ systems projects end-to-end."
  - "Ship clean, CI-verified, sanitizer-clean repositories suitable for senior engineering portfolio review."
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
- [26.3 Project 3: Mini Key-Value Storage Engine (MVP Scope) — 35 Hours 🟣 Advanced](#p26-t03) (`p26-t03`)
- [26.4 Project 4: Bytecode Virtual Machine / Expression Language (MVP Scope) — 35 Hours 🟣 Advanced](#p26-t04) (`p26-t04`)

---


- **Difficulty Level:** Expert
- **Estimated Duration:** 120 Hours (~10 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2–4 hours/day
- **Prerequisites:** Phases 0–25

> **Portfolio Standard:** Every project in Phase 26 must use CMake, Git/GitHub, unit tests (GoogleTest/Catch2), ASan/UBSan/TSan clean CI, `clang-format`/`clang-tidy`, and a clear README with benchmarks.

### Learning Objectives
- Architect, build, test, fuzz, and benchmark four production-grade C++ systems projects end-to-end.
- Ship clean, CI-verified, sanitizer-clean repositories suitable for senior engineering portfolio review.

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
#### 26.3 Project 3: Mini Key-Value Storage Engine (MVP Scope) — 35 Hours 🟣 Advanced <!-- id: p26-t03 -->
- **Skills Required:** File I/O, binary serialization, in-memory index, append-only log, checksums.
- **MVP Scope (Required within 35h):**
  - *In-Memory Storage & Indexing:* `std::unordered_map` / sorted index supporting `put(key, val)`, `get(key)`, `del(key)`, and prefix/range scan.
  - *Persistence:* Append-only Write-Ahead / Log file with CRC32/hash checksums and startup replay recovery.
  - *Simple Querying & Testing:* CLI/API test harness verifying crash-restart recovery and read/write benchmarks.
- **Optional Stretch Extensions (Post-MVP, +15–25h):** Log compaction/SSTable merging, B+Tree page manager, multi-threaded reader-writer locking, or ACID transactions.
- **Expected Outcome:** Persistent, crash-safe embedded key-value MVP engine with benchmarked throughput and ASan/UBSan-clean tests.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p26-t03-s01` | In-memory index, binary record framing & append-only log MVP | Project | 25.0 |
| `p26-t03-s02` | Crash-recovery tests, fuzzing & throughput benchmarks | Testing | 10.0 |
| — | **Topic Total** |  | **35.0** |

<a id="p26-t04"></a>
#### 26.4 Project 4: Bytecode Virtual Machine / Expression Language (MVP Scope) — 35 Hours 🟣 Advanced <!-- id: p26-t04 -->
- **Skills Required:** Lexer, recursive-descent/Pratt parser, bytecode representation, stack-based VM.
- **MVP Scope (Required within 35h):**
  - *Instruction Set & Bytecode:* Compact opcode enum (`OP_CONST`, `OP_ADD`, `OP_JMP`, `OP_CALL`, `OP_RET`), constant pool, and disassembler.
  - *Lexer / Parser:* Tokenizing and compiling arithmetic, variables, `if`/`while`, and simple functions into bytecode.
  - *VM Execution & Error Handling:* Stack-based interpreter loop, runtime bounds/stack-underflow checks, clear line-numbered errors.
  - *Testing:* GoogleTest suite covering valid programs, syntax errors, and runtime errors.
- **Optional Stretch Extensions (Post-MVP, +15–25h):** Closures/upvalues, mark-and-sweep garbage collector, computed-goto dispatch optimization, or JIT compilation.
- **Expected Outcome:** Complete, fuzzed, well-tested bytecode VM and REPL demonstrating compiler & runtime fundamentals.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p26-t04-s01` | Instruction set, lexer/parser & stack-based VM MVP | Project | 25.0 |
| `p26-t04-s02` | Unit test suite, `libFuzzer` & profiler benchmarks | Testing | 10.0 |
| — | **Topic Total** |  | **35.0** |

**Phase 26 Total:** 120 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Complete all 4 Phase 26 projects meeting their MVP scopes with CMake builds, $\ge$ 80% test coverage on core logic, clean ASan/UBSan/TSan CI runs, and documented benchmarks.

### Recommended Resources & Methodology
- **Resources:** *Crafting Interpreters* (Robert Nystrom — bytecode VM design), *Database Internals* (Alex Petrov), *cppreference*, Google Benchmark docs.
- **Methodology:** 10% design & architecture specs, 65% iterative MVP implementation, 15% testing/fuzzing/benchmarking, 10% code review & documentation.

---

[← Phase 25](./25-advanced-cpp-internals.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 27 →](./27-specialization-tracks.md)
