# Round 58, hunter 8
B? notification-center: a pinned item on top, news comes in under it while the pointer is on the third row: the third row is folded away (ONLY=N ./run.sh a). Repair idea: count the new ones, not their place.
B? dom-snapshot drawSvg: a dashed line that runs (dasharray by class + animation) is solid under glass, live too (ONLY=A ./run.sh gla).
seen, left: glass of the flow lying over an inline lock's edge keeps its picture after unlocking; Dynamic Island z over the lock shows the app.
OK: swap, keys, book, code names, icon panel, navbar over lock.
No A.
B1 CONFIRMED notification-center (above); patches.cjs 1-3. `ONLY=N ./run.sh a` fails, with PATCH passes; r57's small ONLY=N passes with it.
B2 CONFIRMED dashed line that runs, by class (above); patches.cjs 4. `ONLY=A ./run.sh gla; python3 ants.py ""` run FAIL; PATCH, T_=p passes; r57's draw passes with it.
Apps wind, pot, drive (mouse, touch, `keys` by APP=; real glass + dev console by gl.cjs): nothing.
