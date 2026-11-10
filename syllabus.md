# Complete AI Engineer Syllabus (All Topics)

Oct 30, 2026 · @Md Sadiq Hasan Ansari

## How to use this syllabus

Every topic you need is listed here, in the order to study it, so you don't need to open the roadmap site. The plan takes about 22 weeks, starting Tuesday 10 Nov 2026 and ending Monday 12 Apr 2027 (weeks run Tuesday to Monday): about 16 hours a week until week 8, then 18–20 hours a week once the from-scratch track starts. Start applying in week 9 (from 5 Jan 2027). The main goal is the job switch at week 22; the from-scratch track sets you on the longer path toward research-grade depth.

| Phase | Weeks | Focus | Roadmap level |
| --- | --- | --- | --- |
| 0 | 1–2 | Software engineering fundamentals + expense tracker backend | L0 |
| 1 | 1–2 | LLM 101, API orchestration, prompt engineering | L1–L3 |
| 2 | 3–8 | Evaluation and observability | L7 + eval parts of L10 |
| 3 | 6–12 | RAG | L4 |
| 4 | 11–17 | Agents, context engineering, AI security | L5, L6, L8 |
| 5 | 15–21 | Multimodal + voice-agent deep dive | L12 + extra |
| 6 | 3–22, threaded | LLMOps and managed platforms | L10, L11 |
| Design | 9–17, weekly | AI system design | L9 |
| Interview | 9 onward | Interview prep | L15 |
| Maths | 2–22 | MML, All of Statistics, Hands-On ML (Track D) | extra |
| From scratch | 9–22 | Karpathy's *Zero to Hero*: autograd to GPT (Track E) | extra |
| Later | After switch | Fine-tuning, inference, CUDA, open source | L13 + extra |

**How each topic is marked**

- **Known:** you use it at work already. Test yourself by explaining it aloud in two minutes; study it only if you can't.
- **Core:** study it properly and build with it.
- **Light:** read once and know the trade-offs.

Every phase ends with a project, a done bar, and one new resume line.

**How every topic is taught**

The bar is high on purpose: learn the way a future research engineer would.

1. **Build it before you import it.** Write gradient descent before using an optimizer, backprop before `loss.backward()`, and a tokenizer before `tiktoken`.
2. **Maths, then code, then check one against the other.** For example, derive a gradient by hand, then confirm it numerically.
3. **Teach it back.** End each topic by explaining it to a beginner, aloud or in writing, with no notes.
4. **Read the original paper** for the big ideas.
5. **Done means rebuilt.** You can rebuild it from a blank file, not just follow along.

## Always-on tracks

These tracks run beside whichever phase is active. Tracks A–C take about 4–5 hours a week, Track D (maths) about 4, and Track E (from scratch) about 4–5 from week 9.

### A. Coding without AI

- [ ] Debug first: 20–30 minutes with logs, a debugger and prints before asking Claude Code
- [ ] Explain before merging: be able to say why every part of AI-written code exists
- [ ] Rebuild one small piece of your work system by hand each month
- [ ] Write DSA solutions in a plain editor with no autocomplete

### B. DSA (NeetCode 150, 3–4 sessions a week)

All 150 problems across 22 weeks works out to about 6–7 a week, or roughly two per 30–40 minute session. If a block runs over, let it run over; Math & Geometry and Bit Manipulation at the end are the first to trim.

| Weeks | Block | Problems |
| --- | --- | --- |
| 1–2 | Python toolkit, complexity, arrays & hashing, two pointers | 14 |
| 3–4 | Sliding window, stack | 13 |
| 5–6 | Binary search, linked lists | 18 |
| 7–9 | Trees | 15 |
| 10 | Tries, heaps | 10 |
| 11–12 | Backtracking | 9 |
| 13–14 | Graphs | 13 |
| 15 | Advanced graphs | 6 |
| 16–17 | 1-D dynamic programming | 12 |
| 18–19 | 2-D dynamic programming | 11 |
| 20 | Greedy | 8 |
| 21 | Intervals, bit manipulation | 13 |
| 22 | Math & geometry, mixed revision | 8 |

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

**Problem-solving reading: *Think Like a Programmer* (weeks 2–10)**

V. Anton Spraul, *Think Like a Programmer* (No Starch Press, 2012). About 1 hour a week, taken from DSA time rather than added to it. The book's code is C++: read it for the thinking and skim the syntax.

| Week | Chapter | Pairs with |
| --- | --- | --- |
| 2 | Ch 1 Strategies for problem solving; ch 2 Pure puzzles | The routine above, used on every problem from now on |
| 3 | Ch 3 Solving problems with arrays | Arrays & hashing, sliding window |
| 5–6 | Ch 4 Pointers and dynamic memory | Linked lists; in Python, references and aliasing (Python lesson 0002) |
| 7–8 | Ch 6 Recursion | Trees; proof by induction from Track D |
| 8 | Ch 5 Classes | Designing LRU Cache, Min Stack, Trie |
| 9 | Ch 7 Code reuse | The practical coding round, which starts in week 9 |
| 10 | Ch 8 Thinking like a programmer | Write your personal problem-solving plan; use it in mock interviews |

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

