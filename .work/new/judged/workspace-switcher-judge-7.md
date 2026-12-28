# Workspace Switcher at 78befa55, judge-7: 98, passed, no A open
Parts 20 · surface and light 20 · sizes 15 · greys and contrast 15 · hover, press, focus 10 · motion 14 · demos and page 4.
Ran afresh: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and my own scenes again.
All five are gone. Compact and on its way, the dark lies on the logo with its own corner, the letter is away, the glass round it stays as it was, in light and dark. The page says when to change a value of yours, and that no mark turns on a row of yours.
## B
1. The dark and its mark come and go at once on the compact logo; 150 ms of opacity as the kit's others have would be softer. Not needed.
2. `HeldNow`, a value changed at once and then a promise that fails, keeps the new one. Said on the page now, so it is a matter of the caller.

---
The first time:

# Workspace Switcher at 3a2f83f2, judge-7: 94, one A open
Parts 20 · surface and light 17 · sizes 14 · greys and contrast 15 · hover, press, focus 10 · motion 14 · demos and page 4.
Ran: CHECK PASS, edges, shoot and scenes ALL PASS, consistent 1 TO DO (below), and scenes of my own (a promise that fails with the value its own, held and changed after it, held and changed at once; the three sizes, whole, compact and plain, at 390 and 700 px, with letters at 200%; the hero with glass in light, dark and right to left; the sidebar in both themes). Lines in `glass-workspace-switcher.tsx`.
## A
1. **`compact`, while the next one is on its way: the dark square lies over the whole button, not over the logo** (188). `absolute inset-0` goes by the button, since nothing nearer is `relative`: at `md` the logo is 24 × 24 at (201, 88) and the dark one 38 × 38 at (194, 81). On a light page the round button of glass becomes a grey box with cut corners inside its ring; on a dark one a black one. Repair: a `relative grid` span round `<Logo>`, and the dark one in it, `inset-0`, with the logo's own corner. The case: its box is the logo's box.
   With it, the first letter is still seen through the 55% and lies across the turning mark; let the letter go while it turns (or put the mark on a ground that covers it).
## B
2. `glass-workspace-switcher-sidebar.tsx:26`: `// A page` lets the white pass only as `// kit-ok: a page` does. `consistent.cjs main workspace-switcher` says 1 TO DO.
3. The page and the head of the file say "If it fails, the one before is back". That is so while the value is its own, or yours and changed after the promise. With `value` and `onValueChange={(next) => { setWorkspace(next); return save(next) }}`, which the page's own example leads to, the new one stays (tried). Say it in one clause: "with a `value` of yours, change it once the promise has come through".
4. With `trigger` nothing turns and nothing is `aria-busy` while the promise runs. Right to leave the row to its owner, but the page says "a mark turns on it" without that exception. One clause at `trigger`.
5. Line 235: `text-xs` grows with the letters of the page while the name above it is 15 px of the menu's: at 200% the word is much larger than the name. `text-[12px]`.
## Good
The last of several counts, a failure goes back without telling yours again, the focus stays on the button throughout, an Arabic name begins where the others do, a family of emoji is one letter, and in the sidebar the list is as wide as its row.
## Not seen
Safari, Firefox, a real phone, a real screen reader.
