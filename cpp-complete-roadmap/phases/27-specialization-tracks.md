---
id: phase-27
phase: 27
title: "Specialization Tracks (Optional Post-Core)"
stage: "7. Specialization"
difficulty: "Specialization"
priority: "⚪ Optional"
estimated_hours: "90–120 per track"
prerequisites: "Core C++ Curriculum (Phases 0–26, or track-specific prerequisites)"
depends_on: ["phase-00", "phase-01", "phase-02", "phase-03", "phase-04", "phase-05", "phase-06", "phase-07", "phase-08", "phase-09", "phase-10", "phase-11", "phase-12", "phase-13", "phase-14", "phase-15", "phase-16", "phase-17", "phase-18", "phase-19", "phase-20", "phase-21", "phase-22", "phase-23", "phase-24", "phase-25", "phase-26"]
learning_outcomes:
  - "Transition from general C++ mastery to deep domain engineering in your chosen industry specialization."
  - "Deliver a realistic, benchmarked or hardware/domain-validated capstone project using industry-standard tooling."
---

[← Phase 26](./26-production-projects-portfolio.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Specializations →](../specializations/systems-programming.md)

# Phase 27: Specialization Tracks (Optional Post-Core)

| Attribute | Value |
|---|---|
| **Phase ID** | `phase-27` |
| **Stage** | 7. Specialization |
| **Difficulty** | Specialization |
| **Priority** | ⚪ Optional |
| **Estimated Hours** | 90–120 per track |
| **Prerequisites** | Core C++ Curriculum (Phases 0–26, or track-specific prerequisites) |

## Table of Contents