**Advanced graphs (week 15)**

- Concepts: Dijkstra with a heap, Prim's and Kruskal's minimum spanning tree, Bellman-Ford for at most k edges, Eulerian path, topological order from comparisons
- Cues: weighted edges, "cheapest", "minimum cost to connect"

* [ ] Network Delay Time, Reconstruct Itinerary, Min Cost to Connect All Points, Swim in Rising Water, Alien Dictionary, Cheapest Flights Within K Stops

**1-D dynamic programming (weeks 16–17)**

- Concepts: define the state, write the recurrence, set the base cases; top-down memoisation vs bottom-up tables; reducing space to O(1); expand-around-centre for palindromes; LIS; 0/1 knapsack
- Cues: "number of ways", "minimum/maximum", choices at each index that depend on earlier ones

* [ ] Climbing Stairs, Min Cost Climbing Stairs, House Robber, House Robber II, Longest Palindromic Substring, Palindromic Substrings, Decode Ways, Coin Change, Maximum Product Subarray, Word Break, Longest Increasing Subsequence, Partition Equal Subset Sum

**2-D dynamic programming (weeks 18–19)**

- Concepts: grid DP, two-string DP (LCS, edit distance), state machines (stock with cooldown), unbounded knapsack, interval DP, DFS + memo on grids
- Cues: two strings or sequences, a grid, a "state" such as holding vs not holding

* [ ] Unique Paths, Longest Common Subsequence, Best Time to Buy and Sell Stock with Cooldown, Coin Change II, Target Sum, Interleaving String, Longest Increasing Path in a Matrix, Edit Distance
* [ ] Stretch: Distinct Subsequences, Burst Balloons, Regular Expression Matching

**Greedy (week 20)**

- Concepts: Kadane's algorithm, farthest-reach jumping, proving a greedy choice is safe, counting with a hash map, tracking ranges
- Cues: "maximum subarray", "can you reach", a local best choice that never needs undoing

* [ ] Maximum Subarray, Jump Game, Jump Game II, Gas Station, Hand of Straights, Merge Triplets to Form Target Triplet, Partition Labels, Valid Parenthesis String

**Intervals (week 21)**

- Concepts: sort by start, merge overlaps, count overlaps with a heap of end times, sweep line
- Cues: meetings, time ranges, "overlapping", "minimum rooms"

* [ ] Insert Interval, Merge Intervals, Non-overlapping Intervals, Meeting Rooms, Meeting Rooms II, Minimum Interval to Include Each Query

**Bit manipulation (week 21) — Light**

- Concepts: XOR tricks, masks and shifts, counting set bits, overflow handling

* [ ] Single Number, Number of 1 Bits, Counting Bits, Reverse Bits, Missing Number, Sum of Two Integers, Reverse Integer

**Math & geometry (week 22) — Light**

- Concepts: in-place matrix rotation and traversal, cycle detection on numbers, fast power, digit-by-digit arithmetic

* [ ] Rotate Image, Spiral Matrix, Set Matrix Zeroes, Happy Number, Plus One, Pow(x, n), Multiply Strings, Detect Squares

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

### D. Maths for ML (from the books, about 4 hours a week)

You learn maths properly, from the start, from two theory books, then apply it with a third. Read the chapter first, work the exercises by hand, then code the idea in numpy. Lessons in `maths/` sit beside each chapter: they connect it to LLM work and test you on it. They don't replace the reading.

- **MML:** Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (Cambridge, 2020). Free PDF: https://mml-book.github.io/
- **AoS:** Larry Wasserman, *All of Statistics* (Springer, 2004)
- **HOML:** Aurélien Géron, *Hands-On Machine Learning*. Use the Scikit-Learn & PyTorch edition (2025) if you have it; with the Keras & TensorFlow edition (2022), take the ideas from the book and write the neural-network code in PyTorch. Part I (ch 1–9) is nearly the same in both, so chapter numbers below refer to it; neural-network chapters are named by topic.

**Each week:** read (2 h) → exercises by hand (1 h) → numpy implementation (1 h). From week 14 the numpy hour becomes the HOML hour: run the chapter's ideas in Scikit-Learn or PyTorch on your own data, such as eval results or embeddings. Theory first, then HOML.
**Done bar per chapter:** explain the main idea aloud in two minutes, and solve three end-of-chapter exercises without looking.

