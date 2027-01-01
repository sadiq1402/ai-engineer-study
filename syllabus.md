# Complete AI Engineer Syllabus (All Topics)

Oct 30, 2026 · @Md Sadiq Hasan Ansari

## How to use this syllabus

Every topic you need is listed here, in the order to study it, so you don't need to open the roadmap site. The plan takes about 22 weeks, starting Tuesday 15 Dec 2026 and ending Monday 17 May 2027 (weeks run Tuesday to Monday), at about 16 hours a week until your last working day on 22 Jan 2027 (week 6) and about 40 hours a week after it, from week 7 (26 Jan 2027). Start applying in week 9 (from 9 Feb 2027). The core of the plan is done by week 16, so weeks 17–22 go to interviewing.

**Job switch first.** Since 17 Nov 2026 the plan is cut to what employers actually require. The evidence is 25 AI-engineer job descriptions (Aug–Nov 2026, 14 in India, 11 global): backend and LLM APIs appear in 88% of them, agents and tool calling in 80%, evals in 60%, tracing in 56% and system design in 57% of the Indian ones. Maths (16%), classical ML (12%), fine-tuning (8%) and model serving (4%) rarely do. Nothing was deleted: the full maths books, the from-scratch GPT track and the rest moved to "After the switch", where the longer path toward research-grade depth continues.

| Phase | Weeks | Focus | Roadmap level |
| --- | --- | --- | --- |
| 0 | 1–5 | Software engineering fundamentals; Python to Core level; expense tracker backend | L0 |
| 1 | 1–2 | LLM 101, API orchestration, prompt engineering | L1–L3 |
| 2 | 3–8 | Evaluation, observability and agent core (one project) | L7 + eval parts of L10 + core of L5 |
| 3 | 6–12 | RAG (baseline by week 8) | L4 |
| 4 | 11–14 | Rest of agents, context engineering, AI security | L5, L6, L8 |
| 5 | 15–16 | Voice-agent deep dive | L12 voice + extra |
| 6 | 3–16, folded in | LLMOps inside the project phases, plus a ship-it block in weeks 15–16; two parts of managed platforms | L10, L11 (part) |
| Design | 3–16, weekly | AI system design, classic system design, low-level design | L9 + extra |
| Slice | 12–16 | From-scratch interview slice: micrograd, makemore 1–2, GPT, tokenizer, attention, KV cache, memory arithmetic | extra |
| Interview | 9 onward | Applications in three waves; interview prep; timed builds from week 7 | L15 |
| Maths | 2–14 | Folded into the project blocks, about 12 hours in total: vectors, cosine, metrics, bootstrap, tests, entropy, SVD intuition (Track D) | extra |
| Later | After switch | Full maths books, from-scratch GPT, fine-tuning, inference, CUDA, open source | L13 + extra |

**Applications**

- Week 9 (9 Feb): wave 1, warm-up companies
- Week 11 (23 Feb): wave 2, your target companies, voice-AI first
- Week 14 (16 Mar): wave 3, big tech and GCCs, whose loops lean on DSA
- Weeks 17–22: interviewing; study only what interviews expose

Your last working day is 22 Jan 2027 (week 6). From week 7 (26 Jan) you are free full-time, so weeks 7–22 run at about 40 hours a week, and you leave before wave 1 goes out in week 9. Use synthetic or public data; never copy company data or code.

**What interview loops test (research, 29 Nov 2026).** Application-layer loops combine a defended project, a timed build (often with AI tools allowed), practical coding, DSA at big tech and GCCs, LLM deep dives with 2–4 levels of follow-up, AI and classic system design, production-debugging scenarios and behavioural rounds. Writing attention, a KV cache or backprop from a blank file is tested at labs and in ML-engineer and inference roles, so the core plan carries an interview slice of the from-scratch track, not all of it. The evidence is mostly prep sites and aggregators; confirm each loop's stages with the recruiter.

The week-9 readiness gate and the rest of the strategy are in 15.0.

**How each topic is marked**

- **Known:** you use it at work already. Test yourself by explaining it aloud in two minutes; study it only if you can't.
- **Core:** study it properly and build with it.
- **Light:** read once and know the trade-offs.

Every phase ends with a project, a done bar, and one new resume line.

**How every topic is taught**

The bar is high where interviews probe, and lighter everywhere else.

1. **Build it before you import it** for the topics interviews dig into: the agent loop before LangGraph, baseline RAG before LlamaIndex, an eval harness before DeepEval.
2. **Teach it back.** End each topic by explaining it to a beginner, aloud or in writing, with no notes. Two minutes aloud is the interview bar.
3. **Done means rebuilt** for Core topics: you can rebuild it from a blank file, not just follow along. For Light topics, done means you can state the trade-offs.
4. **Read the original paper** only for the big ideas interviews name: attention, RAG, ReAct, LoRA.

**How the plan is taught**

From the restart on 15 Dec 2026 the plan is project-based, and from 19 Dec 2026 each project step is **taught before it is built** (learning record 0008). Each step follows one loop:

1. **Ticket.** The problem in real terms, with the done bar.
2. **Chapter.** A self-contained chapter: the concept, every command and syntax form explained, and a fully worked example in a different domain. Nothing outside the page is needed.
3. **Faded task.** Complete the half-finished example, then build your own step with the hint ladder. Guidance shrinks as you gain skill.
4. **Walls.** A short log of what broke or confused you; it drives debrief chapters.
5. **Recall and spacing.** Chapter questions answered without notes, then repeated in later weeks.
6. **Write-up.** Your Track C write-up plus a two-minute aloud explanation, which replaces the separate teach-back.

Design and judgment topics (schema design, eval design, system design) keep a short try-first step after a primer, because the evidence for problem-solving before instruction is strongest for conceptual topics, not for syntax and tools. Guides have numbered steps, each with an outcome, a check and a hint ladder (hint, design sketch, one small snippet for the single hard part). A guide never gives a full solution to your own project. Chapters stand alone and are fact-checked; outside sources are optional "go deeper". Use synthetic or public data; never copy company data or code.

Each week produces the chapters and guide steps for that week's project steps, the debrief chapters for the walls you logged the week before, and anything a gate or deadline needs sooner. The "0.8 Project — Expense tracker backend" heading is project 0.

The "until week 10" and "from week 11" hour ramps elsewhere in this file describe the old schedule. The jump to about 40 hours a week now happens at week 7.

## Always-on tracks

These tracks run beside whichever phase is active. Until week 10, tracks A–C take about 4–5 hours a week (DSA about 4). From week 11 DSA grows to about 10 hours a week. Track D (maths) is folded into the project blocks, about 12 hours in total.

### A. Coding without AI

- [ ] Debug first: 20–30 minutes with logs, a debugger and prints before asking Claude Code
- [ ] Explain before merging: be able to say why every part of AI-written code exists
- [ ] Rebuild one small piece of your work system by hand each month
- [ ] Write DSA solutions in a plain editor with no autocomplete

### B. DSA (NeetCode 150, 3–4 sessions a week)

About 130 problems by week 20, about 6–7 a week, or roughly two per 30–40 minute session; weeks 21–22 are revision. Bit manipulation, Math & geometry, most of Advanced graphs and the 2-D DP stretch problems moved to after the switch: they rarely come up, even at big tech. If a block runs over, let it run over. From week 11 you are full-time: the pace stays, and the extra hours go to the 1-day and 1-week re-solves and a timed mock every week.

How much DSA you need depends on where you apply. Big tech and GCCs in India (Microsoft, Flipkart, Walmart and similar) keep 2–3 LeetCode-medium rounds, so do the full list. AI-native startups mostly replace DSA with a build round; for them the NeetCode 75 subset is enough.

| Weeks | Block | Problems |
| --- | --- | --- |
| 1–2 | Python toolkit, complexity, arrays & hashing, two pointers | 14 |
| 3–4 | Sliding window, stack | 13 |
| 5–6 | Binary search, linked lists | 18 |
| 7–9 | Trees | 15 |
| 10 | Tries, heaps | 10 |
| 11–12 | Backtracking | 9 |
| 13–14 | Graphs, plus Dijkstra (Network Delay Time) | 14 |
| 15–16 | 1-D dynamic programming | 12 |
| 17–18 | 2-D dynamic programming | 8 |
| 19 | Greedy | 8 |
| 20 | Intervals | 6 |
| 21–22 | Mixed revision: re-solve the problems you logged as mistakes | — |

**How to run each problem**

1. Restate the problem in your own words and write 2–3 examples, including edge cases: empty input, one element, duplicates, negatives.
2. Write it as maths: inputs and outputs as sets, the relation or recurrence that links them, and what stays true at every step (the invariant).
3. Solve a smaller or simpler version first, and look for an analogy to a problem you've already solved.
4. Say the brute force and its time and space complexity aloud.
5. Name the pattern, then the optimisation.
6. Code it by hand in a plain editor. Cap the attempt at 25 minutes; if stuck, read only the approach, close it, and write the code yourself.
7. Trace your edge cases by hand, then state the final complexity.
8. Log the problem, pattern, recognition cue and the mistake you made. Re-solve it from scratch after 1 day and again after 1 week.

Steps 1 and 3 come from Spraul's strategies (*Think Like a Programmer*, ch 1); step 2 treats the problem as maths before it becomes code.

**Problem-solving reading: *Think Like a Programmer* (week 2)**

V. Anton Spraul, *Think Like a Programmer* (No Starch Press, 2012). Only chapters 1–2 before the switch: the 8-step routine above already carries the rest of the book's method. The other chapters are in "After the switch".

| Week | Chapter | Pairs with |
| --- | --- | --- |
| 2 | Ch 1 Strategies for problem solving; ch 2 Pure puzzles | The routine above, used on every problem from now on |

**Week 1 groundwork**

- [ ] Big-O for time and space; amortised cost; recursion depth counts as space
- [ ] Python costs: list append/pop O(1), insert/pop(0) O(n), dict and set lookups O(1) average, sorting O(n log n)
- [ ] Python toolkit: `Counter`, `defaultdict`, `deque`, `heapq` (min-heap; negate values for max), `bisect`, `sorted(key=...)`, `functools.cache`, `''.join` for building strings

**Arrays & hashing (weeks 1–2)**

- Concepts: hash maps for lookup and counting, frequency buckets, prefix and suffix products, sets for existence checks
- Cues: "seen before?", "count", "group by", "pair summing to target"

* [ ] Contains Duplicate, Valid Anagram, Two Sum, Group Anagrams, Top K Frequent Elements, Encode and Decode Strings, Product of Array Except Self, Valid Sudoku, Longest Consecutive Sequence

**Two pointers (weeks 1–2)**

- Concepts: pointers moving inward on sorted input, skipping duplicates, left/right max tracking
- Cues: sorted array, palindromes, pairs or triplets, "in place"

* [ ] Valid Palindrome, Two Sum II, 3Sum, Container With Most Water, Trapping Rain Water

**Sliding window (weeks 3–4)**

- Concepts: fixed vs variable windows, expand right and shrink left, window counts in a hash map, monotonic deque for window max
- Cues: "longest/shortest contiguous substring or subarray with…"

