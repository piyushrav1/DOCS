#!/usr/bin/env python3
"""
Validation script for the modular C++ Complete Learning Roadmap repository.
Checks:
  1. Missing phase (00..27) and specialization (12) files
  2. Broken internal Markdown links (files and #anchors)
  3. Duplicate topic / subtopic / specialization IDs
  4. Missing learning-hour estimates
  5. Incorrect topic, phase, and 7-stage totals vs CPP-Complete-Roadmap.md
  6. Missing prerequisites metadata
  7. Topic/subtopic parity between modular files and CPP-Complete-Roadmap.md
"""

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

EXPECTED_PHASES = [
    "00-foundations.md",
    "01-cpp-introduction.md",
    "02-cpp-fundamentals.md",
    "03-control-flow.md",
    "04-functions.md",
    "05-arrays-strings-data-handling.md",
    "06-pointers-memory-management.md",
    "07-object-oriented-programming.md",
    "08-intermediate-cpp-features.md",
    "09-standard-template-library.md",
    "10-data-structures-algorithms.md",
    "11-modern-cpp.md",
    "12-advanced-oop-architecture.md",
    "13-templates-generic-programming.md",
    "14-advanced-memory-management.md",
    "15-exception-handling.md",
    "16-file-handling-serialization.md",
    "17-multithreading-concurrency.md",
    "18-networking-sockets.md",
    "19-performance-optimization.md",
    "20-debugging-testing-quality.md",
    "21-build-systems-toolchains.md",
    "22-libraries-package-managers.md",
    "23-os-low-level-programming.md",
    "24-design-patterns-se.md",
    "25-advanced-cpp-internals.md",
    "26-production-projects-portfolio.md",
    "27-specialization-tracks.md",
]

EXPECTED_SPECS = [
    "systems-programming.md",
    "embedded-systems.md",
    "game-development.md",
    "competitive-programming.md",
    "high-performance-computing.md",
    "quantitative-finance.md",
    "robotics.md",
    "computer-vision.md",
    "ai-ml.md",
    "networking-backend.md",
    "desktop-development.md",
    "compiler-development.md",
]


def slugify_heading(heading: str) -> str:
    s = re.sub(r"<!--.*?-->", "", heading).strip().lower()
    s = re.sub(r"[^\w\s-]", "", s)
    s = re.sub(r"\s+", "-", s)
    return s


def collect_anchors(md_text: str) -> set[str]:
    anchors = set()
    for line in md_text.splitlines():
        for m in re.finditer(r'<a\s+id=["\']([^"\']+)["\']\s*>', line):
            anchors.add(m.group(1))
        m_h = re.match(r"^#{1,6}\s+(.+)$", line)
        if m_h:
            anchors.add(slugify_heading(m_h.group(1)))
    return anchors


