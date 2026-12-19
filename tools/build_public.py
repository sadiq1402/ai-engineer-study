"""Copy the study pages into public/ for Cloudflare Pages. Notes and plan files stay out."""
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public"
DIRS = ["assets", "lessons", "python", "dsa", "maths", "design", "evals", "llmops", "reference", "weeks", "projects"]
FILES = ["index.html", "start.html", "syllabus.md", "dsa/log.md"]  # the two .md files are linked from lessons
KEEP = {".html", ".css", ".js", ".svg", ".png", ".jpg", ".jpeg", ".webp", ".woff2", ".ico"}
SYNC_TAG = '<script src="/assets/sync.js"></script>'


def wanted(p: Path) -> bool:
    rel = p.relative_to(ROOT).parts
    return (p.suffix in KEEP or p.relative_to(ROOT).as_posix() in FILES) and not any(x.startswith("archive") or x.startswith(".") for x in rel)


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    sources = [ROOT / f for f in FILES] + [p for d in DIRS for p in (ROOT / d).rglob("*") if p.is_file()]
    n = 0
    for p in sources:
        if not wanted(p):
            continue
        dest = OUT / p.relative_to(ROOT)
        dest.parent.mkdir(parents=True, exist_ok=True)
        if p.suffix == ".html":
            html = p.read_text(encoding="utf-8")
            html, k = re.subn(r"<head[^>]*>", lambda m: m.group(0) + SYNC_TAG, html, count=1)
            if not k:
                raise SystemExit(f"no <head> in {p}")
            dest.write_text(html, encoding="utf-8")
        else:
            shutil.copy2(p, dest)
        n += 1
    print(f"public/: {n} files")


if __name__ == "__main__":
    main()
