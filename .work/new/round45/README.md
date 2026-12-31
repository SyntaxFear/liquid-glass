# Round 45: cases that failed before the repairs

`[VAR=x …] node .work/new/round45/run.cjs <tree> <n/scenes> [test]`; the folder is the hunter's number.

- `2/m`, `3/mc` (`PROD=1`), `5/j`, `ONLY=fetched … 6/a` (this one was new with round 44: `docs3` at 02b26328 passes).
- The glass under something that never rests: `DIR=8 BUILD=1 node 8/r.cjs main main busy`, then `S="FewTicker ColourTicker ColourClock ColourSparks FilterSparks" MS=3000 node 8/r.cjs main main busy`. The first two were new with round 44; the other three are older.
