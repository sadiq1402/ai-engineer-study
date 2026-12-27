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

## Week 3: evals (7.1, 7.2)
- **Husain, AI Evals: Everything You Need to Know (FAQ)** — https://hamel.dev/blog/posts/evals-faq/ — practitioner FAQ on error analysis, judges and CI, by an author of the course this plan draws on.
- **Husain, Your AI Product Needs Evals** — https://hamel.dev/blog/posts/evals/ — the foundational essay on moving past vibe checks.
- **Anthropic Engineering, Demystifying evals for AI agents** — https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents — primary source for grader types, tasks and trials.
- **Eugene Yan, Product Evals in Three Simple Steps** — https://eugeneyan.com/writing/product-evals/ — practitioner guide with concrete sample sizes and a confidence-interval example.
- **OpenAI, Evaluation best practices** — https://developers.openai.com/api/docs/guides/evaluation-best-practices — vendor guide on eval types and anti-patterns; carries a notice that the OpenAI Evals platform shuts down on 30 Nov 2026.
- **Langfuse, Core Concepts (evaluation)** — https://langfuse.com/docs/evaluation/core-concepts — official docs for the tracing tool used in the Phase 2 project.
- **Shankar et al., Who Validates the Validators?** — https://arxiv.org/abs/2404.12272 — the "criteria drift" paper: you only learn what you want from outputs by grading them.
- **AI Eval Concepts Explained in 15 Minutes (video, 14 min)** — https://www.youtube.com/watch?v=3rlYBCDK0K4 — traces, error analysis, automated evals and traps; week 3.
- **Error Analysis: The Highest ROI Technique (video, 12 min)** — https://www.youtube.com/watch?v=e2i6JbU2R-s — companion to the Field Guide; week 3.
- **Husain, Using LLM-as-a-Judge: A Complete Guide** — https://hamel.dev/blog/posts/llm-judge/ — critique shadowing, binary labels, train/dev/test splits, TPR and TNR, criteria drift; weeks 4–6.
- **Husain, A Field Guide to Rapidly Improving AI Products** — https://hamel.dev/blog/posts/field-guide/ — bottom-up error analysis, data viewers, synthetic data; weeks 4–6.
- **LLM Evals: Common Mistakes (video, 28 min)** — https://www.youtube.com/watch?v=GL0XhAj5LPE — binary labels, overfitting, online tests; weeks 4–6.
- **How to Automate AI Evals (Correctly) (video, 27 min)** — https://www.youtube.com/watch?v=tqUDjc1HzO4 — Shankar on AI-assisted error analysis; weeks 4–6.
- **judgy (library)** — https://github.com/ai-evals-course/judgy — Rogan-Gladen bias correction with bootstrap confidence intervals; read the source, then write your own (week 6). Its assumption is TPR + TNR > 1; a 2026 paper cautions against indiscriminate use: https://arxiv.org/html/2605.06939
- **Evaluating Voice Agents with Kwindla Kramer (video, 28 min)** — https://www.youtube.com/watch?v=PgyJs0jfp_o — relevant to your use case; content unconfirmed (empty description); weeks 7–8.
- **The Evals That Made GitHub Copilot (video, 58 min)** — https://www.youtube.com/watch?v=LwLxlEwrtRA — four eval types, A/B tests, guardrail metrics, LLM-as-judge; weeks 7–8, skip the first 6 minutes.
- **Modern IR Evaluation in the RAG Era (video, 57 min)** — https://www.youtube.com/watch?v=Trps2swgeOg — retrieval metrics and grounding; weeks 9–12, skip the Fresh Stack section.
- **Lenny's Podcast, Why AI evals are the hottest new skill (video, 106 min, optional)** — https://www.youtube.com/watch?v=BsWxPI9UM4c — open and axial coding, code vs judge, testing a judge; skip the intro.
- **How to Ace AI Eval Interview Questions (video, 21 min, optional)** — https://www.youtube.com/watch?v=6RTgIr08LMs — interview prep for weeks 9+.
- **Not needed:** the paid *AI Evals For Engineers & PMs* course ($4,500; next cohort 30 Jan – 27 Mar 2027). Only its CI/CD and adversarial-testing lectures and 200-page reader lack a free equivalent. Skip the tool-comparison, Inspect and Text2SQL videos unless you adopt those tools.

