# Resources

## Knowledge
- **Andrej Karpathy, "Intro to Large Language Models" (1 hr talk, 2023)** — https://www.youtube.com/watch?v=zjkBMFhNj_g — Best single overview: LLM as next-token predictor, pretraining vs fine-tuning, "lossy compression of the internet". Primary source for 1.1.
- **3Blue1Brown, "Large Language Models explained briefly"** — https://www.youtube.com/watch?v=LPZh9BOjkQs — 8-min visual explanation of predict → sample → append.
- **Karpathy, "Deep Dive into LLMs like ChatGPT" (3.5 hr, 2025)** — https://www.youtube.com/watch?v=7xTGNNLPyMI — Longer follow-up covering tokenization, pretraining, post-training, hallucination.
- **Brown et al., "Language Models are Few-Shot Learners" (GPT-3, 2020)** — https://arxiv.org/abs/2005.14165 — Evidence that one model does many tasks from the prompt alone.
- **Kaplan et al., "Scaling Laws for Neural Language Models" (2020)** — https://arxiv.org/abs/2001.08361 — Loss falls predictably with parameters, data and compute.
- **Hoffmann et al., "Training Compute-Optimal LLMs" (Chinchilla, 2022)** — https://arxiv.org/abs/2203.15556 — Data and parameters should scale together.
- **Ouyang et al., "Training language models to follow instructions" (InstructGPT, 2022)** — https://arxiv.org/abs/2203.02155 — How post-training turns a text predictor into an assistant.

## Maths (Track D): primary books
- **Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (Cambridge, 2020)**: https://mml-book.github.io/. Primary source for linear algebra, geometry, decompositions, vector calculus, probability, optimization, regression, PCA, GMMs, SVMs. Learner owns it.
- **Wasserman, *All of Statistics* (Springer, 2004)**: primary source for probability, inference, the bootstrap, MLE, hypothesis testing, Bayesian inference, classification. Learner owns it.
- Supplements (only where the books are thin): entropy, cross-entropy and KL: Bishop, *Pattern Recognition and Machine Learning* §1.6 "Information Theory". Visual intuition: 3Blue1Brown, *Essence of Linear Algebra* and *Essence of Calculus* playlists.

