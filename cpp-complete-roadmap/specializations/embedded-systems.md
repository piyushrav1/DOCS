---
id: spec-02
track: 2
title: "Embedded Systems and IoT"
stage: "7. Specialization"
difficulty: "Specialization"
priority: "⚪ Optional"
estimated_hours: 100
prerequisites: "Phases 0–9, 14.1–14.2 (alignment & placement `new`), 21 (cross-compilation), and 23.3 (`<bit>` & intrinsics). Full POSIX `fork`/`mmap` from Phase 23.1–23.2 is **not** required for bare-metal/RTOS firmware. Note: commonly built with `-fno-exceptions -fno-rtti` and zero dynamic heap allocation."
---

[← Track 1](./systems-programming.md) | [🏠 Roadmap Index](../README.md) | [Phase 27 Overview](../phases/27-specialization-tracks.md) | [📚 Resources](../CPP-Resources.md) | [Track 3 →](./game-development.md)

# Track 2: Embedded Systems and IoT <!-- id: spec-02 -->

| Attribute | Value |
|---|---|
| **Track ID** | `spec-02` |
| **Stage** | 7. Specialization |
| **Difficulty** | Specialization |
| **Priority** | ⚪ Optional |
| **Estimated Hours** | 100 Hours |
| **Prerequisites** | Phases 0–9, 14.1–14.2 (alignment & placement `new`), 21 (cross-compilation), and 23.3 (`<bit>` & intrinsics). Full POSIX `fork`/`mmap` from Phase 23.1–23.2 is **not** required for bare-metal/RTOS firmware. Note: commonly built with `-fno-exceptions -fno-rtti` and zero dynamic heap allocation. |

## Curriculum & Capstone

- **Prerequisites:** Phases 0–9, 14.1–14.2 (alignment & placement `new`), 21 (cross-compilation), and 23.3 (`<bit>` & intrinsics). Full POSIX `fork`/`mmap` from Phase 23.1–23.2 is **not** required for bare-metal/RTOS firmware. Note: commonly built with `-fno-exceptions -fno-rtti` and zero dynamic heap allocation.
- **Topics:** Bare-metal startup, linker scripts, hardware registers, **`volatile` & Memory-Mapped I/O (MMIO)** (25h — clearly distinguishing standard C++ guarantees from hardware-specific memory barriers/datasheet requirements), Peripherals & Interrupts (GPIO, UART, SPI, I2C, PWM, DMA, ISR safety) (25h), Real-Time OS (FreeRTOS tasks, queues, deterministic fixed-pool memory) (20h), Hardware debugging (JTAG/SWD, logic analyzer) (10h).
- **Capstone (20h):** *FreeRTOS Sensor Telemetry Node* on STM32 or ESP32 with DMA + UART/MQTT and zero dynamic allocation.
- **Resources:** *Real-Time C++* (Christopher Kormanyos), FreeRTOS documentation, ARM Cortex-M manuals.

## Completion Checklist
- [ ] Complete all core topics for Track 2 (`spec-02`)
- [ ] Build and document the Track 2 Capstone Project

---

[← Track 1](./systems-programming.md) | [🏠 Roadmap Index](../README.md) | [Phase 27 Overview](../phases/27-specialization-tracks.md) | [📚 Resources](../CPP-Resources.md) | [Track 3 →](./game-development.md)
