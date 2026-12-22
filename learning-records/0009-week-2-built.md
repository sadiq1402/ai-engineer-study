# 0009 — Weeks 1 and 2 built chapter-first (19 Dec 2026)

Date: 2026-12-19

## What was built
- Week 1 rewritten: `weeks/week-01.html` and the Project 0 guide, steps 1 to 6, now point to chapters c01 to c07 in `projects/00-expense-tracker/chapters/` (environment and git; modules, types, decorators; HTTP, JSON and the design page; first FastAPI endpoint; request bodies and Pydantic; path parameters and errors; pytest).
- Week 2: `weeks/week-02.html`; Project 0 steps 7 to 10 (Docker and Postgres, SQL and psycopg, the database in FastAPI, tests on a test database) with chapters c08 to c11; Project 1 guide `projects/01-call-analyser/guide.html` with chapters p01 to p03 in `projects/01-call-analyser/chapters/` (calling an LLM API, synthetic data and labels, structured output). Project 1 steps 4 and 5 are week 3.
- `tools/check_chapters.py` checks recall-question option lengths, answer positions, links and the "Checked" box. Rules: `NOTES.md`; method record: 0008.

## Evidence so far
Still none from the learner: no `walls.md`, design page or DSA row exists. Their project folder had only step 1 (scaffold, one commit) on 19 Dec.

## Facts the chapters established (all run or taken from primary docs on 19 Dec)
- FastAPI 0.168.3 returns 422 for malformed JSON and for a missing content-type. A yield dependency closes after the response by default, so a commit can land after the client sees 200; the course uses `Depends(..., scope="function")`.
- pytest: `uv run pytest` fails with `No module named 'app'` unless `pythonpath = ["."]` or `python -m pytest`.
- Anthropic SDK 2.23: `messages.parse` raises on truncated or refused output and hides the stop reason, so the analyser uses `create` with `output_config`. Dev model `claude-haiku-5-5`, comparison `claude-sonnet-5-5` (prices from the official pages on 19 Dec).
- Live API calls could not be made: the Project 1 chapters were run against a local stub shaped like the documented response; they say so.

## Implications
- Week 2 is sized at about 16 hours with no slack, and week 1's unfinished steps take priority.
- Debrief chapters for week 1 walls come in week 3, after the learner reports them.
- Each chapter is longer than planned (about 2,500 to 4,500 words); trim if the learner says it is too much to read.
