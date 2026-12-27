# 0012 — Week 4 built (27 Dec 2026)

Date: 2026-12-27

## What was built
- Reusable visual & notebook components in `assets/`:
  - `assets/visuals.css` (Tufte-matched `.flow-stepper` SVG diagrams and printable half-page `.copy-card` boxes, light/dark + print CSS)
  - `assets/stepper.js` (tiny dependency-free click-through controller for `.flow-stepper`)
- Project 0 (`expense-tracker`) steps 13 & 14:
  - `projects/00-expense-tracker/chapters/c14-ingest-and-duplicates.html` (idempotent `ON CONFLICT ... DO NOTHING RETURNING`, transactions, SVG stepper, Copy Card)
  - `projects/00-expense-tracker/chapters/c15-categories-listing-and-summaries.html` (keyword rules, safe optional `WHERE` filters, `LEFT JOIN`/`COALESCE`/`GROUP BY`/`SUM`, SVG stepper, Copy Card)
- Project 2 (`eval-harness`) step 3:
  - `projects/02-eval-harness/chapters/e03-llm-as-a-judge.html` (binary `pass`/`fail` judge with `critique` before `label` on NVIDIA Build's free API, train/dev/test split, TPR/TNR vs raw agreement trap, MLU-Explain companions, SVG stepper, Copy Card)
- `weeks/week-04.html`: Tue 5 Jan – Mon 11 Jan 2027 (~12 h new core + ~4 h buffer for Week 3 carryover, matching the 16 h/week budget before 22 Jan).
- Updated `projects/00-expense-tracker/guide.html`, `projects/02-eval-harness/guide.html`, `lesson-map.json`, `NOTES.md`, and rebuilt `start.html`.

## Evidence & gaps
- No `walls.md` or learner project folders were present on this machine, so Week 4 has no debrief chapters yet (ask for them before Week 5).
- Verified in scratch: C14/C15 pure Python & SQLite `ON CONFLICT ... RETURNING` semantics, E3 `JudgeVerdict` + `judge_metrics` via `pytest` (`2 passed in 1.04s`).
- Not tested live: no PostgreSQL container or `NVIDIA_API_KEY` available in this environment.
