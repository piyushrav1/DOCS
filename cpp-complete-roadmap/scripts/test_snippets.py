#!/usr/bin/env python3
"""
Compile-test all embedded C++ code blocks in CPP-Complete-Roadmap.md.
Respects each snippet's minimum C++ standard marker (e.g. '// Requires C++14 or later')
and reports unsupported compiler/standard combinations as SKIPPED, never PASSED.
"""

import argparse
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "CPP-Complete-Roadmap.md"

STD_ORDER = ["c++11", "c++14", "c++17", "c++20", "c++23"]


def detect_min_std(code: str) -> str:
    m = re.search(r"Requires C\+\+(\d{2}) or later", code)
    if m:
        return f"c++{m.group(1)}"
    return "c++11"


def supports_flag(compiler: str, is_msvc: bool, flag: str, min_macro: int, td: pathlib.Path) -> bool:
    probe = td / "probe.cpp"
    probe.write_text(
        f"#if __cplusplus < {min_macro}L\n#error Standard not fully supported\n#endif\nint main() {{ return 0; }}\n",
        encoding="utf-8",
    )
    if is_msvc:
        out_obj = td / "probe.obj"
        cmd = [compiler, "/nologo", "/Zc:__cplusplus", "/c", flag, f"/Fo{out_obj}", str(probe)]
    else:
        cmd = [compiler, flag, "-fsyntax-only", str(probe)]
    res = subprocess.run(cmd, capture_output=True, text=True)
    return res.returncode == 0


def std_flag_for(compiler: str, is_msvc: bool, std: str, td: pathlib.Path) -> str | None:
    macro_map = {
        "c++11": 201103,
        "c++14": 201402,
        "c++17": 201703,
        "c++20": 202002,
        "c++23": 202302,
    }
    min_macro = macro_map[std]
    if is_msvc:
        mapping = {
            "c++11": None,  # MSVC has no /std:c++11 switch (lowest is /std:c++14)
            "c++14": "/std:c++14",
            "c++17": "/std:c++17",
            "c++20": "/std:c++20",
            "c++23": "/std:c++latest",
        }
        cand = mapping.get(std)
        if cand and supports_flag(compiler, True, cand, min_macro, td):
            return cand
        return None
    cand = f"-std={std}"
    if supports_flag(compiler, False, cand, min_macro, td):
        return cand
    return None


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--compiler", default=None, help="Explicit compiler executable (g++, clang++, cl)")
    args = parser.parse_args()

    compilers = []
    if args.compiler:
        if shutil.which(args.compiler):
            compilers.append(args.compiler)
        else:
            print(f"ERROR: Requested compiler '{args.compiler}' not found.", file=sys.stderr)
            return 1
    else:
        for cand in ["g++", "clang++", "cl"]:
            if shutil.which(cand):
                compilers.append(cand)

    if not compilers:
        print("ERROR: No C++ compiler found on PATH.", file=sys.stderr)
        return 1

    text = SRC.read_text(encoding="utf-8")
    blocks = list(re.finditer(r"```cpp\n(.*?)```", text, re.S))
    print(f"Found {len(blocks)} embedded C++ snippets in {SRC.name}.")

    failures = 0
    passes = 0
    skipped = 0

    with tempfile.TemporaryDirectory() as td_str:
        td = pathlib.Path(td_str)
        for comp in compilers:
            is_msvc = pathlib.Path(comp).stem.lower() == "cl"
            ver = subprocess.run([comp] if is_msvc else [comp, "--version"], capture_output=True, text=True)
            ver_line = (ver.stdout or ver.stderr).splitlines()[0] if (ver.stdout or ver.stderr) else comp
            print(f"\n=== Compiler: {comp} ({ver_line}) ===")

            std_flags = {std: std_flag_for(comp, is_msvc, std, td) for std in STD_ORDER}

            for idx, b in enumerate(blocks, 1):
                code = b.group(1)
                min_std = detect_min_std(code)
                min_idx = STD_ORDER.index(min_std)
                has_main = "int main(" in code
                before = text[:b.start()].splitlines()
                title = next((l.replace("##### ", "") for l in reversed(before) if l.startswith("##### ")), f"Snippet {idx}")

                cpp_path = td / f"s{idx}.cpp"
                cpp_path.write_text(code, encoding="utf-8")
                print(f"\n[S{idx}] {title} (min_std={min_std}, has_main={has_main})")

                for s_i, std in enumerate(STD_ORDER):
                    if s_i < min_idx:
                        print(f"  {std:6s}: SKIPPED (requires >= {min_std})")
                        skipped += 1
                        continue
                    flag = std_flags.get(std)
                    if not flag:
                        print(f"  {std:6s}: SKIPPED (compiler flag unsupported)")
                        skipped += 1
                        continue

                    if is_msvc:
                        exe_path = td / f"s{idx}_{std}.exe"
                        obj_path = td / f"s{idx}_{std}.obj"
                        # /wd4324 suppresses MSVC's intentional-padding notice on alignas(64) structs (S11)
                        if has_main:
                            cmd = [comp, "/nologo", "/Zc:__cplusplus", flag, "/W4", "/WX", "/wd4324", "/permissive-", "/EHsc", f"/Fo{obj_path}", f"/Fe{exe_path}", str(cpp_path)]
                        else:
                            cmd = [comp, "/nologo", "/Zc:__cplusplus", "/c", flag, "/W4", "/WX", "/wd4324", "/permissive-", "/EHsc", f"/Fo{obj_path}", str(cpp_path)]
                    else:
                        if has_main:
                            exe_path = td / f"s{idx}_{std}.exe"
                            cmd = [comp, flag, "-Wall", "-Wextra", "-Wpedantic", "-Werror", str(cpp_path), "-o", str(exe_path)]
                        else:
                            cmd = [comp, flag, "-Wall", "-Wextra", "-Wpedantic", "-Werror", "-fsyntax-only", str(cpp_path)]

                    res = subprocess.run(cmd, capture_output=True, text=True)
                    if res.returncode == 0:
                        if has_main:
                            run = subprocess.run([str(exe_path)], capture_output=True, text=True)
                            if run.returncode == 0:
                                print(f"  {std:6s}: PASS (exit 0)")
                                passes += 1
                            else:
                                print(f"  {std:6s}: FAIL (runtime exit {run.returncode})")
                                failures += 1
                        else:
                            print(f"  {std:6s}: PASS (syntax/compile)")
                            passes += 1
                    else:
                        msg = (res.stderr or res.stdout).strip().replace("\n", " | ")[:220]
                        # Note legacy stdlib limitations clearly without false PASS
                        print(f"  {std:6s}: FAIL | {msg}")
                        failures += 1

    print(f"\n=== SNIPPET TEST SUMMARY: PASS={passes}, SKIPPED={skipped}, FAIL={failures} ===")
    return 1 if failures > 0 else 0


if __name__ == "__main__":
    sys.exit(main())
