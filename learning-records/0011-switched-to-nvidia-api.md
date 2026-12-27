# 0011 — Switched Project 1 API from Anthropic to NVIDIA Build (27 Dec 2026)

Date: 2026-12-27

## What changed
- Switched Project 1 (`call-analyser`) from the `anthropic` SDK (`ANTHROPIC_API_KEY`, Messages API) to the `openai` SDK (`3.76.1`) pointed at NVIDIA Build's free, OpenAI-compatible NIM endpoint (`https://integrate.api.nvidia.com/v1`, `NVIDIA_API_KEY`).
- Updated `projects/01-call-analyser/guide.html` and chapters `p01`, `p03`, `p04`, `p05`, plus the cost example in `projects/02-eval-harness/chapters/e02-checks-and-the-golden-set.html`.
- Added NVIDIA Build / NIM primary sources to `RESOURCES.md`.
- Left conceptual citations to Anthropic's evaluation guides and engineering blog articles untouched (`p02`, `e01`, `e02`, and earlier module lessons).

## Verified facts (27 Dec 2026)
- Active non-deprecated models on `build.nvidia.com` with Free Endpoint Available and Structured Output Supported: `nvidia/nemotron-3.5-lightning-30b-a3b` (fast 30B/3B-active MoE, OpenRouter ref. $0.03/$0.10 per 1M) and `nvidia/nemotron-3.5-super-vl-120b-a12b` (stronger 124B/12B-active MoE, OpenRouter ref. $0.15/$0.47 per 1M).
- Deprecated (avoided): `meta/llama-3.3-70b-instruct` and `nvidia/nemotron-3-nano-30b-a3b`.
- NVIDIA removed the old fixed credit system in 2025; free access is rate-limited (no prepaid credits required). Trial terms record prompts/outputs to improve services, reinforcing synthetic data only.
- `openai` 3.76.1 uses `httpx2` 2.18.2, defaults to `timeout=600s` read (`5s` connect) and `max_retries=2`, and respects `retry-after` up to 120 s. All P4/P5 tests passed (`12 passed in 1.58s`) in scratch against fakes and `httpx2.MockTransport`.

## Implications
- Learner can now run Project 1 live for $0.00 while still practising the token-cost formula (using partner reference rates) and OpenAI-compatible SDK patterns used widely across providers.
- `make_client()` creates the `OpenAI` client lazily so `pytest` imports `analyser` cleanly without requiring `NVIDIA_API_KEY`.
- Still no live NVIDIA API call made from this machine (no key); live verification happens when the learner runs `first_call.py`.
