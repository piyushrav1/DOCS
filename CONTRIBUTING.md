# Contributing to DOCS — Multi-Language Technical Roadmaps

Welcome! This repository hosts **independent, structured, beginner-to-expert programming roadmaps** (starting with [`cpp-complete-roadmap/`](./cpp-complete-roadmap/README.md)).

To allow multiple contributors to build roadmaps for different programming languages **in parallel**, every language track lives in its own top-level directory (`<language>-complete-roadmap/`).

---

## 1. Repository Organization & Isolation Policy

```text
DOCS/
├── README.md                              # Root multi-language index
├── CONTRIBUTING.md                        # Repository-wide governance & rules (this file)
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── LICENSE-CC-BY-4.0                      # Original documentation & diagram license
├── LICENSE-MIT                            # Original code, scripts & examples license
├── templates/
│   └── language-roadmap-template/         # Starter template for new language tracks
├── .github/
│   ├── CODEOWNERS                         # Maintainer review rules
│   ├── ISSUE_TEMPLATE/
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── scripts/check_repo_governance.py   # Always-running structural & isolation check
│   └── workflows/
│       ├── repo-governance.yml            # Runs on every PR & push to main
│       └── ci.yml                         # Path-scoped C++ validation & compiler matrix
├── cpp-complete-roadmap/                  # C++ track (v1.1.0 + interactive platform)
└── <language>-complete-roadmap/           # Your isolated language track
```

### Allowed vs. Prohibited File Changes
- **Allowed (Track Contributors):** Create and modify files strictly inside your own `<language>-complete-roadmap/` directory (e.g., `phases/`, `specializations/`, `assets/`, `scripts/`, `docs/`, `apps/`, `packages/` as actually needed).
- **Prohibited Without Maintainer Review:**
  - Editing `cpp-complete-roadmap/` or another contributor's `<language>-complete-roadmap/` directory.
  - Modifying root shared files (`README.md`, `CONTRIBUTING.md`, `LICENSE-*`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `templates/`, `.github/`).
  - Modifying or deleting release tags (`v1.0.0-baseline`, `v1.1.0`, etc.).

> **Important Conflict Reality:** Isolating each language in its own folder greatly reduces day-to-day collisions, **but conflicts can still occur** in shared root files (`README.md`, `.github/`, `templates/`), Git branch histories, and CI workflows. All changes to shared root files require repository maintainer review (`.github/CODEOWNERS`).

---

## 2. Claiming a Programming Language & Naming Conventions

1. **Claim First:** Open an issue using `.github/ISSUE_TEMPLATE/new-language-roadmap.md` before starting work so two contributors do not duplicate the same language.
2. **Directory Naming:** Lowercase, hyphenated, ending in `-complete-roadmap/`:
   - Examples: `python-complete-roadmap/`, `rust-complete-roadmap/`, `java-complete-roadmap/`, `go-complete-roadmap/`, `typescript-complete-roadmap/`.
3. **Branch Naming:**
   - New language track: `roadmap/<language>` (e.g., `roadmap/python`)
   - Feature / phase update: `feat/<language>-<topic>` (e.g., `feat/rust-concurrency`)
   - Bug / link fix: `fix/<language>-<issue>`

---

## 3. Git Workflow (Fork / Clone, Commits, Sync & Conflicts)

1. **Clone (or Fork & Clone):**
   ```bash
   git clone https://github.com/piyushrav1/DOCS.git
   cd DOCS
   git checkout main
   git pull origin main
   git checkout -b roadmap/<language>
   ```
2. **Scaffold From Template:**
   ```bash
   cp -r templates/language-roadmap-template <language>-complete-roadmap
   # PowerShell: Copy-Item -Recurse templates/language-roadmap-template <language>-complete-roadmap
   ```
3. **Commit Conventions (Conventional Commits):**
   - `feat(<lang>): add phase 00-02 foundations`
   - `fix(<lang>): correct broken resource URL in phase 04`
   - `docs(<lang>): add specialization track 01`
   - Always check `git status` before staging so you only commit inside `<language>-complete-roadmap/`.