## Week 3: system design framework and LLMOps (9.1, 10.1)
- **Hello Interview: Delivery framework** — https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery — step-by-step answer shape with timings, by former big-tech interviewers.
- **Hello Interview, How to Answer Any System Design Interview (video, 14:22, optional)** — https://www.youtube.com/watch?v=FkLAEAcQXcc — watch 0:51–10:01 and 13:36–end; skip the FAQ at 11:46 on the first pass.
- **ByteByteGo: A framework for system design interviews** — https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews — Alex Xu's four steps with do and don't lists.
- **OpenAI: Optimizing LLM accuracy** — https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy — provider guide on prompting vs RAG vs fine-tuning.
- **Anthropic: Building effective agents** — https://www.anthropic.com/engineering/building-effective-agents — simplest-solution-first, and the loop and cost risks of agents.
- **Chip Huyen: Building a generative AI platform** — https://huyenchip.com/2024/07/25/genai-platform.html — builds the architecture up from the simplest design.
- **Chip Huyen: Common pitfalls when building generative AI applications** — https://huyenchip.com/2025/01/16/ai-engineering-pitfalls.html — over-complexity and weak evals.
- **Databricks: LLMOps glossary** — https://www.databricks.com/glossary/llmops — vendor definition of LLMOps vs MLOps.
- **Google Cloud: GenOps** — https://cloud.google.com/blog/products/ai-machine-learning/learn-how-to-build-and-scale-generative-ai-solutions-with-genops — why MLOps alone is not enough for generative AI.
- **Microsoft: Design and develop a RAG solution** — https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide — request flow vs data pipeline.
- **Chen, Zaharia, Zou: How is ChatGPT's behavior changing over time?** — https://arxiv.org/abs/2307.09009 — measured drift in a hosted service that looks unchanged.

## Week 3: Python functions and scope (P5, P6)
- **Python tutorial 4.9, More on Defining Functions** — https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions — defaults, keyword and positional arguments, special parameters, lambda.
- **Python tutorial 9.2, Scopes and Namespaces** — https://docs.python.org/3/tutorial/classes.html#python-scopes-and-namespaces — namespaces, lookup order, the global and nonlocal example.
- **Python language reference, Naming and binding** — https://docs.python.org/3/reference/executionmodel.html#naming-and-binding — normative rules for locals, UnboundLocalError and free variables.
- **PEP 3102, keyword-only arguments** — https://peps.python.org/pep-3102/ — the Final PEP behind the bare `*`.
- **PEP 570, positional-only parameters** — https://peps.python.org/pep-0570/ — the Final PEP behind `/` (Python 3.8).
- **Python Programming FAQ** — https://docs.python.org/3/faq/programming.html — lambdas in a loop, UnboundLocalError and shared defaults.

## Week 3: sliding window (Track B)
- **Python docs: collections (Counter, deque)** — https://docs.python.org/3/library/collections.html — official reference for the two types the lesson uses.
- **NeetCode practice list** — https://neetcode.io/practice — the problem list the syllabus follows.
- **NeetCode videos (optional, only after your own 25-minute attempt)** — Best Time to Buy and Sell Stock https://www.youtube.com/watch?v=1pkOgXD63yU (8:45) · Longest Substring Without Repeating Characters https://www.youtube.com/watch?v=wiGpQwVHdE0 (6:45) · Longest Repeating Character Replacement https://www.youtube.com/watch?v=gqXU1UyA8pk (20:44) · Permutation in String https://www.youtube.com/watch?v=UbyhOgBN834 (19:40) · Minimum Window Substring https://www.youtube.com/watch?v=jSto0O4AJbM (25:41) · Sliding Window Maximum https://www.youtube.com/watch?v=DfljaUwZsOk (15:46)

## Classic system design (design 0002, weeks 3–6)
- **Hello Interview: Core concepts** — https://www.hellointerview.com/learn/system-design/in-a-hurry/core-concepts — load balancer layers, cache-aside, sharding and consistency in one free page. Primary source for the lesson.
- **Hello Interview: Caching, CAP theorem, Sharding** — https://www.hellointerview.com/learn/system-design/core-concepts/caching · …/cap-theorem · …/sharding — free pages; stampede and request coalescing, "would stale data be catastrophic?", shard-key rules. Its Postgres and numbers-to-know pages are partly paywalled.
- **The Twelve-Factor App, VI Processes and VIII Concurrency** — https://12factor.net/processes — stateless, share-nothing processes; sticky sessions are a violation.
- **Amazon Builders' Library: Timeouts, retries and backoff with jitter; Using load shedding to avoid overload** — https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ · https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/ — retry amplification (243x example), jitter, goodput. Both redirect to builder.aws.com.
- **AWS SQS developer guide: standard queues, visibility timeout, dead-letter queues, quotas, FIFO exactly-once processing** — https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html — at-least-once delivery, 30 s default visibility timeout, 5-minute FIFO dedup interval. The FIFO-queues overview page returns no text to automated fetchers.
- **Stripe: Idempotent requests** — https://docs.stripe.com/api/idempotent_requests — idempotency keys, saved results, parameter-mismatch errors.
- **Apache Kafka: Introduction and design** — https://kafka.apache.org/intro · https://kafka.apache.org/42/design/design/ — topics, partitions, offsets, consumer groups, delivery-guarantee definitions.
- **Redis Pub/Sub; Amazon SNS overview; MDN 202 Accepted** — https://redis.io/docs/latest/develop/pubsub/ · https://docs.aws.amazon.com/sns/latest/dg/welcome.html · https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/202 — at-most-once pub/sub, fan-out to queues, the 202 job pattern.
- **PostgreSQL docs: Indexes intro, EXPLAIN, High availability; AWS RDS read replicas; pgvector README** — https://www.postgresql.org/docs/current/indexes-intro.html · …/using-explain.html · …/high-availability.html · https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html · https://github.com/pgvector/pgvector
- **ByteByteGo: Back-of-the-envelope estimation; Design a rate limiter** — https://bytebytego.com/courses/system-design-interview/back-of-the-envelope-estimation · …/design-a-rate-limiter — 2010 latency table (dated), token bucket and window algorithms.
- **Anthropic docs: Rate limits, Prompt caching, Pricing, Batch processing** — https://platform.claude.com/docs/en/api/rate-limits — figures change often; re-read before any real estimate.
- **Martin Kleppmann, *Designing Data-Intensive Applications* (book, optional)** — standard deep reference for replication, partitioning and delivery semantics. Not used for claims in lesson 0002.

