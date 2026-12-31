# Round 44: cases that failed before the repairs

`[VAR=x …] node .work/new/round44/run.cjs <tree> <n/scenes> [test]`; the folder is the hunter's number. Those that tell the old from the new:

- `ONLY=drag M=now … 1/b`, `2/flick`, `2/flick1`, `3/g2`, `3/k2`, `3/r1`, `3/s1`, `4/a f`, `RATES=1,2,4 … 4/r w`, `4/h n`, `5/f`
- `ONLY=view SET=late200 … 5/c`, `ONLY=json SET=late200 RATE=1 … 5/c` (its line `&own End` expects too much: it fails either way)
- `ONLY=finger … 6/a`, `ONLY=swipe … 6/c`, `ONLY=twice … 6/d`, `S=book2`, `S=masonry`, `S=eqframe HOW=frame … 7/late` (two presses within one frame are told as one: left)
- `5/clamp` passes in both: a page that refuses at once is obeyed at once.
- The glass: `BUILD=1 node 8/r.cjs main main table late wheel cost`, then `G=<fixed|sticky|over|dialog|flow> node 8/r.cjs main main table` (62 changes of a page under one kind of glass; `C=` names some) and `S=List … wheel`. Left: `heightWaapi`, `font` (a face loaded by a script and only then added), and what the flow row of the table in round 44's findings says.
