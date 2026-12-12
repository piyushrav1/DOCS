# Starter Template Guide (`templates/language-roadmap-template/`)

Copy this folder to `<language>-complete-roadmap/` at the repository root to start a new language track.

## Placeholder Checklist (Replace Before Opening a PR)
- [ ] Replace `<Language>` / `<LANG>` in `README.md` and `RESOURCES.md` with your language name (e.g., `Python`, `Rust`, `Java`, `Go`).
- [ ] Update `README.md` with your target language version(s), total core hours, and stage summary.
- [ ] Replace the placeholder row in `RESOURCES.md` with real, verified official documentation and learning resources.
- [ ] Author your phases in `phases/00-foundations.md`, `phases/01-*.md`, etc. with valid YAML frontmatter, `pXX-tYY` topic IDs, `pXX-tYY-sZZ` subtopic IDs, and matching hour totals.
- [ ] Author optional career tracks in `specializations/*.md` with `spec-XX` IDs (do not mix specialization hours into core hours).
- [ ] Run `python .github/scripts/check_repo_governance.py` from the repository root to verify required files and YAML metadata.

## Attribution & Licensing Reminder
- All original explanations and diagrams you write are contributed under **CC BY 4.0** (`../../LICENSE-CC-BY-4.0`).
- All original scripts and code examples are contributed under **MIT** (`../../LICENSE-MIT`).
- External links in `RESOURCES.md` remain owned by their respective publishers—never copy third-party text or diagrams into your track.
