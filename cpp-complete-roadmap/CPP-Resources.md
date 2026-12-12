# Curated C++ Learning Resources

> **Authoritative, vetted resources organized by learning stage and topic.**
> Companion to [`CPP-Complete-Roadmap.md`](CPP-Complete-Roadmap.md) and [`CPP-Quick-Roadmap.md`](CPP-Quick-Roadmap.md).

---

## 1. Core Online Tutorials, References & Guidelines

| Resource | URL | What It Teaches | Recommended Stage | Cost |
|---|---|---|---|---|
| **LearnCpp** | https://www.learncpp.com/ | The gold-standard free, modern C++ tutorial from zero to intermediate/advanced | Beginner – Intermediate (Phases 0–13) | Free |
| **cppreference** | https://en.cppreference.com/ | Authoritative C++ language & standard library reference (with standard version tags) | All Stages (Phases 1–27) | Free |
| **C++ Core Guidelines** | https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines | Official modern C++ best practices edited by Bjarne Stroustrup & Herb Sutter | Intermediate – Expert (Phases 4–26) | Free |
| **ISO C++ Standard Foundation** | https://isocpp.org/ | Official C++ news, FAQ, standardization status, and tour | All Stages | Free |
| **cppreference Compiler Support** | https://en.cppreference.com/cpp/compiler_support | Authoritative C++11–C++26 feature support matrix across GCC, Clang, and MSVC | Intermediate – Expert (Phases 11–25) | Free |
| **Compiler Explorer (Godbolt)** | https://godbolt.org/ | Interactive compiler output viewer (x86-64/ARM64 assembly, GCC/Clang/MSVC) | All Stages (Phases 1–26) | Free |
| **C++ Insights** | https://cppinsights.io/ | Shows what the compiler generates for lambdas, range-for, structured bindings, templates | Intermediate – Expert (Phases 8–25) | Free |

---

## 2. Authoritative Books

| Book & Author(s) | URL | What It Teaches | Recommended Stage | Cost |
|---|---|---|---|---|
| **Programming: Principles and Practice Using C++** (Bjarne Stroustrup) | https://www.stroustrup.com/programming.html | Programming fundamentals from scratch using modern C++ | Absolute Beginner (Phases 0–7) | Paid |
| **A Tour of C++ (3rd Ed., C++20)** (Bjarne Stroustrup) | https://www.stroustrup.com/tour3.html | Concise, high-signal overview of modern C++20 for programmers | Beginner+ – Intermediate (Phases 5–13) | Paid |
| **C++ Primer (5th Ed.)** (Lippman, Lajoie, Moo) | https://www.informit.com/store/c-plus-plus-primer-9780321714114 | Thorough deep dive into C++11 core language and STL | Beginner – Intermediate (Phases 2–11) | Paid |
| **Effective Modern C++** (Scott Meyers) | https://www.oreilly.com/library/view/effective-modern-c/9781491908419/ | 42 essential guidelines for C++11/14 (`auto`, move semantics, smart pointers, lambdas) | Intermediate – Advanced (Phases 6–14) | Paid |
| **The C++ Programming Language (4th Ed.)** (Bjarne Stroustrup) | https://www.stroustrup.com/4th.html | Comprehensive encyclopedic reference by C++'s creator | Advanced – Expert (Phases 11–25) | Paid |
| **C++ Templates: The Complete Guide (2nd Ed.)** (Vandevoorde, Josuttis, Gregor) | https://www.tmplbook.com/ | Deep mastery of templates, SFINAE, variadics, and metaprogramming | Advanced – Expert (Phase 13, 25) | Paid |
| **C++ Concurrency in Action (2nd Ed.)** (Anthony Williams) | https://www.manning.com/books/c-plus-plus-concurrency-in-action-second-edition | Authoritative guide to `std::thread`, atomics, memory model, and lock-free design | Advanced (Phase 17) | Paid |
| **Professional CMake: A Practical Guide** (Craig Scott) | https://crascit.com/professional-cmake/ | Modern target-based CMake best practices | Intermediate – Advanced (Phase 21) | Paid |
| **C++ Software Design** (Klaus Iglberger) | https://www.oreilly.com/library/view/c-software-design/9781098113155/ | Modern C++ architecture, value semantics, type erasure, and design patterns | Advanced (Phases 12, 24) | Paid |
| **Crafting Interpreters** (Robert Nystrom) | https://craftinginterpreters.com/ | Practical recursive-descent parsing and stack-based bytecode VM design | Expert / Track 12 (Phases 26.4, 27.12) | Free (Web) / Paid |

---

## 3. Video Channels & Conference Talks

| Resource | URL | What It Teaches | Recommended Stage | Cost |
|---|---|---|---|---|
| **CppCon (YouTube)** | https://www.youtube.com/@CppCon | World's premier C++ conference ("Back to Basics" track for beginners/intermediates, deep dives for experts) | All Stages (Phases 4–27) | Free |
| **C++ Weekly with Jason Turner** | https://www.youtube.com/@cppweekly | Short, practical weekly episodes on modern C++ features, tools, and internals | Intermediate – Expert (Phases 6–25) | Free |
| **CS50x (Harvard)** | https://cs50.harvard.edu/x/ | Computer science foundations (hardware, binary, memory, algorithms) | Absolute Beginner (Phase 0) | Free |

---

## 4. Data Structures, Algorithms & Competitive Programming

