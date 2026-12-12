---
id: phase-10
phase: 10
title: "Data Structures and Algorithms"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "100"
prerequisites: "Phase 9"
depends_on: ["phase-09"]
learning_outcomes:
  - "Implement foundational linear, hash-based, tree, heap, trie, and graph data structures from scratch in modern C++."
  - "Prove time and space complexity bounds and select optimal algorithmic paradigms (DP, greedy, backtracking, two pointers, sliding window, range queries)."
---

[← Phase 9](./09-standard-template-library.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 11 →](./11-modern-cpp.md)

# Phase 10: Data Structures and Algorithms

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-10` |
| **Stage** | 3. Intermediate C++ |
| **Difficulty** | Intermediate |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 100 |
| **Prerequisites** | Phase 9 |

## Table of Contents

- [10.1 Linear Structures From Scratch — 12 Hours 🟢 Essential](#p10-t01) (`p10-t01`)
- [10.2 Hashing & Hash Tables — 8 Hours 🟢 Essential](#p10-t02) (`p10-t02`)
- [10.3 Trees, Heaps & Tries — 16 Hours 🟢 Essential](#p10-t03) (`p10-t03`)
- [10.4 Graph Algorithms — 16 Hours 🟢 Essential](#p10-t04) (`p10-t04`)
- [10.5 Advanced Competitive/Systems Data Structures — 10 Hours 🔵 Recommended](#p10-t05) (`p10-t05`)
- [10.6 Algorithmic Paradigms & Problem-Solving Techniques — 26 Hours 🟢 Essential](#p10-t06) (`p10-t06`)
- [10.7 Spaced Revision, Retrieval Practice & DSA Assessment — 12 Hours 🟢 Essential](#p10-t07) (`p10-t07`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 100 Hours (~5.5 weeks at 3 hrs/day)
- **Recommended Study Hours/Day:** 2–3 hours/day
- **Prerequisites:** Phase 9
- **Parallelizable With:** Phase 11, Phase 20, Phase 21

> **Note:** DSA is *not* a replacement for learning the C++ language. This phase builds algorithmic problem-solving and from-scratch implementation skills using C++.

### Learning Objectives
- Implement foundational linear, hash-based, tree, heap, trie, and graph data structures from scratch in modern C++.
- Prove time and space complexity bounds and select optimal algorithmic paradigms (DP, greedy, backtracking, two pointers, sliding window, range queries).

### Topics & Detailed Time Breakdown

<a id="p10-t01"></a>
#### 10.1 Linear Structures From Scratch — 12 Hours 🟢 Essential <!-- id: p10-t01 -->
- [ ] **Dynamic Array:** Implementing a simplified `Vector<T>` with amortized $O(1)$ growth.
- [ ] **Linked Lists:** Singly and doubly linked lists (using `unique_ptr` or raw nodes), cycle detection.
- [ ] **Stacks & Queues:** Array-backed circular queue, min-stack, monotonic stack/queue.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p10-t01-s01` | Custom dynamic array & amortized analysis | Coding | 4.0 |
| `p10-t01-s02` | Singly & doubly linked lists | Coding | 4.0 |
| `p10-t01-s03` | Stacks, circular queues & monotonic stack/queue | Coding | 4.0 |
| — | **Topic Total** |  | **12.0** |

<a id="p10-t02"></a>
#### 10.2 Hashing & Hash Tables — 8 Hours 🟢 Essential <!-- id: p10-t02 -->
- [ ] **Hash Functions:** Uniformity, load factor, rehashing.
- [ ] **Collision Resolution:** Separate chaining vs open addressing (linear/quadratic probing).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p10-t02-s01` | Hash functions & collision theory | Theory | 2.5 |
| `p10-t02-s02` | Implementing a hash table with chaining/probing | Coding | 5.5 |
| — | **Topic Total** |  | **8.0** |

<a id="p10-t03"></a>
#### 10.3 Trees, Heaps & Tries — 16 Hours 🟢 Essential <!-- id: p10-t03 -->
- [ ] **Binary Trees & Traversals:** Preorder, inorder, postorder (recursive & iterative), level-order.
- [ ] **Binary Search Trees (BST):** Insert, delete, search, LCA.
- [ ] **Balanced Trees:** AVL rotations, Red-Black tree invariants (conceptual + `std::map` backing).
- [ ] **Heaps & Tries:** Binary heap (`heapify`, heapsort), prefix tree (Trie) for autocomplete.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p10-t03-s01` | Binary trees & DFS/BFS traversals | Coding | 4.0 |
| `p10-t03-s02` | Binary Search Trees (BST) | Coding | 4.0 |
| `p10-t03-s03` | Balanced trees (AVL / Red-Black concepts) | Theory/Code | 4.0 |
| `p10-t03-s04` | Binary heaps & Tries | Coding | 4.0 |
| — | **Topic Total** |  | **16.0** |

