---
id: phase-23
phase: 23
title: "Operating Systems and Low-Level Programming"
stage: "5. Professional Engineering"
difficulty: "Advanced"
priority: "🟣 Advanced"
estimated_hours: "34"
prerequisites: "Phase 14, Phase 17"
depends_on: ["phase-14", "phase-17"]
learning_outcomes:
  - "Interact directly with OS kernels via POSIX / Win32 system calls."
  - "Understand virtual memory, IPC mechanisms, signals, and low-level hardware/bit manipulation."
---

[← Phase 22](./22-libraries-package-managers.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 24 →](./24-design-patterns-se.md)

# Phase 23: Operating Systems and Low-Level Programming

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-23` |
| **Stage** | 5. Professional Engineering |
| **Difficulty** | Advanced |
| **Priority** | 🟣 Advanced |
| **Estimated Hours** | 34 |
| **Prerequisites** | Phase 14, Phase 17 |

## Table of Contents

- [23.1 System Calls, POSIX / Win32 & Processes — 10 Hours 🟣 Advanced](#p23-t01) (`p23-t01`)
- [23.2 Virtual Memory, `mmap` & IPC — 10 Hours 🟣 Advanced](#p23-t02) (`p23-t02`)
- [23.3 Low-Level Bit Ops, Intrinsics & Mini-Shell Project — 14 Hours 🟣 Advanced](#p23-t03) (`p23-t03`)

---


- **Difficulty Level:** Advanced
- **Estimated Duration:** 34 Hours (~2.8 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 14, Phase 17
- **Parallelizable With:** Phase 18, Phase 19, Phase 24

### Learning Objectives
- Interact directly with OS kernels via POSIX / Win32 system calls.
- Understand virtual memory, IPC mechanisms, signals, and low-level hardware/bit manipulation.

### Topics & Detailed Time Breakdown

<a id="p23-t01"></a>
#### 23.1 System Calls, POSIX / Win32 & Processes — 10 Hours 🟣 Advanced <!-- id: p23-t01 -->
- [ ] **Syscalls:** User-kernel mode switch, file descriptors / handles, `fork`/`exec`/`wait` (POSIX) or `CreateProcess` (Win32).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p23-t01-s01` | POSIX/Win32 file descriptors & process spawning | Coding | 10.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p23-t02"></a>
#### 23.2 Virtual Memory, `mmap` & IPC — 10 Hours 🟣 Advanced <!-- id: p23-t02 -->
- [ ] **Virtual Memory:** Page tables, page faults, `mmap` / `VirtualAlloc`.
- [ ] **IPC:** Pipes, Unix domain sockets, shared memory (`shm_open`), signals (`SIGINT`, `SIGSEGV`).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p23-t02-s01` | Virtual memory, `mmap` & shared memory | Theory/Code | 6.0 |
| `p23-t02-s02` | Pipes, signals & IPC patterns | Coding | 4.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p23-t03"></a>
#### 23.3 Low-Level Bit Ops, Intrinsics & Mini-Shell Project — 14 Hours 🟣 Advanced <!-- id: p23-t03 -->
- [ ] **Low-Level:** Bitfields, `<bit>` (C++20 `std::popcount`, `std::rotl`), inline assembly awareness vs compiler intrinsics.
- [ ] **Project:** *Mini-Shell* (Command parsing, pipelines `|`, I/O redirection `>`, `<`, process spawning, signal handling).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p23-t03-s01` | `<bit>` utilities & compiler intrinsics | Coding | 4.0 |
| `p23-t03-s02` | Mini-Shell implementation (POSIX or Win32) | Project | 10.0 |
| — | **Topic Total** |  | **14.0** |

**Phase 23 Total:** 34 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Pass functional tests on the Mini-Shell (`23.3`) supporting pipelines, I/O redirection, and `SIGINT` handling without zombie processes or file-descriptor leaks.

### Recommended Resources & Methodology
- **Resources:** *Operating Systems: Three Easy Pieces (OSTEP)*, *The Linux Programming Interface* (or Win32 API docs), *cppreference* `<bit>`.
- **Methodology:** 20% OS theory, 35% syscall/IPC drills, 30% Mini-Shell project, 15% spaced revision.

---

[← Phase 22](./22-libraries-package-managers.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 24 →](./24-design-patterns-se.md)