| Resource | URL | What It Teaches | Recommended Stage | Cost |
|---|---|---|---|---|
| **CP-Algorithms** | https://cp-algorithms.com/ | Clear explanations and C++ implementations of classic & advanced algorithms | Intermediate – Track 4 (Phases 10, 27.4) | Free |
| **Competitive Programmer's Handbook** (Antti Laaksonen) | https://cses.fi/book/book.pdf | Concise, free PDF covering DSA, DP, graphs, and range queries in C++ | Intermediate – Track 4 (Phases 10, 27.4) | Free |
| **USACO Guide** | https://usaco.guide/ | Structured algorithmic problem-solving curriculum with C++ solutions | Intermediate – Track 4 (Phases 10, 27.4) | Free |

---

## 5. Official Tooling, Build Systems & Library Documentation

| Tool / Library | URL | Purpose | Recommended Stage | Cost |
|---|---|---|---|---|
| **CMake Official Docs** | https://cmake.org/documentation/ | Cross-platform build system generator | Phase 21+ | Free |
| **GCC Online Documentation** | https://gcc.gnu.org/onlinedocs/ | Official GNU Compiler Collection flags, sanitizers, and libstdc++ manuals | All Stages (Phase 1+) | Free |
| **Clang / LLVM Documentation** | https://clang.llvm.org/docs/ | Official Clang compiler, AddressSanitizer, UBSan, TSan, and LibFuzzer docs | All Stages (Phase 1+) | Free |
| **Microsoft C++ (MSVC) Docs** | https://learn.microsoft.com/en-us/cpp/ | Official MSVC compiler, STL, and Windows C++ documentation | All Stages (Phase 1+) | Free |
| **vcpkg** | https://vcpkg.io/ | Microsoft's cross-platform C/C++ package manager | Phase 22+ | Free |
| **Conan** | https://docs.conan.io/ | Decentralized C/C++ package manager | Phase 22+ | Free |
| **GoogleTest** | https://google.github.io/googletest/ | Unit testing & mocking framework | Phase 20+ | Free |
| **Catch2** | https://github.com/catchorg/Catch2 | Modern header/CMake-friendly C++ test framework | Phase 20+ | Free |
| **doctest** | https://github.com/doctest/doctest | Fast, lightweight single-header C++ test framework | Phase 20+ | Free |
| **Google Benchmark** | https://github.com/google/benchmark | Microbenchmarking library for C++ | Phase 19+ | Free |
| **Clang-Tidy & Clang-Format** | https://clang.llvm.org/extra/clang-tidy/ | Static analysis, linting, and automated code formatting | Phase 20+ | Free |
| **Boost C++ Libraries** | https://www.boost.org/libraries/latest/list/ | Peer-reviewed portable C++ libraries (Asio, Beast, etc.) | Phases 18, 22, 27 | Free |
| **Asio (Standalone)** | https://think-async.com/Asio/ | Cross-platform asynchronous networking and low-level I/O | Phases 18, 27.10 | Free |
| **{fmt}** | https://fmt.dev/ | Fast, safe formatting library (basis for C++20 `std::format`) | Phase 22+ | Free |
| **spdlog** | https://github.com/gabime/spdlog | Very fast, header-only/compiled C++ logging library | Phase 20, 22+ | Free |
| **nlohmann/json** | https://json.nlohmann.me/ | Intuitive modern C++ JSON library | Phase 16, 22+ | Free |
| **Protobuf & gRPC** | https://grpc.io/docs/languages/cpp/ | High-performance binary serialization and RPC framework | Phases 18, 27.10 | Free |
| **Qt 6** | https://doc.qt.io/ | Cross-platform GUI and application framework | Track 11 | Free (LGPL/GPL) / Paid |
| **SDL** | https://wiki.libsdl.org/SDL3/FrontPage | Cross-platform 2D graphics, audio, and input library | Track 3 | Free |
| **SFML** | https://www.sfml-dev.org/learn/ | Simple and Fast Multimedia Library for 2D games | Track 3 | Free |
| **Dear ImGui** | https://github.com/ocornut/imgui | Bloat-free immediate-mode GUI for tools and game engines | Track 3, 11 | Free |
| **OpenCV** | https://docs.opencv.org/ | Computer vision and image processing library | Track 8 | Free |
| **Eigen** | https://libeigen.gitlab.io/ | High-performance C++ template library for linear algebra | Tracks 5, 7, 8, 9 | Free |
| **pybind11** | https://pybind11.readthedocs.io/en/stable/ | Seamless operability between C++11 and Python | Track 9 | Free |
| **ONNX Runtime** | https://onnxruntime.ai/docs/ | Cross-platform ML inference accelerator with C++ API | Track 9 | Free |
| **oneTBB** | https://oneapi-src.github.io/oneTBB/ | Intel oneAPI Threading Building Blocks for task parallelism | Phase 17, Track 5 | Free |

---

## 6. Open-Source C++ Repositories to Read & Study

Reading well-written production C++ is essential in Phases 12–26:

- **fmt** (`https://github.com/fmtlib/fmt`) — Clean modern C++20/constexpr API design and tests.
- **abseil-cpp** (`https://github.com/abseil/abseil-cpp`) — Google's foundational C++ utilities, SwissTable hash maps, and `StatusOr`.
- **folly** (`https://github.com/meta/folly`) — Meta's high-performance concurrency, memory, and systems primitives.
- **RocksDB** (`https://github.com/meta/rocksdb`) — Production LSM-tree storage engine (great for Phase 26.3).
- **LLVM Project** (`https://github.com/llvm/llvm-project`) — Industrial-strength compiler infrastructure (great for Track 12).

