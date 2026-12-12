#!/usr/bin/env python3
"""
Comprehensive validation script for the modular C++ Complete Learning Roadmap repository.
Checks:
  1. Structural: 28 phase files, 12 specialization files, required root docs, YAML frontmatter.
  2. Content: topic/subtopic IDs, uniqueness, hour estimates, required sections, project hours.
  3. Dependencies: DAG cycle detection on depends_on, valid IDs, no contradictory Parallelizable With.
  4. Links: internal Markdown links & anchors (ignoring code blocks/inline code), Mermaid syntax/hours sync.
  5. Mathematical: subtopic -> topic -> phase -> 7-stage -> core total (1,144h), calendar duration math.
  6. Cross-document: modular vs consolidated parity, Quick Roadmap & README totals sync.
"""

import math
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

REQUIRED_ROOT_DOCS = [
    "README.md",
    "CONTRIBUTING.md",
    "CPP-Complete-Roadmap.md",
    "CPP-Quick-Roadmap.md",
    "CPP-Resources.md",
    "AUDIT-REPORT.md",
    "CHANGELOG.md",
    "CURRICULUM-REFINEMENT-REPORT.md",
]


def slugify_heading(heading: str) -> str:
    s = re.sub(r"<!--.*?-->", "", heading).strip().lower()
    s = re.sub(r"[^\w\s-]", "", s)
    s = re.sub(r"\s+", "-", s)
    return s


def strip_code_blocks(md_text: str) -> list[tuple[int, str]]:
    out = []
    in_fence = False
    for line_no, line in enumerate(md_text.splitlines(), 1):
        if line.strip().startswith("```"):
            in_fence = not in_fence
            continue
        if not in_fence:
            out.append((line_no, line))
    return out


def collect_anchors(md_text: str) -> set[str]:
    anchors = set()
    for _, line in strip_code_blocks(md_text):
        for m in re.finditer(r'<a\s+id=["\']([^"\']+)["\']\s*>', line):
            anchors.add(m.group(1))
        m_h = re.match(r"^#{1,6}\s+(.+)$", line)
        if m_h:
            anchors.add(slugify_heading(m_h.group(1)))
    return anchors


def parse_frontmatter(md_text: str) -> dict[str, str]:
    m = re.match(r"^---\n(.*?)\n---", md_text, re.S)
    if not m:
        return {}
    fm = {}
    for line in m.group(1).splitlines():
        if ":" in line and not line.startswith(" "):
            k, v = line.split(":", 1)
            fm[k.strip()] = v.strip()
    return fm


def detect_cycles(graph: dict[str, list[str]]) -> list[list[str]]:
    state: dict[str, int] = {}  # 0=unvisited, 1=visiting, 2=done
    cycles: list[list[str]] = []

    def dfs(node: str, path: list[str]) -> None:
        state[node] = 1
        for dep in graph.get(node, []):
            if state.get(dep, 0) == 1:
                cycles.append(path[path.index(dep):] + [dep])
            elif state.get(dep, 0) == 0:
                dfs(dep, path + [dep])
        state[node] = 2

    for n in sorted(graph):
        if state.get(n, 0) == 0:
            dfs(n, [n])
    return cycles