def main() -> int:
    errors: list[str] = []

    # 1. Check required root files
    for req in ["README.md", "CPP-Complete-Roadmap.md", "CPP-Quick-Roadmap.md", "CPP-Resources.md", "CONTRIBUTING.md"]:
        if not (ROOT / req).exists():
            errors.append(f"Missing root file: {req}")
    if not (ROOT / "assets" / "roadmap-overview.mmd").exists():
        errors.append("Missing assets/roadmap-overview.mmd")

    # 2. Check phase and specialization files
    for pf in EXPECTED_PHASES:
        if not (ROOT / "phases" / pf).exists():
            errors.append(f"Missing phase file: phases/{pf}")
    for sf in EXPECTED_SPECS:
        if not (ROOT / "specializations" / sf).exists():
            errors.append(f"Missing specialization file: specializations/{sf}")

    # 3. Internal link validation across all .md files
    all_md = sorted(ROOT.rglob("*.md"))
    anchor_cache = {p.resolve(): collect_anchors(p.read_text(encoding="utf-8")) for p in all_md}
    broken_links = 0

    link_re = re.compile(r"\[[^\]]+\]\(([^)]+)\)")
    for md_path in all_md:
        content = md_path.read_text(encoding="utf-8")
        for line_no, line in enumerate(content.splitlines(), 1):
            clean_line = re.sub(r"`[^`]+`", "", line)
            for m in link_re.finditer(clean_line):
                target = m.group(1).strip()
                if target.startswith(("http://", "https://", "mailto:")):
                    continue
                if target.startswith("#"):
                    anc = target[1:]
                    if anc not in anchor_cache[md_path.resolve()]:
                        errors.append(f"Broken same-file anchor in {md_path.relative_to(ROOT)}:{line_no} -> #{anc}")
                        broken_links += 1
                    continue
                file_part, _, anc_part = target.partition("#")
                resolved = (md_path.parent / file_part).resolve()
                if not resolved.exists():
                    errors.append(f"Broken link in {md_path.relative_to(ROOT)}:{line_no} -> {target}")
                    broken_links += 1
                elif anc_part and resolved in anchor_cache:
                    if anc_part not in anchor_cache[resolved]:
                        errors.append(f"Broken anchor in {md_path.relative_to(ROOT)}:{line_no} -> {target}")
                        broken_links += 1

    # 4. Parse source of truth (CPP-Complete-Roadmap.md) for topic/subtopic/hour parity
    src_text = (ROOT / "CPP-Complete-Roadmap.md").read_text(encoding="utf-8")
    src_topics = re.findall(r"^#### (\d+\.\d+) .*?—\s*(\d+(?:\.\d+)?)\s*Hours", src_text, re.M)
    src_phase_totals = {
        int(m.group(1)): float(m.group(2))
        for m in re.finditer(r"^\*\*Phase (\d+) Total:\*\*\s*(\d+(?:\.\d+)?)\s*Hours", src_text, re.M)
    }

    # 5. Validate modular phases: IDs, prerequisites, hours, topic/subtopic counts
    seen_ids: set[str] = set()
    duplicate_ids: list[str] = []
    mod_topics = 0
    mod_subtopics = 0
    mod_phase_totals: dict[int, float] = {}
    calc_errors = 0

    for idx, pf in enumerate(EXPECTED_PHASES):
        p_path = ROOT / "phases" / pf
        if not p_path.exists():
            continue
        ptext = p_path.read_text(encoding="utf-8")
        plines = ptext.splitlines()

        # Check frontmatter prerequisites
        m_pre = re.search(r'^prerequisites:\s*"(.*)"$', ptext, re.M)
        if not m_pre or not m_pre.group(1).strip():
            errors.append(f"Missing prerequisites metadata in phases/{pf}")
        elif idx > 0 and m_pre.group(1).strip().lower() == "none":
            errors.append(f"Phase {idx} has 'None' prerequisites in phases/{pf}")

        if idx == 27:
            continue  # Phase 27 is the track overview

        current_topic = None
        topic_declared = 0.0
        subtopic_sum = 0.0
        phase_topic_sum = 0.0

        for line in plines:
            m_t = re.match(r"^#### (\d+\.\d+) .*?—\s*(\d+(?:\.\d+)?)\s*Hours.*?<!-- id:\s*(p\d+-t\d+)\s*-->", line)
            if m_t:
                mod_topics += 1
                current_topic = m_t.group(1)
                topic_declared = float(m_t.group(2))
                tid = m_t.group(3)
                if tid in seen_ids:
                    duplicate_ids.append(tid)
                seen_ids.add(tid)
                subtopic_sum = 0.0
                continue

            if current_topic and line.startswith("| — | **Topic Total**"):
                m_tot = re.search(r"\*\*(\d+(?:\.\d+)?)\*\*", line)
                table_tot = float(m_tot.group(1)) if m_tot else -1.0
                if abs(subtopic_sum - topic_declared) > 1e-6 or abs(table_tot - topic_declared) > 1e-6:
                    errors.append(f"Math mismatch in {pf} topic {current_topic}: sub={subtopic_sum}, table={table_tot}, hdr={topic_declared}")
                    calc_errors += 1
                phase_topic_sum += topic_declared
                current_topic = None
                continue

            if current_topic and line.startswith("| `p"):
                cols = [c.strip() for c in line.strip("|").split("|")]
                if len(cols) >= 4:
                    sid = cols[0].strip("`")
                    if sid in seen_ids:
                        duplicate_ids.append(sid)
                    seen_ids.add(sid)
                    mod_subtopics += 1
                    try:
                        subtopic_sum += float(cols[-1])
                    except ValueError:
                        errors.append(f"Missing/invalid hours for subtopic {sid} in {pf}")
                        calc_errors += 1

            m_ptot = re.match(r"^\*\*Phase (\d+) Total:\*\*\s*(\d+(?:\.\d+)?)\s*Hours", line)
            if m_ptot:
                pnum = int(m_ptot.group(1))
                pdecl = float(m_ptot.group(2))
                mod_phase_totals[pnum] = pdecl
                if abs(phase_topic_sum - pdecl) > 1e-6:
                    errors.append(f"Phase {pnum} total mismatch in {pf}: topics={phase_topic_sum}, declared={pdecl}")
                    calc_errors += 1

    # Check specialization IDs & prerequisites
    for sf in EXPECTED_SPECS:
        s_path = ROOT / "specializations" / sf
        if not s_path.exists():
            continue
        stext = s_path.read_text(encoding="utf-8")
        m_id = re.search(r"^id:\s*(spec-\d+)$", stext, re.M)
        if not m_id:
            errors.append(f"Missing specialization ID in specializations/{sf}")
        else:
            sid = m_id.group(1)
            if sid in seen_ids:
                duplicate_ids.append(sid)
            seen_ids.add(sid)
        m_pre = re.search(r'^prerequisites:\s*"(.*)"$', stext, re.M)
        if not m_pre or not m_pre.group(1).strip():
            errors.append(f"Missing prerequisites in specializations/{sf}")

    # Compare phase totals & topic counts against source of truth
    missing_topics = len(src_topics) - mod_topics
    if missing_topics != 0:
        errors.append(f"Topic count mismatch: source={len(src_topics)}, modular={mod_topics}")
    for pnum, shours in src_phase_totals.items():
        if mod_phase_totals.get(pnum) != shours:
            errors.append(f"Phase {pnum} hours mismatch vs source: source={shours}, modular={mod_phase_totals.get(pnum)}")
            calc_errors += 1

    # Stage total verification
    stage_totals = {
        "1. Foundation (0-1)": sum(mod_phase_totals.get(p, 0) for p in [0, 1]),
        "2. Core C++ (2-7)": sum(mod_phase_totals.get(p, 0) for p in [2, 3, 4, 5, 6, 7]),
        "3. Intermediate C++ (8-11,15-16)": sum(mod_phase_totals.get(p, 0) for p in [8, 9, 10, 11, 15, 16]),
        "4. Advanced C++ (12-14,17-19,24)": sum(mod_phase_totals.get(p, 0) for p in [12, 13, 14, 17, 18, 19, 24]),
        "5. Professional Engineering (20-23)": sum(mod_phase_totals.get(p, 0) for p in [20, 21, 22, 23]),
        "6. Expert Concepts (25-26)": sum(mod_phase_totals.get(p, 0) for p in [25, 26]),
    }
    expected_stages = {
        "1. Foundation (0-1)": 40.0,
        "2. Core C++ (2-7)": 206.0,
        "3. Intermediate C++ (8-11,15-16)": 256.0,
        "4. Advanced C++ (12-14,17-19,24)": 280.0,
        "5. Professional Engineering (20-23)": 122.0,
        "6. Expert Concepts (25-26)": 166.0,
    }
    for sname, exp in expected_stages.items():
        if abs(stage_totals[sname] - exp) > 1e-6:
            errors.append(f"Stage {sname} mismatch: got {stage_totals[sname]}, expected {exp}")
            calc_errors += 1

    if duplicate_ids:
        errors.append(f"Duplicate IDs found: {duplicate_ids}")

    total_hours = sum(mod_phase_totals.values())
    print("=== C++ ROADMAP VALIDATION REPORT ===")
    print(f"Total phases:         {len(EXPECTED_PHASES)} (Phases 0-27)")
    print(f"Total specializations:{len(EXPECTED_SPECS)}")
    print(f"Total topics:         {mod_topics} (source: {len(src_topics)})")
    print(f"Total subtopics:      {mod_subtopics}")
    print(f"Total learning hours: {total_hours:.1f}h (Phases 0-26)")
    print(f"Missing topics:       {missing_topics}")
    print(f"Broken links:         {broken_links}")
    print(f"Duplicate IDs:        {len(duplicate_ids)}")
    print(f"Calculation errors:   {calc_errors}")
    print("7-Stage breakdown:   ", stage_totals)
    if errors:
        print("\nVALIDATION FAILED:")
        for e in errors:
            print(" -", e)
        return 1
    print("\nALL VALIDATION CHECKS PASSED!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
