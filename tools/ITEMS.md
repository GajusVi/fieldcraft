# Writing rated items

Rated items are what the rating engine scores you on. They appear in module exams (checkpoints), cold probes and the Arena. Every item is auto-graded, so a rating means something. The one exception is `text`, which is graded only when an AI key is set and is never used in exams.

One JSON file per module: `items/mNN.json`, holding an array of 10 items. Validate with:

```
python3 tools/validate.py items/m01.json
```

`node tools/build-items.js` bundles every file into `items.js`, which the app loads.

## Fields (all items)

| field | meaning |
|---|---|
| `id` | `mNN-XX`, e.g. `m07-03` (module number is 1-based, 2 digits) |
| `m` | module index, **0-based** (module 7 → `6`) |
| `sk` | skill rated: `py` `sql` `data` `algo` `eng` `ml` `ai` `strat` |
| `d` | difficulty on the rating scale (below) |
| `type` | `mcq` `num` `out` `py` `sql` `text` |
| `q` | prompt. Markdown subset: `` `inline` ``, fenced ```` ```python ```` blocks, `\n` newlines |
| `why` | 1–3 sentences shown after answering, teaching the key idea |

## Per type

- **mcq**: `opts` (4 strings, one unambiguously right) and `a` (index of the right one). Options are shuffled when shown, so never write "option A" or "all of the above". Distractors should be real misconceptions.
- **num**: `a` (number), `tol` (absolute tolerance), and optional `calc` (a Python expression the validator checks against `a`). State units and rounding in `q`.
- **out**: predict the output. `code` is plain Python whose printed output must equal `a`; trailing whitespace is ignored. Put the same code in `q` inside a fenced block.
- **py**: `starter` (stub shown to the learner), `ref` (reference solution), `tests` (4+ Python boolean expressions evaluated after the answer runs), and optional `setup` (Python run after the answer, before the tests, for fixtures or helpers). Score is the fraction of tests passed.
- **sql**: `setup` (CREATE + INSERT, ≤ 25 rows), `ref` (reference query), optional `alt` (other correct queries, which must match), `wrong` (typical mistakes, which must *not* match; give at least one) and optional `ordered: true`. The comparison ignores column names and, unless ordered, row order. Numbers are compared rounded to 6 decimal places. Say exactly which columns to return, in which order.
- **text**: `rubric` (3–4 criteria) and `model` (a model answer). Use at most 1–2 per module.

## Runtime constraints

- Python runs in the browser via Pyodide 0.27.7 (Python 3.12). Standard library only, except that `pandas`/`numpy` may be imported in modules 7, 8, 19 and 20. No network and no files unless `setup` creates them. No scikit-learn.
- Tests must be deterministic, run in under a second, and work on pandas 2.2 and 3.0. Compare with `.tolist()` and rounded floats, never with dtypes or reprs.
- SQL is SQLite (sql.js 1.13). Window functions and CTEs are fine. Avoid RIGHT/FULL JOIN and engine-specific functions beyond the SQLite core.
- Don't test exact error messages. Test behaviour and edge cases: empty input, duplicates, NULLs, ties, boundaries.

## Difficulty scale

800 trivial · 1000 beginner, week 1 · 1200 solid beginner · 1400 intermediate · 1500–1600 the junior interview bar · 1800+ strong.
Within a module, aim for about 3 easier items, 4 middling and 3 harder, spread across the module's band.

## Style

- Each item tests something from the module's `check`, `cards` or `practice` in `curriculum.js`.
- An item should take 1–6 minutes (py up to ~10).
- Domains: finance and PE contexts early on, then diversify later (health, logistics, retail, energy, public services).
- Write originals. Don't paraphrase LeetCode or textbook problems closely.
