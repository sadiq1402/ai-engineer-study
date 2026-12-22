import re, sys, pathlib, html

root = pathlib.Path(__file__).resolve().parent.parent
files = [pathlib.Path(a).resolve() for a in sys.argv[1:]] or sorted(root.glob("projects/*/chapters/*.html"))
bad = 0


def text(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()


for f in files:
    s = f.read_text()
    problems = []
    if "<strong>Checked " not in s:
        problems.append("no 'Checked <date>' box")
    if re.search(r"\b(JavaScript|TypeScript|JS|TS|Node)\b", s):
        problems.append("mentions JS/TS")
    for m in re.finditer(r'(?:href|src)="([^"#]+)', s):
        u = m.group(1)
        if u.startswith(("http", "mailto")):
            continue
        if not (f.parent / u).resolve().exists():
            problems.append(f"broken link {u}")
    answers = []
    for i, q in enumerate(re.finditer(r'<div class="q" data-answer="(\d)">(.*?)</div></div>', s, re.S), 1):
        labels = [text(x) for x in re.findall(r"<label>(.*?)</label>", q.group(2), re.S)]
        counts = [len(x.split()) for x in labels]
        if len(set(counts)) != 1:
            problems.append(f"Q{i} option word counts {counts}")
        answers.append(q.group(1))
    if len(answers) < 5:
        problems.append(f"only {len(answers)} recall questions")
    if len(answers) >= 4 and len(set(answers)) < 3:
        problems.append(f"answer positions not varied {answers}")
    print(("FAIL " if problems else "ok   ") + str(f.relative_to(root)))
    for p in problems:
        print("   -", p)
    bad += bool(problems)
sys.exit(1 if bad else 0)
