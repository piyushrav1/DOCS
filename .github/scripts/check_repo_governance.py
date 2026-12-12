#!/usr/bin/env python3
"""
Lightweight repository-wide structural and track-isolation check.
Runs on every PR/push without installing language compilers.
"""

import os
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent

REQUIRED_SHARED_FILES = [
    "README.md",
    "CONTRIBUTING.md",
    "LICENSE-CC-BY-4.0",
    "LICENSE-MIT",
    "CODE_OF_CONDUCT.md",
    "SECURITY.md",
    ".github/CODEOWNERS",
    ".github/PULL_REQUEST_TEMPLATE.md",
    ".github/ISSUE_TEMPLATE/new-language-roadmap.md",
    "templates/language-roadmap-template/README.md",
    "templates/language-roadmap-template/RESOURCES.md",
    "templates/language-roadmap-template/TEMPLATE-GUIDE.md",
    "templates/language-roadmap-template/phases/00-foundations.md",
    "templates/language-roadmap-template/specializations/example-track.md",
]


def check_frontmatter_keys(md_path: pathlib.Path, required_keys: list[str], errors: list[str]) -> None:
    text = md_path.read_text(encoding="utf-8")
    m = re.match(r"^---\r?\n(.*?)\r?\n---", text, re.S)
    if not m:
        errors.append(f"Missing YAML frontmatter: {md_path.relative_to(ROOT)}")
        return
    fm = m.group(1)
    for key in required_keys:
        if not re.search(rf"^{re.escape(key)}:", fm, re.M):
            errors.append(f"Missing YAML key '{key}' in {md_path.relative_to(ROOT)}")


def validate_language_track(track_dir: pathlib.Path, errors: list[str]) -> None:
    if not (track_dir / "README.md").exists():
        errors.append(f"Missing README.md in {track_dir.name}/")
    phases_dir = track_dir / "phases"
    if not phases_dir.is_dir() or not list(phases_dir.glob("*.md")):
        errors.append(f"Missing phases/*.md in {track_dir.name}/")
    else:
        for pf in sorted(phases_dir.glob("*.md")):
            check_frontmatter_keys(
                pf,
                ["id", "phase", "title", "stage", "difficulty", "priority", "estimated_hours", "depends_on"],
                errors,
            )

    specs_dir = track_dir / "specializations"
    if specs_dir.is_dir():
        for sf in sorted(specs_dir.glob("*.md")):
            check_frontmatter_keys(
                sf,
                ["id", "track", "title", "stage", "difficulty", "priority", "estimated_hours"],
                errors,
            )


def check_pr_track_isolation(errors: list[str]) -> None:
    base_ref = os.environ.get("GITHUB_BASE_REF")
    if not base_ref:
        return
    try:
        out = subprocess.check_output(
            ["git", "diff", "--name-only", f"origin/{base_ref}...HEAD"],
            cwd=ROOT,
            text=True,
        )
    except Exception as exc:
        errors.append(f"Unable to compute PR diff against origin/{base_ref}: {exc}")
        return

    changed_tracks = {
        line.split("/")[0]
        for line in out.splitlines()
        if line.strip() and line.split("/")[0].endswith("-complete-roadmap")
    }
    if len(changed_tracks) > 1 and os.environ.get("ALLOW_MULTI_TRACK") != "true":
        errors.append(
            f"PR modifies multiple language tracks simultaneously: {sorted(changed_tracks)}. "
            "Keep PRs scoped to one <language>-complete-roadmap/ directory (or add label 'multi-track-approved')."
        )


def main() -> int:
    errors: list[str] = []

    for rel in REQUIRED_SHARED_FILES:
        if not (ROOT / rel).exists():
            errors.append(f"Missing required shared file: {rel}")

    track_dirs = sorted(
        p for p in ROOT.iterdir() if p.is_dir() and p.name.endswith("-complete-roadmap")
    )
    if not track_dirs:
        errors.append("No <language>-complete-roadmap/ directories found.")

    for td in track_dirs:
        validate_language_track(td, errors)

    check_pr_track_isolation(errors)

    print(f"Checked {len(REQUIRED_SHARED_FILES)} shared files and {len(track_dirs)} language track(s).")
    if errors:
        print("GOVERNANCE CHECK FAILED:")
        for err in errors:
            print(f" - {err}")
        return 1

    print("REPOSITORY GOVERNANCE CHECK PASSED!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
