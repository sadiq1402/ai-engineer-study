# Builds start.html (the study dashboard) from syllabus.md and lesson-map.json: python tools/build_start.py
import datetime
import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SYLLABUS = ROOT / "syllabus.md"
LESSON_MAP = ROOT / "lesson-map.json"
OUT = ROOT / "start.html"

START = datetime.date(2026, 12, 15)
WEEKS = 22
APPLY_WEEK = 9

# Where a new lesson for each section should live (first matching prefix wins).
COURSE_DIRS = [
    ("Phase 0", "python/lessons/"),
    ("Phase 1", "lessons/"),
    ("Phase 2", "evals/lessons/"),
    ("Phase 3", "rag/lessons/"),
    ("Phase 4", "agents/lessons/"),
    ("Phase 5", "voice/lessons/"),
    ("Phase 6", "llmops/lessons/"),
    ("From scratch", "scratch/lessons/"),
    ("AI system design", "design/lessons/"),
    ("Interview prep", "interview/lessons/"),
    ("After the switch", "later/lessons/"),
]

# Headings with checkboxes that are habits or projects, not lesson topics.
NOT_TOPICS = ("a-coding-without-ai", "revision-rhythm", "from-scratch-karpathy-s-neural-networks-zero-to-hero-about-4",
              "15-0-applications-and-the-readiness-gate", "smaller-items")


def wdate(w):
    return (START + datetime.timedelta(weeks=w - 1)).strftime("%-d %b")


WEEK_NOTE = re.compile(r"\s*\((?:weeks?|from week|phase)\b[^)]*\)", re.I)


def slug(t):
    t = re.sub(r"\s+—\s+(Known|Core.*|Light|Before interviews.*)$", "", t)
    t = WEEK_NOTE.sub("", t)
    return re.sub(r"[^a-z0-9]+", "-", t.lower().replace("&", "")).strip("-")[:60]