## Week 4: offline vs online evals, Postgres, stack, production-ready (7.3, 0.4, 10.2)
- **Langfuse: evaluation core concepts; evaluating production traffic; alerts** — https://langfuse.com/docs/evaluation/core-concepts · …/get-started/evaluate-production-traffic · https://langfuse.com/docs/observability/features/alerts — offline vs online, sampling rules, alert thresholds.
- **Eugene Yan, Product Evals in Three Simple Steps** — https://eugeneyan.com/writing/product-evals/ — the interval-for-a-pass-rate example used in Evals 0003 (fetch with curl if a tool fails).
- **PostgreSQL docs: constraints, INSERT (ON CONFLICT), numeric types, joins, transactions** — https://www.postgresql.org/docs/current/ddl-constraints.html · …/sql-insert.html · …/datatype-numeric.html · …/tutorial-join.html · …/tutorial-transactions.html
- **SQLite docs: datatypes, upsert, foreign keys** — https://www.sqlite.org/datatype3.html · https://www.sqlite.org/lang_upsert.html · https://www.sqlite.org/foreignkeys.html — and Pyodide's note that sqlite3 is an unvendored stdlib module: https://pyodide.org/en/0.26.4/usage/wasm-constraints.html
- **FastAPI: SQL databases; dependencies with yield** — https://fastapi.tiangolo.com/tutorial/sql-databases/ · https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/ — the official approach (SQLModel) and the per-request session pattern.
- **SQLAlchemy 2.0 docs: session basics, relationship loading, pooling; Alembic tutorial and autogenerate; psycopg 3 usage and pool** — https://docs.sqlalchemy.org/en/20/orm/session_basics.html · https://alembic.sqlalchemy.org/en/latest/tutorial.html · https://www.psycopg.org/psycopg3/docs/advanced/pool.html
- **Python docs: classes tutorial, dataclasses, errors tutorial, contextlib** — https://docs.python.org/3/tutorial/classes.html · https://docs.python.org/3/library/dataclasses.html · https://docs.python.org/3/tutorial/errors.html · https://docs.python.org/3/library/contextlib.html
- **Python docs: lists as stacks; collections.deque** — https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks · https://docs.python.org/3/library/collections.html#collections.deque
- **Anthropic: model ids and versions; model deprecations; OpenAI deprecations** — https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions · …/model-deprecations · https://developers.openai.com/api/docs/deprecations — pinned ids, retirement notice; re-check dates before relying on them.
- **The Twelve-Factor App, III Config; uv lock and sync docs; pydantic-settings** — https://12factor.net/config · https://docs.astral.sh/uv/concepts/projects/sync/ · https://pydantic.dev/docs/validation/latest/concepts/pydantic_settings/
- **Langfuse metadata, sessions, tags and release/version; OpenTelemetry GenAI conventions (status: Development)** — https://langfuse.com/docs/observability/features/metadata · https://github.com/open-telemetry/semantic-conventions-genai
- **LLM Evals: Common Mistakes (video, 28 min)** — https://www.youtube.com/watch?v=GL0XhAj5LPE — already listed under week 3 for weeks 4–6; scheduled in week 4.