* [ ] Best Time to Buy and Sell Stock, Longest Substring Without Repeating Characters, Longest Repeating Character Replacement, Permutation in String, Minimum Window Substring, Sliding Window Maximum

**Stack (weeks 3–4)**

- Concepts: matching pairs, auxiliary min stack, expression evaluation, monotonic stack for next greater/smaller element
- Cues: nesting, "next greater", "previous smaller", undo-style processing

* [ ] Valid Parentheses, Min Stack, Evaluate Reverse Polish Notation, Generate Parentheses, Daily Temperatures, Car Fleet, Largest Rectangle in Histogram

**Binary search (weeks 5–6)**

- Concepts: lo/hi invariants and off-by-one errors, searching rotated arrays, binary search on the answer (minimum feasible value)
- Cues: sorted input, O(log n) required, "minimum speed or capacity such that…"

* [ ] Binary Search, Search a 2D Matrix, Koko Eating Bananas, Find Minimum in Rotated Sorted Array, Search in Rotated Sorted Array, Time Based Key-Value Store, Median of Two Sorted Arrays

**Linked lists (weeks 5–6)**

- Concepts: dummy head, reversal, fast and slow pointers (Floyd's cycle detection), merging, hash map + doubly linked list for LRU
- Cues: "in place", cycle, middle node, k-th from end

* [ ] Reverse Linked List, Merge Two Sorted Lists, Linked List Cycle, Reorder List, Remove Nth Node From End of List, Copy List with Random Pointer, Add Two Numbers, Find the Duplicate Number, LRU Cache, Merge K Sorted Lists, Reverse Nodes in k-Group

**Trees (weeks 7–9)**

- Concepts: recursive DFS (preorder, inorder, postorder), BFS level order with a queue, BST properties, returning values up the recursion, building trees from traversals
- Cues: "depth", "path", "level", "ancestor", "valid BST"

* [ ] Invert Binary Tree, Maximum Depth of Binary Tree, Diameter of Binary Tree, Balanced Binary Tree, Same Tree, Subtree of Another Tree, Lowest Common Ancestor of a BST, Binary Tree Level Order Traversal, Binary Tree Right Side View, Count Good Nodes in Binary Tree, Validate Binary Search Tree, Kth Smallest Element in a BST, Construct Binary Tree from Preorder and Inorder Traversal, Binary Tree Maximum Path Sum, Serialize and Deserialize Binary Tree

**Tries (week 10)**

- Concepts: prefix trees, end-of-word flags, wildcard search with DFS, tries combined with grid backtracking
- Cues: prefixes, autocomplete, many words searched at once

* [ ] Implement Trie, Design Add and Search Words Data Structure, Word Search II

**Heaps / priority queues (week 10)**

- Concepts: top-k with a size-k heap, two heaps for a running median, scheduling with a max-heap, merging k sorted streams
- Cues: "k largest/closest", "median of a stream", "most frequent next"

* [ ] Kth Largest Element in a Stream, Last Stone Weight, K Closest Points to Origin, Kth Largest Element in an Array, Task Scheduler, Design Twitter, Find Median from Data Stream

**Backtracking (weeks 11–12)**

- Concepts: choose → explore → unchoose, the decision tree, skipping duplicates after sorting, pruning
- Cues: "all combinations / permutations / subsets", "place N items so that…"

* [ ] Subsets, Combination Sum, Combination Sum II, Permutations, Subsets II, Word Search, Palindrome Partitioning, Letter Combinations of a Phone Number, N-Queens

**Graphs (weeks 13–14)**

- Concepts: adjacency lists, DFS and BFS on grids and graphs, visited sets, multi-source BFS, topological sort (Kahn's algorithm, cycle detection), union-find with path compression
- Cues: grids of cells, "connected", "islands", "prerequisites", "shortest number of steps"

* [ ] Number of Islands, Max Area of Island, Clone Graph, Walls and Gates, Rotting Oranges, Pacific Atlantic Water Flow, Surrounded Regions, Course Schedule, Course Schedule II, Graph Valid Tree, Number of Connected Components in an Undirected Graph, Redundant Connection, Word Ladder
* [ ] Dijkstra with a heap: Network Delay Time (weighted edges, "cheapest", "shortest time")

**1-D dynamic programming (weeks 15–16)**

- Concepts: define the state, write the recurrence, set the base cases; top-down memoisation vs bottom-up tables; reducing space to O(1); expand-around-centre for palindromes; LIS; 0/1 knapsack
- Cues: "number of ways", "minimum/maximum", choices at each index that depend on earlier ones

* [ ] Climbing Stairs, Min Cost Climbing Stairs, House Robber, House Robber II, Longest Palindromic Substring, Palindromic Substrings, Decode Ways, Coin Change, Maximum Product Subarray, Word Break, Longest Increasing Subsequence, Partition Equal Subset Sum

**2-D dynamic programming (weeks 17–18)**

- Concepts: grid DP, two-string DP (LCS, edit distance), state machines (stock with cooldown), unbounded knapsack, interval DP, DFS + memo on grids
- Cues: two strings or sequences, a grid, a "state" such as holding vs not holding

* [ ] Unique Paths, Longest Common Subsequence, Best Time to Buy and Sell Stock with Cooldown, Coin Change II, Target Sum, Interleaving String, Longest Increasing Path in a Matrix, Edit Distance

**Greedy (week 19)**

- Concepts: Kadane's algorithm, farthest-reach jumping, proving a greedy choice is safe, counting with a hash map, tracking ranges
- Cues: "maximum subarray", "can you reach", a local best choice that never needs undoing

* [ ] Maximum Subarray, Jump Game, Jump Game II, Gas Station, Hand of Straights, Merge Triplets to Form Target Triplet, Partition Labels, Valid Parenthesis String

**Intervals (week 20)**

- Concepts: sort by start, merge overlaps, count overlaps with a heap of end times, sweep line
- Cues: meetings, time ranges, "overlapping", "minimum rooms"

* [ ] Insert Interval, Merge Intervals, Non-overlapping Intervals, Meeting Rooms, Meeting Rooms II, Minimum Interval to Include Each Query

**Practical coding round (from week 9, one problem a week)**

Many AI-engineer loops replace or supplement a LeetCode round with a practical exercise. Write each by hand, with tests:

- [ ] LRU cache with TTL expiry
- [ ] Token-bucket rate limiter
- [ ] Retry with exponential backoff and jitter
- [ ] Bounded-concurrency async fetcher (`asyncio.Semaphore`)
- [ ] Text chunker with size and overlap
- [ ] Top-k cosine similarity search over vectors with numpy
- [ ] Log parser: aggregate latency percentiles per endpoint
- [ ] Dedupe records by key, keeping the latest
- [ ] Merge overlapping call timestamps into talk-time totals
- [ ] Dependency-ordered task runner (topological sort)

**Revision rhythm (from week 9)**

- [ ] One random re-solve from an earlier block in every session
- [ ] One timed mock every two weeks: two mediums in 45 minutes, talking aloud

### C. Write-ups

Every project gets a README with the same six parts:

1. Problem: what you built and why it's non-trivial
2. Approach: the architecture and key decisions
3. Measurements: tables and graphs
4. Failures: what broke and how you fixed it
5. Result: the one takeaway
6. Reproduce: the exact commands to run it

### D. Maths for ML: folded into the project blocks (about 12 hours in total)

Before the switch, maths is folded into the project blocks and cut to the pieces AI-engineer interviews actually probe: the geometry behind embeddings, enough SVD to explain LoRA, the metrics behind evals, the loss behind training, and the statistics behind "is B really better than A?". Read the section, work two exercises by hand, and say the idea aloud. Lessons in `maths/` sit beside each reading. The full track from *Mathematics for Machine Learning*, *All of Statistics* and *Hands-On Machine Learning* is in "After the switch", unchanged.

- **MML:** Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (Cambridge, 2020). Free PDF: https://mml-book.github.io/
- **AoS:** Larry Wasserman, *All of Statistics* (Springer, 2004)
- **HOML:** Aurélien Géron, *Hands-On Machine Learning*, ch 3

**Done bar per row:** explain the main idea aloud in two minutes, and answer the interview question in the last column without notes.

| Weeks | Reading | Key ideas | Interview question it answers |
| --- | --- | --- | --- |
| 2 | Foundations check; MML ch 1 | Functions, exponents and logs, Σ and Π notation, sets, basic derivatives | The notation everything after uses |
| 6 | MML ch 2–3, vectors, matrices, norms, inner products; read with embeddings (4.3–4.4) | Vectors and matrices as shapes, angles, cosine similarity, projections | "What is an embedding, as a shape?" and "Why cosine and not Euclidean distance for vector search?" |
| 8 | HOML ch 3 performance measures; AoS ch 8 The bootstrap; read while building the eval harness | Confusion matrix, precision, recall, F1, ROC; resampling and confidence intervals | "How do you score an LLM judge or a guardrail?" and "Your eval score went from 81% to 84%. Is that real?" |
| 12 | AoS ch 10 Hypothesis testing, one page | p-values, multiple testing | "How would you A/B test two prompts?" |
| 13 | Entropy, cross-entropy, KL, perplexity (supplement); read with makemore 1 | Next-token loss; the KL term in RLHF and DPO | "What loss does an LLM train on? What does the KL penalty do?" |
| 14 | MML ch 4.5 SVD and low-rank approximation, intuition only; read with the GPT build | A matrix as a sum of rank-1 pieces; keeping the biggest ones | "How does LoRA cut trainable parameters?" |

Each row is read where you use it, so the bootstrap is learned in week 8 while you build the eval harness. **Supplement** marks topics the books cover thinly; use the source listed in `RESOURCES.md`.

## Phase 0 — Software engineering fundamentals (L0)

**Weeks 1–5.** The aim is to make sure you can build, debug and deploy ordinary software without leaning on an agent. The roadmap rates L0 9/10 for interview weight because many AI roles screen you as a software engineer first. Python is the biggest single risk in the plan: 64% of the job descriptions require it (79% in India), most coding rounds are in Python, and you are learning it from zero.

### 0.1 Python for AI engineering (weeks 1–5) — Core

- [ ] Idiomatic Python: functions, classes, modules, comprehensions, exceptions, standard library
- [ ] Data structures: lists, tuples, sets, dicts, iterators, generators, and when to use each
- [ ] Type hints, dataclasses, Pydantic models, static analysis (mypy or pyright)
- [ ] Mutability, references, scope, context managers, common failure modes
- [ ] Files, paths, environment variables, JSON and CSV
- [ ] Sync vs async; async/await for concurrent API calls
- [ ] uv, pyproject.toml, lock files, reproducible environments
- [ ] Structuring code into modules and packages
- [ ] pytest basics; debugging with stack traces, logs and breakpoints
- [ ] **Gate before week 9:** solve a LeetCode medium in Python in 25 minutes without help, and write a FastAPI endpoint with a Pydantic model and a test from a blank file

### 0.2 HTTP, REST and JSON — Known

- [ ] The request/response cycle: URL, method, headers, body, status
- [ ] HTTP methods and idempotency
- [ ] Status codes: 200, 201, 400, 401, 403, 404, 409, 429, 500
- [ ] Headers, path and query params, bodies, content types, cookies
- [ ] REST resource design
- [ ] Auth basics: API keys, bearer tokens, keeping secrets out of URLs and client code
- [ ] Inspecting APIs with curl, Postman or Bruno

### 0.3 FastAPI — Known

- [ ] Routes, params, request bodies, response models
- [ ] Pydantic validation and serialization
- [ ] Dependency injection
- [ ] Consistent error responses; never leaking stack traces
- [ ] Generated OpenAPI docs
- [ ] Sync vs async endpoints; calling external services without blocking
- [ ] Startup/shutdown, config via env vars, middleware
- [ ] Testing endpoints with the test client

### 0.4 Data and persistence — Core

- [ ] Relational modelling: keys, relationships, normalization
- [ ] PostgreSQL SQL: filtering, sorting, grouping, joins, aggregations
- [ ] Indexes and why query design affects performance
- [ ] Connecting Postgres to FastAPI through a driver or ORM
- [ ] Credentials in env vars, not code

### 0.5 Git and collaboration — Known

- [ ] Commits, branches, remotes, diffs, staging
- [ ] Branch → PR → review → merge
- [ ] Commit messages and inspecting history
- [ ] Resolving merge conflicts
- [ ] .gitignore for secrets, envs and generated files
- [ ] A README someone else can follow

### 0.6 AI-assisted development — Light

- [ ] Autocomplete → assistants → agents; AI-assisted engineering vs vibe coding
- [ ] The verification loop: context → generate → read the diff → test → review → accept
- [ ] Minimum useful context; CLAUDE.md as project memory
- [ ] Spec first, then review the plan before the agent edits anything
- [ ] Slash commands, Skills, subagents, MCP, hooks, plugins

### 0.7 Containers and deployment — Core

- [ ] App vs environment vs machine
- [ ] Images, containers, layers, .dockerignore
- [ ] Writing a Dockerfile; ports and env vars; reading container logs
- [ ] Containerising FastAPI and connecting its services
- [ ] Deploying to a reachable URL; production secrets kept separate

### 0.8 Project — Expense tracker backend (weeks 1–5)

The roadmap's capstone lists expense tracking as one of its example domains. It allows a coding agent as long as the deployed product has no AI in it. **Your rule is stricter:** hand-write the backend, because the point is to build coding fluency. This is now your main Python practice project, so it runs through week 4. Its scope is cut to the Python, FastAPI, Postgres, tests and Docker that later phases reuse; the Android UI waits until after the switch.

Write a one-page design first, covering five decisions:

1. Ingestion: SMS alerts, statement CSVs or email alerts
2. Dedupe across banks, using the UPI reference as an idempotency key
3. Parsing in a background worker vs on the device
4. Rule-based categorisation (no LLM yet)
5. Single-user API-key auth

Then build:

- [ ] FastAPI + PostgreSQL with migrations; tables for raw messages, transactions (unique on UPI ref), accounts and categories
- [ ] Endpoints to ingest raw messages, list and filter transactions, fix a category, and return dashboard summaries
- [ ] Parsing, deduping and categorising done inside the ingest request; the background worker is cut
- [ ] Clean handling of validation errors, missing records, external-service failures and unexpected errors
- [ ] Tests, env-var config, structured logging
- [ ] Docker Compose locally; no deployment here, since the AWS deploy is practised in the weeks 15–16 ship-it
- [ ] A README in the Track C format

**Done bar:** it runs from a clean clone with one command, and you can explain every code path without help.

## Phase 1 — LLM 101, API orchestration, prompt engineering (L1–L3)

**Weeks 1–2, alongside Phase 0.** You use most of this every day, so treat it as a gap check: explain each item aloud in two minutes, and study only the ones you can't. L1 is the exception. Screening rounds ask these concepts directly, so make sure every item is solid.

### L1 · LLM 101 — Core for interviews

**1.1 What an LLM is**

- [ ] Next-token prediction: predict → choose → append → repeat
- [ ] What an LLM is not: a database, search engine or deterministic program
- [ ] Why one model can do many tasks; where capability comes from (data, compute, scale, training)

**1.2 Tokenization**

- [ ] Characters vs words vs tokens; token IDs; why tokenizers split text differently
- [ ] Tokens across English, numbers, code, emoji, Hindi and code-mixed text
- [ ] How tokens drive cost, context use, latency, spelling and arithmetic failures

**1.3 Inside the model**

- [ ] Token IDs → embeddings → transformer layers
- [ ] What parameter counts (8B, 70B, 400B+) mean; why bigger isn't automatically better
- [ ] Attention intuition; Q/K/V and causal attention without the maths
- [ ] Dense vs Mixture-of-Experts; routers; total vs active parameters
- [ ] Reading MoE model cards (e.g. "8x7B") for speed, cost and hosting needs

**1.4 How LLMs learn**

- [ ] Pretraining as self-supervised next-token prediction
- [ ] Memorization vs generalization
- [ ] Post-training: SFT → RLHF / RLAIF / preference optimization → safety tuning
- [ ] Why chat models follow instructions, refuse, hedge and ask for clarification

**1.5 Inference**

- [ ] Prefill vs decode
- [ ] Input and output tokens, TTFT, tokens per second, total latency
- [ ] KV cache intuition
- [ ] Why 2,000 output tokens take far longer than 50

**1.6 Sampling**

- [ ] Greedy, temperature, top-p, top-k, max tokens, stop sequences, repetition penalties
- [ ] Low randomness for extraction and classification; high for brainstorming
- [ ] Why reasoning models expose fewer sampling controls

**1.7 Reasoning models and test-time compute**

- [ ] Thinking budgets and reasoning effort
- [ ] Where reasoning helps (maths, coding, planning) and where it's wasted (extraction, rewriting)
- [ ] The quality vs cost vs latency trade-off
- [ ] Prompting them: goal, context, constraints, what good looks like — not "think step by step"

**1.8 Context window**

- [ ] What occupies context: system prompt, history, documents, tool outputs, generated text
- [ ] Context vs model knowledge vs long-term memory
- [ ] Truncation, lost-in-the-middle, context dilution

**1.9 Capabilities and failure modes**

- [ ] Strengths: summarization, extraction, classification, coding, translation, few-shot adaptation
- [ ] Failures: hallucination, arithmetic, brittle reasoning, prompt sensitivity, outdated knowledge, non-determinism
- [ ] Why hallucination happens mechanically
- [ ] Asking "how reliably?" instead of "can it?"

**1.10 Model landscape**

- [ ] Closed API vs open-weight vs managed platforms (Bedrock, Vertex, Azure AI Foundry)
- [ ] Small vs large, dense vs MoE, reasoning vs non-reasoning, text vs multimodal
- [ ] Knowledge cutoffs; pinned versions, snapshots, deprecations
- [ ] Open-weight licences

**1.11 Benchmarks and leaderboards**

- [ ] MMLU, GPQA, coding and maths benchmarks; LMArena and other leaderboards
- [ ] Why rank rarely transfers to your task; contamination and saturation
- [ ] Using leaderboards to shortlist, then testing on your own examples

**1.12 Choosing a model**

- [ ] Eight dimensions: capability, quality, latency, cost, context, modality, privacy and deployment, product features
- [ ] Workflow: define task → requirements → shortlist → test → measure quality, latency and cost → inspect failures → choose

### L2 · Working with LLM APIs — Known

- [ ] 2.1 Messages, roles, stop reasons, usage metadata; stateless APIs; app state vs model context; key safety
- [ ] 2.2 Streaming: TTFT, perceived latency, cancellation, broken streams
- [ ] 2.3 LangChain: chat models, templates, output parsers, runnables; raw SDK vs LangChain
- [ ] 2.4 Structured outputs: JSON Schema and Pydantic; valid JSON vs correct content; generate → validate → repair
- [ ] 2.5 Tool calling: the full loop, tool-call IDs, sequential and parallel calls, malformed arguments
- [ ] 2.6 Tool design: precise names, minimal parameters, arguments as untrusted input, descriptions as context
- [ ] 2.7 Multi-step workflows: sequential, routing, branching, fan-out/fan-in; workflows vs agents
- [ ] 2.8 Async, bounded concurrency and batching vs rate limits
- [ ] 2.9 Robustness: which errors to retry, backoff with jitter, timeouts, model and provider fallbacks
- [ ] 2.10 Cost and observability: per-request tokens, latency, retries and cost; traces across steps
- [ ] 2.11 Other frameworks: LlamaIndex, LangGraph, or a custom layer, and how to choose

### L3 · Prompt engineering — Known

- [ ] 3.1 Prompt anatomy; roles and instruction priority; separating instructions from data
- [ ] 3.2 Zero-shot vs few-shot; example quality, diversity and order; few-shot vs fine-tuning
- [ ] 3.3 Reasoning and decomposition: when it helps and when it doesn't
- [ ] 3.4 System prompts: stable rules vs task instructions; handling missing or out-of-scope input
- [ ] 3.5 Controlling output: prompting vs schema enforcement
- [ ] 3.6 Debugging prompts: a small test set; compare versions on the same cases
- [ ] 3.7 Versioning prompts like code; prompt caching and reusable prefixes
- [ ] 3.8 Prompt-injection basics: wording is not a security boundary

### Project 1 — Call analyser

A small build that replaces the L2 and L3 gap-check practice. Its output feeds project 2's checks and judge.

- [ ] Transcript in, validated JSON out: an LLM API app over your synthetic conversations
- [ ] Structured output with schema validation and repair
- [ ] Prompt versions kept like code, compared on the same cases
- [ ] Retries and timeouts
- [ ] Cost and latency logged per call

**Done bar:** runs over your synthetic conversations; schema failures are repaired or reported; cost per call known. You can also answer every L1 item aloud without notes.

## Phase 2 — Evaluation, observability and agent core (L7, eval parts of L10, core of L5)

**Weeks 3–8. All Core.** This is your biggest resume gap, and it's where you can stand out: the roadmap notes that most candidates answer "how would you know your system works?" weakly. Build it on synthetic voice-agent conversations. Use synthetic or public data; never copy company data or code.

**Agent core moves here (weeks 5–8).** 80% of the job descriptions require agents and tool calling, and you start applying in week 9, so the core of L5 is learned now and built into this phase's project: 5.1 What an agent is, 5.2 ReAct (the loop by hand), 5.3 Tools, 5.4 MCP and 5.7 LangGraph. They stay listed under Phase 4, marked with these weeks. The rest of L5 follows in Phase 4.

### 7.1 Why evals

- [ ] The cost of vibe testing (e.g. the Air Canada chatbot case)
- [ ] Deterministic software tests vs probabilistic LLM systems
- [ ] Model evals vs application evals
- [ ] The workflow: task → criteria → dataset → run → analyse → iterate

### 7.2 Methods

- [ ] Programmatic vs human vs LLM-as-judge
- [ ] Reference-based vs reference-free
- [ ] When you need a golden dataset
- [ ] Matching the method to the behaviour: deterministic, semantic, subjective, operational

### 7.3 Offline vs online

- [ ] Offline suites before release: version comparison, regression prevention
- [ ] Production risks: unexpected inputs, systematic failures, drift
- [ ] System metrics (latency, tokens, errors) vs quality metrics (hallucination, relevance)
- [ ] Online pipeline: logging → sampling → dashboards → alerts
- [ ] Feeding production failures back into the offline set

Benchmarks (7.4–7.5) and custom model evaluation (7.6) are covered by LLM Foundations, Lessons 11 and 12, so they have no separate topics here.

### 7.7 Eval suites and regression testing

- [ ] Component vs pipeline vs application level
- [ ] Versioning test cases, configs, prompts, models and results
- [ ] Experiment tracking against baselines
- [ ] CI/CD quality gates that block regressions
- [ ] A golden set that grows from production failures
- [ ] Tracking quality alongside latency and cost

### 7.8 RAG evals

- [ ] Retriever alone: contextual recall and precision, Recall@k, ranking metrics
- [ ] Building a golden set: hand-written, LLM-assisted, or DeepEval synthesizers
- [ ] Generator alone, given known-good context: faithfulness, relevance, missing information
- [ ] Pipeline: the RAG triad (context relevancy, faithfulness, answer relevance); locating the failing stage
- [ ] Application: correctness, completeness, tone, format, citations, cost per query
- [ ] Safety: harmful output, PII leaks, direct and indirect injection, jailbreaks, poisoned documents
- [ ] DeepEval and RAGAS: what each metric actually measures

### 7.9 Agent evals

- [ ] Why the final answer isn't enough
- [ ] Tool selection, argument correctness, trajectory quality
- [ ] Detecting loops, redundant calls, wrong ordering, early exits
- [ ] Task-completion rate on multi-step requests
- [ ] Failure injection: does the agent notice, then retry, fall back, replan or escalate?
- [ ] Safety: unauthorized actions, approval gates, injection resistance, secret extraction
- [ ] Efficiency: steps, latency, tool calls, tokens, cost

### Additions beyond the roadmap

- [ ] LLM-judge calibration: label 30+ cases yourself and measure agreement with the judge
- [ ] Judge biases: position, verbosity, self-preference
- [ ] Non-determinism: repeated runs, tolerance bands
- [ ] Langfuse tracing: spans per step, with latency and cost on each (from L10)
- [ ] Voice-specific metrics: turn latency, handoff correctness, cost per call

### Project 2 — Eval harness

- [ ] A golden set of 50–100 synthetic conversations, generated from a spec of the shape (tool calls, handoffs, timings, a few planted failures), then hand-reviewed and labelled by you
- [ ] Deterministic checks first: handoffs, tool and argument correctness, turn latency, cost
- [ ] An LLM judge for tone, task completion and groundedness, calibrated on your labels
- [ ] Langfuse traces on every call
- [ ] A DeepEval CI gate that blocks a deliberately weakened prompt
- [ ] Prompt variants compared on the same cases (covers the L3 capstone)
- [ ] Public repo with a README in the Track C format before week 9; all data is synthetic or public

**Done bar:** a write-up of where the judge disagreed with you and how you fixed it, plus a CI run that blocks a regression.

**Resume line to earn:** "Built a regression eval suite and tracing for production voice agents that caught \[X\] before release; exposed \[system\] to agents through an MCP server and LangGraph."

### Project 3 — Agent core

Same public repo as project 2, with its own guide and write-up; the README item above covers both.

- [ ] An MCP server over a mock claim-status system you build, called from a small LangGraph agent with two or three tools
- [ ] The same agent written first as a plain loop by hand, then in LangGraph; the README says what the framework bought you
- [ ] Trajectory checks in the harness: right tool, right arguments, step count, cost
- [ ] Five prompt-injection attempts through tool results, kept as regression cases (8.2)

**Done bar:** plain-loop and LangGraph versions both work; the README says what the framework bought you.

## Phase 3 — RAG (L4)

**Weeks 6–12, overlapping Phase 2. All Core.** The roadmap rates RAG 10/10 for interview weight: it's the most-asked topic, and 60% of the job descriptions mention it, often folded into "retrieval" or "context engineering". The goal is to turn "RAG-style" on your resume into measured retrieval. Topics 4.1–4.6 and a hand-built baseline (4.9) come first, by week 8, so you can answer RAG questions from wave 1 of applications.

### 4.1 Ingestion and document processing

- [ ] Extracting from PDF, HTML, DOCX; when you need OCR
- [ ] Cleaning text while keeping structure and metadata
- [ ] Duplicates, document updates, incremental re-indexing

### 4.2 Chunking

- [ ] Why documents must be split
- [ ] Fixed, recursive, structural and semantic chunking
- [ ] Chunk size, overlap, boundaries and metadata
- [ ] Small precise chunks vs larger context-rich chunks

### 4.3 Embeddings

- [ ] What an embedding represents
- [ ] Choosing a model: dimensions, multilingual and domain fit, cost, latency
- [ ] Why you can't mix vectors from different models

### 4.4 Similarity and semantic search

- [ ] Cosine, dot product, Euclidean distance
- [ ] Semantic search from scratch: query → embedding → similarity → top-k
- [ ] Where it fails: names, IDs, numbers, rare terms

### 4.5 Vector databases and ANN

- [ ] Storing vectors, IDs and metadata in pgvector or Qdrant
- [ ] Top-k with metadata filters
- [ ] Why ANN exists; HNSW vs IVF trade-offs between speed, memory and recall
- [ ] Indexing, updates, deletes

### 4.6 Sparse and hybrid retrieval

- [ ] BM25, and when keyword search beats embeddings
- [ ] Combining dense and sparse with Reciprocal Rank Fusion
- [ ] When hybrid helps: names, technical terms, IDs, exact phrases

### 4.8 When to use RAG

- [ ] The core pipeline: query → retrieve → assemble context → generate
- [ ] What it solves: private, changing or large knowledge; grounded answers
- [ ] When not to use it
- [ ] Telling retrieval failure apart from generation failure

### 4.9 Baseline RAG from scratch (weeks 6–8)

- [ ] Building the whole pipeline by hand on your own retriever
- [ ] Prompting for grounded answers; handling weak or missing context
- [ ] How k, chunk order and context size affect answers

### 4.10 Reranking

- [ ] Retrieve many → rerank → send the best
- [ ] Cross-encoders and reranking models
- [ ] Relevance gained vs latency added; when it adds little

### 4.11 Query transformation

- [ ] Why the user's question is often a poor search query
- [ ] Rewriting, expansion, multi-query, HyDE
- [ ] RAG-Fusion with RRF
- [ ] The cost of the extra calls; when to skip it

### 4.12 Grounding, citations and abstention

- [ ] Tying each claim to its source chunk
- [ ] Citations aren't grounding: the source must actually support the claim
- [ ] Saying "insufficient information" instead of forcing an answer

### 4.13 Advanced patterns — Light

- [ ] Naive → advanced → adaptive RAG
- [ ] Self-RAG, Corrective RAG (CRAG), Adaptive RAG
- [ ] Iterative and multi-hop RAG
- [ ] Graph RAG, and when connected knowledge justifies it
- [ ] Choosing a pattern by the failure it fixes, not by novelty

### 4.14 Frameworks — Light

- [ ] Rebuilding your hand-built pipeline in LlamaIndex or LangChain
- [ ] Framework vs hand-built: control, speed, debugging

### Addition beyond the roadmap

- [ ] Multilingual retrieval: Hindi and code-mixed queries against English documents

### Project 4 — Hybrid RAG for your voice copilot (covers both L4 capstones)

- [ ] Ingest, clean, chunk, embed and index a public or synthetic corpus (for example a fictional insurer's policy documents)
- [ ] Dense + BM25 + hybrid retrieval with metadata filters
- [ ] Compare vector-only vs hybrid vs hybrid with reranker on the same eval set
- [ ] Compare three chunking strategies, with a recall table
- [ ] Add citations and abstention
- [ ] Track latency, tokens and cost; score everything with the Phase 2 harness
- [ ] Deploy it in the weeks 15–16 ship-it block (CI/CD and AWS), not separately here

**Done bar:** a table of recall and faithfulness for each configuration, with a recommendation you can defend.

**Resume line to earn:** "Rebuilt copilot retrieval with hybrid search and reranking, raising recall@5 from X to Y."

## Phase 4 — Agents, context engineering, AI security (L5, L6, L8)

**Weeks 11–14.** Agents are Core: the roadmap rates them 9/10 for interviews, 80% of the job descriptions require them, and terms like tool calling, MCP, LangGraph and multi-agent help you pass resume filters. 5.1–5.4 and 5.7 come earlier, in weeks 5–8, inside the Phase 2 project. Context engineering and security are mostly asked indirectly, inside RAG and agent questions; guardrails and prompt injection are required in 43% of the Indian job descriptions.

### L5 · AI agents — Core

**5.1 What an agent is (weeks 5–6)**

- [ ] The loop: goal → decide → act → observe → repeat → finish
- [ ] LLM call vs chain vs workflow vs agent: who decides what happens next
- [ ] Where agents help, and when a fixed workflow is better
- [ ] Components: model, instructions, tools, state, control loop, stopping conditions

**5.2 ReAct, planning and reflection (weeks 5–6)**

- [ ] ReAct; writing the loop by hand before using a framework
- [ ] Step-by-step vs plan-first; revising plans as information arrives
- [ ] Reflection and self-correction
- [ ] Max steps, loop protection, and what extra planning costs

**5.3 Tools for agents (weeks 5–6)**

- [ ] Clear names, schemas, typed arguments, useful errors
- [ ] Sequential, dependent, parallel and repeated calls
- [ ] Recovering from tool failures; capping tool-result size
- [ ] Read-only vs consequential tools; confirmation checks

**5.4 MCP (weeks 7–8)**

- [ ] Why MCP exists; host → client → server
- [ ] Function calling vs MCP
- [ ] Building an MCP server over a system (a mock one in the course project); schemas, transports, auth
- [ ] Building a client; trust boundaries with untrusted servers

**5.5 Memory — Light**

- [ ] History vs state vs short-term vs long-term memory
- [ ] Storing what's worth keeping; retrieving only relevant memories
- [ ] Write → retrieve → update → forget; trimming and summarizing

**5.6 Multi-agent architectures**

- [ ] Orchestrator → workers, sequential handoffs, parallel specialists, hierarchical supervisors
- [ ] Passing state, aggregating output, worker failure and escalation
- [ ] Common problems: duplicated work, coordination overhead, conflicting results, cost
- [ ] A2A (agent-to-agent) vs MCP (agent-to-tool)
- [ ] When one strong agent beats many

**5.7 LangGraph (weeks 7–8)**

- [ ] State, nodes, edges, conditional edges, loops
- [ ] Checkpointing; resuming long runs
- [ ] Human-in-the-loop interrupts; inspecting state to debug

**5.8 Sandboxed execution — Light**

- [ ] Never run generated code in-process; E2B, Modal or containers
- [ ] Restricting filesystem, network, credentials, time and compute

**5.9 Reliability and UX**

- [ ] Failures: wrong tool, bad arguments, loops, context growth
- [ ] Budgets for steps, time, retries and cost; idempotent operations
- [ ] Persisting state to resume; fallback and human escalation
- [ ] Showing progress; letting users cancel, pause, resume, redirect

**5.10 Frameworks — Light**

LangGraph is the one to know well: 43% of the Indian job descriptions name it. The others get one paragraph each.

- [ ] Google ADK, CrewAI, Agno, OpenAI Agents SDK, Claude Agent SDK: one paragraph each on what they are for
- [ ] Compare on control, state, multi-agent support, MCP/A2A, observability, deployment, vendor flexibility

### L6 · Context engineering — Core

- [ ] 6.1 Context as a budget: context rot, distraction, conflicts, lost-in-the-middle, cost growth
- [ ] 6.2 Assembly: what's always present, retrieved, summarized or excluded; order and prioritise; cut stale and duplicate context
- [ ] 6.3 Compression: summarize history while keeping goals and decisions; compact tool outputs; rolling and hierarchical summaries; keep exact data separately
- [ ] 6.4 Offloading: scratchpads, files, external stores; persisting plans and progress; note-taking agents
- [ ] 6.5 Long-context strategies: stuffing vs retrieval-over-history vs summarization
- [ ] 6.6 Tool context: expose only relevant tools; filter large outputs; keep full results externally
- [ ] 6.7 Caching: stable prefixes; separate stable context from changing state; measure cache hits
- [ ] 6.8 Harness engineering: the loop, enforced rules vs model decisions, progress files across context windows, self-run checks, sub-agents

### Addition for voice

- [ ] Summarizing long calls without losing key facts (claim numbers, names, amounts)
- [ ] Trimming context to keep turn latency low

### L8 · AI security — Core light

- [ ] 8.1 Threat model: trust boundaries across prompts, retrieval, tools, memory and outputs; model output is untrusted
- [ ] 8.2 Prompt injection: direct vs indirect; untrusted input + tools + exfiltration path; layered defences; why "ignore malicious instructions" fails
- [ ] 8.3 Jailbreaks and guardrails: input and output checks, moderation, testing against obfuscated input
- [ ] 8.4 Agent security: least privilege, consequential actions, validating tool use outside the LLM, approval gates, limits, sandboxing
- [ ] 8.5 RAG security: retrieval poisoning, document-level permissions, cross-tenant leakage, provenance
- [ ] 8.6 Privacy: PII redaction, keeping PII out of logs and traces, retention and residency, zero-retention terms, secrets
- [ ] 8.7 Red-teaming: adversarial suites, attack-success rate, vulnerabilities as regression tests
- [ ] 8.8 Governance (Light, one page): bias, transparency, human oversight; EU AI Act and India's DPDP; auditability
- [ ] Tools: one guardrail library (Guardrails AI or NeMo Guardrails), plus Llama Guard as a classifier

### Project 5 — Harden your production agent (weeks 13–14; covers the L5, L6 and L8 capstones)

Use a public or synthetic agent. Use synthetic or public data; never copy company data or code.

- [ ] At least three tools, explicit state, stopping conditions, failure recovery, visible progress
- [ ] Step, retry and spend caps; a human approval point for one consequential action
- [ ] Context management for long calls: compaction, external state, tool-output trimming; compare against keeping everything
- [ ] Input and output guardrails with every block logged
- [ ] A red-team set of 20+ attacks and 20 legitimate edge cases; measure false blocks both ways
- [ ] Trajectory scoring with your Phase 2 harness

**Done bar:** a report covering failure modes, attack-success rate, false-positive rate, and the latency each guardrail adds.

## Phase 5 — Voice-agent deep dive (L12 voice + extra)

**Weeks 15–16.** No job description in the sample required voice, but Deepgram, ElevenLabs, Sarvam, Level AI and contact-centre AI companies reward it, and it's your strongest angle with them. Much of 12.8 you already do at work: test yourself aloud and study only the gaps. Vision and the other modalities moved to after the switch. The phase ends with your public portfolio project.

### Audio and voice — Core

**12.6 How sound becomes tokens**

- [ ] Waveform → spectrogram or audio tokens → model
- [ ] Cost and latency per second of audio, not per word (silence and noise cost too)
- [ ] Transcribe-then-prompt vs audio-native models; what a transcript throws away (tone, hesitation, overlap)
- [ ] Where speech recognition breaks: accents, code-switching, jargon, poor mics, silence

**12.7 Speech-to-text and text-to-speech**

- [ ] STT output: transcripts, word timestamps, confidence (e.g. Whisper)
- [ ] Batch vs streaming transcription; domain vocabulary hints
- [ ] Speaker diarization
- [ ] Word error rate, and which errors matter downstream
- [ ] TTS: voice choice, prosody, pace and pauses (e.g. Kokoro)
- [ ] Pronunciation of names, acronyms, numbers and code-mixed text
- [ ] Streaming synthesis; hosted vs local speech models

**12.8 Realtime voice agents**

- [ ] Latency as the design constraint (conversation breaks down past about a second)
- [ ] Latency budget: capture → network → STT → LLM → TTS → playback
- [ ] Cascaded vs speech-to-speech realtime APIs: latency, control, cost, debuggability
- [ ] Overlapping stages: synthesise before the LLM finishes; transcribe while the user speaks
- [ ] VAD and endpointing, and why endpointing is hard
- [ ] Barge-in: stop playback, discard the rest of the planned reply
- [ ] Acting on partial transcripts, and the risk of doing so
- [ ] Keeping state consistent after a cut-short turn
- [ ] Silence, dead air, dropped calls: holding phrases, reconnection, graceful exit
- [ ] Noise, crosstalk, bad microphones
- [ ] Staying alive during slow tool calls; what to say while waiting or on failure
- [ ] Logging audio, transcript, timings and turn boundaries for reconstruction

**Voice additions beyond the roadmap**

- [ ] Telephony basics, enough to discuss in an interview: SIP, 8 kHz narrowband audio, PSTN vs WebRTC
- [ ] Frameworks: LiveKit Agents, the one to know well
- [ ] Indic speech providers: Sarvam and one other, vs global ones
- [ ] Hindi and code-mixed WER testing
- [ ] Business metrics: containment, transfer-to-human rate, cost per call and per minute

### Project 6 — Open-source voice-agent benchmark (weeks 15–16; covers the L12 capstone)

- [ ] Runs scripted test calls against a LiveKit agent
- [ ] Reports per-stage latency, task success, handoff correctness and cost per call
- [ ] Compares one global and one Indic STT/TTS stack on English and Hindi calls
- [ ] Tests barge-in, silence and a slow tool call
- [ ] Documents one real failure: what broke, how you found it, what you changed
- [ ] Has a README and a short blog post

**Done bar:** a public repo with a benchmark table across stacks and languages.

**Resume changes:** headline becomes "AI Engineer — Voice Agents & LLM Systems"; Vsynergize bullets gain real latency, containment and cost numbers.

## Phase 6 — LLMOps and managed platforms (L10, L11)

**Folded into the project phases, with a ship-it block in weeks 15–16 (about 10 hours).** Langfuse tracing, DeepEval gates and guardrails are already built inside the Phase 2 and Phase 4 projects, so only MLflow, Prometheus and Grafana, the Streamlit frontend, CI/CD, the AWS deploy with CodeDeploy and Auto Scaling, one rollback and one runbook are new. You already ship on AWS, so each module attaches to whichever phase is active rather than being studied as a separate block. Each tool has one job: MLflow tracks experiments, Langfuse handles prompt versions and tracing, and Prometheus and Grafana handle metrics and dashboards.

### L10 · LLMOps — Core

**10.1 What LLMOps adds (week 3)**

- [ ] LLMOps vs MLOps; application LLMOps vs model LLMOps
- [ ] Why LLM systems are hard to operate: non-determinism, prompt changes, silent provider updates, cost per request
- [ ] A release = code + prompts + model version + retrieval config + index + tools
- [ ] Operating RAG (stale indexes, drift) vs agents (loops, tool failures)

**10.2 Getting apps production-ready (week 4)**

- [ ] Configuration separate from code
- [ ] Pinned model and dependency versions
- [ ] Request ID, prompt version and model version on every trace

**10.3 Experiment tracking and prompt versioning (Phase 2)**

- [ ] MLflow experiment runs: parameters, eval metrics, prompts and outputs; baselines
- [ ] Langfuse prompt registry with staging and production labels
- [ ] Runtime fetch with caching and a pinned fallback
- [ ] Rollback by moving a label; traces linked to prompt versions

**10.4 Evaluation as a release gate (Phase 2)**

- [ ] DeepEval tests inside pytest; per-metric thresholds against the baseline
- [ ] Reviewed synthetic cases
- [ ] Handling non-determinism; a fast subset on every change, the full suite before release
- [ ] Prompt, model and retrieval changes gated like code; gated runs logged in MLflow

**10.5 Runtime guardrails (Phase 4)**

- [ ] One guardrail library, not both: Guardrails AI (schema validation and re-asking) or NeMo Guardrails (topical rails)
- [ ] Input checks (injection, PII) and output checks (ungrounded claims, leaked secrets)
- [ ] Agent tool, step and spend limits
- [ ] Guardrail latency and false-positive rate; logging every block

**10.6 Serving and containers (Phase 5)**

- [ ] FastAPI backend with SSE streaming, timeouts, client-disconnect handling
- [ ] Health and readiness endpoints
- [ ] Docker images and Compose; secrets at runtime, not in images
- [ ] A thin Streamlit frontend that only calls the backend; showing streams and errors

**10.7 CI/CD with GitHub Actions (weeks 15–16)**

- [ ] Unit tests → eval gate → build → commit-tagged image → registry
- [ ] Pipeline secrets; manual approval for production
- [ ] Rollback by redeploying a known tag

**10.8 Deployment on AWS (weeks 15–16) — Known**

You do this at work. Explain each item aloud in two minutes; build only what the capstone needs.

- [ ] EC2 or a container service with an IAM role; Secrets Manager
- [ ] Rollback by redeploying a known image tag
- [ ] Load balancer with a longer idle timeout for streaming
- [ ] Auto Scaling groups, scaling on concurrency, not CPU; provider rate limits usually cap you first
- [ ] Releases with CodeDeploy: in-place vs blue/green, with rollback on failed health checks

**10.9 Monitoring and observability (weeks 15–16)**

- [ ] Prometheus and Node Exporter for server metrics; application metrics exported from the backend
- [ ] Grafana dashboards: latency percentiles, errors, tokens, cost, guardrail blocks
- [ ] One alert on error spikes or daily spend (CloudWatch, which you already use)
- [ ] Langfuse tracing; online evals on sampled traffic; user feedback
- [ ] Production failures fed back into the eval suite

**10.10 Incidents and change management (weeks 15–16)**

- [ ] LLM incidents: provider outage, silent model update, prompt regression, stale index, runaway agent, cost spike
- [ ] Matching each to its fix: model fallback, prompt rollback, image rollback, index rebuild, spend cap
- [ ] Runbooks; re-running evals on provider model changes; blameless reviews

### L11 · Managed AI platforms — Light

Only two parts before the switch; the rest is in "After the switch". Cloud platforms are required in about a third of the job descriptions, and enterprise and IT-services firms often filter on them. Your Bedrock experience already covers most of it.

- [ ] 11.2 Bedrock vs Vertex AI vs Azure AI Foundry: catalogs, unified invoke APIs, shared vocabulary
- [ ] 11.7 Routers and gateways: OpenRouter, Portkey, LiteLLM; failover, virtual keys, caching; the gateway on your critical path

### Project 5 — LLMOps capstone (weeks 15–16)

Take your Phase 3 RAG or Phase 4 agent (public or synthetic data) through the full lifecycle:

- [ ] Versioned prompts in a registry; experiments tracked in MLflow
- [ ] A CI gate shown blocking a deliberately regressed prompt
- [ ] Guardrails with logged blocks
- [ ] Streaming FastAPI backend and Streamlit frontend in Docker Compose
- [ ] GitHub Actions → EC2 deploy with CodeDeploy, behind a load balancer with Auto Scaling and Secrets Manager
- [ ] Grafana dashboards and Langfuse traces; one working CloudWatch alert
- [ ] One rollback demonstrated; one runbook written
- [ ] Optional L11 extra: route model calls through LiteLLM with a working fallback

**Done bar:** every change is versioned and evaluated before release, and you can see health, quality and cost while it runs.

## AI system design (L9)

**Weeks 3–16, 1 hour a week until week 10, then about 5 hours a week. Core.** The roadmap rates this 9/10 for interviews, and 57% of the Indian job descriptions require system design; big-tech loops in India nearly always have a design round, and Flipkart- and Swiggy-style loops add a machine-coding round. Starting in week 3 gives you about eight hours of practice before the first wave-1 interviews and about 40 by the end of week 16.

Weeks 3–10: one 1-hour session a week, on classic system design (weeks 3–6) with 9.1 in week 3 and 9.2 in week 8. From week 11 you have about 5 hours a week for the other AI topics (9.3–9.8 in weeks 11–14), low-level design (weeks 13–16) and practice designs (weeks 15–16).

### Classic system design (weeks 3–6) — Core

- [ ] Load balancing, horizontal scaling, stateless services with stateful stores
- [ ] Caching layers; queues and async jobs (your SQS work)
- [ ] Database choice: SQL vs NoSQL vs vector stores; indexes; read replicas
- [ ] Rate limiting, backpressure, idempotency
- [ ] Back-of-envelope estimates: requests per second, tokens per second, storage, cost per day
- [ ] Consistency vs availability; replication and sharding at the level of "when and why"
- [ ] Message queues vs pub/sub vs streams; at-least-once delivery and idempotent consumers
- [ ] The standard answer shape: requirements → estimates → API → data model → high-level design → deep dive → bottlenecks

### Low-level design and machine coding (weeks 13–16) — Core

A 60–90 minute round where you design classes for a small system and write working code. Practise five problems, timed, in Python: two in weeks 13–14 and three in weeks 15–16.

- [ ] Object-oriented design in Python: classes, abstract base classes, composition over inheritance, encapsulation
- [ ] SOLID principles, with one example of each from your own code
- [ ] Patterns that come up: strategy, factory, observer, state, singleton, adapter
- [ ] Method: clarify requirements → entities → relationships → class diagram → interfaces → code → extend for a new requirement
- [ ] Thread safety where the problem needs it: a lock around a shared booking or counter
- [ ] Practice, timed: parking lot, LRU cache with TTL, rate limiter, Splitwise, elevator or BookMyShow

### 9.1 Design framework (week 3)

- [ ] Start from requirements: use case, success criteria, traffic, latency, quality, privacy, budget
- [ ] Prompting vs RAG vs agents vs fine-tuning, or a mix
- [ ] Quality vs latency vs cost, plus complexity and reliability
- [ ] A simple baseline before anything sophisticated

### 9.2 Context and knowledge (week 8)

- [ ] Where knowledge comes from: model, prompt, RAG, memory, tools
- [ ] Ingestion → retrieval → reranking → assembly → generation
- [ ] Vector, keyword and graph retrieval combined where justified
- [ ] Freshness, access control, scale, provenance

### 9.3 Model routing and gateways (week 11)

- [ ] Routing by task, capability, latency, context length, cost, modality, risk
- [ ] Model cascades: cheap model first, strong model for hard cases
- [ ] Provider fallbacks and the quality risk of switching
- [ ] Centralised auth, usage tracking, retries, rate limits

### 9.4 Latency (week 12)

- [ ] Breaking latency into retrieval, TTFT, generation, tool calls, network
- [ ] Streaming; parallelising independent calls
- [ ] Smaller models, context reduction, batching
- [ ] Throughput and utilisation at scale

### 9.5 Caching (week 12)

- [ ] Exact-response, prompt/context, retrieval and semantic caching
- [ ] What's safe to cache; expiry and invalidation
- [ ] Measuring the actual hit rate and savings

### 9.6 Reliability and graceful degradation (week 13)

- [ ] Designing for provider outages, tool failures, rate limits, malformed output
- [ ] Timeouts, retries, circuit breakers, queues
- [ ] Guardrails at system boundaries
- [ ] Degrading gracefully: simpler model, cached answer, human escalation
- [ ] SLOs for availability, latency and quality

### 9.7 Pipeline orchestration (week 14)

- [ ] Deterministic vs model-delegated decisions
- [ ] Sync vs async vs queued vs long-running workflows
- [ ] Avoiding needless agentic complexity; clear component boundaries

### 9.8 Monitoring and feedback (week 14)

- [ ] Evals, traces, metrics and user feedback built into the architecture
- [ ] Explicit and implicit feedback signals
- [ ] Deploy → observe → evaluate → improve → redeploy

### 9.9 Practice designs (weeks 15–16)

For each, work through requirements → baseline → architecture → bottlenecks → failure modes → scaling → trade-offs, in 45 minutes, aloud.

1. **Voice-agent platform for 10,000 concurrent calls** (your home turf; expect the hardest follow-ups here)
2. Customer-support copilot: fresh knowledge, citations, routing, caching, human escalation
3. Coding assistant: large-codebase context, sandboxed execution, long-running tasks
4. Deep research agent: planning, parallel tool calls, context management, cost budgets
5. Document intelligence over messy PDFs
6. An agent that takes consequential actions (refunds, claim updates)

Classic designs, for big-tech loops:

7. URL shortener
8. Distributed rate limiter
9. Notification system (push, SMS, email; retries and preferences)
10. Chat system (WhatsApp-style: delivery, presence, history)

### Project 5 — System design document for your Vsynergize voice platform (covers the L9 capstone)

- [ ] Requirements, success criteria, traffic and constraints
- [ ] Architecture diagram
- [ ] Model choice and routing; context and RAG design; tools and agents
- [ ] Caching; latency and cost budget
- [ ] Reliability and fallbacks; security and guardrails
- [ ] Evaluation, monitoring, feedback loop, scaling
- [ ] Major trade-offs, and the alternatives you rejected

**Done bar:** you can whiteboard it in 45 minutes and defend every choice.

**Further reading:** *AI Engineering* by Chip Huyen.

## From scratch: the interview slice

**Weeks 12–16, about 40 hours, Core.** Lab, ML-engineer and inference loops ask you to write attention, a KV cache or backprop from a blank file, and application loops ask for the arithmetic behind latency and cost ("how much memory does a 70B model need at a 128k context?"). This slice is cut from the full "From scratch" track in "After the switch" and taught first because it pays off in interviews and in debugging your own systems. Karpathy's *Zero to Hero* videos are the source (https://karpathy.ai/zero-to-hero.html). The rest of the track (makemore 3–5 and the GPT capstone) stays after the switch.

**Each build:** watch the video and code along (first pass), close it and rebuild the core from a blank file (second pass), then explain it to a beginner in a short write-up.

### Builds (weeks 12–14) — Core

| Weeks | Build | Done bar | Paper |
| --- | --- | --- | --- |
| 12 | micrograd: a scalar autograd engine and a small neural net, from the first derivative up | Your Value class and a one-hidden-layer net rebuilt from a blank file, with a finite-difference gradient check | Rumelhart, Hinton & Williams 1986 (backprop) |
| 12–13 | makemore 1: a bigram character model; counting vs training; negative log-likelihood | Rebuilt from a blank file; the counted and trained models reach the same loss | |
| 13 | makemore 2: an MLP language model; embeddings, train/val/test splits, learning-rate search | Your MLP trains and beats the bigram on validation loss | Bengio et al. 2003 |
| 13–14 | Let's build GPT: self-attention, multi-head attention, a small transformer trained on your own text | Causal multi-head attention rebuilt from a blank file in 30 minutes, with a masking test | Vaswani et al. 2017 |
| 14 | The tokenizer video: byte-pair encoding from scratch | BPE training, encode and decode rebuilt from a blank file; you can explain why Hindi and numbers cost more tokens | Sennrich et al. 2016; Radford et al. 2019 (GPT-2) |

### Inference arithmetic and measurement (weeks 15–16) — Core

- [ ] The KV-cache memory formula (2 × layers × KV heads × head dimension × bytes per element, per token), the effect of grouped-query attention, and concurrent users per GPU for a 7B and a 70B model at 8k and 128k context
- [ ] Prefill vs decode, why decode is memory-bound, and a one-page roofline note on it
- [ ] KV-cached decoding with GQA written from a blank file, with a test that cached output equals full recomputation
- [ ] A sampling module (temperature, top-k, top-p) written from a blank file, with tests
- [ ] Measured tokens per second against batch size on a small open model, written up in the Track C format and tied to your voice latency budget
- [ ] Explain aloud in two minutes each: how attention works, what the KV cache stores and costs, and why a longer context makes decoding slower

**Done bar:** attention, a KV cache and a sampler rebuilt cold, and a memory-and-throughput write-up with your own measurements.

**Resume line to earn:** "Implemented attention, a KV cache with GQA and a sampler from scratch, and measured decode throughput against batch size on \[model\]."

## Interview prep (L15)

**From week 9: 2 hours a week until week 10, then about 10 hours a week of scenario drills, mocks and builds alongside interviews; timed builds start in week 7.** This level doesn't teach new concepts. It turns what you know into answers you can give under pressure. From week 11, sections 15.2–15.6 run as one weekly scenario-drill session, answered aloud against the clock.

### 15.0 Applications and the readiness gate (from week 9)

- [ ] **Gate before wave 1.** All three must hold; if one doesn't, slip a week rather than burn applications: a LeetCode medium in Python in 25 minutes unaided; the Phase 2 project public with eval numbers in its README; RAG, the agent loop and your eval setup each explained aloud in two minutes
- [ ] Resume and LinkedIn rewritten in weeks 7–8 around your production voice-agent work and the Phase 2 project, with numbers
- [ ] Wave 1, week 9 (9 Feb): 10–15 warm-up companies you'd accept but aren't your first choice; first calls usually arrive 2–3 weeks later
- [ ] Wave 2, week 11 (23 Feb): target companies, voice-AI first (Sarvam, Deepgram, ElevenLabs, Level AI, contact-centre AI)
- [ ] Wave 3, week 14 (16 Mar): big tech and GCCs (Microsoft, Flipkart, Walmart and similar); their DSA rounds land around weeks 16–17, after 1-D DP
- [ ] Referrals before cold applications: ask your voice-AI network first
- [ ] An application log: company, date, stage, outcome, and what each interview exposed; turn every exposed gap into next week's study
- [ ] Before 22 Jan: write down your work achievements with numbers (latency, containment, cost per call, scale) while you still have easy access; copy no company data or code
- [ ] Your last working day is 22 Jan 2027; get the relieving and experience letters, and any early release or notice buyout, confirmed in writing
- [ ] From wave 1, tell recruiters "available immediately"
- [ ] Use synthetic or public data; never copy company data or code
- [ ] Weeks 17–22: interviewing comes first; study only what interviews exposed

### 15.1 Strategy and positioning

- [ ] Interviews have moved from theory to system design, debugging and production scenarios
- [ ] Reading a job description for what it actually tests
- [ ] AI Engineer vs GenAI Data Scientist vs Data Scientist
- [ ] The engineering layer that dominates: APIs, inference, LLMOps, observability, cloud, deployment
- [ ] API-hosted vs self-hosted models: capability, cost, latency, control, privacy, ops burden

### 15.2 Production RAG scenarios

- [ ] Ingestion for messy enterprise PDFs, nested tables and changing documents
- [ ] RAG at high concurrency over very large corpora
- [ ] Splitting into services: embedding, retrieval, inference, ingestion, orchestration, storage
- [ ] Stateless services with stateful stores
- [ ] Supporting infrastructure: queues, fallbacks, storage types, SLAs, IAM, secrets, CI/CD
- [ ] Drill: "RAG worked for a week, then quality dropped. How do you investigate?"

### 15.3 Agent scenarios

- [ ] Designing an agent for a business task; workflow vs autonomous
- [ ] Tools, MCP, memory and multi-agent under real constraints
- [ ] Failures: runaway loops, wrong tools, tool errors, non-deterministic paths, cost blowups, context decay, over-powered permissions
- [ ] Human-in-the-loop checkpoints
- [ ] Debugging from the trajectory when it passes tests but fails in production

### 15.4 Fine-tuning scenarios

- [ ] Prompt vs RAG vs fine-tuning from a product brief
- [ ] LoRA, QLoRA, PEFT and quantization as engineering trade-offs
- [ ] Serving a fine-tuned open-weight model: GPUs, latency, cost
- [ ] Drill: "Good before deployment, worse in production": data, formatting, distribution shift, serving config, quantization artefacts

### 15.5 LLMOps and production debugging

- [ ] Incidents across APIs, self-hosted inference, retrieval, queues, caches, rate limits, tools
- [ ] Latency spikes, outages, cost explosions, capacity limits, quality drops
- [ ] Reading monitoring signals; what triggers an alert, a rollback or an investigation
- [ ] Debugging labs: planted-bug versions of your own RAG pipeline and agent (a retrieval regression, a looping tool call, a stale index, a prompt change that fixes one case and breaks three) that you must locate, measure and fix one change at a time

### 15.6 System-design interviews

- [ ] Turning a vague brief into explicit assumptions
- [ ] Starting from the simplest viable design
- [ ] Designing when a public API isn't allowed: managed platform or self-hosted
- [ ] Explaining trade-offs rather than naming tools

### 15.7 Staying current

- [ ] Evaluating a new model: benchmarks → shortlist → custom evals → cost and latency → controlled rollout
- [ ] A strong answer to "How do you stay current in GenAI?"

### 15.8 Project defence

- [ ] Pick 2–3 projects: the eval harness, the hybrid RAG, and the voice benchmark
- [ ] For each: problem → requirements → baseline → architecture → decisions → trade-offs → failures → evals → results
- [ ] Numbers for each: quality, latency, cost per query or call, scale, improvement over baseline
- [ ] Follow-ups: "Why not RAG?" "Why not fine-tune?" "Why an agent?" "What happens at 100× traffic?" "How would you halve the cost?" "What breaks first?"

### 15.9 Communication

- [ ] State assumptions first; think in trade-offs
- [ ] Reveal a design progressively on the whiteboard
- [ ] When unsure, explain how you'd measure it instead of bluffing
- [ ] Experience answers: situation → decision → implementation → result → lesson

### 15.10 Mock interview loop (weeks 12 and 16)

- [ ] Round 1, scenario drills: RAG accuracy drops; agent in an expensive loop; provider latency doubles; fine-tune regresses; a prompt fix doubles cost; retriever fails on real queries
- [ ] Round 2, system design from an ambiguous brief: one AI design and one classic design
- [ ] Round 3, defending one project under deep follow-ups
- [ ] Round 4, a 2-hour timed build (see 15.11), then explaining every line
- [ ] Round 5, one DSA medium and one low-level design problem, timed (week 16 only)

### 15.11 Timed builds (from week 7)

AI-native startups increasingly replace DSA with a build round: Sarvam runs a 2.5-hour proctored build with AI assistants allowed, and others use take-homes presented afterwards. 36% of the job descriptions require fluency with AI coding tools.

- [ ] Every other week from week 7, and weekly from week 11, build a small working AI feature in 2–3 hours with Claude Code: spec first, working end to end, one test, a short README. The time comes out of that week's project hours
- [ ] Rotate briefs: RAG over a PDF with citations; a tool-calling agent with two tools; an eval script comparing two prompts; a FastAPI streaming endpoint; a voice turn with STT → LLM → TTS
- [ ] Afterwards, explain every line without notes; anything you can't explain goes into Track A practice

## After the switch: maths, from scratch, fine-tuning, inference, CUDA, open source

These tracks build long-term depth rather than get you hired in the next five months. Everything cut on 17 Nov 2026 is kept here. Pick them up once you're settled in the new role, in this order: the full maths track and the from-scratch track together (each build starts after the maths step it needs), then fine-tuning, deep inference, and CUDA and open source. The smaller items at the end can go anywhere. The interview slice of the from-scratch track (weeks 12–16) is already in the core plan; see "From scratch: the interview slice". One exception: fine-tuning *concepts* are asked often in interviews (the roadmap rates L13 7/10 for interviews and 3/10 for daily work), so learn the items marked **Before interviews** in Phase 4's weeks.

### Maths for ML, the full track (about 4 hours a week)

The full track, as planned before the cut. The rows already covered in Track D (MML ch 1–3, SVD, HOML ch 3 metrics, entropy, bootstrap, hypothesis testing) become revision. You learn maths properly, from two theory books, then apply it with a third. Read the chapter first, work the exercises by hand, then code the idea in numpy. Lessons in `maths/` sit beside each chapter: they connect it to LLM work and test you on it. They don't replace the reading.

- **MML:** Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (Cambridge, 2020). Free PDF: https://mml-book.github.io/
- **AoS:** Larry Wasserman, *All of Statistics* (Springer, 2004)
- **HOML:** Aurélien Géron, *Hands-On Machine Learning*. Use the Scikit-Learn & PyTorch edition (2025) if you have it; with the Keras & TensorFlow edition (2022), take the ideas from the book and write the neural-network code in PyTorch. Part I (ch 1–9) is nearly the same in both, so chapter numbers below refer to it; neural-network chapters are named by topic.

**Each step:** read (2 h) → exercises by hand (1 h) → numpy implementation (1 h). From step 11 the numpy hour becomes the HOML hour: run the chapter's ideas in Scikit-Learn or PyTorch on your own data, such as eval results or embeddings. Theory first, then HOML.
**Done bar per chapter:** explain the main idea aloud in two minutes, and solve three end-of-chapter exercises without looking.

| Step | Reading | Key ideas | What it unlocks in this plan |
| --- | --- | --- | --- |
| 1 | Foundations check; MML ch 1 | Functions, exponents and logs, Σ and Π notation, sets, basic derivatives | The notation everything after uses |
| 2 | MML ch 2 Linear algebra | Vectors, matrices, linear systems, basis, rank, linear maps | Embeddings and weight matrices |
| 3 | MML ch 3 Analytic geometry | Norms, inner products, angles, orthogonality, projections | Cosine similarity and vector search |
| 4 | MML ch 4 Matrix decompositions | Determinant, eigenvalues, Cholesky, SVD, low-rank approximation | LoRA (13.4), PCA, compression intuition |
| 5 | HOML ch 3, the performance-measures part only | Confusion matrix, precision, recall, F1, the precision/recall trade-off, ROC | Scoring LLM judges, guardrail classifiers and routers in evals |
| 6 | MML ch 5 Vector calculus | Partial derivatives, gradients, Jacobians, chain rule, backprop, autodiff | How training works; learning rate (13.3) |
| 7 | AoS ch 1–3 | Probability, random variables, expectation, variance | Sampling and temperature; eval scores as random variables |
| 8 | MML ch 6 Probability and distributions; entropy, cross-entropy, KL, perplexity (supplement) | Gaussians, Bayes' theorem, conjugacy, change of variables | The LLM training loss; the KL term in RLHF and DPO |
| 9 | MML ch 7 Continuous optimization | Gradient descent, SGD, momentum, constrained optimization, convexity | Optimizers and schedules in SFT |
| 10 | AoS ch 6–8 | Statistical inference, empirical CDF, **bootstrap** | Confidence intervals on eval scores |
| 11 | AoS ch 9; MML ch 8 When models meet data; HOML ch 1–2 | Maximum likelihood, Fisher information; empirical risk, train/val/test; an end-to-end project with pandas and Scikit-Learn pipelines | Why next-token training is MLE; leak-free splits |
| 12 | AoS ch 10 Hypothesis testing | p-values, Wald test, multiple testing | "Is prompt B really better than A?"; A/B tests |
| 13 | MML ch 9 + AoS ch 13; HOML ch 4 Training models | Linear and logistic regression, softmax regression, regularization, gradient descent in practice | Classifiers, logits, linear probes |
| 14 | MML ch 10 PCA; HOML ch 8 Dimensionality reduction | Projection view, maximum variance, PCA via SVD | Visualising and compressing embeddings |
| 15 | MML ch 11 GMMs; HOML ch 9 Unsupervised learning | **Clustering:** k-means, DBSCAN, Gaussian mixtures, EM | Clustering user queries, topic discovery, eval-set dedupe |
| 16 | HOML ch 6–7 (Light) | Decision trees, random forests, boosting | Strong baselines on tabular data |
| 17 | MML ch 12 SVMs + AoS ch 22 Classification; HOML ch 3 (rest) and ch 5 | Margins, kernels, multiclass, classifier evaluation | Classical baselines before reaching for an LLM |
| 18 | Revision of steps 1–17 | Re-derive the key results from memory: SVD, the chain rule, cross-entropy, MLE, the bootstrap | Ready for interviews and L13; the neural-network capstone lives in the from-scratch track |

### From scratch: Karpathy's *Neural Networks: Zero to Hero* (about 4–5 hours a week)

Build every piece of a language model yourself, from an autograd engine to a GPT, following Andrej Karpathy's free course (https://karpathy.ai/zero-to-hero.html). Each build starts after the maths step it needs.

**Pulled forward:** steps 1, 2, 3, 6 and 7 are taught in "From scratch: the interview slice" (weeks 12–16), so after the switch only steps 4, 5 and the capstone remain.

**Each build:** watch the video and code along (first pass) → close it and rebuild from a blank file (second pass) → explain it to a beginner in a short write-up → read the paper listed.
**Done bar per build:** your blank-file rebuild runs and matches the video's results, and your write-up explains every line that matters.

| Step | Build | Needs first | Paper |
| --- | --- | --- | --- |
| 1 | micrograd: a scalar autograd engine and a small neural net | MML ch 5 (gradients, chain rule) | Rumelhart, Hinton & Williams 1986 (backprop) |
| 2 | makemore 1: a bigram character model; counting vs training; negative log-likelihood | AoS ch 1–3, MML ch 6 (cross-entropy) | |
| 3 | makemore 2: an MLP language model; embeddings, train/val/test, learning-rate search | MML ch 7 (optimization) | Bengio et al. 2003 |
| 4 | makemore 3–4: activations and gradients, initialisation, BatchNorm; backprop through the whole net by hand | Steps 1–3 | Ioffe & Szegedy 2015 (BatchNorm) |
| 5 | makemore 5 (Light): a WaveNet-style hierarchy; reading PyTorch layers | | van den Oord et al. 2016 |
| 6 | Let's build GPT: self-attention, multi-head attention, a transformer trained on your own text | Linear algebra, softmax, all builds above | Vaswani et al. 2017 |
| 7 | The tokenizer video: byte-pair encoding from scratch | LLM Foundations, Lesson 2 | Sennrich et al. 2016; Radford et al. 2019 (GPT-2) |
| 8 | **Capstone:** train a small GPT on a dataset you care about, with your own tokenizer, a loss curve, samples, and a README in the Track C format | Everything above | |

- [ ] micrograd rebuilt from a blank file
- [ ] makemore 1–4 rebuilt from blank files
- [ ] GPT rebuilt from a blank file
- [ ] BPE tokenizer rebuilt from a blank file
- [ ] Capstone shipped as a public repo with a write-up

**Resume line to earn:** "Built a GPT-style language model from scratch (autograd, tokenizer, transformer) and trained it on \[dataset\]."

### L13 · Fine-tuning

Maths prerequisites: the full maths track above, steps 4 and 6 (SVD, gradients) and 8–9 (cross-entropy, KL, optimization).

**13.1 Should you fine-tune? — Before interviews**

- [ ] Fine-tuning as the most expensive option: prompt → retrieval → tools → stronger model → tune
- [ ] Good for: consistent style and format, narrow structured tasks, shorter prompts, specialising a small model
- [ ] Not good for: facts that change, or tasks with no eval yet
- [ ] Start from a measured failure; count the full cost; you're tied to one base model

**13.2 Data curation**

- [ ] Write the behaviour spec first; source data from logs, experts or filtered synthetic data
- [ ] Match the base model's chat template; train on responses, not prompts
- [ ] A few hundred clean examples beat thousands of noisy ones; dedupe, balance edge cases
- [ ] Leak-free train/validation/test splits; PII and licensing checks; versioned datasets

**13.3 Supervised fine-tuning (SFT)**

- [ ] Learning rate, epochs, batch size, sequence length, gradient accumulation
- [ ] Full vs parameter-efficient tuning; a first run with TRL
- [ ] Reading loss curves; catastrophic forgetting; picking a checkpoint by validation, not training loss

**13.4 LoRA and QLoRA — Before interviews (concepts)**

- [ ] Low-rank adapters on a frozen base; QLoRA on a quantized base
- [ ] Rank, alpha, target modules, dropout, precision
- [ ] PEFT with Unsloth or Axolotl; estimating GPU memory; DIY vs managed tuning

**13.5 Preference tuning (DPO)**

- [ ] Demonstrations vs preference pairs; avoiding length bias
- [ ] DPO after SFT; when SFT alone is enough

**13.6 Reinforcement fine-tuning**

- [ ] Learning from a reward; tasks with automatically gradable outputs
- [ ] Reward design and reward hacking

**13.7 Distillation**

- [ ] Teacher → student for one narrow workload
- [ ] Copied mistakes; teacher terms of use

**13.8 Evaluating fine-tunes**

- [ ] Baselines first: base model, best prompt, stronger model
- [ ] Same held-out set and judge; regressions outside the task; a written decision

**13.9 Serving adapters**

- [ ] Separate vs merged adapters; multi-LoRA serving on vLLM; quantized export for Ollama
- [ ] Matching template and tokenizer; versioning, rollback, gradual rollout, retraining triggers

**Project:** a LoRA that beats your strongest prompted baseline on a stated metric, served behind an endpoint, with a one-page decision record.

### Beyond the roadmap: deep inference

- [ ] Reproduce GPT-2 (124M) with Karpathy's video and nanoGPT; add a KV cache to your from-scratch GPT
- [ ] Serving internals: PagedAttention, continuous batching, prefix caching (vLLM, SGLang)
- [ ] Quantization: AWQ, GPTQ, GGUF; measuring quality loss
- [ ] Speculative decoding
- [ ] **Project:** benchmark TTFT, throughput and quality for one open model across serving configs and quantization levels

If a target role is inference-heavy (self-hosted open-weight models), pull a short version of this forward: serve one model on vLLM and benchmark it.

### Beyond the roadmap: CUDA and open source

- [ ] GPU memory hierarchy, warps, occupancy
- [ ] Write a fused kernel and benchmark it against PyTorch
- [ ] **Capstone:** a merged PR to vLLM or llama.cpp

### Vision and other modalities — Light

- [ ] 12.1 Native multimodal vs bolted-on pipelines; text as the interlingua
- [ ] 12.2 How images become tokens: patches, tiling, resolution cost, what downscaling destroys
- [ ] 12.3 Vision failures: counting, spatial reasoning, dense tables, fabricated detail
- [ ] 12.4 Documents: text-layer PDFs vs scans, OCR vs vision reading, schema-first extraction, visual RAG
- [ ] 12.5 Image and video generation: denoising, seeds, inpainting, provenance and rights
- [ ] 12.9 Cross-modal search: shared embedding spaces, CLIP-style models
- [ ] 12.10 Choosing a multimodal model: per-image and per-minute pricing, privacy for voices and faces
- [ ] 12.11 Deep research and long-horizon runs: decompose, read critically, cite, know when to stop
- [ ] 12.12 On-device: quantization trade-offs; on-device vs self-hosted vs API

### Managed AI platforms, the rest of L11 — Light

- [ ] 11.1 Three ways to consume a model: public API, managed platform in your cloud, open weights
- [ ] 11.3 Identity and networking: IAM roles instead of API keys, private connectivity, tenant isolation, customer-managed keys
- [ ] 11.4 Regions, residency, Indian data localization, retention and training terms
- [ ] 11.5 Capacity and cost: on-demand vs provisioned throughput, quotas, burst handling, cost attribution, budget alerts
- [ ] 11.6 Open-weight hosting: Hugging Face, Together, Fireworks, Groq, Modal, RunPod, self-serving with vLLM; per-token vs per-GPU-hour
- [ ] 11.8 Build vs buy: managed knowledge bases, agent runtimes, guardrails, evaluation, fine-tuning
- [ ] 11.9 Portability and lock-in: keeping an abstraction layer; migration as an eval exercise

### DSA, the rest of NeetCode 150

Keep your interview skills warm in the new job; these finish the list.

**Advanced graphs**

- Concepts: Dijkstra with a heap, Prim's and Kruskal's minimum spanning tree, Bellman-Ford for at most k edges, Eulerian path, topological order from comparisons
- Cues: weighted edges, "cheapest", "minimum cost to connect"

* [ ] Reconstruct Itinerary, Min Cost to Connect All Points, Swim in Rising Water, Alien Dictionary, Cheapest Flights Within K Stops

**Bit manipulation — Light**

- Concepts: XOR tricks, masks and shifts, counting set bits, overflow handling

* [ ] Single Number, Number of 1 Bits, Counting Bits, Reverse Bits, Missing Number, Sum of Two Integers, Reverse Integer

**Math & geometry — Light**

- Concepts: in-place matrix rotation and traversal, cycle detection on numbers, fast power, digit-by-digit arithmetic

* [ ] Rotate Image, Spiral Matrix, Set Matrix Zeroes, Happy Number, Plus One, Pow(x, n), Multiply Strings, Detect Squares

* [ ] 2-D DP stretch: Distinct Subsequences, Burst Balloons, Regular Expression Matching

### *Think Like a Programmer*, the rest of the book

The chapters after week 2, in the order planned before the cut.

| Step | Chapter | Pairs with |
| --- | --- | --- |
| 1 | Ch 3 Solving problems with arrays | Arrays & hashing, sliding window |
| 2 | Ch 4 Pointers and dynamic memory | Linked lists; in Python, references and aliasing (Python, Lesson 2) |
| 3 | Ch 6 Recursion | Trees; proof by induction |
| 4 | Ch 5 Classes | Designing LRU Cache, Min Stack, Trie |
| 5 | Ch 7 Code reuse | The practical coding round |
| 6 | Ch 8 Thinking like a programmer | Write your personal problem-solving plan |

### Smaller items

- [ ] The expense tracker's Android UI
- [ ] Voice: consent and recording rules for call audio; codecs in depth

### L14 · Projects

L14 is the roadmap's portfolio level (ship 3–5 public projects). This plan already covers it: four projects built on synthetic or public data plus the public voice benchmark.

## Sources

Module lists are condensed from the CampusX roadmap pages, read on 30 Oct 2026. The voice additions, Indic focus, deep-inference and CUDA tracks, and the order of study come from your own job-switch plan.

- [CampusX AI Engineering Roadmap — overview](https://ai-engineer-roadmap-2026.vercel.app/)
- [L0 Software Engineering Fundamentals](https://ai-engineer-roadmap-2026.vercel.app/level/0/) · [L1 LLM 101](https://ai-engineer-roadmap-2026.vercel.app/level/1/) · [L2 Working with LLM APIs](https://ai-engineer-roadmap-2026.vercel.app/level/2/) · [L3 Prompt Engineering](https://ai-engineer-roadmap-2026.vercel.app/level/3/)
- [L4 RAG](https://ai-engineer-roadmap-2026.vercel.app/level/4/) · [L5 AI Agents](https://ai-engineer-roadmap-2026.vercel.app/level/5/) · [L6 Context Engineering](https://ai-engineer-roadmap-2026.vercel.app/level/6/)
- [L7 LLM Evaluations](https://ai-engineer-roadmap-2026.vercel.app/level/7/) · [L8 AI Security](https://ai-engineer-roadmap-2026.vercel.app/level/8/)
- [L9 AI System Design](https://ai-engineer-roadmap-2026.vercel.app/level/9/) · [L10 LLMOps](https://ai-engineer-roadmap-2026.vercel.app/level/10/) · [L11 Managed AI Platforms](https://ai-engineer-roadmap-2026.vercel.app/level/11/)
- [L12 Multimodal 101](https://ai-engineer-roadmap-2026.vercel.app/level/12/) · [L13 Fine-Tuning](https://ai-engineer-roadmap-2026.vercel.app/level/13/) · [L14 Projects](https://ai-engineer-roadmap-2026.vercel.app/level/14/) · [L15 Interview Prep](https://ai-engineer-roadmap-2026.vercel.app/level/15/)
