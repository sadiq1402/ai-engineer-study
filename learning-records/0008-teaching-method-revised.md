# 0008 — Teaching method revised: chapter first, then fade (19 Dec 2026)

Date: 2026-12-19

## What the learner said
Week 1 handed over a project and said nothing about the theory; the hints pointed at FastAPI and uv documentation. The learner needs the course to be self-sufficient and does not want to search outside it.

## Research used
- Kirschner, Sweller and Clark (2006), minimal guidance fails for novices; expertise reversal: guidance helps novices and becomes redundant as expertise grows.
- Worked-example studies in programming (summarised in the Raspberry Pi Foundation pedagogy guide): example, then partial example, then problem; explain each step so learners do not copy surface details. Evidence is suggestive, not a meta-analysis.
- Kapur's productive failure (Sinha and Kapur 2021 review, 53 studies): helps conceptual understanding, mixed for transfer; not for syntax and tooling.
- Dunlosky et al. (2013): practice testing and distributed practice rate highest.

## Decision
Chapter first, then a faded task, then the learner's own build, then recall questions; spaced recall blocks in later weeks; try-first only for design and judgment topics after a primer. Worked examples use a different domain so project code stays hand-written by the learner. Rules are in `NOTES.md`, `MISSION.md` and `syllabus.md`.

## Consequences
- Week 1 was rewritten with seven chapters; week 2 was built the same way.
- Reading time rises, so project steps move slower and weeks are re-sized.
- Supersedes the "build first, lecture after" part of record 0006.
