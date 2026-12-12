---
id: phase-16
phase: 16
title: "File Handling, Streams and Serialization"
stage: "3. Intermediate C++"
difficulty: "Intermediate"
priority: "🟢 Essential"
estimated_hours: "29"
prerequisites: "Phase 11, Phase 15"
depends_on: ["phase-11", "phase-15"]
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
| **Estimated Hours** | 29 |
| **Prerequisites** | Phase 11, Phase 15 |

## Table of Contents

- [16.1 File Streams & Binary I/O — 7 Hours 🟢 Essential](#p16-t01) (`p16-t01`)
- [16.2 String Streams, Manipulators & Formatting — 5 Hours 🟢 Essential](#p16-t02) (`p16-t02`)
- [16.3 `std::filesystem` & Memory-Mapped Files — 6 Hours 🔵 Recommended](#p16-t03) (`p16-t03`)
- [16.4 Serialization Concepts & Formats — 8 Hours 🔵 Recommended](#p16-t04) (`p16-t04`)
- [16.5 Phase 16 Mini-Project — 3 Hours 🔵 Recommended](#p16-t05) (`p16-t05`)

---


- **Difficulty Level:** Intermediate
- **Estimated Duration:** 29 Hours (~2.4 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 11, Phase 15
- **Parallelizable With:** Phase 12, Phase 13, Phase 22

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

<a id="p16-t05"></a>
#### 16.5 Phase 16 Mini-Project — 3 Hours 🔵 Recommended <!-- id: p16-t05 -->
- [ ] **Mini-Project: *Binary/JSON Snapshot & `std::filesystem` Directory Indexer***
  - **Purpose:** Combine filesystem traversal, safe binary framing, and JSON serialization.
  - **Prerequisites:** Phase 16.1–16.4.
  - **Required Features & Technical Concepts:** Recursively index a directory tree (`std::filesystem`), serialize metadata to both a versioned binary file (length-prefixed strings, explicit fixed-width fields) and JSON, and print a summary table via `std::format`.
  - **Expected Deliverable & Testing Criteria:** Round-trip verification confirming identical deserialized records from both binary and JSON snapshots.
  - **Optional Extensions:** Add memory-mapped file checksum computation for large files.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p16-t05-s01` | Directory Indexer & round-trip serialization tests | Project | 3.0 |
| — | **Topic Total** |  | **3.0** |

**Phase 16 Total:** 29 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Serialize and deserialize a non-trivial record collection to both JSON and portable binary format with stream error checking and `std::filesystem` path safety.

### Recommended Resources & Methodology
- **Resources:** *cppreference* `<filesystem>`, `<fstream>`, `<format>`, `nlohmann/json` documentation.
- **Methodology:** 20% reading, 45% I/O exercises, 20% mini-project, 15% spaced revision.

---

[← Phase 15](./15-exception-handling.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 17 →](./17-multithreading-concurrency.md)
