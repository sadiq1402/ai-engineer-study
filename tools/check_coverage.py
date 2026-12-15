# Checks that every pre-switch syllabus topic has a project and a lecture status: python tools/check_coverage.py
import collections
import importlib.util
import json
import pathlib
import re
import sys
import tempfile

sys.dont_write_bytecode = True
ROOT = pathlib.Path(__file__).resolve().parent.parent
REQUIRED = ("Phase ", "AI system design", "From scratch", "Interview prep")
LECTURES = {"source", "write", "gap-check", "sheet", "n/a"}
PROJECT_TITLE = re.compile(r"^([\d.]+ )?Project (\d|—)")


def load_build():
    spec = importlib.util.spec_from_file_location("build_start", ROOT / "tools" / "build_start.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def is_proj(x):
    return isinstance(x, int) and not isinstance(x, bool) and 0 <= x <= 7


def main():
    try:
        cov = json.loads((ROOT / "projects" / "coverage.json").read_text())
    except (OSError, ValueError) as err:
        print(f"coverage.json unreadable: {err}")
        return 1
    if not isinstance(cov, dict) or not all(isinstance(e, dict) for e in cov.values()):
        print("coverage.json must be an object of id -> object entries")
        return 1

    mod = load_build()
    with tempfile.TemporaryDirectory() as tmp:
        mod.OUT = pathlib.Path(tmp) / "start.html"
        units = mod.build()
    lesson_map = json.loads((ROOT / "lesson-map.json").read_text())

    need = {k: u["title"] for k, u in units.items()
            if u["section"].startswith(REQUIRED) and (u["topic"] or u["title"].startswith("Project"))}
    known = {k for k, u in units.items() if u["topic"]} | set(need)
    bad = False

    for k in sorted(set(cov) - known):
        print(f"unknown id: {k}")
        bad = True

    for k, e in cov.items():
        p, lec = e.get("project"), e.get("lecture")
        ok_p = p == "track" or is_proj(p) or (isinstance(p, list) and p and all(is_proj(x) for x in p))
        if not ok_p or not isinstance(lec, str) or lec not in LECTURES:
            print(f"bad entry: {k}: {e}")
            bad = True
        if k in need and bool(PROJECT_TITLE.match(need[k])) != (lec == "n/a"):
            print(f"bad entry: {k}: lecture n/a is for project headings only")
            bad = True

    uncovered = [k for k in need if k not in cov]
    print(f"uncovered: {len(uncovered)}")
    for k in uncovered:
        print(f"  {k}: {need[k]}")

    for k in sorted(cov):
        if cov[k].get("lecture") == "n/a":
            continue
        has = bool(lesson_map.get(k))
        src = cov[k].get("lecture") == "source"
        if has != src:
            print(f"lesson mismatch: {k}: lesson-map files={has}, lecture={cov[k].get('lecture')}")
            bad = True

    per_project, per_lecture = collections.Counter(), collections.Counter()
    for e in cov.values():
        p = e.get("project")
        for x in (p if isinstance(p, list) else [p]):
            per_project[str(x)] += 1
        per_lecture[str(e.get("lecture"))] += 1
    print("per project:", ", ".join(f"{k}={v}" for k, v in sorted(per_project.items())))
    print("per lecture:", ", ".join(f"{k}={v}" for k, v in sorted(per_lecture.items())))
    return 1 if (uncovered or bad) else 0


if __name__ == "__main__":
    sys.exit(main())
