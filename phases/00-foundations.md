---
id: phase-00
phase: 0
title: "Computer Science and Programming Foundations"
stage: "1. Foundation"
difficulty: "Beginner"
priority: "🟢 Essential"
estimated_hours: "24"
prerequisites: "None (absolute beginner friendly)"
learning_outcomes:
  - "Understand how physical hardware (CPU, RAM, storage) executes instructions."
  - "Convert fluently between binary, decimal, and hexadecimal representations."
  - "Distinguish compiled languages (like C++) from interpreted languages."
  - "Analyze basic algorithm efficiency using Big O notation."
---

← Start | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 1 →](./01-cpp-introduction.md)

# Phase 0: Computer Science and Programming Foundations

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-00` |
| **Stage** | 1. Foundation |
| **Difficulty** | Beginner |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 24 |
| **Prerequisites** | None (absolute beginner friendly) |

## Table of Contents

- [0.1 How Computers Work & Hardware Architecture — 6 Hours 🟢 Essential](#p00-t01) (`p00-t01`)
- [0.2 Number Systems & Data Representation — 6 Hours 🟢 Essential](#p00-t02) (`p00-t02`)
- [0.3 Operating Systems & Execution Model — 6 Hours 🟢 Essential](#p00-t03) (`p00-t03`)
- [0.4 Computational Thinking, Algorithms & Complexity — 6 Hours 🟢 Essential](#p00-t04) (`p00-t04`)

---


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

<a id="p00-t01"></a>
#### 0.1 How Computers Work & Hardware Architecture — 6 Hours 🟢 Essential <!-- id: p00-t01 -->
- [ ] **CPU Architecture:** Fetch-decode-execute cycle, registers, ALU, control unit, clock speed.
- [ ] **Memory Hierarchy:** CPU caches (L1/L2/L3), RAM (volatile), SSD/HDD (non-volatile), memory addresses.
- [ ] **Buses & I/O:** How data moves between CPU, RAM, and peripherals.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p00-t01-s01` | CPU fetch-decode-execute cycle & registers | Theory | 2.0 |
| `p00-t01-s02` | RAM, caches, and storage hierarchy | Theory | 2.0 |
| `p00-t01-s03` | Memory addressing & buses | Theory | 1.0 |
| `p00-t01-s04` | Hardware architecture diagramming & quiz | Revision | 1.0 |
| — | **Topic Total** |  | **6.0** |

<a id="p00-t02"></a>
#### 0.2 Number Systems & Data Representation — 6 Hours 🟢 Essential <!-- id: p00-t02 -->
- [ ] **Bits and Bytes:** Binary digits, nibbles, bytes, word sizes (32-bit vs 64-bit).
- [ ] **Number Bases:** Binary (base 2), decimal (base 10), hexadecimal (base 16), conversions.
- [ ] **Signed Integers & Text:** Two's complement representation, ASCII and UTF-8 basics.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p00-t02-s01` | Bits, bytes, and word sizes | Theory | 1.0 |
| `p00-t02-s02` | Binary, decimal, and hexadecimal conversions | Practice | 2.5 |
| `p00-t02-s03` | Two's complement & character encoding (ASCII/UTF-8) | Theory | 1.5 |
| `p00-t02-s04` | Base-conversion drills & self-test | Exercises | 1.0 |
| — | **Topic Total** |  | **6.0** |

<a id="p00-t03"></a>
#### 0.3 Operating Systems & Execution Model — 6 Hours 🟢 Essential <!-- id: p00-t03 -->
- [ ] **OS Fundamentals:** Kernel vs user space, processes, virtual memory basics, file systems.
- [ ] **Programming Paradigms:** Procedural, object-oriented, functional, and generic programming overview.
- [ ] **Compilers vs Interpreters:** Source code, preprocessing, compilation, object files, linking, executables.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p00-t03-s01` | Operating system role, processes & file systems | Theory | 2.0 |
| `p00-t03-s02` | Programming paradigms overview | Theory | 1.5 |
| `p00-t03-s03` | Compilers vs interpreters; source to executable | Theory | 1.5 |
| `p00-t03-s04` | Terminal navigation & CLI basics | Practice | 1.0 |
| — | **Topic Total** |  | **6.0** |

<a id="p00-t04"></a>
#### 0.4 Computational Thinking, Algorithms & Complexity — 6 Hours 🟢 Essential <!-- id: p00-t04 -->
- [ ] **Algorithmic Thinking:** Decomposition, pseudocode, flowcharts, step-by-step tracing.
- [ ] **Complexity Analysis:** Time complexity vs space complexity, best/average/worst case.
- [ ] **Big O Notation:** $O(1)$, $O(\log n)$, $O(n)$, $O(n \log n)$, $O(n^2)$, $O(2^n)$.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p00-t04-s01` | Problem decomposition, pseudocode & flowcharts | Practice | 2.0 |
| `p00-t04-s02` | Time vs space complexity intuition | Theory | 1.5 |
| `p00-t04-s03` | Big O notation & growth rate comparisons | Theory | 1.5 |
| `p00-t04-s04` | Tracing algorithms on paper | Exercises | 1.0 |
| — | **Topic Total** |  | **6.0** |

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

← Start | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 1 →](./01-cpp-introduction.md)
