# Mission

## Why
Switch jobs into GenAI / AI Engineer roles within ~22 weeks (plan restarted on Tue 15 Dec 2026 and ends Mon 17 May 2027; applications from week 9, Tue 9 Feb 2027, in three waves: 9 Feb, 23 Feb and 16 Mar). The full plan is in `syllabus.md` (phases 0–6, always-on DSA/coding/write-up tracks, system design, interview prep). Learning must hold up in interviews: explain aloud, design under pressure, debug production scenarios. Since 17 Nov 2026 the plan is cut to what job descriptions require; research-engineer depth comes after the switch (learning record 0002). The last working day is Fri 22 Jan 2027 (week 6), so weeks 7–22 run full-time at about 40 hours a week (about 16 before); the plan was rebuilt around what interview loops actually test (learning record 0003) and restarted as project-based teaching on 14 Dec 2026 (learning record 0006).

## How the plan runs (from 14 Dec 2026)
The plan restarted with week 1 on Tue 15 Dec 2026, with no carry-over from the old weeks. It is taught through projects: each step has a self-contained chapter first, then a faded task, then your own build (rules in `NOTES.md`; changed on 19 Dec 2026 after the build-first week 1 left theory out). Project 0 is the expense tracker; projects 1 to 6 are chapters of one shared codebase (a synthetic claim-status voice assistant and the harness that evaluates it); project 7 is standalone.
- Project 0, expense tracker (weeks 1–5): FastAPI, Postgres, tests, Docker Compose, README, written by hand.
- Project 1, call analyser (weeks 2–3): transcript in, validated JSON out, with prompt versions, retries, cost and latency logged.
- Project 2, eval harness (weeks 3–8, public by week 9): golden set, checks, a calibrated LLM judge, tracing, a CI gate.
- Project 3, agent (weeks 5–8): the loop by hand, tools, an MCP server, LangGraph, trajectory checks.
- Project 4, RAG (weeks 6–12): hand-built baseline, then hybrid retrieval, reranking, citations, abstention.
- Project 5, production layer (weeks 13–16): context management, guardrails, red-team set, CI/CD, deploy, design document.
- Project 6, voice layer (weeks 15–16): STT and TTS with LiveKit, then a per-stage latency, success and cost benchmark.
- Project 7, from scratch (weeks 12–16, standalone): micrograd, makemore, a small GPT, a tokenizer, KV-cache and sampler work.

## Success looks like
- I pass the week-9 gate: a LeetCode medium in Python in 25 minutes unaided, the Phase 2 project public with eval numbers, and RAG, the agent loop and my eval setup explained aloud in two minutes each.
- I can design an AI system, a classic system and a machine-coding problem under interview time limits.
- I can explain the maths interviews ask: cosine similarity, SVD intuition for LoRA, precision/recall, cross-entropy and KL, the bootstrap, A/B tests.
- I can write attention, a KV cache and a sampler from a blank file, and do the memory and throughput arithmetic for a model at a given context length (the from-scratch interview slice, weeks 12–16).
- I can debug a planted failure in my own RAG pipeline or agent: locate the failing stage, measure, and fix one change at a time.
- After the switch: I can finish the full from-scratch track (the training-dynamics builds and a GPT capstone with my own tokenizer) and follow the full maths behind fine-tuning, embeddings and clustering. The long-term bar is research-engineer depth.
- I can explain *mechanistically* why an LLM behaves the way it does (hallucination, randomness, prompt sensitivity).
- I can make sound engineering decisions: model choice, sampling settings, context design, when to use retrieval or tools.
- Examples come from GenAI job work (RAG, agents, evals, voice agents, LLM APIs, production debugging), not one specific product.

## Style
Practitioner depth: intuition, hands-on demos and code-level thinking for engineering topics. Before the switch, maths is folded into the project blocks and covers only what interviews ask (syllabus Track D, about 12 hours in total), with lessons following the book sections listed there. The full *Mathematics for Machine Learning*, *All of Statistics* and *Hands-On Machine Learning* track is in "After the switch".

## Curriculum spine (from the learner) — Module 1: LLM foundations
- [x] 1.1 What an LLM is → lesson 0001
- [x] 1.2 Tokenization: chars/words/tokens, IDs; English, numbers, code, emoji, Hindi, code-mixed; cost, context, latency, spelling and arithmetic failures
- [x] 1.3 Inside the model: embeddings → layers; parameter counts; attention, Q/K/V, causal; dense vs MoE; reading "8x7B" cards
- [x] 1.4 How LLMs learn: pretraining; memorization vs generalization; SFT → RLHF/RLAIF/preference opt → safety; why chat models follow, refuse, hedge
- [x] 1.5 Inference: prefill vs decode; TTFT, tok/s, latency; KV cache; why long outputs are slow
- [x] 1.6 Sampling: greedy, temp, top-p/k, max tokens, stop, penalties; task-appropriate randomness; why reasoning models expose fewer knobs
- [x] 1.7 Reasoning models: thinking budgets/effort; where it helps vs wastes; quality/cost/latency; prompting them
- [x] 1.8 Context window: what fills it; context vs knowledge vs memory; truncation, lost-in-the-middle, dilution
- [x] 1.9 Capabilities and failure modes; mechanical hallucination; "how reliably?" not "can it?"
- [x] 1.10 Model landscape: closed/open/managed; sizes/types; cutoffs, pinning, deprecations; licences
- [x] 1.11 Benchmarks and leaderboards: MMLU, GPQA, LMArena; contamination, saturation; shortlist then test
- [x] 1.12 Choosing a model: eight dimensions; define → require → shortlist → test → measure → inspect → choose
