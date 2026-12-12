---
id: phase-18
phase: 18
title: "Networking and Socket Programming"
stage: "4. Advanced C++"
difficulty: "Advanced"
priority: "🔵 Recommended"
estimated_hours: "40"
prerequisites: "Phase 16, Phase 17"
depends_on: ["phase-16", "phase-17"]
learning_outcomes:
  - "Understand TCP/IP, UDP, DNS, and client-server socket lifecycles."
  - "Build synchronous and asynchronous networked C++ applications using OS sockets and Asio / Boost.Asio."
---

[← Phase 17](./17-multithreading-concurrency.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 19 →](./19-performance-optimization.md)

# Phase 18: Networking and Socket Programming

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-18` |
| **Stage** | 4. Advanced C++ |
| **Difficulty** | Advanced |
| **Priority** | 🔵 Recommended |
| **Estimated Hours** | 40 |
| **Prerequisites** | Phase 16, Phase 17 |

## Table of Contents

- [18.1 Networking Fundamentals — 6 Hours 🔵 Recommended](#p18-t01) (`p18-t01`)
- [18.2 OS Sockets & Client-Server Architecture — 10 Hours 🔵 Recommended](#p18-t02) (`p18-t02`)
- [18.3 HTTP Fundamentals, REST & WebSockets — 7 Hours 🔵 Recommended](#p18-t03) (`p18-t03`)
- [18.4 Asynchronous Networking with Asio / Boost.Asio — 11 Hours 🟣 Advanced](#p18-t04) (`p18-t04`)
- [18.5 RPC, Protobuf & gRPC — 6 Hours ⚪ Optional](#p18-t05) (`p18-t05`)

---


- **Difficulty Level:** Advanced
- **Estimated Duration:** 40 Hours (~3.5 weeks at 2 hrs/day)
- **Recommended Study Hours/Day:** 2 hours/day
- **Prerequisites:** Phase 16, Phase 17
- **Parallelizable With:** Phase 19, Phase 22, Phase 23, Phase 24

### Learning Objectives
- Understand TCP/IP, UDP, DNS, and client-server socket lifecycles.
- Build synchronous and asynchronous networked C++ applications using OS sockets and Asio / Boost.Asio.

### Topics & Detailed Time Breakdown

<a id="p18-t01"></a>
#### 18.1 Networking Fundamentals — 6 Hours 🔵 Recommended <!-- id: p18-t01 -->
- [ ] **Protocols:** OSI/TCP-IP layers, IPv4/IPv6, ports, DNS, TCP (3-way handshake, reliable stream) vs UDP (datagrams).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p18-t01-s01` | TCP/IP, UDP, DNS & packet framing concepts | Theory | 6.0 |
| — | **Topic Total** |  | **6.0** |

<a id="p18-t02"></a>
#### 18.2 OS Sockets & Client-Server Architecture — 10 Hours 🔵 Recommended <!-- id: p18-t02 -->
- [ ] **Socket APIs:** POSIX sockets (`socket`, `bind`, `listen`, `accept`, `connect`, `send`, `recv`) / Winsock2 differences.
- [ ] **I/O Multiplexing:** Blocking vs non-blocking, `select`/`poll`/`epoll` concepts, TCP framing (length-prefixing).

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p18-t02-s01` | TCP/UDP client-server with OS sockets | Coding | 6.0 |
| `p18-t02-s02` | Non-blocking I/O & message framing | Coding | 4.0 |
| — | **Topic Total** |  | **10.0** |

<a id="p18-t03"></a>
#### 18.3 HTTP Fundamentals, REST & WebSockets — 7 Hours 🔵 Recommended <!-- id: p18-t03 -->
- [ ] **HTTP/1.1 & REST:** Request/response structure, headers, status codes, JSON-over-HTTP.
- [ ] **WebSockets:** Full-duplex upgrade handshake and framing concepts.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p18-t03-s01` | HTTP request/response parsing & REST client/server | Coding | 5.0 |
| `p18-t03-s02` | WebSocket protocol concepts | Theory | 2.0 |
| — | **Topic Total** |  | **7.0** |

<a id="p18-t04"></a>
#### 18.4 Asynchronous Networking with Asio / Boost.Asio — 11 Hours 🟣 Advanced <!-- id: p18-t04 -->
- [ ] **Asio Model:** `io_context`, proactor pattern, async callbacks vs C++20 `co_await` coroutines (`asio::awaitable`).
- [ ] **Project:** Multi-client asynchronous TCP chat server.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p18-t04-s01` | Asio `io_context`, timers & async TCP sockets | Coding | 5.0 |
| `p18-t04-s02` | Multi-client async chat server (with Asio coroutines) | Project | 6.0 |
| — | **Topic Total** |  | **11.0** |

<a id="p18-t05"></a>
#### 18.5 RPC, Protobuf & gRPC — 6 Hours ⚪ Optional <!-- id: p18-t05 -->
- [ ] **Serialization & RPC:** Defining `.proto` schemas, generating C++ stubs, unary & streaming RPCs with gRPC.

| ID | Subtopic | Type | Estimated Hours |
|---|---|---|---|
| `p18-t05-s01` | Protobuf schema + basic gRPC C++ service | Coding | 6.0 |
| — | **Topic Total** |  | **6.0** |

**Phase 18 Total:** 40 Hours

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Run the multi-client asynchronous TCP chat server (`18.4`) under concurrent clients with clean graceful shutdown, length-prefixed message framing, and zero ASan/TSan errors.

### Recommended Resources & Methodology
- **Resources:** Standalone Asio / Boost.Asio documentation, Beej's Guide to Network Programming (socket concepts), gRPC C++ Quickstart.
- **Methodology:** 20% protocol theory, 40% socket/Asio exercises, 25% async chat server project, 15% spaced revision.

---

[← Phase 17](./17-multithreading-concurrency.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Phase 19 →](./19-performance-optimization.md)
