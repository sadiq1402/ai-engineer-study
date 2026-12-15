# 0007 — Week 1 built (15–21 Dec 2026)

Date: 2026-12-14

## What was built
- `projects/00-expense-tracker/guide.html`: the Project 0 guide, steps 1 to 6 (environment, one-page design, health endpoint, POST with validation, GET with 404, tests), each with an outcome, a check and a three-rung hint ladder. New component `assets/guide.css`.
- `weeks/week-01.html`: about 13 h of sessions (project steps plus the DSA groundwork and arrays-and-hashing block), about 3 h of slack.
- The guide is registered on the 0.8 heading in `lesson-map.json`; sources added to `RESOURCES.md`.
- No lectures, as the new rules say for week 1.

## Decisions
- The project lives in the learner's own folder outside this repo, not inside it. Earlier expense-tracker code is reference only.
- Layout: `uv init --no-package`, an `app/` package, a `tests/` folder. The plain `uv run pytest` import failure is left as a planned wall; the guide says to expect it and hides the two fixes behind a "wall" box.
- Storage stays in memory this week; Postgres arrives in weeks 2 and 3.
- DSA keeps its existing lessons first (0003–0005 groundwork, 01 arrays and hashing); it is a separate track, not build-first.
- Every command and output in the guide was run in a scratch project with uv 0.13.10, Python 3.14.8, FastAPI 0.168.0, pytest 9.2.0, httpx 0.29.0, Pydantic 2.14.4.

## Evidence so far
None. No wall log, design page or DSA row exists for the restarted plan, so the zone of proximal development is estimated from the plan, not from the learner. Nothing has been opened in a browser by the learner yet.

## Implications
- Week 2 should start from the learner's `walls.md`. Likely walls: the pytest import error (Python's module search path), uv and virtual environments, Python syntax, Pydantic validation, HTTP status codes.
- Week 2 also starts project 1 (the call analyser, first LLM API calls) and the Postgres steps of project 0.
- Debrief lectures for week 1 walls are written in week 2, not before.