| Weeks | Reading | Key ideas | What it unlocks in this plan |
| --- | --- | --- | --- |
| 2 | Foundations check; MML ch 1 | Functions, exponents and logs, Σ and Π notation, sets, basic derivatives | The notation everything after uses |
| 3–4 | MML ch 2 Linear algebra | Vectors, matrices, linear systems, basis, rank, linear maps | Embeddings and weight matrices |
| 5 | MML ch 3 Analytic geometry | Norms, inner products, angles, orthogonality, projections | Cosine similarity and vector search (Phase 3, week 6) |
| 6–7 | MML ch 4 Matrix decompositions | Determinant, eigenvalues, Cholesky, SVD, low-rank approximation | LoRA (13.4), PCA, compression intuition |
| 7–8 | HOML ch 3, the performance-measures part only (an early pull-in for Phase 2) | Confusion matrix, precision, recall, F1, the precision/recall trade-off, ROC | Scoring LLM judges, guardrail classifiers and routers in evals |
| 8–9 | MML ch 5 Vector calculus | Partial derivatives, gradients, Jacobians, chain rule, backprop, autodiff | How training works; learning rate (13.3) |
| 10 | AoS ch 1–3 | Probability, random variables, expectation, variance | Sampling and temperature; eval scores as random variables |
| 11 | MML ch 6 Probability and distributions; entropy, cross-entropy, KL, perplexity (supplement) | Gaussians, Bayes' theorem, conjugacy, change of variables | The LLM training loss; the KL term in RLHF and DPO |
| 12 | MML ch 7 Continuous optimization | Gradient descent, SGD, momentum, constrained optimization, convexity | Optimizers and schedules in SFT |
| 13 | AoS ch 6–8 | Statistical inference, empirical CDF, **bootstrap** | Confidence intervals on eval scores |
| 14 | AoS ch 9; MML ch 8 When models meet data; HOML ch 1–2 | Maximum likelihood, Fisher information; empirical risk, train/val/test; an end-to-end project with pandas and Scikit-Learn pipelines | Why next-token training is MLE; leak-free splits |
| 15 | AoS ch 10 Hypothesis testing | p-values, Wald test, multiple testing | "Is prompt B really better than A?"; A/B tests |
| 16 | MML ch 9 + AoS ch 13; HOML ch 4 Training models | Linear and logistic regression, softmax regression, regularization, gradient descent in practice | Classifiers, logits, linear probes |
| 17 | MML ch 10 PCA; HOML ch 8 Dimensionality reduction | Projection view, maximum variance, PCA via SVD | Visualising and compressing embeddings |
| 18 | MML ch 11 GMMs; HOML ch 9 Unsupervised learning | **Clustering:** k-means, DBSCAN, Gaussian mixtures, EM | Clustering user queries, topic discovery, eval-set dedupe |
| 19 | HOML ch 6–7 (Light) | Decision trees, random forests, boosting | Strong baselines on tabular data |
| 20 | MML ch 12 SVMs + AoS ch 22 Classification; HOML ch 3 (rest) and ch 5 | Margins, kernels, multiclass, classifier evaluation | Classical baselines before reaching for an LLM |
| 21–22 | Revision of weeks 2–20 | Re-derive the key results from memory: SVD, the chain rule, cross-entropy, MLE, the bootstrap | Ready for interviews and L13; the neural-network capstone lives in Track E |

Until week 13, use the bootstrap in Phase 2 evals as a recipe; week 13 is where you learn why it works. **Supplement** marks topics the books cover thinly; use the source listed in `RESOURCES.md`. AoS ch 4–5, 11–12, 14–21 and 23–24 come after the switch. HOML's neural-network chapters are optional reference only, because Track E builds the same things from scratch.

### E. From scratch: Karpathy's *Neural Networks: Zero to Hero* (weeks 9–22, about 4–5 hours a week)

Build every piece of a language model yourself, from an autograd engine to a GPT, following Andrej Karpathy's free course (https://karpathy.ai/zero-to-hero.html). Each build starts right after the maths it needs.

**Each build:** watch the video and code along (first pass) → close it and rebuild from a blank file (second pass) → explain it to a beginner in a short write-up → read the paper listed.
**Done bar per build:** your blank-file rebuild runs and matches the video's results, and your write-up explains every line that matters.

| Weeks | Build | Needs first | Paper |
| --- | --- | --- | --- |
| 9–10 | micrograd: a scalar autograd engine and a small neural net | MML ch 5 (gradients, chain rule) | Rumelhart, Hinton & Williams 1986 (backprop) |
| 11–12 | makemore 1: a bigram character model; counting vs training; negative log-likelihood | AoS ch 1–3, MML ch 6 (cross-entropy) | |
| 13–14 | makemore 2: an MLP language model; embeddings, train/val/test, learning-rate search | MML ch 7 (optimization) | Bengio et al. 2003 |
| 15–16 | makemore 3–4: activations and gradients, initialisation, BatchNorm; backprop through the whole net by hand | Weeks 9–14 | Ioffe & Szegedy 2015 (BatchNorm) |
| 17 | makemore 5 (Light): a WaveNet-style hierarchy; reading PyTorch layers | | van den Oord et al. 2016 |
| 18–19 | Let's build GPT: self-attention, multi-head attention, a transformer trained on your own text | Linear algebra, softmax, all builds above | Vaswani et al. 2017 |
| 20 | The tokenizer video: byte-pair encoding from scratch | LLM lesson 1.2 | Sennrich et al. 2016; Radford et al. 2019 (GPT-2) |
| 21–22 | **Capstone:** train a small GPT on a dataset you care about, with your own tokenizer, a loss curve, samples, and a README in the Track C format | Everything above | |