<a id="p10-t04"></a>
#### 10.4 Graph Algorithms — 16 Hours 🟢 Essential <!-- id: p10-t04 -->
- [ ] **Representations:** Adjacency list, adjacency matrix, edge list; directed, undirected, weighted.
- [ ] **Traversals & Connectivity:** BFS, DFS, connected components, cycle detection, topological sort (Kahn's & DFS).
- [ ] **Shortest Paths & MST:** Dijkstra, Bellman-Ford, Floyd-Warshall, Kruskal's & Prim's MST.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p10-t04-s01` | Graph representations, BFS & DFS | Coding | 4.0 |
| `p10-t04-s02` | Topological sort & cycle detection | Coding | 3.0 |
| `p10-t04-s03` | Shortest paths (Dijkstra, Bellman-Ford, Floyd-Warshall) | Coding | 5.0 |
| `p10-t04-s04` | Minimum Spanning Trees (Kruskal, Prim) | Coding | 4.0 |
| — | **Topic Total** |  | **16.0** |

<a id="p10-t05"></a>
#### 10.5 Advanced Competitive/Systems Data Structures — 10 Hours 🔵 Recommended <!-- id: p10-t05 -->
- [ ] **Disjoint Set Union (DSU):** Path compression & union by rank/size.
- [ ] **Range Query Structures:** Segment tree (point/range update), Fenwick tree (BIT), Sparse table ($O(1)$ RMQ).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p10-t05-s01` | Disjoint Set Union (Union-Find) | Coding | 2.5 |
| `p10-t05-s02` | Segment trees & lazy propagation | Coding | 4.0 |
| `p10-t05-s03` | Fenwick trees (BIT) & Sparse tables | Coding | 3.5 |
| — | **Topic Total** |  | **10.0** |

<a id="p10-t06"></a>
#### 10.6 Algorithmic Paradigms & Problem-Solving Techniques — 26 Hours 🟢 Essential <!-- id: p10-t06 -->
- [ ] **Core Paradigms:** Recursion & backtracking, greedy algorithms, divide and conquer.
- [ ] **Dynamic Programming:** Memoization (top-down), tabulation (bottom-up), 1D/2D/knapsack/LCS patterns.
- [ ] **Array & String Techniques:** Sliding window, two pointers, prefix sums, bit manipulation, KMP/Rabin-Karp string matching.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p10-t06-s01` | Two pointers, sliding window & prefix sums | Exercises | 6.0 |
| `p10-t06-s02` | Backtracking, greedy & divide and conquer | Exercises | 6.5 |
| `p10-t06-s03` | Dynamic programming (memoization & tabulation) | Exercises | 8.5 |
| `p10-t06-s04` | Bit manipulation & string matching (KMP/Rabin-Karp) | Exercises | 5.0 |
| — | **Topic Total** |  | **26.0** |

<a id="p10-t07"></a>
#### 10.7 Spaced Revision, Retrieval Practice & DSA Assessment — 12 Hours 🟢 Essential <!-- id: p10-t07 -->
- [ ] **Cumulative Recall:** Re-implementing core structures (HashMap, BST, Dijkstra, 1D/2D DP) from memory without reference.
- [ ] **Timed Problem Sets & Complexity Audit:** Solving mixed unseen problems and proving time/space bounds.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p10-t07-s01` | Closed-book structure & algorithm re-implementation | Revision | 6.0 |
| `p10-t07-s02` | Timed mixed-problem assessment & complexity review | Assessment | 6.0 |
| — | **Topic Total** |  | **12.0** |

**Phase 10 Total:** 100 Hours

### Practical Exercises & Project
- **Project:** *DSA Library & Benchmark Suite* (included across 10.1–10.5) — Implement custom Vector, LinkedList, HashMap, BST, Trie, and Graph algorithms with test cases.

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Solve 30–50 curated medium-level algorithmic problems (arrays, trees, graphs, DP) in C++ with clean time/space complexity analysis, and pass closed-book implementations of BFS/DFS, Dijkstra, and Binary Search without syntax errors.

### Recommended Resources & Methodology
- **Resources:** *CP-Algorithms* (`cp-algorithms.com`), *Competitive Programmer's Handbook*, *cppreference* `<algorithm>`.
- **Methodology:** 15% theory, 55% problem-solving & from-scratch implementation, 15% debugging/profiling, 15% spaced retrieval practice.

---

[← Phase 9](./09-standard-template-library.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 11 →](./11-modern-cpp.md)
