---
id: spec-06
track: 6
title: "Quantitative Finance and Low-Latency Trading"
stage: "7. Specialization"
difficulty: "Specialization"
priority: "⚪ Optional"
estimated_hours: 110
prerequisites: "Phases 0–19, 23 (OS/syscalls & `<bit>`/intrinsics), 25."
---

[← Track 5](./high-performance-computing.md) | [🏠 Roadmap Index](../README.md) | [Phase 27 Overview](../phases/27-specialization-tracks.md) | [📚 Resources](../CPP-Resources.md) | [Track 7 →](./robotics.md)

# Track 6: Quantitative Finance and Low-Latency Trading <!-- id: spec-06 -->

| Attribute | Value |
|---|---|
| **Track ID** | `spec-06` |
| **Stage** | 7. Specialization |
| **Difficulty** | Specialization |
| **Priority** | ⚪ Optional |
| **Estimated Hours** | 110 Hours |
| **Prerequisites** | Phases 0–19, 23 (OS/syscalls & `<bit>`/intrinsics), 25. |

## Curriculum & Capstone

- **Prerequisites:** Phases 0–19, 23 (OS/syscalls & `<bit>`/intrinsics), 25.
- **Topics:** Ultra-low-latency C++ (zero allocation hot paths, cache warming, `RDTSC` timestamping, branchless code) (25h), Lock-free SPSC/MPMC ring buffers & Disruptor pattern (20h), Networking internals (kernel bypass, DPDK/Solarflare concepts, multicast market data) (25h), Financial domain (Limit Order Book, FIX/ITCH/OUCH protocols, matching engines) (20h).
- **Capstone (20h):** *Sub-Microsecond Limit Order Book & Matching Engine* with latency histogram benchmarking (p50/p99/p99.9).
- **Resources:** Carl Cook's CppCon talk (*When a Microsecond Is an Eternity*), Fedor Pikus's concurrency talks, *Designing Data-Intensive Applications*.

## Completion Checklist
- [ ] Complete all core topics for Track 6 (`spec-06`)
- [ ] Build and document the Track 6 Capstone Project

---

[← Track 5](./high-performance-computing.md) | [🏠 Roadmap Index](../README.md) | [Phase 27 Overview](../phases/27-specialization-tracks.md) | [📚 Resources](../CPP-Resources.md) | [Track 7 →](./robotics.md)