- [ ] micrograd rebuilt from a blank file
- [ ] makemore 1–4 rebuilt from blank files
- [ ] GPT rebuilt from a blank file
- [ ] BPE tokenizer rebuilt from a blank file
- [ ] Capstone shipped as a public repo with a write-up

**Resume line to earn:** "Built a GPT-style language model from scratch (autograd, tokenizer, transformer) and trained it on \[dataset\]."

## Phase 0 — Software engineering fundamentals (L0)

**Weeks 1–2.** The aim is to make sure you can build, debug and deploy ordinary software without leaning on an agent. The roadmap rates L0 9/10 for interview weight because many AI roles screen you as a software engineer first.

### 0.1 Python for AI engineering — Known

- [ ] Idiomatic Python: functions, classes, modules, comprehensions, exceptions, standard library
- [ ] Data structures: lists, tuples, sets, dicts, iterators, generators, and when to use each
- [ ] Type hints, dataclasses, Pydantic models, static analysis (mypy or pyright)
- [ ] Mutability, references, scope, context managers, common failure modes
- [ ] Files, paths, environment variables, JSON and CSV
- [ ] Sync vs async; async/await for concurrent API calls
- [ ] uv, pyproject.toml, lock files, reproducible environments
- [ ] Structuring code into modules and packages
- [ ] pytest basics; debugging with stack traces, logs and breakpoints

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

### 0.8 Project — Expense tracker backend

The roadmap's capstone lists expense tracking as one of its example domains. It allows a coding agent as long as the deployed product has no AI in it. **Your rule is stricter:** hand-write the backend, because the point is to build coding fluency. The Android UI can use Claude Code.

Write a one-page design first, covering five decisions:

1. Ingestion: SMS alerts, statement CSVs or email alerts
2. Dedupe across banks, using the UPI reference as an idempotency key
3. Parsing in a background worker vs on the device
4. Rule-based categorisation (no LLM yet)
5. Single-user API-key auth

Then build:

- [ ] FastAPI + PostgreSQL with migrations; tables for raw messages, transactions (unique on UPI ref), accounts and categories
- [ ] Endpoints to ingest raw messages, list and filter transactions, fix a category, and return dashboard summaries
- [ ] A background worker that parses, dedupes and categorises
- [ ] One external API integration called with async
- [ ] Clean handling of validation errors, missing records, external-service failures and unexpected errors
- [ ] Tests, env-var config, structured logging
- [ ] Docker Compose locally, then deployment on a private server rather than a public endpoint, since this is your real financial data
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
- [ ] 2.11 Other frameworks: LlamaIndex, LangGraph, DSPy, or a custom layer, and how to choose

### L3 · Prompt engineering — Known

- [ ] 3.1 Prompt anatomy; roles and instruction priority; separating instructions from data
- [ ] 3.2 Zero-shot vs few-shot; example quality, diversity and order; few-shot vs fine-tuning
- [ ] 3.3 Reasoning and decomposition: when it helps and when it doesn't
- [ ] 3.4 System prompts: stable rules vs task instructions; handling missing or out-of-scope input
- [ ] 3.5 Controlling output: prompting vs schema enforcement
- [ ] 3.6 Debugging prompts: a small test set; compare versions on the same cases
- [ ] 3.7 Versioning prompts like code; prompt caching and reusable prefixes
- [ ] 3.8 Prompt-injection basics: wording is not a security boundary

### Project

No separate build. Your production work already covers the L2 capstone (a streaming assistant using tools). The L3 capstone (measured prompt optimization) is folded into the Phase 2 eval harness.

**Done bar:** you can answer every L1 item aloud without notes.

## Phase 2 — Evaluation and observability (L7 + eval parts of L10)

**Weeks 3–8. All Core.** This is your biggest resume gap, and it's where you can stand out: the roadmap notes that most candidates answer "how would you know your system works?" weakly. Build it on your real voice agents if you can.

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

### 7.4–7.5 Benchmarks — Light

- [ ] Anatomy of a benchmark: dataset, prompts, run config, scoring, aggregation
- [ ] Pitfalls: contamination, saturation, overfitting, configuration gaming
- [ ] Knowledge benchmarks: MMLU, TruthfulQA, AGIEval, then GPQA, MMLU-Pro, SimpleQA, Humanity's Last Exam

### 7.6 Custom model evaluation

- [ ] Shortlist models from leaderboards, then test on your own task
- [ ] Like-for-like comparison: same inputs, prompts, parameters, scoring
- [ ] Estimating token cost; prompt caching
- [ ] Choosing on task-specific quality vs latency vs cost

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

### Project — Voice-agent eval harness

- [ ] A golden set of 50–100 anonymised real conversations
- [ ] Deterministic checks first: handoffs, tool and argument correctness, turn latency, cost
- [ ] An LLM judge for tone, task completion and groundedness, calibrated on your labels
- [ ] Langfuse traces on every call
- [ ] A DeepEval CI gate that blocks a deliberately weakened prompt
- [ ] Prompt variants compared on the same cases (covers the L3 capstone)

**Done bar:** a write-up of where the judge disagreed with you and how you fixed it, plus a CI run that blocks a regression.

