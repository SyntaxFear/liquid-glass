# Round 58, hunter 4
## B1 hotspot (glass-hotspot.tsx:25 and :87): a card opened by the page while its picture is out of sight opens out of the window
Who: a visitor on a phone with "the same places in a list" (the docs' own second example) who has scrolled to the list: the press opens the card above the window, the focus goes into it, nothing is seen. 390 px: y -136, -50, -203 of 800.
Repair: `patches.cjs`, an effect on `open` that brings the point into the window once, as it opens (not in `measure`: that runs on every render and pulls the page back from a visitor who scrolls on; `hot.cjs` tests this too; not as the page loads with `open`).
`./run.sh build ski; TEST=hot WAIT=30000 ./run.sh ski`: 4 FAIL now, all pass with `PATCH=$PWD/patches.cjs` before both.