## Project 0 guide (weeks 1–5), checked 14 Dec 2026
- **uv, working on projects; `uv init`; adding dependencies; `uv run`** — https://docs.astral.sh/uv/guides/projects/ · https://docs.astral.sh/uv/concepts/projects/init/ · https://docs.astral.sh/uv/concepts/projects/dependencies/ · https://docs.astral.sh/uv/concepts/projects/run/ — setup commands in the guide; `--no-package` and the `app/` plus `tests/` layout are course choices, run and seen working with uv 0.13.10.
- **FastAPI tutorial: first steps, request body, handling errors, response status code, testing** — https://fastapi.tiangolo.com/tutorial/first-steps/ · https://fastapi.tiangolo.com/tutorial/body/ · https://fastapi.tiangolo.com/tutorial/handling-errors/ · https://fastapi.tiangolo.com/tutorial/response-status-code/ · https://fastapi.tiangolo.com/tutorial/testing/ — the endpoint, 201, 404 and TestClient patterns. The docs do not state the default status for an invalid body; 422 with a `detail` list was observed on FastAPI 0.168.0.
- **pytest getting started; good integration practices** — https://docs.pytest.org/en/stable/getting-started.html · https://docs.pytest.org/en/stable/explanation/goodpractices.html — test discovery (`test_*.py`, `test_*` functions) and the import-path options (`pythonpath`, `python -m pytest`). The `ModuleNotFoundError: No module named 'app'` on a plain `uv run pytest` was reproduced on Python 3.14.8 with pytest 9.2.0.

## Week 3 chapters (c12, c13, p04, p05, e01, e02), checked 22 Dec 2026
- **Alembic tutorial and operations reference** — https://alembic.sqlalchemy.org/en/latest/tutorial.html · https://alembic.sqlalchemy.org/en/latest/ops.html — init, revisions, `op.execute`, upgrade and downgrade (chapter 12).
- **PostgreSQL 18: constraints, numeric types, joins** — https://www.postgresql.org/docs/18/ddl-constraints.html · https://www.postgresql.org/docs/18/datatype-numeric.html · https://www.postgresql.org/docs/18/tutorial-join.html
- **Python: regex how-to and `re`; dataclasses; pytest parametrize** — https://docs.python.org/3.12/howto/regex.html · https://docs.python.org/3.12/library/dataclasses.html · https://docs.pytest.org/en/stable/how-to/parametrize.html (chapter 13).
- **Anthropic docs: errors and retries, rate limits, pricing** — https://platform.claude.com/docs/en/api/errors · https://platform.claude.com/docs/en/api/rate-limits · https://platform.claude.com/docs/en/about-claude/pricing (chapters P4, P5).
- **Husain, error analysis FAQ; Shankar et al., Who Validates the Validators?** — https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html · https://arxiv.org/abs/2404.12272 (chapter E1).
- **Moffatt v. Air Canada, secondary reports** — https://www.pinsentmasons.com/out-law/news/air-canada-chatbot-case-highlights-ai-liability-risks · https://barrysookman.com/2024/02/16/moffatt-v-air-canada-a-misrepresentation-by-an-ai-chatbot/ — the tribunal's own page returned 403.
- **NIST handbook, confidence intervals for a proportion** — https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm — what a small golden set can show (chapter E2).

## NVIDIA Build / NIM API (free dev endpoint, checked 27 Dec 2026)
- **NVIDIA Build — `nvidia/nemotron-3.5-lightning-30b-a3b`** — https://build.nvidia.com/nvidia/nemotron-3.5-lightning-30b-a3b — Fast 30B/3B-active MoE model with free endpoint, structured output and function calling support; OpenRouter reference rate $0.03/$0.10 per 1M tokens.
- **NVIDIA Build — `nvidia/nemotron-3.5-super-vl-120b-a12b`** — https://build.nvidia.com/nvidia/nemotron-3.5-super-vl-120b-a12b — Stronger 124B/12B-active MoE reasoning model with free endpoint, structured output and function calling support; OpenRouter reference rate $0.15/$0.47 per 1M tokens.
- **NVIDIA NeMo Helix — Models and Inference** — https://docs.nvidia.com/nemo-helix/documentation/models-and-inference — Documents `https://integrate.api.nvidia.com/v1` and `NVIDIA_API_KEY`.
- **NVIDIA NIM for LLM and VLM — API Reference** — https://docs.nvidia.com/nim/large-language-models/reference/api-reference — OpenAI-compatible `/v1/chat/completions`, `/v1/models`, and management endpoints.
- **NVIDIA NIM FAQ (Developer Forums)** — https://forums.developer.nvidia.com/t/nvidia-nim-faq/300317 — Free Developer Program prototyping access, rate limits, and non-production terms.
- **NVIDIA NIM Credits Update (Developer Forums)** — https://forums.developer.nvidia.com/t/cannot-find-the-amount-of-credits-left-on-nim-api/337051 — Confirms the fixed credit system was removed in 2025 in favour of rate limits.
