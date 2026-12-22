# 0010 — Week 3 built early (22 Dec 2026)

Date: 2026-12-22

## What was built
- `weeks/week-03.html`: about 17 h of core sessions and about 8 h that open week 4 if not reached.
- Project 0: steps 11 and 12 with chapters c12 (tables, keys, Alembic migrations) and c13 (parsing raw text).
- Project 1: steps 6 and 7 with chapters p04 (retries, timeouts, repair) and p05 (prompt versions, call logging). This completes the project's guide.
- Project 2: new guide with steps 1 and 2, chapters e01 (error analysis) and e02 (checks and golden set).
- `tools/build_start.py` no longer reports the `public/` copies as unregistered lessons.

## Evidence so far
The learner reported on 22 Dec that weeks 1 and 2 are completely done. The work has not been seen: the tracker folder on this machine holds only the step 1 commit, and there is no analyser folder, `walls.md` or labels here. No quiz or wall feedback yet.

## Decisions
- No walls had been reported, so week 3 has no debrief chapters.
- Migrations use Alembic with hand-written SQL, to keep the no-ORM rule and still learn the common tool.
- Database ingest with duplicate handling moves to week 4.

## Implications
- The learner is about a week ahead of the calendar and can start week 3 at once. Keep the calendar as it is.
- Ask for the project folders and `walls.md` before building week 4: review the work, then write debrief chapters.
- Week 4 starts with walls, then whatever is left of week 3, then ingest, categories, stack (DSA) and the LLM judge.
- Nothing was run against a live model API.