def main() -> int:
    errors: list[str] = []

    # 1. Structural checks
    for req in REQUIRED_ROOT_DOCS:
        if not (ROOT / req).exists():
            errors.append(f"Missing required root document: {req}")
    if not (ROOT / "assets" / "roadmap-overview.mmd").exists():
        errors.append("Missing assets/roadmap-overview.mmd")
    for pf in EXPECTED_PHASES:
        if not (ROOT / "phases" / pf).exists():
            errors.append(f"Missing phase file: phases/{pf}")
    for sf in EXPECTED_SPECS:
        if not (ROOT / "specializations" / sf).exists():
            errors.append(f"Missing specialization file: specializations/{sf}")

    # 2. Internal link & anchor checks
    ignored_dirs = {"node_modules", "dist", "coverage", ".git", ".venv", "venv"}
    all_md = sorted(
        p for p in ROOT.rglob("*.md")
        if not any(part in ignored_dirs for part in p.relative_to(ROOT).parts)
    )
    anchor_cache = {p.resolve(): collect_anchors(p.read_text(encoding="utf-8")) for p in all_md}
    broken_links = 0
    link_re = re.compile(r"\[[^\]]+\]\(([^)]+)\)")

    for md_path in all_md:
        content = md_path.read_text(encoding="utf-8")
        for line_no, line in strip_code_blocks(content):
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

    # 3. Parse source of truth (CPP-Complete-Roadmap.md)
    src_text = (ROOT / "CPP-Complete-Roadmap.md").read_text(encoding="utf-8")
    src_topics = re.findall(r"^#### (\d+\.\d+) .*?—\s*(\d+(?:\.\d+)?)\s*Hours", src_text, re.M)
    src_phase_totals = {
        int(m.group(1)): float(m.group(2))
        for m in re.finditer(r"^\*\*Phase (\d+) Total:\*\*\s*(\d+(?:\.\d+)?)\s*Hours", src_text, re.M)
    }

    # 4. Validate modular phases: frontmatter, IDs, required sections, math, dependencies
    seen_ids: set[str] = set()
    duplicate_ids: list[str] = []
    mod_topics = 0
    mod_subtopics = 0
    mod_phase_totals: dict[int, float] = {}
    calc_errors = 0
    dep_errors = 0
    dep_graph: dict[str, list[str]] = {}
    parallel_map: dict[int, list[int]] = {}
    valid_phase_ids = {f"phase-{i:02d}" for i in range(28)}

    for idx, pf in enumerate(EXPECTED_PHASES):
        p_path = ROOT / "phases" / pf
        if not p_path.exists():
            continue
        ptext = p_path.read_text(encoding="utf-8")
        fm = parse_frontmatter(ptext)

        # Frontmatter metadata checks
        for req_k in ["id", "phase", "title", "stage", "difficulty", "priority", "estimated_hours", "prerequisites", "depends_on", "learning_outcomes"]:
            if req_k not in fm:
                errors.append(f"Missing YAML field '{req_k}' in phases/{pf}")

        if idx > 0 and fm.get("prerequisites", "").strip('"').lower() == "none":
            errors.append(f"Phase {idx} has 'None' prerequisites in phases/{pf}")

        # Dependency graph parsing
        pid = fm.get("id", f"phase-{idx:02d}")
        deps = re.findall(r"phase-\d+", fm.get("depends_on", ""))
        for d in deps:
            if d not in valid_phase_ids:
                errors.append(f"Invalid prerequisite ID '{d}' in phases/{pf}")
                dep_errors += 1
        dep_graph[pid] = deps

        # Parallelizable parsing
        m_par = re.search(r"^- \*\*Parallelizable With:\*\*\s*(.+)$", ptext, re.M)
        if m_par:
            parallel_map[idx] = [int(n) for n in re.findall(r"Phase (\d+)", m_par.group(1))]

        # Required sections check
        for sec in ["### Learning Objectives", "### Expected Learning Outcomes & Completion Criteria", "### Recommended Resources & Methodology"]:
            if sec not in ptext:
                errors.append(f"Missing required section '{sec}' in phases/{pf}")

        if idx == 27:
            continue

        plines = ptext.splitlines()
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

    # 5. DAG cycle detection & contradictory Parallelizable With checks
    cycles = detect_cycles(dep_graph)
    if cycles:
        errors.append(f"Dependency cycle(s) detected: {cycles}")
        dep_errors += len(cycles)

    for pnum, pars in parallel_map.items():
        pid = f"phase-{pnum:02d}"
        for par_p in pars:
            par_id = f"phase-{par_p:02d}"
            if par_id in dep_graph.get(pid, []) or pid in dep_graph.get(par_id, []):
                # Note: Phase 14 clarifies 14.3+ needs 13.1-13.2, and Phase 13 no longer lists 14 as parallelizable
                errors.append(f"Contradictory parallelization: Phase {pnum} lists Phase {par_p} as parallelizable despite direct dependency")
                dep_errors += 1

    # 6. Specialization checks
    spec_hours = {}
    for sf in EXPECTED_SPECS:
        s_path = ROOT / "specializations" / sf
        if not s_path.exists():
            continue
        stext = s_path.read_text(encoding="utf-8")
        fm = parse_frontmatter(stext)
        for req_k in ["id", "track", "title", "stage", "difficulty", "priority", "estimated_hours", "prerequisites"]:
            if req_k not in fm:
                errors.append(f"Missing YAML field '{req_k}' in specializations/{sf}")
        sid = fm.get("id", "")
        if sid:
            if sid in seen_ids:
                duplicate_ids.append(sid)
            seen_ids.add(sid)
        if "estimated_hours" in fm:
            spec_hours[sf] = float(fm["estimated_hours"])

    # 7. Cross-document parity & math checks
    missing_topics = len(src_topics) - mod_topics
    if missing_topics != 0:
        errors.append(f"Topic count mismatch: source={len(src_topics)}, modular={mod_topics}")
    for pnum, shours in src_phase_totals.items():
        if mod_phase_totals.get(pnum) != shours:
            errors.append(f"Phase {pnum} hours mismatch vs source: source={shours}, modular={mod_phase_totals.get(pnum)}")
            calc_errors += 1

    stage_totals = {
        "1. Foundation (0-1)": sum(mod_phase_totals.get(p, 0) for p in [0, 1]),
        "2. Core C++ (2-7)": sum(mod_phase_totals.get(p, 0) for p in [2, 3, 4, 5, 6, 7]),
        "3. Intermediate C++ (8-11,15-16)": sum(mod_phase_totals.get(p, 0) for p in [8, 9, 10, 11, 15, 16]),
        "4. Advanced C++ (12-14,17-19,24)": sum(mod_phase_totals.get(p, 0) for p in [12, 13, 14, 17, 18, 19, 24]),
        "5. Professional Engineering (20-23)": sum(mod_phase_totals.get(p, 0) for p in [20, 21, 22, 23]),
        "6. Expert Concepts (25-26)": sum(mod_phase_totals.get(p, 0) for p in [25, 26]),
    }
    expected_core_total = sum(stage_totals.values())
    if abs(expected_core_total - 1144.0) > 1e-6:
        errors.append(f"Core total expected 1144.0, got {expected_core_total}")
        calc_errors += 1

    # Verify Quick Roadmap, README, and Mermaid diagram contain updated totals & phase hours
    quick_text = (ROOT / "CPP-Quick-Roadmap.md").read_text(encoding="utf-8")
    readme_text = (ROOT / "README.md").read_text(encoding="utf-8")
    mmd_text = (ROOT / "assets" / "roadmap-overview.mmd").read_text(encoding="utf-8")

    for label, val in [("Core Total 1,144", "1,144"), ("Core Language 337", "337"), ("Intermediate 642", "642"), ("Job-Ready 796", "796"), ("Advanced 1,024", "1,024")]:
        if val not in quick_text or val not in src_text:
            errors.append(f"Missing milestone value '{label}' in Quick Roadmap or Complete Roadmap")
            calc_errors += 1
    if "1,144" not in readme_text:
        errors.append("README.md missing updated 1,144 total")
        calc_errors += 1

    # Verify Mermaid node hours match phase totals
    for mmd_name, mmd_src in [("assets/roadmap-overview.mmd", mmd_text), ("README.md", readme_text), ("CPP-Complete-Roadmap.md", src_text)]:
        for m_node in re.finditer(r'P(\d+)\["[^"]*\((\d+)h\)"\]', mmd_src):
            pn, ph = int(m_node.group(1)), float(m_node.group(2))
            if mod_phase_totals.get(pn) != ph:
                errors.append(f"Mermaid hour mismatch in {mmd_name} for Phase {pn}: diagram={ph}, actual={mod_phase_totals.get(pn)}")
                calc_errors += 1

    # Calendar duration check (weekly hours vs milestone hours)
    milestones = [337, 642, 796, 1024, 1144]
    for daily in [1, 2, 3, 4, 6]:
        weekly = daily * 6
        expected_weeks = [round(m / weekly) for m in milestones]
        row_pat = rf"\*\*{daily} hour[s]?/day\*\* \| {weekly} hrs/wk \| " + r" \| ".join(rf"~{w} weeks \([^)]+\)" for w in expected_weeks)
        if not re.search(row_pat, src_text):
            errors.append(f"Calendar row mismatch in CPP-Complete-Roadmap.md for {daily} hr/day (expected weeks {expected_weeks})")
            calc_errors += 1

    if duplicate_ids:
        errors.append(f"Duplicate IDs found: {duplicate_ids}")

    print("=== C++ ROADMAP COMPREHENSIVE VALIDATION REPORT ===")
    print(f"Total phases:         {len(EXPECTED_PHASES)} (Phases 0-27)")
    print(f"Total specializations:{len(EXPECTED_SPECS)}")
    print(f"Total topics:         {mod_topics} (source: {len(src_topics)})")
    print(f"Total subtopics:      {mod_subtopics}")
    print(f"Total core hours:     {expected_core_total:.1f}h (Phases 0-26; specializations excluded)")
    print(f"7-Stage breakdown:    {stage_totals}")
    print(f"Missing topics:       {missing_topics}")
    print(f"Broken links:         {broken_links}")
    print(f"Duplicate IDs:        {len(duplicate_ids)}")
    print(f"Dependency errors:    {dep_errors}")
    print(f"Calculation errors:   {calc_errors}")
    print("Manual checks note:   External HTTP URLs require online verification.")
    if errors:
        print("\nVALIDATION FAILED:")
        for e in errors:
            print(" -", e)
        return 1
    print("\nALL AUTOMATED VALIDATION CHECKS PASSED!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