def inline(t):
    t = html.escape(t, quote=False)
    codes = []

    def keep(m):
        codes.append(m.group(1))
        return f"\x00{len(codes) - 1}\x00"

    t = re.sub(r"`([^`]+)`", keep, t)
    t = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r'<a href="\2" target="_blank" rel="noopener">\1</a>', t)
    t = re.sub(r'(?<![">])(https?://[^\s<)]+)', r'<a href="\1" target="_blank" rel="noopener">\1</a>', t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", t)
    t = re.sub(r"\x00(\d+)\x00", lambda m: f"<code>{codes[int(m.group(1))]}</code>", t)
    return t


def plain(t):
    return re.sub(r"\*+|`|\\", "", t)


KINDS = ["Known", "Core light", "Core for interviews", "Core", "Light", "Before interviews (concepts)", "Before interviews"]


def split_kind(text):
    m = re.match(r"^(.*?)\s+—\s+(" + "|".join(re.escape(k) for k in KINDS) + r")$", text)
    if not m:
        return text, ""
    kind = m.group(2)
    cls = "core" if kind.startswith("Core") else "known" if kind == "Known" else "light" if kind == "Light" else "iv"
    return m.group(1), f' <span class="kind {cls}">{html.escape(kind)}</span>'


def parse_weeks(text, phase_weeks=None):
    t = text.lower()
    m = re.search(r"from week (\d+)", t)
    if m:
        return int(m.group(1)), WEEKS
    m = re.search(r"\(phase (\d)\)", t)
    if m and phase_weeks:
        return phase_weeks.get(int(m.group(1)))
    m = re.search(r"weeks? (\d+)(?:\s*(?:–|-|and)\s*(\d+))?", t)
    if m:
        a = int(m.group(1))
        return a, int(m.group(2) or a)
    m = re.match(r"^(\d+)(?:–(\d+))?$", t.strip())
    if m:
        a = int(m.group(1))
        return a, int(m.group(2) or a)
    return None


def course_dir(section):
    for prefix, d in COURSE_DIRS:
        if section.startswith(prefix):
            return d
    return None


def pack_lanes(bars):
    lanes = []
    for bar in sorted(bars, key=lambda b: (b[0], b[1])):
        for lane in lanes:
            if lane[-1][1] < bar[0]:
                lane.append(bar)
                break
        else:
            lanes.append([bar])
    return lanes


def build():
    src = SYLLABUS.read_text()
    lesson_map = json.loads(LESSON_MAP.read_text())
    lines = src.splitlines()

    # Phase week ranges, for headings like "10.3 ... (Phase 2)".
    phase_weeks = {}
    for m in re.finditer(r"^\| (\d) \| ([\d–]+)", src, re.M):
        phase_weeks[int(m.group(1))] = parse_weeks(m.group(2))

    body, toc, units = [], [], {}
    used_ids = set()
    list_type = None
    section, section_weeks = "", None
    h3_title, h3_weeks = "", None
    cur = None  # unit whose checklist items are being read
    i = 0

    def close_list():
        nonlocal list_type
        if list_type:
            body.append(f"</{list_type}>")
            list_type = None

    def new_id(base):
        uid, n = base, 2
        while uid in used_ids:
            uid, n = f"{base}-{n}", n + 1
        used_ids.add(uid)
        return uid

    def start_unit(title, weeks, tag):
        nonlocal cur
        t, kind = split_kind(title)
        uid = new_id(slug(title))
        cur = {"id": uid, "title": WEEK_NOTE.sub("", plain(t)), "section": section, "parent": h3_title if tag == "h4" else "",
               "weeks": weeks, "items": [], "lessons": lesson_map.get(uid, []), "topic": False}
        units[uid] = cur
        cls = ' class="proj"' if re.match(r"^([\d.]+ )?Project\b", title) else ""
        body.append(f'<{tag} id="{uid}"{cls}><span class="ht">{inline(t)}{kind}</span>\x01{uid}\x01</{tag}>')

    while i < len(lines):
        s = lines[i].strip()
        if s.startswith("# ") or re.match(r"^\w{3} \d+, \d{4} ·", s):
            i += 1
            continue
        if s.startswith("## "):
            close_list()
            if section:
                body.append("</div></section>")
            section = s[3:]
            sid = new_id(slug(section))
            toc.append((sid, section))
            section_weeks = None
            for nxt in lines[i + 1:i + 4]:
                if nxt.startswith("**"):
                    section_weeks = parse_weeks(nxt.split(".")[0], phase_weeks)
                    break
            h3_title, h3_weeks, cur = "", section_weeks, None
            body.append(f'<section class="sec" id="{sid}"><h2>{inline(section)}</h2><div class="sec-body">')
            i += 1
            continue
        if s.startswith("### "):
            close_list()
            h3_title = plain(split_kind(s[4:])[0])
            h3_weeks = parse_weeks(s[4:], phase_weeks) or section_weeks
            weeks = h3_weeks
            m = re.match(r"^9\.(\d+)", s[4:])
            if section.startswith("AI system design") and m and not parse_weeks(s[4:]):
                weeks = (6 + int(m.group(1)),) * 2  # one design topic per week, 9.1 in week 7
            if section.startswith("Phase 6") and h3_weeks == section_weeks:
                weeks = (15, 16)  # unscheduled Phase 6 reading goes in the ship-it weeks
            start_unit(s[4:], weeks, "h3")
            i += 1
            continue
        if s == "---":
            close_list()
            i += 1
            continue
        if s.startswith("|"):
            close_list()
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            head, rest = rows[0], [r for r in rows[1:] if not re.match(r"^:?-+:?$", r[0])]
            # Week-by-week reading tables: each row is its own topic.
            row_topics = head[0] in ("Week", "Weeks") and len(head) > 1 and head[1] in ("Chapter", "Reading", "Build")
            prefix = {"Chapter": "tlap", "Reading": "maths", "Build": "scratch"}.get(head[1] if len(head) > 1 else "")
            t = '<div class="tbl"><table><thead><tr>' + "".join(f"<th>{inline(c)}</th>" for c in head)
            t += "<th>Lesson</th>" if row_topics else ""
            t += "</tr></thead><tbody>"
            for r in rest:
                cells = "".join(f"<td>{inline(c)}</td>" for c in r)
                if row_topics:
                    uid = new_id(f"{prefix}-{slug(r[0])}")
                    units[uid] = {"id": uid, "title": plain(r[1]), "section": section, "parent": h3_title,
                                  "weeks": parse_weeks(r[0]), "lessons": lesson_map.get(uid, []), "topic": True,
                                  "items": [f"{plain(h)}: {plain(c)}" for h, c in zip(head[2:], r[2:]) if c]}
                    cells += f"<td>\x01{uid}\x01</td>"
                    t += f'<tr id="{uid}">{cells}</tr>'
                else:
                    t += f"<tr>{cells}</tr>"
            body.append(t + "</tbody></table></div>")
            continue
        m = re.match(r"^[-*] \[( |x)\] (.*)$", s)
        if m:
            if list_type != "ul":
                close_list()
                body.append('<ul class="check">')
                list_type = "ul"
            key = f"{cur['id']}:{len(cur['items'])}" if cur else f"x:{slug(m.group(2))}"
            if cur:
                cur["items"].append(plain(m.group(2)))
                cur["topic"] = cur["id"] not in NOT_TOPICS and not re.match(r"^Project\b", cur["title"])
            checked = " checked" if m.group(1) == "x" else ""
            body.append(f'<li><label><input type="checkbox" data-i="{key}"{checked}><span>{inline(m.group(2))}</span></label></li>')
            i += 1
            continue
        m = re.match(r"^[-*] (.*)$", s)
        if m:
            if list_type != "ul":
                close_list()
                body.append('<ul class="plain">')
                list_type = "ul"
            body.append(f"<li>{inline(m.group(1))}</li>")
            i += 1
            continue
        m = re.match(r"^\d+\. (.*)$", s)
        if m:
            if list_type != "ol":
                close_list()
                body.append("<ol>")
                list_type = "ol"
            body.append(f"<li>{inline(m.group(1))}</li>")
            i += 1
            continue
        if not s:
            close_list()
            i += 1
            continue
        close_list()
        m = re.match(r"^\*\*([^*]+)\*\*$", s)
        if m:
            weeks = parse_weeks(m.group(1), phase_weeks) or h3_weeks
            start_unit(m.group(1), weeks, "h4")
        elif re.match(r"^\*\*(Done bar|Resume line to earn|Resume changes|Project)[:*]", s):
            body.append(f'<p class="callout">{inline(s)}</p>')
        else:
            body.append(f"<p>{inline(s)}</p>")
        i += 1
    close_list()
    if section:
        body.append("</div></section>")

    topics = {k: u for k, u in units.items() if u["topic"]}

    def action(uid):
        u = units[uid]
        if not u["topic"] and not u["lessons"]:
            return ""
        prog = f'<span class="prog" data-prog="{uid}"></span>' if u["topic"] and u["items"] and not uid.startswith(("maths-", "tlap-", "scratch-")) else ""
        if u["lessons"]:
            many = len(u["lessons"]) > 1
            links = ('<span class="prog">Lessons</span>' if many else "") + "".join(
                f'<a class="les ready" href="{html.escape(h)}" title="{html.escape(t)}">{"Guide" if h.startswith("projects/") else n if many else "Lesson"} →</a>'
                for n, (h, t) in enumerate(u["lessons"], 1))
        else:
            links = f'<button type="button" class="les todo" data-gen="{uid}">Prepare lesson</button>'
        return f'<span class="act">{prog}{links}</span>'

    page_body = re.sub(r"\x01([^\x01]+)\x01", lambda m: action(m.group(1)), "".join(body))

    # Data for the "this week" panel and the prepare-lesson prompt.
    data = {uid: {"t": u["title"], "s": re.sub(r"\s+\(.*\)$", "", u["section"]), "p": u["parent"],
                  "w": list(u["weeks"]) if u["weeks"] else None, "n": len(u["items"]) if not uid.startswith(("maths-", "tlap-", "scratch-")) else 0,
                  "items": u["items"], "dir": course_dir(u["section"]),
                  "les": [[h, t] for h, t in u["lessons"]]} for uid, u in topics.items()}

    # Sanity checks: every mapped id must exist, every lesson file must exist and be mapped.
    problems = [f"lesson-map.json: unknown topic id '{k}'" for k in lesson_map if k not in units]
    mapped = {h for v in lesson_map.values() for h, _ in v}
    problems += [f"lesson-map.json: missing file {h}" for h in mapped if not (ROOT / h).exists()]
    for f in sorted(ROOT.glob("*/lessons/*.html")) + sorted(ROOT.glob("lessons/*.html")) + sorted(ROOT.glob("dsa/reading/*.html")):
        rel = f.relative_to(ROOT).as_posix()
        if rel not in mapped and not rel.startswith("public/"):
            problems.append(f"not in lesson-map.json: {rel}")

    # Project bars overlap in time, so they are packed into as few lanes as needed. (from, to, text, color, target)
    project_bars = [
        (1, 5, "0 Expense tracker", "c1", "0-8-project-expense-tracker-backend"),
        (2, 3, "1 Analyser", "c6", "project-1-call-analyser"),
        (3, 8, "2 Eval harness", "c2", "project-2-eval-harness"),
        (5, 8, "3 Agent core", "c4", "project-3-agent-core"),
        (6, 12, "4 RAG", "c3", "project-4-hybrid-rag-for-your-voice-copilot-covers-both-l4-c"),
        (13, 16, "5 Production layer", "c7", "project-5-harden-your-production-agent"),
        (15, 16, "6 Voice", "c5", "project-6-open-source-voice-agent-benchmark"),
        (12, 16, "7 From scratch", "c9", "From scratch"),
        (17, 22, "Interview prep", "c8", "Interview prep"),
    ]
    FULL = {"1 Analyser": "1 Call analyser", "6 Voice": "6 Voice layer"}
    project_lanes = [(("Projects", "overlapping builds") if n == 0 else ("", "")) + (segs,)
                     for n, segs in enumerate(pack_lanes(project_bars))]

    # Other lanes: one thing at a time per lane, so nothing overlaps. (label, sub-label, [(from, to, text, color, target)])
    lanes = project_lanes + [
        ("DSA", "NeetCode, every week", [
            (1, 6, "Basics", "c9", "b-dsa-neetcode-150-3-4-sessions-a-week"),
            (7, 10, "Trees, heaps", "c9", "trees"),
            (11, 14, "Backtrack, graphs", "c9", "graphs"),
            (15, 18, "DP", "c9", "1-d-dynamic-programming"),
            (19, 20, "Greedy", "c9", "greedy"),
            (21, 22, "Revise", "c9", "b-dsa-neetcode-150-3-4-sessions-a-week")]),
        ("System design", "classic, then AI", [
            (3, 6, "Classic", "c7", "classic-system-design"),
            (8, 14, "AI design topics", "c7", "AI system design")]),
        ("Machine coding", "low-level design", [(13, 16, "5 problems", "c7", "low-level-design-and-machine-coding")]),
        ("Applications", "three waves", [
            (9, 10, "Wave 1", "c8", "15-0-applications-and-the-readiness-gate"),
            (11, 13, "Wave 2", "c8", "15-0-applications-and-the-readiness-gate"),
            (14, 22, "Wave 3, then interviews", "c8", "15-0-applications-and-the-readiness-gate")]),
    ]

    problems += [f"lanes: overlap in {name}" for name, _, segs in lanes
                 if any(x[1] >= y[0] for x, y in zip(sorted(segs), sorted(segs)[1:]))]

    def anchor(ref):
        if ref in units:
            return ref
        for sid, t in toc:
            if t.startswith(ref):
                return sid
        return ref

    LAST_DAY_WEEK = 6  # last day at work: 22 Jan 2027
    g = ['<div class="gantt" role="img" aria-label="22-week timeline: overlapping project builds, with DSA, design and applications beside them">',
         '<div class="g-lab"></div>' + "".join(
             f'<div class="g-wk" data-wk="{w}" style="grid-column:{w + 1}">{w}<small>{wdate(w)}</small></div>' for w in range(1, WEEKS + 1))]
    r = 2
    g.append(f'<div class="g-lab" style="grid-row:{r}"><b>Your hours</b><span>a week</span></div>')
    g.append(f'<div class="g-band" style="grid-row:{r};grid-column:2/{LAST_DAY_WEEK + 2}">about 16 h · still at work</div>')
    g.append(f'<div class="g-band full" style="grid-row:{r};grid-column:{LAST_DAY_WEEK + 2}/{WEEKS + 2}">about 40 h · full-time from 26 Jan</div>')
    r += 1
    for name, sub, segs in lanes:
        g.append(f'<div class="g-lab" style="grid-row:{r}"><b>{name}</b><span>{sub}</span></div>')
        for a_, b_, text, c, ref in segs:
            link = anchor(ref)
            g.append(f'<a class="g-bar {c}" style="grid-row:{r};grid-column:{a_ + 1}/{b_ + 2}" href="#{link}" title="{html.escape(name or "Projects")}: {FULL.get(text, text)}, weeks {a_}–{b_}">{html.escape(text)}</a>')
        r += 1
    g.append(f'<div class="g-lab" style="grid-row:{r}"><b>Maths</b><span>about 12 h in all</span></div>')
    for uid, u in topics.items():
        if uid.startswith("maths-") and u["weeks"]:
            a_, b_ = u["weeks"]
            g.append(f'<a class="g-dot" href="#{uid}" style="grid-row:{r};grid-column:{a_ + 1}/{b_ + 2}" title="Week {a_}: {html.escape(u["title"])}"><i></i></a>')
    r += 1
    g.append(f'<div class="g-now" style="grid-row:1/{r};grid-column:2"></div>')
    g.append(f'<div class="g-last" style="grid-row:1/{r};grid-column:{LAST_DAY_WEEK + 1}"></div>')
    g.append(f'<div class="g-mark" style="grid-row:1/{r};grid-column:{APPLY_WEEK + 1}"></div></div>')

    week_pages = " · ".join(f'<a href="weeks/{p.name}">{int(p.stem.split("-")[1])}</a>' for p in sorted((ROOT / "weeks").glob("week-*.html")))
    nav = "\n".join(f'<a href="#{sid}">{inline(t)}</a>' for sid, t in toc)
    ready = sum(1 for u in topics.values() if u["lessons"])
    week_tasks = {int(p.stem.split("-")[1]): p.read_text().count("data-k=") for p in (ROOT / "weeks").glob("week-*.html")}

    page = TEMPLATE.format(
        gantt="\n".join(g), nav=nav, body=page_body, week_pages=week_pages,
        n_topics=len(topics), n_ready=ready,
        data=json.dumps(data, ensure_ascii=False).replace("</", "<\\/"),
        week_tasks=json.dumps(week_tasks),
        start=START.isoformat(), weeks=WEEKS,
    )
    OUT.write_text(page)
    print(f"start.html: {len(toc)} sections, {len(topics)} topics, {ready} with lessons")
    for p in problems:
        print("WARN", p, file=sys.stderr)
    return units


TEMPLATE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Study Dashboard</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
:root {{
  --bg: #F3F6F7; --surface: #FFFFFF; --ink: #15222C; --muted: #5A6B77; --rule: #D7E0E5;
  --accent: #1D5E86; --accent-soft: #DCEAF3; --grid: #E6ECEF; --ok: #2F7A4F; --ok-soft: #DDF0E4;
  --c1:#5B7A99; --c2:#2F8F83; --c3:#C27C2C; --c4:#7A5BA6; --c5:#B5546A; --c6:#4F7F3A; --c7:#3C6FB0; --c8:#8A6D3B; --c9:#7B8892; --cm:#D2492F;
  --display: "Bricolage Grotesque", "Avenir Next", system-ui, sans-serif;
  --body: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
  --mono: "IBM Plex Mono", ui-monospace, Menlo, monospace;
  color-scheme: light;
}}
@media (prefers-color-scheme: dark) {{ :root:not([data-theme="light"]) {{
  --bg:#0F1519; --surface:#161F25; --ink:#DDE6EB; --muted:#93A4AF; --rule:#2A3740; --accent:#7DB8DE; --accent-soft:#1C3242; --grid:#1D282F; --ok:#7CC79A; --ok-soft:#173225;
  --c1:#7F9BB8; --c2:#4DB3A5; --c3:#DB9A4F; --c4:#A487CC; --c5:#D57A8F; --c6:#78A862; --c7:#6E9BD6; --c8:#B89764; --c9:#8796A1; --cm:#F0715A; color-scheme: dark; }} }}
* {{ box-sizing: border-box; }}
html {{ scroll-behavior: smooth; }}
@media (prefers-reduced-motion: reduce) {{ html {{ scroll-behavior: auto; }} }}
body {{ margin: 0; background: var(--bg); color: var(--ink); font: 15px/1.6 var(--body); }}
.wrap {{ max-width: 1180px; margin: 0 auto; padding: 40px 16px 80px; }}
header h1 {{ font: 800 clamp(2rem, 5vw, 3.2rem)/1.05 var(--display); letter-spacing: -0.02em; margin: 0 0 10px; }}
.lede {{ color: var(--muted); max-width: 66ch; margin: 0 0 22px; }}
.facts {{ display: flex; flex-wrap: wrap; gap: 8px 22px; font: 500 13px/1.4 var(--mono); color: var(--muted); margin-bottom: 28px; }}
.facts b {{ color: var(--ink); font-weight: 500; }}
.panel {{ background: var(--surface); border: 1px solid var(--rule); border-radius: 10px; padding: 18px 18px 14px; margin-bottom: 20px; }}
.panel-h {{ display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 16px; align-items: baseline; margin-bottom: 12px; }}
.panel-h h2 {{ font: 700 1.05rem/1.2 var(--display); margin: 0; }}
.legend {{ font: 12px/1.4 var(--mono); color: var(--muted); display: flex; gap: 14px; flex-wrap: wrap; }}
.legend i {{ display: inline-block; width: 10px; height: 10px; vertical-align: -1px; margin-right: 5px; }}
.scroll {{ overflow-x: auto; }}
.gantt {{ display: grid; grid-template-columns: minmax(170px, 1.3fr) repeat(22, minmax(26px, 1fr)); grid-auto-rows: 30px; grid-template-rows: 40px; min-width: 780px; font: 12px/1 var(--mono); }}
.g-wk {{ grid-row: 1; text-align: center; align-self: center; color: var(--muted); font-variant-numeric: tabular-nums; }}
.g-wk small {{ display: block; font-size: 9px; margin-top: 3px; opacity: .8; white-space: nowrap; }}
.g-wk.now {{ color: var(--cm); font-weight: 500; }}
.g-lab {{ grid-column: 1; display: flex; flex-direction: column; justify-content: center; padding-right: 10px; color: var(--ink); text-decoration: none; line-height: 1.15; }}
.g-lab b {{ font: 600 12px/1.2 var(--body); }}
.g-lab span {{ color: var(--muted); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }}
a.g-lab:hover b {{ color: var(--accent); }}
.g-bar {{ margin: 6px 2px; border-radius: 4px; color: #fff; display: flex; align-items: center; padding-left: 7px; text-decoration: none; font-size: 11px; z-index: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }}
.g-bar:hover, .g-bar:focus-visible {{ filter: brightness(1.1); outline: 2px solid var(--ink); outline-offset: 1px; }}
.c1{{background:var(--c1)}} .c2{{background:var(--c2)}} .c3{{background:var(--c3)}} .c4{{background:var(--c4)}} .c5{{background:var(--c5)}} .c6{{background:var(--c6)}} .c7{{background:var(--c7)}} .c8{{background:var(--c8)}} .c9{{background:var(--c9)}} .cm{{background:var(--cm)}}
.g-chip {{ margin: 5px 1px; border: 1px solid var(--cm); color: var(--cm); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 10px; white-space: nowrap; overflow: hidden; z-index: 1; background: var(--surface); text-decoration: none; }}
.g-now {{ border-left: 2px solid var(--cm); margin-left: 50%; pointer-events: none; z-index: 2; }}
.g-mark {{ border-left: 2px dashed var(--muted); pointer-events: none; opacity: .7; }}
.g-last {{ border-right: 2px solid var(--c3); pointer-events: none; z-index: 2; }}
.g-band {{ margin: 5px 2px; border: 1px solid var(--rule); border-radius: 4px; color: var(--muted); display: flex; align-items: center; justify-content: center; font-size: 10px; white-space: nowrap; overflow: hidden; }}
.g-band.full {{ color: var(--ink); border-color: var(--c3); }}
.g-dot {{ display: flex; align-items: center; justify-content: center; z-index: 1; text-decoration: none; }}
.g-dot i {{ width: 12px; height: 12px; border-radius: 50%; background: var(--cm); display: block; }}
.g-dot:hover i {{ outline: 2px solid var(--ink); outline-offset: 1px; }}

/* This week */
.wk-nav {{ display: flex; align-items: center; gap: 8px; font: 500 13px var(--mono); }}
.wk-nav button {{ font: inherit; background: var(--bg); color: var(--ink); border: 1px solid var(--rule); border-radius: 6px; width: 30px; height: 28px; cursor: pointer; }}
.wk-nav button:hover {{ border-color: var(--accent); }}
.wk-nav .lbl {{ min-width: 13ch; text-align: center; }}
.wk-grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 14px 22px; }}
.wk-grp h3 {{ font: 500 11px/1.3 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: var(--muted); margin: 0 0 6px; }}
.wk-grp ul {{ list-style: none; margin: 0; padding: 0; }}
.wk-grp li {{ display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; padding: 6px 0; border-top: 1px solid var(--rule); }}
.wk-grp li a.t {{ flex: 1 1 16ch; min-width: 0; color: var(--ink); text-decoration: none; line-height: 1.3; }}
.wk-grp li a.t:hover {{ color: var(--accent); }}
.wk-grp li.done a.t {{ color: var(--muted); text-decoration: line-through; }}
.wk-sum {{ font: 13px var(--mono); color: var(--muted); margin: 0 0 12px; }}

/* Lesson actions */
.act {{ display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-left: auto; }}
.les {{ font: 500 11.5px/1 var(--mono); padding: 6px 9px; border-radius: 99px; text-decoration: none; white-space: nowrap; cursor: pointer; }}
.les.ready {{ background: var(--ok-soft); color: var(--ok); border: 1px solid transparent; }}
.les.ready:hover {{ border-color: var(--ok); }}
.les.todo {{ background: transparent; color: var(--accent); border: 1px dashed var(--accent); }}
.les.todo:hover {{ background: var(--accent-soft); border-style: solid; }}
.prog {{ font: 11.5px var(--mono); color: var(--muted); font-variant-numeric: tabular-nums; white-space: nowrap; }}
.prog.full {{ color: var(--ok); }}

.layout {{ display: grid; grid-template-columns: 230px minmax(0, 1fr); gap: 40px; margin-top: 40px; }}
nav.toc {{ position: sticky; top: 16px; align-self: start; max-height: calc(100vh - 32px); overflow: auto; display: flex; flex-direction: column; gap: 2px; font-size: 13px; }}
nav.toc .toc-h {{ font: 500 11px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }}
nav.toc a {{ color: var(--muted); text-decoration: none; padding: 5px 10px; border-left: 2px solid var(--rule); line-height: 1.3; }}
nav.toc a:hover, nav.toc a.on {{ color: var(--ink); border-left-color: var(--accent); background: var(--accent-soft); }}
main {{ min-width: 0; }}
.sec {{ padding-top: 8px; margin-bottom: 44px; scroll-margin-top: 16px; }}
.sec h2 {{ font: 800 1.7rem/1.15 var(--display); letter-spacing: -0.01em; margin: 0 0 14px; padding-bottom: 10px; border-bottom: 2px solid var(--ink); }}
.sec-body {{ max-width: 82ch; }}
main h3, main h4 {{ display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; scroll-margin-top: 16px; }}
main h3 {{ font: 600 1.08rem/1.3 var(--body); margin: 28px 0 8px; }}
main h4 {{ font: 600 .95rem/1.3 var(--body); margin: 20px 0 6px; }}
.ht {{ display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; }}
h3.proj {{ background: var(--accent-soft); border-radius: 8px; padding: 10px 12px; margin-top: 32px; }}
:target {{ animation: hl 1.6s ease-out; }}
@keyframes hl {{ from {{ background: var(--accent-soft); }} }}
.kind {{ font: 500 10.5px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; padding: 4px 7px; border-radius: 99px; border: 1px solid var(--rule); color: var(--muted); }}
.kind.core {{ background: var(--accent); color: var(--surface); border-color: var(--accent); }}
.kind.known {{ background: var(--grid); }}
.kind.iv {{ border-color: var(--cm); color: var(--cm); }}
p {{ margin: 8px 0; }}
p.callout {{ border-left: 3px solid var(--accent); padding: 4px 0 4px 12px; }}
ul, ol {{ margin: 6px 0 10px; padding-left: 22px; }}
ul.check {{ list-style: none; padding-left: 0; }}
ul.check li {{ padding: 2px 0; }}
ul.check label {{ display: flex; gap: 10px; align-items: flex-start; cursor: pointer; }}
ul.check input {{ margin: 5px 0 0; width: 15px; height: 15px; accent-color: var(--accent); flex: none; }}
ul.check input:checked + span {{ color: var(--muted); text-decoration: line-through; text-decoration-color: var(--rule); }}
li {{ margin: 2px 0; }}
a {{ color: var(--accent); }}
code {{ font: .88em var(--mono); background: var(--grid); padding: 1px 5px; border-radius: 4px; }}
.tbl {{ overflow-x: auto; margin: 12px 0 16px; border: 1px solid var(--rule); border-radius: 8px; background: var(--surface); }}
table {{ border-collapse: collapse; width: 100%; font-size: 13.5px; }}
th, td {{ text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid var(--rule); }}
th {{ font: 500 11px/1.3 var(--mono); letter-spacing: .05em; text-transform: uppercase; color: var(--muted); background: var(--bg); }}
tr:last-child td {{ border-bottom: 0; }}
td:first-child {{ white-space: nowrap; font-variant-numeric: tabular-nums; }}
tr.now td:first-child {{ color: var(--cm); font-weight: 600; }}
a:focus-visible, button:focus-visible {{ outline: 2px solid var(--accent); outline-offset: 2px; }}

dialog {{ border: 1px solid var(--rule); border-radius: 12px; background: var(--surface); color: var(--ink); width: min(640px, calc(100vw - 32px)); padding: 20px; }}
dialog::backdrop {{ background: rgba(10, 20, 28, .45); }}
dialog h2 {{ font: 700 1.15rem/1.25 var(--display); margin: 0 0 6px; }}
dialog p {{ color: var(--muted); margin: 0 0 12px; }}
dialog textarea {{ width: 100%; height: 240px; font: 12.5px/1.5 var(--mono); color: var(--ink); background: var(--bg); border: 1px solid var(--rule); border-radius: 8px; padding: 10px; resize: vertical; }}
dialog .row {{ display: flex; gap: 8px; justify-content: flex-end; align-items: center; margin-top: 12px; }}
dialog .row span {{ margin-right: auto; font: 12px var(--mono); color: var(--ok); }}
dialog button {{ font: 500 13px var(--body); border-radius: 6px; padding: 8px 14px; cursor: pointer; border: 1px solid var(--rule); background: var(--bg); color: var(--ink); }}
dialog button.primary {{ background: var(--accent); border-color: var(--accent); color: var(--surface); }}

@media (max-width: 860px) {{
  .layout {{ grid-template-columns: minmax(0, 1fr); gap: 20px; }}
  nav.toc {{ position: static; max-height: none; flex-direction: row; flex-wrap: wrap; gap: 6px; }}
  nav.toc .toc-h {{ width: 100%; }}
  nav.toc a {{ border: 1px solid var(--rule); border-radius: 99px; padding: 4px 10px; }}
  .wk-grid {{ grid-template-columns: minmax(0, 1fr); }}
}}
</style>
</head>
<body>
<div class="wrap">
<header>
  <h1>Study Dashboard</h1>
  <p class="lede">The whole 22-week plan in one place. Work from <b>This week</b>, tick items as you finish them, and open a topic's lesson. When a topic has no lesson yet, press <b>Prepare lesson</b> and paste the copied prompt into Claude Code in this folder.</p>
  <div class="facts">
    <span>Start <b>Tue 15 Dec 2026</b></span>
    <span>End <b>Mon 17 May 2027</b></span>
    <span>Now <b id="now-wk">week 1</b></span>
    <span>Applications from <b>9 Feb 2027</b> (week 9)</span>
    <span>Last day at work <b>22 Jan 2027</b> (week 6)</span>
    <span><b>{n_ready}</b> of <b>{n_topics}</b> topics have lessons</span>
    <span>Week plans {week_pages}</span>
    <span><a href="index.html">LLM</a> · <a href="python/index.html">Python</a> · <a href="dsa/index.html">DSA</a> · <a href="maths/index.html">Maths</a></span>
  </div>
</header>

<section class="panel" aria-labelledby="wk-h">
  <div class="panel-h"><h2 id="wk-h">This week</h2>
    <div class="wk-nav"><button type="button" id="wk-prev" aria-label="Previous week">‹</button><span class="lbl" id="wk-lbl"></span><button type="button" id="wk-next" aria-label="Next week">›</button></div>
  </div>
  <p class="wk-sum" id="wk-sum"></p>
  <p class="wk-sum" id="wk-plan"></p>
  <div class="wk-grid" id="wk-grid"></div>
</section>

<div class="panel">
  <div class="panel-h"><h2>Timeline</h2>
    <div class="legend"><span><i style="background:var(--cm)"></i>this week</span><span><i style="border-left:2px dashed var(--muted);width:2px"></i>applications open</span><span><i style="border-left:2px solid var(--c3);width:2px"></i>last day at work, 22 Jan</span><span>tap a bar to jump to it</span></div>
  </div>
  <div class="scroll">{gantt}</div>
  <p class="legend" style="margin-top:10px">Follow the <b>This week</b> panel above. Projects overlap; the Python backend is project 0 in weeks 1–5. DSA, design and maths run beside the projects.</p>
</div>

<div class="layout">
  <nav class="toc" aria-label="Contents"><div class="toc-h">Contents</div>{nav}</nav>
  <main>{body}</main>
</div>
</div>

<dialog id="gen">
  <h2 id="gen-h"></h2>
  <p>Paste this into Claude Code, opened in this folder. Claude writes the lesson, links it here and rebuilds this page; then reload.</p>
  <textarea id="gen-text" readonly></textarea>
  <div class="row"><span id="gen-ok"></span><button type="button" id="gen-close">Close</button><button type="button" class="primary" id="gen-copy">Copy prompt</button></div>
</dialog>

<script>
const TOPICS = {data};
const START = new Date('{start}T00:00:00'), WEEKS = {weeks};
const WEEK_TASKS = {week_tasks};
const STORE = 'dash2:items';
let done = {{}};
try {{ done = JSON.parse(localStorage.getItem(STORE) || '{{}}'); }} catch (e) {{}}

const boxes = [...document.querySelectorAll('ul.check input[data-i]')];
boxes.forEach(b => {{ if (b.dataset.i in done) b.checked = done[b.dataset.i]; }});

function progress(id) {{
  const own = boxes.filter(b => b.dataset.i.startsWith(id + ':'));
  return [own.filter(b => b.checked).length, own.length];
}}
function paintProgress() {{
  document.querySelectorAll('[data-prog]').forEach(el => {{
    const [d, n] = progress(el.dataset.prog);
    el.textContent = d + '/' + n;
    el.classList.toggle('full', n > 0 && d === n);
  }});
}}
document.addEventListener('change', e => {{
  const b = e.target.closest('input[data-i]');
  if (!b) return;
  done[b.dataset.i] = b.checked;
  try {{ localStorage.setItem(STORE, JSON.stringify(done)); }} catch (err) {{}}
  paintProgress(); renderWeek();
}});

const today = Math.floor((new Date() - START) / 864e5);
const nowWeek = Math.min(WEEKS, Math.max(1, Math.floor(today / 7) + 1));
let shown = nowWeek;
document.getElementById('now-wk').textContent = today < 0 ? 'starts ' + START.toDateString().slice(4, 10) : 'week ' + nowWeek;
document.querySelector(`.g-wk[data-wk="${{nowWeek}}"]`)?.classList.add('now');
document.querySelector('.g-now').style.gridColumn = nowWeek + 1;
Object.entries(TOPICS).forEach(([id, t]) => {{
  if (t.w && /^(maths|tlap|scratch)-/.test(id) && t.w[0] <= nowWeek && nowWeek <= t.w[1]) document.getElementById(id)?.classList.add('now');
}});

const fmt = d => d.toLocaleDateString('en-GB', {{ day: 'numeric', month: 'short' }});
function el(tag, attrs, text) {{ const e = document.createElement(tag); Object.assign(e, attrs || {{}}); if (text != null) e.textContent = text; return e; }}
function actionFor(id) {{
  const t = TOPICS[id], wrap = el('span', {{ className: 'act' }});
  if (t.n) {{ const [d, n] = progress(id); wrap.append(el('span', {{ className: 'prog' + (d === n ? ' full' : '') }}, d + '/' + n)); }}
  const many = t.les.length > 1;
  if (many) wrap.append(el('span', {{ className: 'prog' }}, 'Lessons'));
  if (t.les.length) t.les.forEach(([h, title], i) => wrap.append(el('a', {{ className: 'les ready', href: h, title }}, (many ? i + 1 : 'Lesson') + ' →')));
  else {{ const b = el('button', {{ type: 'button', className: 'les todo' }}, 'Prepare lesson'); b.dataset.gen = id; wrap.append(b); }}
  return wrap;
}}
function renderWeek() {{
  const a = new Date(START.getTime() + (shown - 1) * 7 * 864e5), b = new Date(a.getTime() + 6 * 864e5);
  document.getElementById('wk-lbl').textContent = 'Week ' + shown + (shown === nowWeek ? ' · now' : '');
  const ids = Object.keys(TOPICS).filter(id => TOPICS[id].w && TOPICS[id].w[0] <= shown && shown <= TOPICS[id].w[1]);
  const groups = new Map();
  ids.forEach(id => {{ const g = TOPICS[id].s; if (!groups.has(g)) groups.set(g, []); groups.get(g).push(id); }});
  const grid = document.getElementById('wk-grid'); grid.replaceChildren();
  let ready = 0, finished = 0;
  groups.forEach((list, name) => {{
    const box = el('div', {{ className: 'wk-grp' }}), ul = el('ul');
    box.append(el('h3', null, name));
    list.forEach(id => {{
      const t = TOPICS[id], [d, n] = progress(id), li = el('li');
      if (t.les.length) ready++;
      if (t.n && d === n) {{ li.className = 'done'; finished++; }}
      li.append(el('a', {{ className: 't', href: '#' + id }}, (t.p && /^(maths|tlap|scratch)-/.test(id) ? t.p.split(' (')[0].replace(/^[A-E]\\. /, '') + ': ' : '') + t.t), actionFor(id));
      ul.append(li);
    }});
    box.append(ul); grid.append(box);
  }});
  document.getElementById('wk-sum').textContent = `${{fmt(a)}} – ${{fmt(b)}} · ${{ids.length}} topics · ${{ready}} lessons ready · ${{finished}} finished`;
  const plan = document.getElementById('wk-plan'), total = WEEK_TASKS[shown];
  if (total) {{
    let st = {{}};
    try {{ st = JSON.parse(localStorage.getItem('teach2:week-' + String(shown).padStart(2, '0')) || '{{}}'); }} catch (e) {{}}
    const n = Object.values(st).filter(Boolean).length;
    plan.replaceChildren('Week plan: ' + n + ' / ' + total + ' tasks done · ', el('a', {{ href: 'weeks/week-' + String(shown).padStart(2, '0') + '.html' }}, 'open week ' + shown));
  }} else plan.textContent = 'No week plan page for week ' + shown + ' yet.';
  document.getElementById('wk-prev').disabled = shown <= 1;
  document.getElementById('wk-next').disabled = shown >= WEEKS;
}}
window.addEventListener('storage', () => renderWeek());
document.addEventListener('visibilitychange', () => {{ if (!document.hidden) renderWeek(); }});
document.getElementById('wk-prev').onclick = () => {{ shown = Math.max(1, shown - 1); renderWeek(); }};
document.getElementById('wk-next').onclick = () => {{ shown = Math.min(WEEKS, shown + 1); renderWeek(); }};

function promptFor(id) {{
  const t = TOPICS[id];
  const where = [t.s, t.p].filter(Boolean).join(' › ');
  const weeks = t.w ? (t.w[0] === t.w[1] ? 'week ' + t.w[0] : 'weeks ' + t.w[0] + '–' + t.w[1]) : 'after the switch';
  return [
    `Prepare the lesson for syllabus topic "${{t.t}}" (dashboard id: ${{id}}).`,
    `Where it sits: ${{where}}, ${{weeks}}.`,
    '',
    'What it must cover (from syllabus.md):',
    ...t.items.map(i => '- ' + i),
    '',
    `Write it as a new lesson in ${{t.dir || 'the course folder that fits'}}, numbered after the last one there, following the style of the existing lessons in this repo (assets/course.css, a "win" box, worked examples, a quiz). Create the folder and its index.html if it doesn't exist yet.`,
    'Follow the "Current rules" in NOTES.md: write the lecture after the project step that needs it, self-contained, ending in a short recall check (no quiz before the project).',
    `Then add it to lesson-map.json under "${{id}}", run: python tools/build_start.py, and fix any WARN lines it prints.`,
  ].join('\\n');
}}
const dlg = document.getElementById('gen'), txt = document.getElementById('gen-text'), ok = document.getElementById('gen-ok');
async function copy() {{
  try {{ await navigator.clipboard.writeText(txt.value); }}
  catch (e) {{ txt.select(); document.execCommand('copy'); }}
  ok.textContent = 'Copied to clipboard';
}}
document.addEventListener('click', e => {{
  const b = e.target.closest('[data-gen]');
  if (!b) return;
  document.getElementById('gen-h').textContent = 'Prepare: ' + TOPICS[b.dataset.gen].t;
  txt.value = promptFor(b.dataset.gen); ok.textContent = '';
  dlg.showModal(); copy();
}});
document.getElementById('gen-copy').onclick = copy;
document.getElementById('gen-close').onclick = () => dlg.close();

const links = [...document.querySelectorAll('nav.toc a')];
const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
const io = new IntersectionObserver(es => es.forEach(e => {{
  if (e.isIntersecting) {{ links.forEach(l => l.classList.remove('on')); map.get(e.target.id)?.classList.add('on'); }}
}}), {{ rootMargin: '0px 0px -70% 0px' }});
document.querySelectorAll('section.sec').forEach(s => io.observe(s));

paintProgress(); renderWeek();
</script>
</body>
</html>
"""

if __name__ == "__main__":
    build()
