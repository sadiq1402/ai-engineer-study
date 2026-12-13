# Mission — Python

## Why
Part of becoming an AI engineer (see ../MISSION.md). Nearly all AI tooling (model SDKs, RAG pipelines, evals, notebooks, PyTorch, FastAPI — which my own tutor product's backend uses) is Python. I want to understand how Python *really* works, not just copy snippets.

## Starting point
Treat as a beginner: never written Python, and don't assume any other programming language. Explain every idea directly in Python terms, with everyday analogies where they help.

## Depth
"How Python really works": fundamentals plus the execution model and data model. Every lesson ties back to AI-engineering code.

## Curriculum
- [x] P1 Objects, names and references (everything is an object; id/type/value; `is` vs `==`)
- [x] P2 Mutability and aliasing (lists/dicts/tuples; the mutable default argument trap)
### Algorithms and cost (requested 2026-11-01, taught before P3)
- [x] C1 Big-O for time and space; amortised cost; recursion depth counts as space → lesson 0003
- [x] C2 Python costs: list append/pop O(1), insert/pop(0) O(n), dict/set lookup O(1) average (hashing), sorting O(n log n) → lesson 0004
- [x] C3 Toolkit: Counter, defaultdict, deque, heapq, bisect, sorted(key=...), functools.cache, ''.join → lesson 0005

### Language core (continues)
- [x] P3 Core types and syntax (numbers, str, bytes, None, truthiness; indentation)
- [x] P4 Control flow and comprehensions → lesson 0007
- [x] P5 Functions: arguments, *args/**kwargs, keyword-only, defaults evaluated once → lesson 0008
- [x] P6 Scope: LEGB, closures, `global`/`nonlocal` → lesson 0009
- [ ] P7 The iteration protocol: iterables, iterators, generators, `yield` (streaming LLM output)
- [ ] P8 The data model: dunder methods, how `len()`, `+`, `[]`, `in` work
- [x] P9 Classes: attributes, methods, `self`, MRO, dataclasses → lesson 0010
- [x] P10 Exceptions and context managers (`with`, `__enter__`/`__exit__`) → lesson 0011
- [x] P11 Modules, packages, imports, virtual environments, pip/uv
- [x] P12 Type hints and Pydantic (structured LLM output)
- [x] P13 Decorators
- [x] P14 Async: event loop, `async`/`await` (concurrent API calls)
- [x] P15 The interpreter: bytecode, reference counting, the GIL, free-threading
