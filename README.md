# AI Engineer study workspace

Lessons and reference sheets for a 22-week AI-engineer plan (`syllabus.md`).

## Use
Open `start.html` in a browser: it's the study dashboard (this week's topics, the timeline and the full syllabus, with a lesson link or a **Prepare lesson** button on every topic). It's generated, so don't edit it by hand: change `syllabus.md` or `lesson-map.json`, then run `python tools/build_start.py`. Everything is static HTML; an internet connection is needed for the in-browser Python runner, the tokenizer demo and the fonts.

- `lessons/`: LLM foundations
- `python/`: Python from zero
- `dsa/`: data structures and algorithms (log solved problems in `dsa/log.md`)
- `maths/`: maths for ML, companions to *Mathematics for Machine Learning* and *All of Statistics*
- `dsa/reading/`: companions to *Think Like a Programmer*
- `weeks/`: weekly session plans
- `lesson-map.json`: which lesson files belong to which syllabus topic
- `tools/build_start.py`: builds `start.html`
- `learning-records/`, `MISSION.md`, `NOTES.md`, `RESOURCES.md`: learning state

## Sync between machines
```bash
git pull   # before studying
git add -A && git commit -m "Update progress" && git push   # after
```
