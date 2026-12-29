# Round 25, hunter 7 (list 7): A 0, B 3. Repairs in patches.cjs, all tried: each script fails in main and passes with them.
B lyrics: `lines` change within 4 s of a scroll by hand: the new song stands at the old place, its sung line out of sight. glass-lyrics.tsx:208. ONLY=Karaoke N=pr ./run.sh
B control-center: at its own width a two-cell tile breaks "Flugmodus" as "Flugmodu/s", ჩანაწერები the same. glass-control-center.tsx:189, 216. N=w ./run.sh
B pdf-viewer: focus on a link in a sheet, then PageDown: the sheet is emptied, focus falls to body, the keys read no further. glass-pdf-viewer.tsx:328. N=pk ./run.sh
With repairs: PATCH=.work/out/hunt/r25-7/patches.cjs
