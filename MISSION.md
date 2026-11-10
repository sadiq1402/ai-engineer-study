# Mission

## Why
Switch jobs into GenAI / AI Engineer roles within ~22 weeks (plan starts Tue 10 Nov 2026 and ends Mon 12 Apr 2027; applications from week 9, 5 Jan 2027). The full plan is in `syllabus.md` (phases 0–6, always-on DSA/coding/write-up tracks, system design, interview prep). Learning must hold up in interviews: explain aloud, design under pressure, debug production scenarios.

## Success looks like
- I can build a GPT from a blank file (autograd, tokenizer, transformer, training loop) and explain every part to a beginner. The long-term bar is research-engineer depth; the job switch at week 22 stays the main goal.
- I can follow the maths behind fine-tuning, embeddings and clustering: SVD and low-rank updates, gradients and backprop, cross-entropy and KL, MLE, k-means and GMMs.
- I can explain *mechanistically* why an LLM behaves the way it does (hallucination, randomness, prompt sensitivity).
- I can make sound engineering decisions: model choice, sampling settings, context design, when to use retrieval or tools.
- Examples come from GenAI job work (RAG, agents, evals, voice agents, LLM APIs, production debugging), not one specific product.

## Style
Practitioner depth: intuition, hands-on demos and code-level thinking for engineering topics. Maths is learned properly from the beginning, from *Mathematics for Machine Learning* and *All of Statistics*, then applied with Géron's *Hands-On Machine Learning* (syllabus Track D); lessons follow the books' chapters.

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