**Resume line to earn:** "Built a regression eval suite and tracing for production voice agents that caught \[X\] before release."

## Phase 3 — RAG (L4)

**Weeks 6–12, overlapping Phase 2. All Core.** The roadmap rates RAG 10/10 for interview weight: it's the most-asked topic and the most common job-description requirement. The goal is to turn "RAG-style" on your resume into measured retrieval.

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

### 4.9 Baseline RAG from scratch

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

### 4.13 Advanced patterns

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

### Project — Hybrid RAG for your voice copilot (covers both L4 capstones)

- [ ] Ingest, clean, chunk, embed and index a real corpus, ideally your copilot's knowledge base
- [ ] Dense + BM25 + hybrid retrieval with metadata filters
- [ ] Compare vector-only vs hybrid vs hybrid with reranker on the same eval set
- [ ] Compare three chunking strategies, with a recall table
- [ ] Add citations and abstention
- [ ] Track latency, tokens and cost; score everything with the Phase 2 harness
- [ ] Deploy as an API

**Done bar:** a table of recall and faithfulness for each configuration, with a recommendation you can defend.

**Resume line to earn:** "Rebuilt copilot retrieval with hybrid search and reranking, raising recall@5 from X to Y."

## Phase 4 — Agents, context engineering, AI security (L5, L6, L8)

**Weeks 11–17.** Agents are Core: the roadmap rates them 9/10 for interviews, and terms like tool calling, MCP, LangGraph and multi-agent help you pass resume filters. Context engineering and security are mostly asked indirectly, inside RAG and agent questions.

### L5 · AI agents — Core

**5.1 What an agent is**

- [ ] The loop: goal → decide → act → observe → repeat → finish
- [ ] LLM call vs chain vs workflow vs agent: who decides what happens next
- [ ] Where agents help, and when a fixed workflow is better
- [ ] Components: model, instructions, tools, state, control loop, stopping conditions

**5.2 ReAct, planning and reflection**

- [ ] ReAct; writing the loop by hand before using a framework
- [ ] Step-by-step vs plan-first; revising plans as information arrives
- [ ] Reflection and self-correction
- [ ] Max steps, loop protection, and what extra planning costs

**5.3 Tools for agents**

- [ ] Clear names, schemas, typed arguments, useful errors
- [ ] Sequential, dependent, parallel and repeated calls
- [ ] Recovering from tool failures; capping tool-result size
- [ ] Read-only vs consequential tools; confirmation checks

**5.4 MCP**

- [ ] Why MCP exists; host → client → server
- [ ] Function calling vs MCP
- [ ] Building an MCP server over a real system; schemas, transports, auth
- [ ] Building a client; trust boundaries with untrusted servers

**5.5 Memory**

- [ ] History vs state vs short-term vs long-term memory
- [ ] Storing what's worth keeping; retrieving only relevant memories
- [ ] Write → retrieve → update → forget; trimming and summarizing

**5.6 Multi-agent architectures**

- [ ] Orchestrator → workers, sequential handoffs, parallel specialists, hierarchical supervisors
- [ ] Passing state, aggregating output, worker failure and escalation
- [ ] Common problems: duplicated work, coordination overhead, conflicting results, cost
- [ ] A2A (agent-to-agent) vs MCP (agent-to-tool)
- [ ] When one strong agent beats many

**5.7 LangGraph**

- [ ] State, nodes, edges, conditional edges, loops
- [ ] Checkpointing; resuming long runs
- [ ] Human-in-the-loop interrupts; inspecting state to debug

**5.8 Sandboxed execution**

- [ ] Never run generated code in-process; E2B, Modal or containers
- [ ] Restricting filesystem, network, credentials, time and compute

**5.9 Reliability and UX**

- [ ] Failures: wrong tool, bad arguments, loops, context growth
- [ ] Budgets for steps, time, retries and cost; idempotent operations
- [ ] Persisting state to resume; fallback and human escalation
- [ ] Showing progress; letting users cancel, pause, resume, redirect

**5.10 Frameworks — Light**

- [ ] LangGraph, Google ADK, CrewAI, Agno, OpenAI Agents SDK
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
- [ ] 8.8 Governance: bias, transparency, human oversight; EU AI Act and India's DPDP; auditability
- [ ] Tools: NeMo Guardrails, Guardrails AI, Llama Guard

### Project — Harden your production agent (covers the L5, L6 and L8 capstones)

The claim-status agent is a good candidate.

- [ ] At least three tools, explicit state, stopping conditions, failure recovery, visible progress
- [ ] Step, retry and spend caps; a human approval point for one consequential action
- [ ] Context management for long calls: compaction, external state, tool-output trimming; compare against keeping everything
- [ ] Input and output guardrails with every block logged
- [ ] A red-team set of 20+ attacks and 20 legitimate edge cases; measure false blocks both ways
- [ ] Trajectory scoring with your Phase 2 harness

**Done bar:** a report covering failure modes, attack-success rate, false-positive rate, and the latency each guardrail adds.

## Phase 5 — Multimodal + voice-agent deep dive (L12 + extra)

