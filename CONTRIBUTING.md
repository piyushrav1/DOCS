# Contributing to DOCS — Multi-Language Technical Roadmaps

Welcome! This repository hosts **independent, structured, beginner-to-expert programming roadmaps** (starting with [`cpp-complete-roadmap/`](./cpp-complete-roadmap/README.md)).

To allow multiple contributors to build roadmaps for different programming languages **in parallel without merge conflicts**, every language track is strictly isolated in its own top-level directory.

---

## 1. Repository Structure & Zero-Clash Rules

```text
DOCS/
├── README.md                              # Root index of all language roadmaps
├── CONTRIBUTING.md                        # This guide (repository-wide rules)
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── LICENSE-CC-BY-4.0                      # Documentation license
├── LICENSE-MIT                            # Code & tooling license
├── templates/
│   └── language-roadmap-template/         # Copy this to start a new language track
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
├── cpp-complete-roadmap/                  # C++ Complete Roadmap (v1.1.0 + Interactive Platform)
├── python-complete-roadmap/               # (Example) Python track — isolated folder
├── rust-complete-roadmap/                 # (Example) Rust track — isolated folder
└── <lang>-complete-roadmap/               # Your language track
```

### Non-Negotiable Isolation Rules
1. **One Folder Per Language:** Place your entire roadmap inside `<language>-complete-roadmap/` (lowercase, hyphenated, e.g., `python-complete-roadmap/`, `rust-complete-roadmap/`, `go-complete-roadmap/`, `java-complete-roadmap/`, `typescript-complete-roadmap/`).
2. **Do Not Touch Other Tracks:** Never modify files inside `cpp-complete-roadmap/` or another contributor's `<language>-complete-roadmap/` directory unless you are submitting a dedicated, single-purpose bug-fix PR for that track.
3. **Do Not Modify Shared Root Files Unnecessarily:** Only update the root [`README.md`](./README.md) table to add your track entry when your roadmap is ready for review.
4. **Never Touch Protected Release Tags:** Do not alter or delete `v1.0.0-baseline`, `v1.1.0`, or other language release tags.

---

## 2. Step-by-Step Git Workflow for Contributors

### Step 1: Claim Your Language Track
Open an issue using the **New Language Roadmap Proposal** template (`.github/ISSUE_TEMPLATE/new-language-roadmap.md`) so everyone knows which language you are building and no two contributors accidentally duplicate the same track.

### Step 2: Clone and Create an Isolated Branch
Never commit directly to `main`. Always create a dedicated branch for your language:

```bash
git clone https://github.com/piyushrav1/DOCS.git
cd DOCS
git checkout main
git pull origin main
git checkout -b roadmap/<language>
# Example: git checkout -b roadmap/python
```

### Step 3: Scaffold From the Template
Copy `templates/language-roadmap-template/` to `<language>-complete-roadmap/`:

```bash
# macOS / Linux / Git Bash
cp -r templates/language-roadmap-template <language>-complete-roadmap

# PowerShell
Copy-Item -Recurse templates/language-roadmap-template <language>-complete-roadmap
```

### Step 4: Stage Only Your Own Directory
Before committing, verify `git status` so you never accidentally include changes outside `<language>-complete-roadmap/`:

```bash
git status
git add <language>-complete-roadmap/
git commit -m "feat(<language>): add phase 00-03 foundations"
```

### Step 5: Sync Before Opening a Pull Request
Before pushing your branch and opening a PR against `main`:

```bash
git fetch origin
git rebase origin/main
git push -u origin roadmap/<language>
```

Because your work lives inside `<language>-complete-roadmap/`, rebasing onto `origin/main` will remain conflict-free even while other contributors push their own language tracks.

---

## 3. Curriculum & File Standards

Every `<language>-complete-roadmap/` should follow a consistent, machine-parseable structure so it can be validated automatically and optionally connected to the interactive roadmap platform:

### Required Files
- `README.md` — Track overview, stage summary, total hours, and navigation.
- `<LANG>-Complete-Roadmap.md` — Consolidated single-file curriculum.
- `<LANG>-Quick-Roadmap.md` — Condensed progression & milestone checklist.
- `<LANG>-Resources.md` — Curated, verified external resources (URL, what it teaches, stage, Free/Paid).
- `phases/` — Numbered phase files (`00-foundations.md`, `01-*.md`, ...).
- `specializations/` — Optional post-core career tracks (`<track>.md`).
- `assets/roadmap-overview.mmd` — Mermaid dependency flowchart.
- `scripts/` — Automated validator checking links, IDs, DAG cycles, and hour arithmetic.

### YAML Frontmatter & Stable IDs
Every phase file in `phases/` must start with YAML frontmatter:

```yaml
---
id: phase-00
phase: 0
title: "Computer Science and Programming Foundations"
stage: "1. Foundation"
difficulty: "Beginner" # Beginner | Intermediate | Advanced | Expert | Specialization
priority: "🟢 Essential" # 🟢 Essential | 🔵 Recommended | 🟣 Advanced | ⚪ Optional
estimated_hours: "24"
prerequisites: "None"
depends_on: [] # Must form a strict DAG (no cycles!)
learning_outcomes:
  - "Clear, measurable outcome."
---
```

- **Topic IDs:** `pXX-tYY` (e.g., `p00-t01` in `#### 0.1 Topic Title — 6 Hours 🟢 Essential <!-- id: p00-t01 -->`)
- **Subtopic IDs:** `pXX-tYY-sZZ` in Markdown tables (`| \`p00-t01-s01\` | Subtopic | Theory | 2.0 |`)
- **Hour Math:** Sum of subtopic hours **must** equal the Topic Total; sum of topic hours **must** equal the Phase Total.
- **Specialization IDs:** `spec-01`, `spec-02`, ... in `specializations/*.md` (optional track hours are tracked separately from core hours).

---

## 4. Technical Accuracy & Quality Standards

- **Version Accuracy:** Always label language-version-specific features accurately (e.g., Python 3.12+, Rust 2021/2024 Edition, Java 21 LTS, Go 1.23+, C++20/23/26) and mark experimental features clearly.
- **No Fabricated Links or Content:** Every external URL in `<LANG>-Resources.md` must be real, verified, and relevant.
- **Practical Learning:** Include exercises, debugging tasks, and realistic mini-projects with clear completion criteria—not just lists of keywords.
- **DAG Integrity:** Never create circular `depends_on` relationships between phases.

---

## 5. Licensing & Attribution

This repository uses a **dual-licensing model**:

1. **Original Educational Documentation & Diagrams:** Licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)** (`LICENSE-CC-BY-4.0`).
2. **Original Code, Scripts & Examples:** Licensed under the **MIT License** (`LICENSE-MIT`).
3. **Third-Party Resources:** External tutorials, books, and documentation links remain under their respective owners' licenses. Never copy copyrighted third-party text into the repository.

By opening a pull request, you confirm that your contributed text and code are your original work (or properly attributed/compatible) and may be distributed under CC BY 4.0 (documentation) and MIT (code).
