# C++ Standards Verification Audit (Updated After Stage 5 Fixes)

**Repository:** `z:\TestMeMan\DOCS\cpp-complete-roadmap\`  
**Audit Date:** 2026-12-12  
**Authoritative References Checked:** `cppreference.com`, `isocpp.org`, ISO WG21 paper status (C++11–C++26).

---

## 1. Standards Claim Verification Matrix

| Standard | Curriculum Claims Verified | Accuracy Verdict | Stage 5 Status |
|---|---|---|---|
| **C++11** | Core language & STL features (`nullptr`, `auto`, move semantics, `<regex>`, `<atomic>`, `std::call_once`, `std::exception_ptr`, Magic Statics, non-CoW `std::string`) | **Accurate** | Verified; Snippet `S6` (`std::exchange`) properly tagged as C++14+. |
| **C++14** | `std::make_unique`, generic lambdas, init-captures, `auto` return deduction, relaxed `constexpr`, `std::exchange` | **Accurate** | Verified. |
| **C++17** | `std::string_view`, `optional`/`variant`/`any`, `filesystem`, `std::byte`, `std::launder`, `shared_mutex`, `scoped_lock`, structured bindings, `if constexpr`, fold expressions, CTAD, `std::pmr`, `<execution>`, `hardware_destructive_interference_size` | **Accurate** | Portability caveat added in `19.2` noting GCC 12+ / modern libc++ availability for `std::hardware_destructive_interference_size`. |
| **C++20** | Concepts, Ranges, Coroutines, Modules (+ partitions/header units), `<=>`, `consteval`, `constinit`, designated initializers (aggregates/declaration order), `std::format`, `std::span`, `std::jthread`, `std::stop_token`, semaphores/latches/barriers, `<bit>`/`std::bit_cast`, `std::source_location`, `<chrono>` calendar/TZ | **Accurate** | Verified. |
| **C++23** | `std::expected`, `std::print`/`println`, `std::mdspan`, `std::flat_map`/`flat_set`, `std::ranges::to`, deducing `this`, `if consteval`, multidimensional `operator[]`, `<stacktrace>`, `std::start_lifetime_as` | **Accurate** | Compiler/stdlib maturity caveats accurately noted (e.g., `-lstdc++exp` on some GCC versions for `<stacktrace>`). |
| **C++26 (Working Draft)** | `11.5` & `19.4`: Static Reflection (`P2996`, adopted June 2025), Contracts (`P2900`), `std::execution` (`P2300`), Hazard Pointers (`P2530`), RCU, `= delete("reason")`, pack indexing, placeholder `_`, `<simd>` (`P1928`) | **Accurate** | **`S-STD-01` Resolved:** `P2996` moved into *"Voted into the C++26 Working Draft"* with June 2025 adoption date, clearly separated from final ISO publication and broad compiler availability, keeping the non-production experimental warning. |

---

## 2. Finding Resolution Status

| ID | Original Finding | Stage 5 Resolution |
|---|---|---|
| **S-STD-01** | `P2996` Static Reflection in `11.5` misclassified as pre-draft proposal | **Resolved** — Updated `11.5` in `CPP-Complete-Roadmap.md` and `phases/11-modern-cpp.md` with June 2025 Working Draft inclusion and experimental flag caveats (GCC 16 `-freflection`, experimental Clang forks). |
| **S-STD-02** | `S6` (`8.2`) used C++14 `std::exchange` without C++14 label | **Resolved** — Tagged `// Requires C++14 or later`. |
| **S-STD-03** | `std::hardware_destructive_interference_size` (`19.2`) lacked toolchain caveat | **Resolved** — Added GCC 12+ / modern libc++ ABI caveat in `19.2` Spotlight. |
