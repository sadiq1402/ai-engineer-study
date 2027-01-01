# Checks lessons of weeks 1-4 for goal, notebook notes and plain lesson names: python tools/check_notes.py [files]
import html
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent


def week_lessons():
    found = set()
    for week in sorted(root.glob("weeks/week-0[1-4].html")):
        for u in re.findall(r'href="([^"#]+\.html)', week.read_text()):
            f = (week.parent / u).resolve()
            if f.parent.name in ("chapters", "lessons", "reading"):
                found.add(f)
    return sorted(found)


def text(s):
    return " ".join(html.unescape(re.sub(r"<[^>]+>", "", s)).split())


# Old codes the learner should no longer see
CODES = re.compile(r"\b[Cc]hapters? [PE]\d|\b[PE][1-5]\b|\b(?:LLM|Python|DSA|Design|LLMOps|Evals|Maths|Reading) 0\d+\b|(?<![$.,\d])\b00[01]\d\b")


def check(f):
    s = f.read_text()
    problems = []
    if 'class="box goal"' not in s:
        problems.append("no goal box")
    block = re.search(r'<section class="notes">(.*?)</section>', s, re.S)
    if not block:
        return problems + ["no notebook notes"]
    after = s[block.end():]
    if "<h2" in s[: block.start()]:
        problems.append("notes are not above the explanation")
    heads = {text(h).replace(" · ", ". ", 1) for h in re.findall(r"<h2[^>]*>(.*?)</h2>", after, re.S)}
    topics = re.findall(r"<h3>(.*?)</h3>\s*<ul>(.*?)</ul>", block.group(1), re.S)
    if not topics:
        problems.append("notes have no topics")
    for title, body in topics:
        title = text(title)
        if title not in heads:
            problems.append(f"note '{title}' matches no section heading")
        points = [text(x) for x in re.findall(r"<li>(.*?)</li>", body, re.S)]
        if not 2 <= len(points) <= 4:
            problems.append(f"'{title}' has {len(points)} points")
        for point in points:
            if len(point.split()) > 15:
                problems.append(f"'{title}' point too long: {point}")
    seen = re.sub(r"<(pre|code|script|style|svg)\b.*?</\1>", "", s, flags=re.S)
    for m in CODES.finditer(text(seen)):
        # lesson 12 of project 0 has Alembic revision ids such as 0001
        if f.name.startswith("c12-") and m.group(0).isdigit():
            continue
        problems.append(f"old name '{m.group(0)}'")
    if "projects" in f.parts:
        for m in re.finditer(r".{0,30}\b[Cc]hapters?\b.{0,20}", text(seen)):
            problems.append(f"says chapter: '{m.group(0)}'")
    return problems


files = [pathlib.Path(a).resolve() for a in sys.argv[1:]] or week_lessons()
bad = 0
for f in files:
    problems = check(f)
    print(("FAIL " if problems else "ok   ") + str(f.relative_to(root)))
    for p in problems:
        print("   -", p)
    bad += bool(problems)
print(f"{len(files) - bad} of {len(files)} pass")
sys.exit(1 if bad else 0)
