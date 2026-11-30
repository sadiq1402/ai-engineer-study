# 0003 — Plan rebuilt around interview evidence and the 22 Jan last day

Date: 2026-11-29

## What changed
Two facts and one research pass drove this.
- Last working day is 22 Jan 2027 (week 10), not about 7 Mar. From week 11 the learner is free full-time (planned at about 40 hours a week; weeks 3–10 stay at 16).
- Big tech and GCCs are a real target, so the full ~130-problem DSA list stays.
- Research on how AI-engineer loops work (loop structures, reported questions, job-posting skills, whether Karpathy's course helps hiring) found: application-layer loops reward a defended, evaluated project, a timed build with AI tools allowed, practical coding, DSA at big tech, LLM deep dives with 2–4 levels of follow-up, AI and classic system design and production debugging. Writing attention, a KV cache or backprop from scratch is tested mainly at labs and in ML-engineer and inference roles. Most evidence is prep sites and aggregators; no verified Indian GCC loop reports were found.

Changes to `syllabus.md`:
1. Real-system work (golden set, MCP server, production numbers) must finish by 22 Jan; later projects use public or synthetic data.
2. Design starts in week 3: classic design weeks 3–6, AI topics spread over weeks 3–14, low-level design weeks 13–16 (five problems), practice designs weeks 15–16.
3. New section "From scratch: the interview slice" (weeks 12–16, about 40 hours): micrograd, makemore 1–2, Let's build GPT, tokenizer, plus KV-cache arithmetic, GQA, sampling and a tokens-per-second write-up. It is steps 1, 2, 3, 6 and 7 of the full from-scratch track, pulled forward; steps 4, 5 and the capstone stay after the switch.
4. Maths (Track D) folded into the project blocks, about 12 hours in total, read where it is used.
5. Phase 6 LLMOps folded into the Phase 2 and Phase 4 projects plus a ship-it block in weeks 15–16; Next.js frontend dropped.
6. Cuts: 7.4–7.6 (covered by lessons 1.11–1.12), expense-tracker background worker, external API and private-server deploy, Pipecat, 4.13 / 5.5 / 5.8 / 8.8 reduced to Light.
7. Phase 4 moves to weeks 11–14, voice to weeks 15–16, interview prep to about 10 hours a week from week 11, timed builds weekly from week 11, debugging labs added to 15.5.

## Implications
- Week 2 is unchanged; the week-3 plan (1 Dec) must follow the new schedule.
- Assumed 40 hours a week from week 11; confirm before building week 11.
- Hours through week 16 are roughly 375, about 10 more than the first proposal because the slice includes micrograd and makemore 1–2.
- Lessons for cut topics are not written until after the switch.