**Weeks 15–21.** The roadmap rates multimodal only 4/10 for interviews in general, but that changes for speech roles. For you, audio and voice are your differentiator, so treat those modules as Core and the rest as Light. The phase ends with your public portfolio project.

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

- [ ] Telephony: SIP, codecs, 8 kHz narrowband audio, PSTN vs WebRTC
- [ ] Frameworks: LiveKit Agents, Pipecat
- [ ] Indic speech providers: Sarvam, Gnani, Smallest.ai vs global ones
- [ ] Hindi and code-mixed WER testing
- [ ] Business metrics: containment, transfer-to-human rate, cost per call and per minute
- [ ] Consent and recording rules for call audio

### Vision and other modalities — Light

Trimmed to one read-through; the time goes to Track E.

- [ ] 12.1 Native multimodal vs bolted-on pipelines; text as the interlingua
- [ ] 12.2 How images become tokens: patches, tiling, resolution cost, what downscaling destroys
- [ ] 12.3 Vision failures: counting, spatial reasoning, dense tables, fabricated detail
- [ ] 12.4 Documents: text-layer PDFs vs scans, OCR vs vision reading, schema-first extraction, visual RAG
- [ ] 12.5 Image and video generation: denoising, seeds, inpainting, provenance and rights
- [ ] 12.9 Cross-modal search: shared embedding spaces, CLIP-style models
- [ ] 12.10 Choosing a multimodal model: per-image and per-minute pricing, privacy for voices and faces
- [ ] 12.11 Deep research and long-horizon runs: decompose, read critically, cite, know when to stop
- [ ] 12.12 On-device: quantization trade-offs; on-device vs self-hosted vs API

### Project — Open-source voice-agent benchmark (covers the L12 capstone)

- [ ] Runs scripted test calls against a LiveKit or Pipecat agent
- [ ] Reports per-stage latency, task success, handoff correctness and cost per call
- [ ] Compares at least two STT/TTS stacks, including one Indic provider, on English and Hindi calls
- [ ] Tests barge-in, silence and a slow tool call
- [ ] Documents one real failure: what broke, how you found it, what you changed
- [ ] Has a README and a short blog post

**Done bar:** a public repo with a benchmark table across stacks and languages.

**Resume changes:** headline becomes "AI Engineer — Voice Agents & LLM Systems"; Vsynergize bullets gain real latency, containment and cost numbers.

## Phase 6 — LLMOps and managed platforms (L10, L11)

**Threaded through weeks 3–22, about 2 hours a week, with a capstone in weeks 18–22.** You already ship on AWS, so each module attaches to whichever phase is active rather than being studied as a separate block.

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

- [ ] MLflow runs: parameters, eval metrics, prompts and outputs as artifacts; baselines
- [ ] Langfuse prompt registry with staging and production labels
- [ ] Runtime fetch with caching and a pinned fallback
- [ ] Rollback by moving a label; traces linked to prompt versions

**10.4 Evaluation as a release gate (Phase 2)**

- [ ] DeepEval tests inside pytest; per-metric thresholds against the baseline
- [ ] Reviewed synthetic cases
- [ ] Handling non-determinism; a fast subset on every change, the full suite before release
- [ ] Prompt, model and retrieval changes gated like code

**10.5 Runtime guardrails (Phase 4)**

- [ ] Guardrails AI schema validation and re-asking; NeMo Guardrails topical rails
- [ ] Input checks (injection, PII) and output checks (ungrounded claims, leaked secrets)
- [ ] Agent tool, step and spend limits
- [ ] Guardrail latency and false-positive rate; logging every block

**10.6 Serving and containers (Phase 5)**

- [ ] FastAPI backend with SSE streaming, timeouts, client-disconnect handling
- [ ] Health and readiness endpoints
- [ ] Thin Streamlit frontend
- [ ] Docker images and Compose; secrets at runtime, not in images

**10.7 CI/CD with GitHub Actions (weeks 18–22)**

- [ ] Unit tests → eval gate → build → commit-tagged image → registry
- [ ] Pipeline secrets; manual approval for production
- [ ] Rollback by redeploying a known tag

**10.8 Deployment on AWS (weeks 18–22) — mostly Known**

- [ ] EC2 with an IAM role; Secrets Manager
- [ ] CodeDeploy: in-place vs blue/green, health-checked rollback
- [ ] Load balancer with a longer idle timeout for streaming
- [ ] Auto Scaling on concurrency, not CPU; provider rate limits usually cap you first

**10.9 Monitoring and observability (weeks 18–22)**

- [ ] Prometheus and Node Exporter; application metrics (latency percentiles, errors, tokens, guardrail blocks)
- [ ] Grafana dashboards; alerts for error spikes, latency, failed scaling, daily spend
- [ ] Langfuse tracing; online evals on sampled traffic; user feedback
- [ ] Production failures fed back into the eval suite

**10.10 Incidents and change management (weeks 18–22)**

- [ ] LLM incidents: provider outage, silent model update, prompt regression, stale index, runaway agent, cost spike
- [ ] Matching each to its fix: model fallback, prompt rollback, image rollback, index rebuild, spend cap
- [ ] Runbooks; re-running evals on provider model changes; blameless reviews

