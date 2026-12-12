# DOCS — Multi-Language Technical Learning Roadmaps

> **Curated, standards-compliant, beginner-to-expert programming roadmaps and interactive learning curricula.**

---

## Repository Structure (Zero-Clash Multi-Language Layout)

Each programming language lives in its **own isolated top-level folder** (`<language>-complete-roadmap/`) so multiple contributors can develop and push roadmaps in parallel without merge conflicts:

```text
DOCS/
├── README.md                        # Repository index (this file)
├── CONTRIBUTING.md                  # Multi-language workflow, isolation rules & standards
├── templates/
│   └── language-roadmap-template/   # Starter template for new language roadmaps
├── cpp-complete-roadmap/            # C++ Complete Roadmap (v1.1.0 + Interactive Platform)
└── <language>-complete-roadmap/     # Additional language tracks (python, rust, java, go, ...)
```

| Project Directory | Language / Track | Status | Entry Point |
|---|---|---|---|
| `cpp-complete-roadmap/` | **C++ Complete Roadmap** (28 phases, 12 specializations, 1,144 core hours, 39 projects, interactive platform) | `v1.1.0` Released · Interactive Platform in progress | [`cpp-complete-roadmap/README.md`](./cpp-complete-roadmap/README.md) |
| `<language>-complete-roadmap/` | **New Language Tracks** (Python, Rust, Java, Go, TypeScript, etc.) | Open for Contributors | [`CONTRIBUTING.md`](./CONTRIBUTING.md) |

---

## Featured Project: C++ Complete Roadmap (`v1.1.0`)

- **7 Curriculum Stages / 28 Phases (`00`–`27`):** Foundation, Core C++, Intermediate C++, Advanced C++, Professional Engineering, Expert Concepts, and Optional Specialization.
- **1,144 Core Learning Hours:** 139 major topics and 327 subtopics with theory/coding/revision breakdowns and 27 core mini-projects/projects.
- **12 Optional Specialization Tracks:** Systems, Embedded/IoT, Game Dev, Competitive Programming, HPC, Quant Finance, Robotics, Computer Vision, AI/ML, Networking/Backend, Desktop (Qt 6), and Compilers (LLVM).
- **Automated Quality Assurance:** Structural/DAG/math validator (`scripts/validate_roadmap.py`) and multi-compiler C++ snippet CI (`scripts/test_snippets.py`).

👉 **Start here:** [`cpp-complete-roadmap/README.md`](./cpp-complete-roadmap/README.md) | [`CPP-Quick-Roadmap.md`](./cpp-complete-roadmap/CPP-Quick-Roadmap.md) | [`CPP-Complete-Roadmap.md`](./cpp-complete-roadmap/CPP-Complete-Roadmap.md)

---

## Contributing a New Language Roadmap

Want to build a roadmap for Python, Rust, Java, Go, JavaScript/TypeScript, or another language?

1. Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) for the exact folder naming, Git branching workflow, YAML/Markdown schema, and isolation rules.
2. Copy [`templates/language-roadmap-template/`](./templates/language-roadmap-template/README.md) into `<language>-complete-roadmap/`.
3. Work on your own branch (`roadmap/<language>`) and keep all edits inside your `<language>-complete-roadmap/` directory so your PR never clashes with other contributors.

---

## Licensing

This repository uses a **dual-licensing arrangement** (Copyright © 2026 Piyush Ravi and contributors):

- **Documentation & Original Curriculum Content:** Licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)** — see [`LICENSE-CC-BY-4.0`](./LICENSE-CC-BY-4.0).
- **Original Source Code, Scripts & Code Examples:** Licensed under the **MIT License** — see [`LICENSE-MIT`](./LICENSE-MIT).
- **Third-Party Content:** External resources, libraries, books, and inspiration references remain subject to their respective owners' licenses and are **not** covered by this repository's licenses.

---

## Security & Community

- **Security Policy:** See [`SECURITY.md`](./SECURITY.md) | **Code of Conduct:** See [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md).
