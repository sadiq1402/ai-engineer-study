# 0005 — Week 4 built (8–14 Dec 2026)

Date: 2026-12-13

## What was built
- Seven lessons: Python 0010 Classes and dataclasses, 0011 Exceptions and context managers, 0012 SQL and relational modelling, 0013 Postgres from FastAPI; DSA 04 Stack; Evals 0003 Offline vs online; LLMOps 0002 Production-ready apps. Design 0002 sitting 2 reuses the lesson written on 8 Dec.
- `weeks/week-04.html` (about 16 h core, 1 h optional). Reference updates: evals cheat sheet (offline vs online), DSA pattern sheet (stack, monotonic deque), Python glossary and toolkit sheet. New `design/index.html`.
- No new components in `assets/`.

## Decisions
- Classes and exceptions came before SQL because the project needs custom errors, context managers and records. `python/MISSION.md` had P10–P15 ticked from the first version of the plan with no lessons behind them; only P9 and P10 now have lessons, and the other ticks are stale.
- Stack stretch problems (Car Fleet, Largest Rectangle, Sliding Window Maximum) slip to week 5 by default to keep DSA near four hours.
- Docker Compose and the project README slip to week 5, beside the first Docker lesson (0.7).
- Lesson 0013 recommends SQLAlchemy 2.x with psycopg 3 and Alembic, as course reasoning; the learner chooses.

## Evidence so far
No quiz results, DSA log rows or project feedback exist for weeks 3 or 4, so zone of proximal development is estimated from the plan, not from the learner. Every Python cell was run locally; the SQL and Postgres cells were also run on Postgres 18 and under Pyodide in Node, but no page has been clicked through in a browser.

## Implications
- Week 5 should start from the learner's feedback on week 3–4: FastAPI gap-check if step 1 overran, then Docker (0.7), binary search and linked lists, agent core (5.1–5.3) and design sitting 3.
- LLM 0010 and LLMOps 0001 call an alias a moving name; Anthropic's docs say dateless ids from the 4.6 generation are pinned snapshots. LLMOps 0002 states the current rule; those two older lessons may want a note.
- Golden set growth (60 conversations) and the online-loop write-up must finish before 22 Jan.
