# DOCS — Multi-Language Technical Learning Roadmaps

> **Curated, standards-compliant, beginner-to-expert programming roadmaps and interactive learning curricula.**

---

## Project Purpose

`DOCS` is an open-source, multi-language developer curriculum hub. Each programming language is organized in its own isolated top-level folder (`<language>-complete-roadmap/`) so contributors can build and maintain roadmaps in parallel while sharing consistent quality standards, metadata schemas, and dual licensing.

> **Platform Architecture Note:** Each language's interactive application lives inside its own `<language>-complete-roadmap/` directory during development, with a future unified DOCS portal planned to link across validated language tracks.

---

## Available & Planned Tracks

| Directory | Language Track | Status | Entry Point |
|---|---|---|---|
| `cpp-complete-roadmap/` | **C++ Complete Roadmap** (28 phases, 12 specializations, 1,144 core hours, 39 projects) | `v1.1.0` Released · Interactive Platform Milestone 1 on `feature/interactive-learning-platform` | [`cpp-complete-roadmap/README.md`](./cpp-complete-roadmap/README.md) |
| `<language>-complete-roadmap/` | **Additional Language Tracks** (e.g., Python, Rust, Java, Go, TypeScript) | Open for proposals (none completed yet) | [`CONTRIBUTING.md`](./CONTRIBUTING.md) |

---

## Contributor Workflow (How to Claim & Build a Track)

1. **Claim a Language:** Open a [New Language Roadmap Proposal](./.github/ISSUE_TEMPLATE/new-language-roadmap.md) issue so contributors don't duplicate tracks.
2. **Read the Guide:** Review [`CONTRIBUTING.md`](./CONTRIBUTING.md) for branch naming, commit conventions, YAML/ID standards, DAG rules, and shared-file policies.
3. **Copy the Starter Template:** Scaffold `<language>-complete-roadmap/` from [`templates/language-roadmap-template/`](./templates/language-roadmap-template/README.md).
4. **Stay Isolated:** Keep all track files inside `<language>-complete-roadmap/` on branch `roadmap/<language>`, run `python .github/scripts/check_repo_governance.py`, and open a Pull Request against `main`.

---

## Licensing & Attribution

This repository uses a **dual-licensing arrangement** (Copyright © 2026 Piyush Ravi and contributors):

- **Original Educational Documentation & Diagrams:** Licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)** — [`LICENSE-CC-BY-4.0`](./LICENSE-CC-BY-4.0).
- **Original Source Code, Scripts & Code Examples:** Licensed under **MIT License** — [`LICENSE-MIT`](./LICENSE-MIT).
- **Third-Party Resources:** External URLs, books, and references remain subject to their respective owners' licenses and are **not** covered by this repository's licenses.

---

## Security & Community

- **Code Owners:** [`.github/CODEOWNERS`](./.github/CODEOWNERS)
- **Security Policy:** [`SECURITY.md`](./SECURITY.md)
- **Code of Conduct:** [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md)