4. **Keeping Branches Updated & Handling Merge Conflicts:**
   ```bash
   git fetch origin
   git rebase origin/main
   ```
   - Never force-push to `main` (and never use `--force` on shared branches; use `--force-with-lease` only on your own personal feature branch if needed).
   - If a conflict occurs in a shared file (such as root `README.md`), do **not** overwrite another contributor's entry—keep both entries and ask a maintainer in the PR.
5. **Pull Request Workflow:**
   - Open a PR targeting `main`, fill out `.github/PULL_REQUEST_TEMPLATE.md`, ensure `Repository Governance & Structure Check` passes, and wait for maintainer / `CODEOWNERS` approval.

---

## 4. Curriculum, Metadata & Technical Standards

### Stable Identifier Conventions
- **Phases:** `phase-00`, `phase-01`, ... (`phase-NN`)
- **Topics:** `pXX-tYY` (e.g., `p00-t01` inside `#### 0.1 Topic Title — 6 Hours 🟢 Essential <!-- id: p00-t01 -->`)
- **Subtopics:** `pXX-tYY-sZZ` in Markdown tables (`| \`p00-t01-s01\` | Title | Theory | 2.0 |`)
- **Specializations:** `spec-01`, `spec-02`, ...

Never regenerate or change existing stable IDs when editing titles.

### YAML Metadata Standards
Every file in `<language>-complete-roadmap/phases/` must include:

```yaml
---
id: phase-00
phase: 0
title: "Phase Title"
stage: "1. Foundation"
difficulty: "Beginner"        # Beginner | Intermediate | Advanced | Expert | Specialization
priority: "🟢 Essential"      # 🟢 Essential | 🔵 Recommended | 🟣 Advanced | ⚪ Optional
estimated_hours: "6"
prerequisites: "None"
depends_on: []                # Phase IDs; MUST form an acyclic DAG
learning_outcomes:
  - "Measurable outcome"
---
```

### Dependency DAG & Learning-Hour Policies
- `depends_on` must reference valid `phase-XX` IDs and form a **strict Directed Acyclic Graph (DAG)** with zero cycles.
- **Hour Math:** Sum of subtopic hours **must** equal Topic Total; sum of topic hours **must** equal Phase Total.
- **Specialization Separation:** Optional specialization track hours are tracked independently and must **not** be mixed into the core curriculum hour total.

### Source Attribution, Originality & Licensing
- **Original Content:** Write original explanations, exercises, and diagrams. Never copy copyrighted tutorials or `roadmap.sh` diagrams verbatim.
- **Verified Resources:** Every external URL in `RESOURCES.md` / `<LANG>-Resources.md` must be real, reachable, and properly attributed.
- **Dual License:**
  - Original documentation & diagrams → **CC BY 4.0** (`LICENSE-CC-BY-4.0`)
  - Original code, scripts & examples → **MIT** (`LICENSE-MIT`)
  - Third-party content retains its original license.

---

## 5. Testing, Review, Security & Releases

- **Testing:** Run your track's structural/link/math validator (plus any code snippet tests) before opening a PR. Every PR triggers `.github/workflows/repo-governance.yml` automatically.
- **Adding or Modifying Shared Files:** Changes to `README.md`, `CONTRIBUTING.md`, `.github/`, or `templates/` require explicit `@piyushrav1` review via `.github/CODEOWNERS`.
- **Interactive Apps:** Keep any language-specific interactive web/API app inside `<language>-complete-roadmap/` during development so tracks remain independent; future integration into a unified DOCS portal will link across validated tracks.
- **Release Coordination:** Only repository maintainers create release tags (`vX.Y.Z`) and GitHub Releases after CI passes.
- **Security:** Never commit `.env` files, API keys, tokens, or credentials. Report security issues following [`SECURITY.md`](./SECURITY.md).
