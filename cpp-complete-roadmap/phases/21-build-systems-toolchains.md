---
id: phase-21
phase: 21
title: "Build Systems, Compilers and Toolchains"
stage: "5. Professional Engineering"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "33"
prerequisites: "Phase 8"
depends_on: ["phase-08"]
learning_outcomes:
  - "Understand translation units, ODR, linkage, and static vs dynamic libraries."
  - "Write clean, modern target-based `CMakeLists.txt` files and use Ninja/Make/Meson."
---

[← Phase 20](./20-debugging-testing-quality.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 22 →](./22-libraries-package-managers.md)

# Phase 21: Build Systems, Compilers and Toolchains

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-21` |
| **Stage** | 5. Professional Engineering |
| **Difficulty** | Intermediate |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 33 |
| **Prerequisites** | Phase 8 |

## Table of Contents

- [21.1 Compilation Pipeline, Translation Units & ODR — 7 Hours 🟢 Essential](#p21-t01) (`p21-t01`)
- [21.2 Static vs Dynamic Linking & Libraries — 6 Hours 🟢 Essential](#p21-t02) (`p21-t02`)
- [21.3 CMake, Make, Ninja & Meson — 11 Hours 🟢 Essential](#p21-t03) (`p21-t03`)
- [21.4 Compilers, Flags, Modules & Cross-Compilation — 7 Hours 🔵 Recommended](#p21-t04) (`p21-t04`)
- [21.5 Phase 21 Mini-Project — 2 Hours 🟢 Essential](#p21-t05) (`p21-t05`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 33 Hours (~2.8 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 8
- **Parallelizable With:** Phases 9–11

### Learning Objectives
- Understand translation units, ODR, linkage, and static vs dynamic libraries.
- Write clean, modern target-based `CMakeLists.txt` files and use Ninja/Make/Meson.

### Topics & Detailed Time Breakdown

<a id="p21-t01"></a>
#### 21.1 Compilation Pipeline, Translation Units & ODR — 7 Hours 🟢 Essential <!-- id: p21-t01 -->
- [ ] **Deep Dive:** Preprocessing, AST/IR, object files (`.o`/`.obj`), symbol tables (`nm`, `objdump`), linker resolution.
- [ ] **ODR & Linkage:** One Definition Rule, internal vs external linkage, `inline` variables/functions.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p21-t01-s01` | Translation units, symbol tables & linker errors | Theory/Practice | 4.0 |
| `p21-t01-s02` | ODR, internal/external linkage & header guards | Theory/Code | 3.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p21-t02"></a>
#### 21.2 Static vs Dynamic Linking & Libraries — 6 Hours 🟢 Essential <!-- id: p21-t02 -->
- [ ] **Libraries:** Static archives (`.a`/`.lib`) vs shared libraries (`.so`/`.dll`/`.dylib`), symbol visibility (`__declspec(dllexport)` / `__attribute__((visibility("default")))`), RPATH.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p21-t02-s01` | Building & linking static and shared libraries | Practice | 6.0 |
| — | **Topic Total** |  | **6.0** |

<a id="p21-t03"></a>
#### 21.3 CMake, Make, Ninja & Meson — 11 Hours 🟢 Essential <!-- id: p21-t03 -->
- [ ] **Modern CMake:** `target_link_libraries`, `PUBLIC`/`PRIVATE`/`INTERFACE`, `FetchContent`, `find_package`, `CTest`, presets (`CMakePresets.json`).
- [ ] **Alternatives:** `Make` fundamentals, `Ninja` (fast backend), `Meson` overview.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p21-t03-s01` | Modern target-based CMake & CTest | Practice | 7.0 |
| `p21-t03-s02` | `CMakePresets.json`, `FetchContent` & `find_package` | Practice | 2.0 |
| `p21-t03-s03` | Make, Ninja & Meson overview | Theory/Practice | 2.0 |
| — | **Topic Total** |  | **11.0** |

<a id="p21-t04"></a>
#### 21.4 Compilers, Flags, Modules & Cross-Compilation — 7 Hours 🔵 Recommended <!-- id: p21-t04 -->
- [ ] **Ecosystem:** GCC, Clang, MSVC, LLVM architecture; precompiled headers (PCH), cross-compilation toolchains.
- [ ] **C++20 Modules in Practice:** Module interfaces (`export module`), **module partitions** (`export module Foo:Bar`), **header units** (`import <vector>;`), and current CMake (`3.28+` `FILE_SET CXX_MODULES`) / Ninja build requirements.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p21-t04-s01` | Compiler flags, PCH & C++20 modules/partitions/header units | Practice | 5.0 |
| `p21-t04-s02` | Cross-compilation toolchain concepts | Theory | 2.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p21-t05"></a>
#### 21.5 Phase 21 Mini-Project — 2 Hours 🟢 Essential <!-- id: p21-t05 -->
- [ ] **Mini-Project: *Multi-Target CMake Preset Build (Static + Shared + Tests)***
  - **Purpose:** Consolidate target-based CMake, symbol visibility, `CMakePresets.json`, and `CTest`.
  - **Prerequisites:** Phase 21.1–21.4.
  - **Required Features & Technical Concepts:** Separate static core library, shared plugin library with explicit export macros, executable target, and `CMakePresets.json` (`debug-asan`, `release`) using Ninja.
  - **Expected Deliverable & Testing Criteria:** Clean build and `ctest` pass on both static and shared configurations without exposing private headers.
  - **Optional Extensions:** Add `CMakeLists.txt` `install()` rules and CPack archive generation.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p21-t05-s01` | Multi-target CMake preset project & CTest verification | Project | 2.0 |
| — | **Topic Total** |  | **2.0** |

**Phase 21 Total:** 33 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Author a clean target-based `CMakeLists.txt` + `CMakePresets.json` building a static library, a shared library with explicit symbol visibility, and a `ctest` executable with zero `include_directories` global pollution.

### Recommended Resources & Methodology
- **Resources:** *Professional CMake* (Craig Scott), Official CMake Documentation (`cmake.org/documentation`), GCC/Clang/MSVC compiler flag references.
- **Methodology:** 20% linker/ODR theory, 50% hands-on build labs, 15% mini-project, 15% spaced revision.

---

[← Phase 20](./20-debugging-testing-quality.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 22 →](./22-libraries-package-managers.md)
