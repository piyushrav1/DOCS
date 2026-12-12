---
id: phase-17
phase: 17
title: "Multithreading and Concurrency"
stage: "4. Advanced C++"
difficulty: "Advanced"
priority: "🟣 Advanced"
estimated_hours: "58"
prerequisites: "Phase 14, Phase 15"
depends_on: ["phase-14", "phase-15"]
learning_outcomes:
  - "Write data-race-free concurrent C++ programs using `std::jthread`, mutexes, and condition variables."
  - "Understand the C++ memory model, `std::atomic`, and memory orderings (`relaxed`, `acquire`/`release`, `seq_cst`)."
  - "Implement a thread pool and evaluate lock-free data structures and parallel algorithms."
---

[← Phase 16](./16-file-handling-serialization.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 18 →](./18-networking-sockets.md)

# Phase 17: Multithreading and Concurrency

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-17` |
| **Stage** | 4. Advanced C++ |
| **Difficulty** | Advanced |
| **Priority** | 🟣 Advanced |
| **Estimated Hours** | 58 |
| **Prerequisites** | Phase 14, Phase 15 |

## Table of Contents

- [17.1 Processes, Threads & Lifecycle — 8 Hours 🟢 Essential](#p17-t01) (`p17-t01`)
- [17.2 Mutexes, Locks & Deadlock Prevention — 11 Hours 🟢 Essential](#p17-t02) (`p17-t02`)
- [17.3 Synchronization Primitives — 8 Hours 🔵 Recommended](#p17-t03) (`p17-t03`)
- [17.4 Futures, Promises & Thread Pools — 8 Hours 🔵 Recommended](#p17-t04) (`p17-t04`)
- [17.5 Atomics, `volatile` Misconceptions & C++ Memory Model — 11 Hours 🟣 Advanced](#p17-t05) (`p17-t05`)
- [17.6 Lock-Free Structures, Parallel Algorithms & Coroutines — 12 Hours 🟣 Advanced](#p17-t06) (`p17-t06`)

---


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

<a id="p17-t01"></a>
#### 17.1 Processes, Threads & Lifecycle — 8 Hours 🟢 Essential <!-- id: p17-t01 -->
- [ ] **Fundamentals:** Processes vs threads, context switching, hardware concurrency (`std::thread::hardware_concurrency()`).
- [ ] **Thread Management:** `std::thread` (`join`, `detach`), `std::jthread` & `std::stop_token` (C++20 cooperative cancellation).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p17-t01-s01` | Processes vs threads & `std::thread` lifecycle | Coding | 4.0 |
| `p17-t01-s02` | `std::jthread`, `std::stop_token` & passing arguments safely | Coding | 4.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p17-t02"></a>
#### 17.2 Mutexes, Locks & Deadlock Prevention — 11 Hours 🟢 Essential <!-- id: p17-t02 -->
- [ ] **Race Conditions & Mutual Exclusion:** `std::mutex`, `std::recursive_mutex`, `std::shared_mutex` (readers-writer lock, C++17).
- [ ] **RAII Lock Wrappers:** `std::lock_guard`, `std::unique_lock`, `std::scoped_lock` (C++17 deadlock-free multi-lock).
- [ ] **One-Time & Thread-Local Init:** `std::call_once` / `std::once_flag` (`<mutex>`) and `thread_local` storage duration in concurrent workloads.
- [ ] **Hazards:** Deadlocks, livelocks, starvation, lock ordering.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p17-t02-s01` | Data races, `std::mutex` & `lock_guard` | Coding | 3.5 |
| `p17-t02-s02` | `unique_lock`, `scoped_lock`, `shared_mutex` & `call_once`/`thread_local` | Coding | 4.5 |
| `p17-t02-s03` | Deadlock, starvation & ThreadSanitizer (TSan) verification | Practice | 3.0 |
| — | **Topic Total** |  | **11.0** |

<a id="p17-t03"></a>
#### 17.3 Synchronization Primitives — 8 Hours 🔵 Recommended <!-- id: p17-t03 -->
- [ ] **Condition Variables:** `std::condition_variable`, spurious wakeups, producer-consumer queues.
- [ ] **C++20 Primitives:** `std::counting_semaphore`, `std::latch`, `std::barrier`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p17-t03-s01` | Condition variables & bounded producer-consumer queue | Coding | 5.0 |
| `p17-t03-s02` | Semaphores, latches & barriers (C++20) | Coding | 3.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p17-t04"></a>
#### 17.4 Futures, Promises & Thread Pools — 8 Hours 🔵 Recommended <!-- id: p17-t04 -->
- [ ] **Async Tasks:** `std::future`, `std::promise`, `std::packaged_task`, `std::async` (launch policies).
- [ ] **Thread Pool:** Implementing a fixed-size work-queue thread pool returning `std::future`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p17-t04-s01` | `std::future`, `std::promise` & `std::async` | Coding | 3.5 |
| `p17-t04-s02` | Building a reusable C++ Thread Pool | Project | 4.5 |
| — | **Topic Total** |  | **8.0** |

<a id="p17-t05"></a>
#### 17.5 Atomics, `volatile` Misconceptions & C++ Memory Model — 11 Hours 🟣 Advanced <!-- id: p17-t05 -->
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

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p17-t05-s01` | `std::atomic` & CAS loops | Coding | 4.5 |
| `p17-t05-s02` | C++ memory model & acquire-release semantics | Theory/Code | 5.5 |
| `p17-t05-s03` | `volatile` (MMIO/signals) vs `std::atomic` verification | Theory/Code | 1.0 |
| — | **Topic Total** |  | **11.0** |

<a id="p17-t06"></a>
#### 17.6 Lock-Free Structures, Parallel Algorithms & Coroutines — 12 Hours 🟣 Advanced <!-- id: p17-t06 -->
- [ ] **Lock-Free Programming:** SPSC ring buffer, ABA problem, hazard pointers overview.
- [ ] **Parallel STL (C++17):** `std::execution::par`, `par_unseq` with `std::sort`/`std::transform_reduce`.
- [ ] **Coroutines (C++20):** Cooperative multitasking vs OS threads, async task types.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p17-t06-s01` | Lock-free SPSC queue & ABA problem | Coding | 5.0 |
| `p17-t06-s02` | Parallel STL algorithms (`<execution>`) | Coding | 3.0 |
| `p17-t06-s03` | C++20 coroutines for async concurrency | Theory/Code | 4.0 |
| — | **Topic Total** |  | **12.0** |

**Phase 17 Total:** 58 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Pass ThreadSanitizer (`-fsanitize=thread`) with zero data races on both the reusable Thread Pool (17.4) and the lock-free SPSC ring buffer (17.6), and explain why `volatile` cannot replace `std::atomic`.

### Recommended Resources & Methodology
- **Resources:** *C++ Concurrency in Action (2nd Ed.)* (Anthony Williams), *cppreference* `<thread>`, `<atomic>`, `<mutex>`.
- **Methodology:** 20% theory/memory-model diagrams, 40% concurrent coding & TSan drills, 25% thread-pool/SPSC builds, 15% spaced revision.

---

[← Phase 16](./16-file-handling-serialization.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 18 →](./18-networking-sockets.md)
