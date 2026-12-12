---
id: phase-22
phase: 22
title: "Libraries, Package Managers and Frameworks"
stage: "5. Professional Engineering"
difficulty: "Intermediate"
priority: "🔵 Recommended"
estimated_hours: "27"
prerequisites: "Phase 21"
depends_on: ["phase-21"]
learning_outcomes:
  - "Manage third-party C++ dependencies cleanly using `vcpkg` and `Conan`."
  - "Know the C++ library ecosystem and **which specializations** require each library (never try to learn all of them)."
---

[← Phase 21](./21-build-systems-toolchains.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 23 →](./23-os-low-level-programming.md)

# Phase 22: Libraries, Package Managers and Frameworks

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-22` |
| **Stage** | 5. Professional Engineering |
| **Difficulty** | Intermediate |
| **Priority** | 🔵 Recommended |
| **Estimated Hours** | 27 |
| **Prerequisites** | Phase 21 |

## Table of Contents

- [22.1 Package Managers: `vcpkg` & `Conan` — 8 Hours 🟢 Essential](#p22-t01) (`p22-t01`)
- [22.2 Essential Everyday Libraries — 8 Hours 🔵 Recommended](#p22-t02) (`p22-t02`)
- [22.3 Domain Ecosystem Orientation — 8 Hours ⚪ Optional](#p22-t03) (`p22-t03`)
- [22.4 Phase 22 Mini-Project — 3 Hours 🔵 Recommended](#p22-t04) (`p22-t04`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 27 Hours (~2.3 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 21
- **Parallelizable With:** Phase 16, Phase 18

### Learning Objectives
- Manage third-party C++ dependencies cleanly using `vcpkg` and `Conan`.
- Know the C++ library ecosystem and **which specializations** require each library (never try to learn all of them).

### Topics & Detailed Time Breakdown

<a id="p22-t01"></a>
#### 22.1 Package Managers: `vcpkg` & `Conan` — 8 Hours 🟢 Essential <!-- id: p22-t01 -->
- [ ] **`vcpkg`:** Manifest mode (`vcpkg.json`), CMake toolchain integration.
- [ ] **`Conan`:** `conanfile.txt` / `conanfile.py`, profiles, CMake integration.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p22-t01-s01` | `vcpkg` manifest mode + CMake project | Practice | 4.0 |
| `p22-t01-s02` | `Conan` profiles + CMake project | Practice | 4.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p22-t02"></a>
#### 22.2 Essential Everyday Libraries — 8 Hours 🔵 Recommended <!-- id: p22-t02 -->
- [ ] **`fmt` & `spdlog`:** Fast formatting & structured async logging (General/Backend/Systems).
- [ ] **`nlohmann/json`:** Ergonomic JSON parsing/serialization (General/Backend).
- [ ] **Boost Overview:** Modular library collection (`Boost.Asio`, `Boost.Beast`, `Boost.Test`, `Boost.MP11`).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p22-t02-s01` | Integrating `fmt`, `spdlog` & `nlohmann/json` | Coding | 5.0 |
| `p22-t02-s02` | Navigating Boost libraries safely | Theory/Code | 3.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p22-t03"></a>
#### 22.3 Domain Ecosystem Orientation — 8 Hours ⚪ Optional <!-- id: p22-t03 -->
*Do not learn every library below. Read their purpose, prerequisites, and match them to your target specialization:*

| Library | Purpose | Prerequisites | Priority & Target Specialization |
|---|---|---|---|
| **GoogleTest / Catch2** | Unit testing & mocking | Phases 0–9, 21 | 🟢 Essential — All C++ developers |
| **fmt / spdlog** | Formatting & fast logging | Phases 0–9, 21 | 🔵 Recommended — General / Backend / Systems |
| **Boost** | Foundational utilities, Asio, Beast | Phases 0–13 | 🔵 Recommended — Systems / Networking / Quant |
| **Asio / Boost.Asio** | Async networking & I/O | Phases 17–18 | ⚪ Optional — Networking / Backend / Trading |
| **Protobuf / gRPC** | Binary RPC & schemas | Phases 16, 18, 21 | ⚪ Optional — Distributed Backend / Microservices |
| **Qt** | Cross-platform GUI & app framework | Phases 7, 17, 21 | ⚪ Optional — Desktop Application Development |
| **Dear ImGui** | Immediate-mode GUI for tools/engines | Phases 6–9, Graphics API | ⚪ Optional — Game Engines / Tools / Profilers |
| **SFML / SDL** | 2D graphics, audio, input, windowing | Phases 6–9, 21 | ⚪ Optional — Game Development / Graphics |
| **OpenCV** | Computer vision & image processing | Phases 9, Linear Algebra | ⚪ Optional — Computer Vision / Robotics |
| **Eigen** | Header-only linear algebra & matrices | Phases 9, 13 | ⚪ Optional — Robotics / CV / HPC / ML / Quant |
| **pybind11** | Seamless C++ $\leftrightarrow$ Python bindings | Phases 9, 13, Python | ⚪ Optional — AI/ML / Scientific Computing |
| **ONNX Runtime** | High-speed ML model inference in C++ | Phases 9, 14, 21 | ⚪ Optional — AI/ML Deployment / Edge |
| **oneTBB** | Task-based parallelism & concurrent containers | Phase 17 | ⚪ Optional — HPC / Game Engines / Finance |

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p22-t03-s01` | Evaluating & integrating 1–2 domain libraries via `vcpkg` | Practice | 8.0 |
| — | **Topic Total** |  | **8.0** |

<a id="p22-t04"></a>
#### 22.4 Phase 22 Mini-Project — 3 Hours 🔵 Recommended <!-- id: p22-t04 -->
- [ ] **Mini-Project: *Cross-Platform CLI Tool Packaged with `vcpkg` & `Conan`***
  - **Purpose:** Verify reproducible third-party dependency management without vendoring raw libraries.
  - **Prerequisites:** Phase 22.1–22.3.
  - **Required Features & Technical Concepts:** Build a JSON-to-formatted-report CLI utility using `fmt`, `spdlog`, and `nlohmann/json`, consuming dependencies via both `vcpkg.json` manifest mode and a `conanfile.txt` profile.
  - **Expected Deliverable & Testing Criteria:** Clean out-of-source CMake build using `find_package()` with zero manual `-I`/`-L` paths.
  - **Optional Extensions:** Integrate `GoogleTest` via the package manager and pin exact dependency versions.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p22-t04-s01` | `vcpkg` & `Conan` packaged CLI tool build & verification | Project | 3.0 |
| — | **Topic Total** |  | **3.0** |

**Phase 22 Total:** 27 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Consume and build at least 3 third-party C++ libraries cleanly via `vcpkg` manifest mode and `Conan` using `find_package()` in CMake, and justify which ecosystem libraries belong to which career tracks.

### Recommended Resources & Methodology
- **Resources:** `vcpkg.io`, `docs.conan.io`, `{fmt}`, `spdlog`, and `nlohmann/json` official documentation.
- **Methodology:** 20% ecosystem orientation, 45% package-manager integration labs, 20% mini-project, 15% spaced revision.

---

[← Phase 21](./21-build-systems-toolchains.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 23 →](./23-os-low-level-programming.md)