### L11 · Managed AI platforms — Light

Trimmed to one read-through; the time goes to Track E.

The roadmap notes this is often a hard filter at enterprises and IT-services firms, but matters much less at startups. Your Bedrock experience already covers most of it.

- [ ] 11.1 Three ways to consume a model: public API, managed platform in your cloud, open weights
- [ ] 11.2 Bedrock vs Vertex AI vs Azure AI Foundry: catalogs, unified invoke APIs, shared vocabulary
- [ ] 11.3 Identity and networking: IAM roles instead of API keys, private connectivity, tenant isolation, customer-managed keys
- [ ] 11.4 Regions, residency, Indian data localization, retention and training terms
- [ ] 11.5 Capacity and cost: on-demand vs provisioned throughput, quotas, burst handling, cost attribution, budget alerts
- [ ] 11.6 Open-weight hosting: Hugging Face, Together, Fireworks, Groq, Modal, RunPod, self-serving with vLLM; per-token vs per-GPU-hour
- [ ] 11.7 Routers and gateways: OpenRouter, Portkey, LiteLLM; failover, virtual keys, caching; the gateway on your critical path
- [ ] 11.8 Build vs buy: managed knowledge bases, agent runtimes, guardrails, evaluation, fine-tuning
- [ ] 11.9 Portability and lock-in: keeping an abstraction layer; migration as an eval exercise

### Project — LLMOps capstone (weeks 18–22)

Take your Phase 3 RAG or Phase 4 agent through the full lifecycle:

- [ ] Versioned prompts in a registry; tracked experiments
- [ ] A CI gate shown blocking a deliberately regressed prompt
- [ ] Guardrails with logged blocks
- [ ] Streaming stack in Docker Compose
- [ ] GitHub Actions → EC2 via CodeDeploy, with load balancer, Auto Scaling and Secrets Manager
- [ ] Grafana dashboards with one working alert; Langfuse traces
- [ ] One rollback demonstrated; one runbook written
- [ ] Optional L11 extra: route model calls through LiteLLM with a working fallback

**Done bar:** every change is versioned and evaluated before release, and you can see health, quality and cost while it runs.

## AI system design (L9)

**Weeks 9–17, one 1–1.5 hour session a week. Core.** The roadmap rates this 9/10 for interviews, since mid-level and senior loops usually include a dedicated design round. Start after Phase 2 so your eval work feeds your designs.

### Classic system design — Light

- [ ] Load balancing, horizontal scaling, stateless services with stateful stores
- [ ] Caching layers; queues and async jobs (your SQS work)
- [ ] Database choice: SQL vs NoSQL vs vector stores; indexes; read replicas
- [ ] Rate limiting, backpressure, idempotency
- [ ] Back-of-envelope estimates: requests per second, tokens per second, storage, cost per day

### 9.1 Design framework

- [ ] Start from requirements: use case, success criteria, traffic, latency, quality, privacy, budget
- [ ] Prompting vs RAG vs agents vs fine-tuning, or a mix
- [ ] Quality vs latency vs cost, plus complexity and reliability
- [ ] A simple baseline before anything sophisticated

### 9.2 Context and knowledge

- [ ] Where knowledge comes from: model, prompt, RAG, memory, tools
- [ ] Ingestion → retrieval → reranking → assembly → generation
- [ ] Vector, keyword and graph retrieval combined where justified
- [ ] Freshness, access control, scale, provenance

### 9.3 Model routing and gateways

- [ ] Routing by task, capability, latency, context length, cost, modality, risk
- [ ] Model cascades: cheap model first, strong model for hard cases
- [ ] Provider fallbacks and the quality risk of switching
- [ ] Centralised auth, usage tracking, retries, rate limits

### 9.4 Latency

- [ ] Breaking latency into retrieval, TTFT, generation, tool calls, network
- [ ] Streaming; parallelising independent calls
- [ ] Smaller models, context reduction, batching
- [ ] Throughput and utilisation at scale

### 9.5 Caching

- [ ] Exact-response, prompt/context, retrieval and semantic caching
- [ ] What's safe to cache; expiry and invalidation
- [ ] Measuring the actual hit rate and savings

### 9.6 Reliability and graceful degradation

- [ ] Designing for provider outages, tool failures, rate limits, malformed output
- [ ] Timeouts, retries, circuit breakers, queues
- [ ] Guardrails at system boundaries
- [ ] Degrading gracefully: simpler model, cached answer, human escalation
- [ ] SLOs for availability, latency and quality

### 9.7 Pipeline orchestration

- [ ] Deterministic vs model-delegated decisions
- [ ] Sync vs async vs queued vs long-running workflows
- [ ] Avoiding needless agentic complexity; clear component boundaries

### 9.8 Monitoring and feedback

- [ ] Evals, traces, metrics and user feedback built into the architecture
- [ ] Explicit and implicit feedback signals
- [ ] Deploy → observe → evaluate → improve → redeploy

### 9.9 Practice designs

For each, work through requirements → baseline → architecture → bottlenecks → failure modes → scaling → trade-offs.