- [Track Summary Table](#track-summary-table)
- [Track 1: Systems Programming](../specializations/systems-programming.md)
- [Track 2: Embedded Systems](../specializations/embedded-systems.md)
- [Track 3: Game Development](../specializations/game-development.md)
- [Track 4: Competitive Programming](../specializations/competitive-programming.md)
- [Track 5: High Performance Computing](../specializations/high-performance-computing.md)
- [Track 6: Quantitative Finance](../specializations/quantitative-finance.md)
- [Track 7: Robotics](../specializations/robotics.md)
- [Track 8: Computer Vision](../specializations/computer-vision.md)
- [Track 9: Ai Ml](../specializations/ai-ml.md)
- [Track 10: Networking Backend](../specializations/networking-backend.md)
- [Track 11: Desktop Development](../specializations/desktop-development.md)
- [Track 12: Compiler Development](../specializations/compiler-development.md)

---


> **Important:** Core C++ mastery ends at Phase 26. Choose **one** (or at most two) specialization tracks below based on your career goals.

### Learning Objectives
- Transition from general C++ mastery to deep domain engineering in your chosen industry specialization.
- Deliver a realistic, benchmarked or hardware/domain-validated capstone project using industry-standard tooling.

### Track Summary Table

| # | Specialization Track | Hours | Key Tools / Libraries |
|---:|---|---:|---|
| 1 | Systems Programming | 100 | Linux/POSIX, `io_uring`, eBPF, QEMU, `perf` |
| 2 | Embedded Systems and IoT | 100 | Bare-metal C++, FreeRTOS, STM32/ESP32, HAL, JTAG/SWD |
| 3 | Game Development | 120 | SDL/SFML, OpenGL/Vulkan, ECS, ImGui, Unreal C++ |
| 4 | Competitive Programming | 100 | Fast I/O, PBDS, Graph/DP/Segment Trees, Codeforces |
| 5 | High-Performance Computing (HPC) | 100 | OpenMP, MPI, CUDA/SYCL, SIMD, BLAS/Eigen |
| 6 | Quantitative Finance & Low-Latency Trading | 110 | Kernel bypass, lock-free queues, RDTSC, Order Books |
| 7 | Robotics | 110 | ROS 2, Eigen, PCL, Kinematics, SLAM |
| 8 | Computer Vision | 90 | OpenCV, Eigen, Image Filtering, Feature Detection, ONNX |
| 9 | AI/ML with C++ | 100 | `pybind11`, ONNX Runtime, LibTorch, TensorRT, Eigen |
| 10 | Networking and Backend Development | 100 | Boost.Asio/Beast, gRPC, Protobuf, Redis/Postgres clients |
| 11 | Desktop Application Development | 90 | Qt 6 (Widgets/QML), Dear ImGui, Cross-platform packaging |
| 12 | Compiler Development | 120 | LLVM/Clang APIs, SSA IR, Register Allocation, MLIR |

---

### Track 1: Systems Programming — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–25 (especially Phases 14, 17, 18, 23).
- **Topics:** Linux kernel interfaces & `io_uring` (25h), Filesystems & block/network drivers concepts (20h), Daemons, systemd, seccomp & namespaces/containers (25h), Observability & `perf`/eBPF (10h).
- **Capstone (20h):** *High-Performance `io_uring` File Copy / Log Aggregator Daemon*.
- **Resources:** *The Linux Programming Interface* (Michael Kerrisk), `man7.org`, `liburing` docs.

### Track 2: Embedded Systems and IoT — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–9, 14.1–14.2 (alignment & placement `new`), 21 (cross-compilation), and 23.3 (`<bit>` & intrinsics). Full POSIX `fork`/`mmap` from Phase 23.1–23.2 is **not** required for bare-metal/RTOS firmware. Note: commonly built with `-fno-exceptions -fno-rtti` and zero dynamic heap allocation.
- **Topics:** Bare-metal startup, linker scripts, hardware registers, **`volatile` & Memory-Mapped I/O (MMIO)** (25h — clearly distinguishing standard C++ guarantees from hardware-specific memory barriers/datasheet requirements), Peripherals & Interrupts (GPIO, UART, SPI, I2C, PWM, DMA, ISR safety) (25h), Real-Time OS (FreeRTOS tasks, queues, deterministic fixed-pool memory) (20h), Hardware debugging (JTAG/SWD, logic analyzer) (10h).
- **Capstone (20h):** *FreeRTOS Sensor Telemetry Node* on STM32 or ESP32 with DMA + UART/MQTT and zero dynamic allocation.
- **Resources:** *Real-Time C++* (Christopher Kormanyos), FreeRTOS documentation, ARM Cortex-M manuals.

### Track 3: Game Development — 120 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17 (concurrency/job systems), 19 (cache/SIMD), 21, 24 (architecture & design patterns: ECS/Command/Observer/State).
- **Topics:** Game loop, fixed timestep, input handling & math (vectors, matrices, quaternions) (20h), Rendering pipeline with SDL2/SFML + OpenGL or Vulkan basics (35h), Entity-Component-System (ECS), resource management & Data-Oriented Design (25h), Physics/Collision, Audio & Dear ImGui editor tools (15h).
- **Capstone (25h):** *2D/3D Mini Game Engine* with ECS, sprite/mesh renderer, resource manager, and ImGui scene inspector (or Unreal Engine C++ gameplay module).
- **Resources:** *Game Programming Patterns* (Robert Nystrom), `learnopengl.com`, *Real-Time Rendering*.

### Track 4: Competitive Programming — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–10 (builds beyond core Phase 10 DSA without repeating basic trees/graphs).
- **Topics:** Fast I/O (`ios::sync_with_stdio(false)`) & GNU `libstdc++` PBDS (`<ext/pb_ds/assoc_container.hpp>`, noting non-standard GCC extension status) (10h), Advanced Trees & Range Queries (Lazy SegTree, HLD, Treap) (25h), Advanced Graphs (Flows, Max-Flow/Min-Cut, SCC, Bridges) (25h), Number Theory, Combinatorics & String Algorithms (Z-algo, Suffix Automaton) (20h), Timed Contest Simulation (20h).
- **Capstone (included in 20h):** *100+ Rated Problems & 10 Virtual Contests* on Codeforces/AtCoder.
- **Resources:** *CP-Algorithms* (`cp-algorithms.com`), *Competitive Programmer's Handbook* (Antti Laaksonen), USACO Guide.

### Track 5: High-Performance Computing (HPC) — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17, 19, 21.
- **Topics:** Shared-memory parallelism with OpenMP & `oneTBB` (25h), Distributed computing with MPI (25h), GPU programming with CUDA / HIP / SYCL (25h), Numerical linear algebra (BLAS, LAPACK, Eigen) & roofline modeling (10h).
- **Capstone (15h):** *Parallel 2D/3D Heat/Fluid Simulation* benchmarked across CPU SIMD + OpenMP + CUDA.
- **Resources:** *Using OpenMP*, NVIDIA CUDA C++ Programming Guide, Eigen documentation.

### Track 6: Quantitative Finance and Low-Latency Trading — 110 Hours ⚪ Optional
- **Prerequisites:** Phases 0–19, 23 (OS/syscalls & `<bit>`/intrinsics), 25.
- **Topics:** Ultra-low-latency C++ (zero allocation hot paths, cache warming, `RDTSC` timestamping, branchless code) (25h), Lock-free SPSC/MPMC ring buffers & Disruptor pattern (20h), Networking internals (kernel bypass, DPDK/Solarflare concepts, multicast market data) (25h), Financial domain (Limit Order Book, FIX/ITCH/OUCH protocols, matching engines) (20h).
- **Capstone (20h):** *Sub-Microsecond Limit Order Book & Matching Engine* with latency histogram benchmarking (p50/p99/p99.9).
- **Resources:** Carl Cook's CppCon talk (*When a Microsecond Is an Eternity*), Fedor Pikus's concurrency talks, *Designing Data-Intensive Applications*.

### Track 7: Robotics — 110 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17, 21 (plus linear algebra & calculus basics).
- **Topics:** ROS 2 C++ (`rclcpp` nodes, topics, services, actions, TF2) (30h), Kinematics, Dynamics & Control (PID, MPC) with Eigen (25h), Perception & Point Clouds (PCL, LiDAR) (20h), Localization & SLAM basics (EKF, Particle Filter) (15h).
- **Capstone (20h):** *Autonomous Mobile Robot Navigation Node* in ROS 2 + Gazebo simulation.
- **Resources:** Official ROS 2 Documentation (`docs.ros.org`), Eigen documentation, *Probabilistic Robotics*.

### Track 8: Computer Vision — 90 Hours ⚪ Optional
- **Prerequisites:** Phases 0–11, 14 (buffer layout/alignment), 19, 21 (plus linear algebra basics).
- **Topics:** Image representation, color spaces, filtering & morphology with OpenCV (`cv::Mat`) (25h), Feature detection/matching (ORB, SIFT), homography & camera calibration (25h), Optical flow, object tracking & real-time video pipelines (20h).
- **Capstone (20h):** *Real-Time Visual Odometry / Document Scanner* in C++ + OpenCV at 60 FPS.
- **Resources:** OpenCV Official Tutorials (`docs.opencv.org`), *Learning OpenCV 3/4*.

### Track 9: AI/ML with C++ — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14, 17, 19, 21 (plus basic Python & linear algebra for `pybind11` and ML tensor workflows).
- **Topics:** Tensor operations & automatic differentiation concepts with Eigen / `std::mdspan` (20h), Python-C++ interoperability with `pybind11` (20h), High-performance inference with ONNX Runtime & LibTorch C++ API (distinguishing production inference vs Python-first training) (30h), Quantization, batching & GPU inference (TensorRT concepts) (10h).
- **Capstone (20h):** *Low-Latency C++ Inference Server* wrapping an ONNX/LibTorch vision or LLM model with `pybind11` bindings.
- **Resources:** `pybind11` docs, ONNX Runtime C++ API docs, PyTorch C++ (LibTorch) docs.

### Track 10: Networking and Backend Development — 100 Hours ⚪ Optional
- **Prerequisites:** Phases 0–22, 24 (builds beyond Phase 18 core sockets/Asio into production services).
- **Topics:** Production Boost.Asio / Boost.Beast HTTP/TLS (OpenSSL) & WebSocket services (30h), Production gRPC & Protobuf microservices (interceptors, health checks, streaming) (20h), Database drivers (PostgreSQL `libpqxx`, Redis `hiredis`/`redis-plus-plus`) & connection pooling (20h), Observability & deployment (structured logging, Prometheus metrics, Docker/K8s) (10h).
- **Capstone (20h):** *Distributed Rate-Limited API Gateway or Chat Microservice* in C++20 + gRPC + Redis + TLS.
- **Resources:** Boost.Asio & Boost.Beast docs, gRPC C++ Quickstart.

### Track 11: Desktop Application Development — 90 Hours ⚪ Optional
- **Prerequisites:** Phases 0–12, 16, 17, 21, 24 (Observer/Command/MVC patterns).
- **Topics:** Qt 6 Core with CMake (Signals & Slots, Meta-Object Compiler, Event Loop) (25h), Qt Widgets & QML/Qt Quick UI design (25h), Multithreaded UI responsiveness (`QThread`, worker patterns) (15h), Cross-platform installers & packaging (CMake/CPack) (10h).
- **Capstone (15h):** *Cross-Platform Markdown Editor or Audio/Media Organizer* in Qt 6.
- **Resources:** Official Qt 6 Documentation (`doc.qt.io`), Dear ImGui repository.

### Track 12: Compiler Development — 120 Hours ⚪ Optional
- **Prerequisites:** Phases 0–14 (especially `10` graph/tree algorithms, `13` templates, `14` arena allocators for AST nodes), 21, 25.
- **Topics:** Lexical analysis, recursive-descent & Pratt parsing, AST design (25h), Semantic analysis, type checking & symbol tables (20h), SSA Intermediate Representation & LLVM C++ API (35h), Optimization passes (DCE, constant folding, loop invariant code motion) & code generation (20h).
- **Capstone (20h):** *Statically Typed Toy Language Compiler* targeting LLVM IR and native executables.
- **Resources:** LLVM Kaleidoscope Tutorial (`llvm.org/docs/tutorial`), *Crafting Interpreters* (Robert Nystrom), *Engineering a Compiler*.

### Expected Learning Outcomes & Completion Criteria
- **Checkpoint:** Select one primary specialization track, fulfill its listed core prerequisites, complete all track topics, and ship its Capstone Project with tests and documentation.

### Recommended Resources & Methodology
- **Resources:** Track-specific authoritative manuals listed in each specialization file and in [`CPP-Resources.md`](../CPP-Resources.md).
- **Methodology:** 20% domain reading, 30% targeted API/tool drills, 40% capstone build, 10% spaced review & benchmarking.

---

[← Phase 26](./26-production-projects-portfolio.md) | [🏠 Roadmap Index](../README.md) | [📚 Resources](../CPP-Resources.md) | [Specializations →](../specializations/systems-programming.md)