- **Aurélien Géron, *Hands-On Machine Learning* (O'Reilly; Scikit-Learn & PyTorch edition 2025, Keras & TensorFlow edition 2022)**: metrics (ch 3) in weeks 7–8 before the switch; the rest of ch 1–9, neural networks and transformers are in the full maths track after the switch. Main source for clustering (ch 9). Learner owns it.

## From scratch (after the switch)
- **Andrej Karpathy, *Neural Networks: Zero to Hero*** (free videos): https://karpathy.ai/zero-to-hero.html. Primary source for the from-scratch track: micrograd, makemore 1–5, Let's build GPT, the tokenizer, reproducing GPT-2.
- Code to compare against after your own rebuild: https://github.com/karpathy/micrograd · https://github.com/karpathy/makemore · https://github.com/karpathy/nanoGPT · https://github.com/karpathy/minbpe
- Papers: Rumelhart et al. 1986, "Learning representations by back-propagating errors" (Nature) · Bengio et al. 2003, "A Neural Probabilistic Language Model" (JMLR) · Ioffe & Szegedy 2015, https://arxiv.org/abs/1502.03167 · van den Oord et al. 2016 (WaveNet), https://arxiv.org/abs/1609.03499 · Radford et al. 2019, "Language Models are Unsupervised Multitask Learners" (GPT-2). Vaswani 2017 and Sennrich 2016 are listed above.

## Problem solving (Track B)
- **V. Anton Spraul, *Think Like a Programmer* (No Starch Press, 2012)**: strategies for attacking unfamiliar problems (restate, reduce, analogy, plan). Read weeks 2–10 alongside DSA; code is C++, read for the thinking. Learner owns it.

## Communities (wisdom)
- **r/LocalLLaMA** — https://www.reddit.com/r/LocalLLaMA/ — Hands-on practitioners running and probing models.
- **Hugging Face forums & Discord** — https://discuss.huggingface.co/ — Engineering questions on models and tooling.

## 1.2 Tokenization
- **Karpathy, "Let's build the GPT Tokenizer" (2 hr, 2024)** — https://www.youtube.com/watch?v=zduSFxRajkE — BPE from scratch; explains spelling, arithmetic and non-English oddities. Primary source for 1.2.
- **Petrov et al., "Language Model Tokenizers Introduce Unfairness Between Languages" (2023)** — https://arxiv.org/abs/2305.15425 — The same content costs many times more tokens in some languages.
- **Tiktokenizer** — https://tiktokenizer.vercel.app/ — Compare tokenizers of different models side by side.
- **Sennrich et al., "Neural Machine Translation of Rare Words with Subword Units" (BPE, 2016)** — https://arxiv.org/abs/1508.07909 — The origin of BPE for NLP.

## 1.5 Inference
- **Hugging Face, Optimizing inference** — https://huggingface.co/docs/transformers/main/en/llm_optims — explains the KV cache, speculative decoding and attention kernels in practical terms
- **Anthropic, Reducing latency** — https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency — defines TTFT and recommends trimming input and output tokens and streaming responses
- **Kwon et al. 2023, PagedAttention / vLLM** — https://arxiv.org/abs/2309.06180 — how serving systems manage KV-cache memory at scale

## 1.4 How LLMs learn
- **InstructGPT** — https://arxiv.org/abs/2203.02155 — canonical SFT → RM → RL pipeline
- **Direct Preference Optimization** — https://arxiv.org/abs/2305.18290 — the DPO paper
- **Constitutional AI** — https://arxiv.org/abs/2212.08073 — RLAIF with written principles, from Anthropic
- **RLAIF vs. RLHF** — https://arxiv.org/abs/2309.00267 — AI feedback can match human feedback
- **Extracting Training Data from LLMs** — https://arxiv.org/abs/2012.07805 — evidence of verbatim memorization
- **Illustrating RLHF (Hugging Face)** — https://huggingface.co/blog/rlhf — readable RLHF explainer

## 1.11 Benchmarks
- **MMLU (Hendrycks 2020)** — https://arxiv.org/abs/2009.03300 — most-cited knowledge benchmark
- **GPQA (Rein 2023)** — https://arxiv.org/abs/2311.12022 — expert science Q&A that can't be answered by web search
- **HumanEval (Chen 2021)** — https://arxiv.org/abs/2107.03374 — code generation
- **SWE-bench (Jimenez 2023)** — https://arxiv.org/abs/2310.06770 — real-repo bug fixing
- **GSM8K (Cobbe 2021)** — https://arxiv.org/abs/2110.14168 — grade-school maths
- **MATH (Hendrycks 2021)** — https://arxiv.org/abs/2103.03874 — competition maths
- **Chatbot Arena (Chiang 2024)** — https://arxiv.org/abs/2403.04132 — method behind LMArena
- **GSM1k (Zhang 2024)** — https://arxiv.org/abs/2405.00332 — evidence of contamination
- **Adding Error Bars to Evals (Miller 2024)** — https://arxiv.org/abs/2411.00640 — confidence intervals for evals
- **Artificial Analysis** — https://artificialanalysis.ai — independent quality, price and speed comparisons

## 1.3 Inside the model
- **Attention Is All You Need (Vaswani 2017)** — https://arxiv.org/abs/1706.03762 — the original transformer paper
- **The Illustrated Transformer (Alammar)** — https://jalammar.github.io/illustrated-transformer/ — clearest visual guide to embeddings, Q/K/V and layers. Primary source for 1.3.
- **3Blue1Brown, Attention in transformers** — https://www.youtube.com/watch?v=eMlx5fFNoYc — attention intuition
- **Outrageously Large Neural Networks (Shazeer 2017)** — https://arxiv.org/abs/1701.06538 — sparsely-gated MoE and the router
- **Mixtral of Experts (Jiang 2024)** — https://arxiv.org/abs/2401.04088 — 8x7B total and active parameters
- **Mixture of Experts Explained (Hugging Face)** — https://huggingface.co/blog/moe — practical MoE and serving trade-offs

## 1.8 Context window
- **Lost in the Middle (Liu 2023)** — https://arxiv.org/abs/2307.03172 — U-shaped effect of where information sits in the context
- **Anthropic docs: Context windows** — https://platform.claude.com/docs/en/build-with-claude/context-windows — what counts toward the window, overflow behaviour
- **Anthropic: Effective context engineering for AI agents** — https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents — the attention budget and curating context

## 1.9 Capabilities and failures
- **Why Language Models Hallucinate (Kalai 2025)** — https://arxiv.org/abs/2509.04664 — hallucination from pretraining statistics and guess-rewarding evals
- **GSM-Symbolic (Mirzadeh 2024)** — https://arxiv.org/abs/2410.05229 — maths reasoning breaks when numbers or clauses change
- **Sensitivity to spurious prompt features (Sclar 2023)** — https://arxiv.org/abs/2310.11324 — formatting-only changes swing accuracy widely

## 1.7 Reasoning models
- **Anthropic: Effort** — https://platform.claude.com/docs/en/build-with-claude/effort — effort levels and adaptive thinking
- **Anthropic: Extended thinking** — https://platform.claude.com/docs/en/build-with-claude/extended-thinking — budget_tokens (deprecated) and migrating
- **OpenAI: Reasoning models guide** — https://developers.openai.com/api/docs/guides/reasoning — reasoning.effort and how reasoning tokens are billed
- **OpenAI: Reasoning best practices** — https://developers.openai.com/api/docs/guides/reasoning-best-practices — keep prompts simple, avoid chain-of-thought prompts
- **Chain-of-Thought Prompting (Wei 2022)** — https://arxiv.org/abs/2201.11903 — the origin of the reasoning-steps idea

## 1.10 Model landscape
- **Anthropic: Model deprecations** — https://platform.claude.com/docs/en/about-claude/model-deprecations — model lifecycle and notice periods
- **OpenAI: Deprecations** — https://developers.openai.com/api/docs/deprecations — shutdown schedule
- **Llama 3 Community License** — https://dev.meta.ai/llama/llama3/license — 700M MAU threshold, attribution and usage restrictions
- **Gemma Terms of Use** — https://ai.google.dev/gemma/terms — prohibited uses that pass to downstream users
- **Apache License 2.0** — https://www.apache.org/licenses/LICENSE-2.0 — permissive licence with an explicit patent grant
- **Hugging Face: Model cards** — https://huggingface.co/docs/hub/model-cards — reading open-model cards
- **Model Cards for Model Reporting (Mitchell 2019)** — https://arxiv.org/abs/1810.03993 — origin of model cards

## 1.6 Sampling
- **The Curious Case of Neural Text Degeneration (Holtzman 2020)** — https://arxiv.org/abs/1904.09751 — introduced nucleus (top-p) sampling. Primary source for 1.6.
- **Anthropic: Thinking, sampling parameters** — https://platform.claude.com/docs/en/build-with-claude/thinking#sampling-parameters — which Claude models reject temperature, top_p and top_k
- **OpenAI: Using the latest model** — https://developers.openai.com/api/docs/guides/latest-model — sampling parameters removed when reasoning is on
- **Hugging Face text generation** — https://huggingface.co/docs/transformers/main_classes/text_generation — generation parameters for open-weight models

## 1.12 Choosing a model
- **Anthropic: Choosing the right model** — https://platform.claude.com/docs/en/about-claude/models/choosing-a-model — start cheap vs strong; build an eval set first
- **Anthropic: Define your success criteria** — https://platform.claude.com/docs/en/test-and-evaluate/define-success — turning "quality" into measurable criteria
- **OpenAI: Model selection guide** — https://developers.openai.com/api/docs/guides/model-selection — keep the lightest setting that meets your quality bar
- **NeetCode sitemap** — https://neetcode.io/sitemap.xml — check problem slugs here (the site returns 200 for any URL)