1. **Voice-agent platform for 10,000 concurrent calls** (your home turf; expect the hardest follow-ups here)
2. Customer-support copilot: fresh knowledge, citations, routing, caching, human escalation
3. Coding assistant: large-codebase context, sandboxed execution, long-running tasks
4. Deep research agent: planning, parallel tool calls, context management, cost budgets
5. Document intelligence over messy PDFs
6. An agent that takes consequential actions (refunds, claim updates)

### Project — System design document for your Vsynergize voice platform (covers the L9 capstone)

- [ ] Requirements, success criteria, traffic and constraints
- [ ] Architecture diagram
- [ ] Model choice and routing; context and RAG design; tools and agents
- [ ] Caching; latency and cost budget
- [ ] Reliability and fallbacks; security and guardrails
- [ ] Evaluation, monitoring, feedback loop, scaling
- [ ] Major trade-offs, and the alternatives you rejected

**Done bar:** you can whiteboard it in 45 minutes and defend every choice.

**Further reading:** *AI Engineering* by Chip Huyen.

## Interview prep (L15)

**From week 9, two 1-hour sessions a week, alongside applications.** This level doesn't teach new concepts. It turns what you know into answers you can give under pressure.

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

### 15.10 Mock interview loop (weeks 17 and 21)

- [ ] Round 1, scenario drills: RAG accuracy drops; agent in an expensive loop; provider latency doubles; fine-tune regresses; a prompt fix doubles cost; retriever fails on real queries
- [ ] Round 2, system design from an ambiguous brief
- [ ] Round 3, defending one project under deep follow-ups

## After the switch: fine-tuning, inference, CUDA, open source

These tracks build long-term depth rather than get you hired in the next five months. Pick them up, in this order, once you're settled in the new role. One exception: fine-tuning *concepts* are asked often in interviews (the roadmap rates L13 7/10 for interviews and 3/10 for daily work), so learn the items marked **Before interviews** in Phase 4's weeks.

### L13 · Fine-tuning

Maths prerequisites: Track D weeks 6–9 (SVD, gradients) and 11–12 (cross-entropy, KL, optimization).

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

- [ ] Reproduce GPT-2 (124M) with Karpathy's video and nanoGPT; add a KV cache to your Track E GPT
- [ ] Serving internals: PagedAttention, continuous batching, prefix caching (vLLM, SGLang)
- [ ] Quantization: AWQ, GPTQ, GGUF; measuring quality loss
- [ ] Speculative decoding
- [ ] **Project:** benchmark TTFT, throughput and quality for one open model across serving configs and quantization levels

If a target role is inference-heavy (self-hosted open-weight models), pull a short version of this forward: serve one model on vLLM and benchmark it.

### Beyond the roadmap: CUDA and open source

- [ ] GPU memory hierarchy, warps, occupancy
- [ ] Write a fused kernel and benchmark it against PyTorch
- [ ] **Capstone:** a merged PR to vLLM or llama.cpp

### L14 · Projects

L14 is the roadmap's portfolio level (ship 3–5 public projects). This plan already covers it: four projects built on production systems plus the public voice benchmark.

## Sources

Module lists are condensed from the CampusX roadmap pages, read on 30 Oct 2026. The voice additions, Indic focus, deep-inference and CUDA tracks, and the order of study come from your own job-switch plan.

- [CampusX AI Engineering Roadmap — overview](https://ai-engineer-roadmap-2026.vercel.app/)
- [L0 Software Engineering Fundamentals](https://ai-engineer-roadmap-2026.vercel.app/level/0/) · [L1 LLM 101](https://ai-engineer-roadmap-2026.vercel.app/level/1/) · [L2 Working with LLM APIs](https://ai-engineer-roadmap-2026.vercel.app/level/2/) · [L3 Prompt Engineering](https://ai-engineer-roadmap-2026.vercel.app/level/3/)
- [L4 RAG](https://ai-engineer-roadmap-2026.vercel.app/level/4/) · [L5 AI Agents](https://ai-engineer-roadmap-2026.vercel.app/level/5/) · [L6 Context Engineering](https://ai-engineer-roadmap-2026.vercel.app/level/6/)
- [L7 LLM Evaluations](https://ai-engineer-roadmap-2026.vercel.app/level/7/) · [L8 AI Security](https://ai-engineer-roadmap-2026.vercel.app/level/8/)
- [L9 AI System Design](https://ai-engineer-roadmap-2026.vercel.app/level/9/) · [L10 LLMOps](https://ai-engineer-roadmap-2026.vercel.app/level/10/) · [L11 Managed AI Platforms](https://ai-engineer-roadmap-2026.vercel.app/level/11/)
- [L12 Multimodal 101](https://ai-engineer-roadmap-2026.vercel.app/level/12/) · [L13 Fine-Tuning](https://ai-engineer-roadmap-2026.vercel.app/level/13/) · [L14 Projects](https://ai-engineer-roadmap-2026.vercel.app/level/14/) · [L15 Interview Prep](https://ai-engineer-roadmap-2026.vercel.app/level/15/)
