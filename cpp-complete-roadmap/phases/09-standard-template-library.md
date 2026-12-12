---
id: phase-09
phase: 9
title: "Standard Template Library (STL)"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "55"
prerequisites: "Phase 8"
depends_on: ["phase-08"]
learning_outcomes:
  - "Select the optimal STL container for any access, insertion, and memory pattern."
  - "Understand iterator categories and container-specific iterator invalidation rules."
  - "Compose STL algorithms, comparators, and C++20 `std::ranges` pipelines instead of hand-writing raw loops."
---

[← Phase 8](./08-intermediate-cpp-features.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 10 →](./10-data-structures-algorithms.md)

# Phase 9: Standard Template Library (STL)

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-09` |
| **Stage** | 3. Intermediate C++ |
| **Difficulty** | Intermediate |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 55 |
| **Prerequisites** | Phase 8 |

## Table of Contents

- [9.1 Sequence Containers — 10 Hours 🟢 Essential](#p09-t01) (`p09-t01`)
- [9.2 Container Adapters & `std::bitset` — 5 Hours 🟢 Essential](#p09-t02) (`p09-t02`)
- [9.3 Associative & Unordered Containers — 10 Hours 🟢 Essential](#p09-t03) (`p09-t03`)
- [9.4 Iterators & Invalidation Rules — 8 Hours 🟢 Essential](#p09-t04) (`p09-t04`)
- [9.5 STL Algorithms & Numeric Utilities — 10 Hours 🟢 Essential](#p09-t05) (`p09-t05`)
- [9.6 `std::span`, `std::ranges` & Core Utilities — 7 Hours 🔵 Recommended](#p09-t06) (`p09-t06`)
- [9.7 Phase 9 Project — 5 Hours 🟢 Essential](#p09-t07) (`p09-t07`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 55 Hours (~4.6 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 8
- **Parallelizable With:** Phase 20, Phase 21 (CMake basics)

### Learning Objectives
- Select the optimal STL container for any access, insertion, and memory pattern.
- Understand iterator categories and container-specific iterator invalidation rules.
- Compose STL algorithms, comparators, and C++20 `std::ranges` pipelines instead of hand-writing raw loops.

### Topics & Detailed Time Breakdown

<a id="p09-t01"></a>
#### 9.1 Sequence Containers — 10 Hours 🟢 Essential <!-- id: p09-t01 -->
- [ ] **`std::vector`:** Contiguous growth, reallocation, `reserve` vs `resize`, `shrink_to_fit`.
- [ ] **`std::array`:** Stack-allocated fixed arrays.
- [ ] **`std::deque`:** Double-ended chunked array, $O(1)$ front/back push.
- [ ] **`std::list` & `std::forward_list`:** Doubly/singly linked lists, splice, cache-locality trade-offs.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p09-t01-s01` | `std::vector` internals & reallocation | Coding | 3.5 |
| `p09-t01-s02` | `std::array` & `std::deque` | Coding | 3.0 |
| `p09-t01-s03` | `std::list` & `std::forward_list` vs `vector` performance | Theory/Code | 3.5 |
| — | **Topic Total** |  | **10.0** |

<a id="p09-t02"></a>
#### 9.2 Container Adapters & `std::bitset` — 5 Hours 🟢 Essential <!-- id: p09-t02 -->
- [ ] **Adapters:** `std::stack`, `std::queue`, `std::priority_queue` (custom comparators).
- [ ] **`std::bitset`:** Compile-time fixed-size bitsets and bit operations.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p09-t02-s01` | `stack`, `queue`, `priority_queue` & underlying containers | Coding | 3.5 |
| `p09-t02-s02` | `std::bitset` & bitflag patterns | Coding | 1.5 |
| — | **Topic Total** |  | **5.0** |

<a id="p09-t03"></a>
#### 9.3 Associative & Unordered Containers — 10 Hours 🟢 Essential <!-- id: p09-t03 -->
- [ ] **Ordered (Red-Black Tree):** `std::set`, `std::multiset`, `std::map`, `std::multimap` ($O(\log n)$).
- [ ] **Unordered (Hash Table):** `std::unordered_set`, `std::unordered_multiset`, `std::unordered_map`, `std::unordered_multimap` ($O(1)$ avg).
- [ ] **Custom Keys:** Writing `operator<` / `std::hash` specialization, `try_emplace` (C++17), `contains` (C++20).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p09-t03-s01` | `set`, `multiset`, `map`, `multimap` | Coding | 4.0 |
| `p09-t03-s02` | `unordered_set`, `unordered_map` & hash collisions | Coding | 3.5 |
| `p09-t03-s03` | Custom key comparators & hashers | Exercises | 2.5 |
| — | **Topic Total** |  | **10.0** |

<a id="p09-t04"></a>
#### 9.4 Iterators & Invalidation Rules — 8 Hours 🟢 Essential <!-- id: p09-t04 -->
- [ ] **Iterator Categories:** Input, Output, Forward, Bidirectional, Random Access, Contiguous (C++20).
- [ ] **Invalidation vs Reference Stability:** Distinguishing iterator invalidation from pointer/reference stability across `vector`, `deque`, `map`, and `unordered_map`.
- [ ] **Iterator Adapters:** `std::back_inserter`, `reverse_iterator`, `std::move_iterator`.

##### Concept Spotlight: `std::unordered_map` Invalidation & Reference Stability

