---
id: phase-16
phase: 16
title: "File Handling, Streams and Serialization"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "26"
prerequisites: "Phase 11, Phase 15"
learning_outcomes:
  - "Read and write text and binary files safely using C++ streams and `std::filesystem`."
  - "Serialize and deserialize structured data using JSON, XML, and binary formats."
---

[← Phase 15](./15-exception-handling.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 17 →](./17-multithreading-concurrency.md)

# Phase 16: File Handling, Streams and Serialization

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-16` |
| **Stage** | 3. Intermediate C++ |
| **Difficulty** | Intermediate |
| **Priority** | 🟢 Essential |
| **Estimated Hours** | 26 |
| **Prerequisites** | Phase 11, Phase 15 |

## Table of Contents

- [16.1 File Streams & Binary I/O — 7 Hours 🟢 Essential](#p16-t01) (`p16-t01`)
- [16.2 String Streams, Manipulators & Formatting — 5 Hours 🟢 Essential](#p16-t02) (`p16-t02`)
- [16.3 `std::filesystem` & Memory-Mapped Files — 6 Hours 🔵 Recommended](#p16-t03) (`p16-t03`)
- [16.4 Serialization Concepts & Formats — 8 Hours 🔵 Recommended](#p16-t04) (`p16-t04`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 26 Hours (~2 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11, Phase 15
- **Parallelizable With:** Phase 15, Phase 22

### Learning Objectives
- Read and write text and binary files safely using C++ streams and `std::filesystem`.
- Serialize and deserialize structured data using JSON, XML, and binary formats.

### Topics & Detailed Time Breakdown

<a id="p16-t01"></a>
#### 16.1 File Streams & Binary I/O — 7 Hours 🟢 Essential <!-- id: p16-t01 -->
- [ ] **Streams:** `std::ifstream`, `std::ofstream`, `std::fstream`, open modes (`std::ios::binary`, `app`, `trunc`), error state flags (`eof`, `fail`, `bad`).
- [ ] **Binary Files:** `read()` / `write()`, endianness awareness, avoiding direct raw-struct dumps with pointers/padding.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p16-t01-s01` | Text file I/O & stream state checking | Coding | 3.5 |
| `p16-t01-s02` | Binary file I/O & endianness/portability | Coding | 3.5 |
| — | **Topic Total** |  | **7.0** |

<a id="p16-t02"></a>
#### 16.2 String Streams, Manipulators & Formatting — 5 Hours 🟢 Essential <!-- id: p16-t02 -->
- [ ] **String Streams:** `std::istringstream`, `std::ostringstream`, parsing CSV/config lines.
- [ ] **Formatting:** `<iomanip>` (`setw`, `setprecision`) vs C++20 `std::format` & C++23 `std::print`.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p16-t02-s01` | `std::stringstream` parsing & `<iomanip>` | Coding | 2.5 |
| `p16-t02-s02` | `std::format` & `std::print` formatting | Coding | 2.5 |
| — | **Topic Total** |  | **5.0** |

<a id="p16-t03"></a>
#### 16.3 `std::filesystem` & Memory-Mapped Files — 6 Hours 🔵 Recommended <!-- id: p16-t03 -->
- [ ] **`std::filesystem` (C++17):** `path`, `directory_iterator`, `recursive_directory_iterator`, `exists`, `file_size`, `create_directories`.
- [ ] **Memory-Mapped Files:** Concept and OS-level `mmap` / `MapViewOfFile` for high-throughput file reads.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p16-t03-s01` | `std::filesystem` paths & directory traversal | Coding | 3.5 |
| `p16-t03-s02` | Memory-mapped files overview & exercise | Theory/Code | 2.5 |
| — | **Topic Total** |  | **6.0** |

<a id="p16-t04"></a>
#### 16.4 Serialization Concepts & Formats — 8 Hours 🔵 Recommended <!-- id: p16-t04 -->
- [ ] **Concepts:** Schema evolution, versioning, text vs binary trade-offs.
- [ ] **Formats:** JSON (`nlohmann/json` or `glaze`), XML (concept/`pugixml`), Binary (Protobuf / FlatBuffers / custom length-prefixed).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p16-t04-s01` | Serialization theory & custom binary serializer | Coding | 4.0 |
| `p16-t04-s02` | JSON & XML parsing/serialization in C++ | Coding | 4.0 |
| — | **Topic Total** |  | **8.0** |

**Phase 16 Total:** 26 Hours

### Learning Resources
- See curated references for Phase 16 in [`CPP-Resources.md`](../CPP-Resources.md).

### Completion Checklist
- [ ] Complete all topics, exercises, and projects in Phase 16 (`phase-16`).

---

[← Phase 15](./15-exception-handling.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 17 →](./17-multithreading-concurrency.md)
