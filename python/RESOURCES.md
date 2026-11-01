# Resources — Python

## Knowledge
- **The Python Tutorial (official)** — https://docs.python.org/3/tutorial/ — Authoritative walk through the language. Baseline for syntax.
- **Python Language Reference: Data model** — https://docs.python.org/3/reference/datamodel.html — "Objects are Python's abstraction for data": identity, type, value. Primary source for the deep-theory track.
- **Python Language Reference: Execution model** — https://docs.python.org/3/reference/executionmodel.html — Names, binding and scope, as the spec defines them.
- **Ned Batchelder, "Facts and myths about Python names and values" (PyCon 2015)** — https://nedbatchelder.com/text/names.html — The clearest explanation of names vs values. Primary source for P1–P2.
- **Luciano Ramalho, *Fluent Python* (2nd ed.)** — https://www.fluentpython.com/ — The canonical book on Python's data model and idioms, for P7 onwards.

## Tools
- **Python Tutor** — https://pythontutor.com/ — Step through code and see names pointing at objects.

## Communities
- **Python Discourse** — https://discuss.python.org/ — Official forum; the core developers post there.
- **r/learnpython** — https://www.reddit.com/r/learnpython/ — Beginner-friendly Q&A.

## Algorithms and cost (C1–C3)
- **Time complexity of operations on built-in types (official)** — https://docs.python.org/3/builtins/time-complexity.html — the cost tables (they replace the old wiki TimeComplexity page). Primary source for C2.
- **Design FAQ: how lists and dicts are implemented** — https://docs.python.org/3/faq/design.html#how-are-lists-implemented-in-cpython — dynamic arrays and hash tables
- **Glossary: hashable** — https://docs.python.org/3/glossary.html#term-hashable
- **CPython Objects/listsort.txt** — https://github.com/python/cpython/blob/main/Objects/listsort.txt — Timsort and the powersort merge strategy
- **CPython Objects/listobject.c** — https://github.com/python/cpython/blob/main/Objects/listobject.c — the list over-allocation comment
- **collections docs** — https://docs.python.org/3/library/collections.html — Counter, defaultdict, deque. Primary source for C3.
- **heapq docs** — https://docs.python.org/3/library/heapq.html — min-heap, nlargest
- **bisect docs** — https://docs.python.org/3/library/bisect.html
- **Sorting Techniques HOWTO** — https://docs.python.org/3/howto/sorting.html — key functions, stability
- **functools docs** — https://docs.python.org/3/library/functools.html — cache, lru_cache
- **Common sequence operations, note 6** — https://docs.python.org/3/library/stdtypes.html#common-sequence-operations — quadratic string concatenation
- **sys.getrecursionlimit** — https://docs.python.org/3/library/sys.html#sys.getrecursionlimit — default stack-depth limit
- **RecursionError** — https://docs.python.org/3/library/exceptions.html#RecursionError
- **Built-in Types** — https://docs.python.org/3/library/stdtypes.html — truth testing, numeric types, str and bytes
- **Floating-Point Arithmetic tutorial** — https://docs.python.org/3/tutorial/floatingpoint.html
- **tiktoken README** — https://github.com/openai/tiktoken — about 4 bytes per token on average