**What it is:** In node-based associative/unordered containers (`std::unordered_map`, `std::map`), erasing an element invalidates only iterators/references to the erased element. On **rehash** (`insert`/`emplace` exceeding `max_load_factor`), `std::unordered_map` invalidates **all iterators**, **but pointers and references to existing elements remain valid**.  
**Why it matters:** Storing a `const Value&` or `Value*` to an element inside `std::unordered_map` remains valid across insertions (unlike `std::vector`, where reallocation invalidates *everything*), whereas storing an `iterator` breaks on rehash! Conversely, `std::deque` `push_front`/`push_back` invalidates *iterators* while preserving *references*.  
**Prerequisites:** Phase 9.1 (`vector`, `deque`), Phase 9.3 (`unordered_map`).  
**Example:**
```cpp
#include <unordered_map>
#include <cassert>

int main() {
    std::unordered_map<int, int> m{{1, 100}};
    int& ref = m[1];
    auto it = m.find(1);
    assert(it != m.end() && it->second == 100); // `it` is valid before rehash
    m.rehash(1024); // Invalidates `it` (do not dereference `it` after this!),
                    // but `ref` remains valid per the C++ standard.
    assert(ref == 100);
}
```
**Common mistakes:** Holding `std::vector` iterators/references across `push_back`, or holding `std::unordered_map` iterators across `insert` without calling `reserve()`.  
**Practice:** Write a small test demonstrating `vector` reference invalidation vs `unordered_map` reference stability across rehash under ASan.  
**Further reading:** [cppreference: `std::unordered_map`](https://en.cppreference.com/cpp/container/unordered_map), [Iterator Invalidation Rules](https://en.cppreference.com/cpp/container#Iterator_invalidation).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p09-t04-s01` | Iterator hierarchy & categories | Theory/Code | 2.5 |
| `p09-t04-s02` | Container iterator invalidation vs pointer/reference stability | Theory/Code | 3.5 |
| `p09-t04-s03` | Iterator adapters (`back_inserter`, reverse, stream) | Coding | 2.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p09-t05"></a>
#### 9.5 STL Algorithms & Numeric Utilities — 10 Hours 🟢 Essential <!-- id: p09-t05 -->
- [ ] **Non-Modifying & Modifying:** `find`, `find_if`, `count_if`, `all_of`/`any_of`, `transform`, `copy_if`, `std::erase_if` (C++20).
- [ ] **Sorting, Binary Search & Partitioning:** `sort`, `stable_sort`, `partial_sort`, `nth_element`, `lower_bound`, `upper_bound`, `partition`.
- [ ] **Heap, Set & Numeric:** `make_heap`, `set_intersection`, `accumulate`, `reduce` (C++17), `iota`, `min_element`/`max_element`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p09-t05-s01` | Searching, counting, transforming & erase-remove idiom | Coding | 3.5 |
| `p09-t05-s02` | Sorting, partitioning & binary search algorithms | Coding | 3.5 |
| `p09-t05-s03` | Heap, set & `<numeric>` algorithms + complexity | Coding | 3.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p09-t06"></a>
#### 9.6 `std::span`, `std::ranges` & Core Utilities — 7 Hours 🔵 Recommended <!-- id: p09-t06 -->
- [ ] **`std::span` (C++20):** Non-owning view over contiguous memory (`vector`, `array`, C-array).
- [ ] **`std::ranges` & Views (C++20):** Lazy range pipelines (`views::filter`, `views::transform`, `views::take`), projections.
- [ ] **Core Utilities:** `std::pair`, `std::tuple`, `std::exchange`, `<chrono>` (`steady_clock`, `duration`, C++20 calendar/timezones), `std::byte`, and why C++11 disallowed Copy-on-Write (CoW) for `std::string`.
- [ ] **Regular Expressions (`<regex>`, C++11):** `std::regex`, `std::smatch`, `std::regex_search` / `regex_match` — pattern matching use cases and why `std::regex` has slow compile/runtime performance (prefer string algorithms or CTRE in hot paths).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p09-t06-s01` | `std::span` for container-agnostic interfaces | Coding | 2.0 |
| `p09-t06-s02` | `std::ranges` algorithms & lazy `views` pipelines | Coding | 3.0 |
| `p09-t06-s03` | `<chrono>`, `<tuple>`, and `<regex>` (with performance caveats) | Coding | 2.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p09-t07"></a>
#### 9.7 Phase 9 Project — 5 Hours 🟢 Essential <!-- id: p09-t07 -->
- [ ] **Project:** *File-Based Inventory or Expense Tracker* (Uses `unordered_map`, `vector`, `sort`, `ranges` filtering, and `priority_queue` for top-N queries).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p09-t07-s01` | Inventory / Expense Tracker implementation | Project | 5.0 |
| — | **Topic Total** |  | **5.0** |

**Phase 9 Total:** 55 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Given 10 problem scenarios, select the right STL container and algorithm with exact time/space complexity and zero iterator invalidation bugs.

### Recommended Resources & Methodology
- **Resources:** *cppreference* Containers/Algorithms/Ranges, *A Tour of C++ (3rd Ed.)* (Ch. 10–13), CppCon *105 STL Algorithms in Less Than an Hour* (Jonathan Boccara).
- **Methodology:** 20% reading, 45% STL & ranges coding drills, 20% mini-project, 15% spaced revision.

---

[← Phase 8](./08-intermediate-cpp-features.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 10 →](./10-data-structures-algorithms.md)
