# Round 27, list 2

## A
None.

## B
1. story-viewer. Everybody who looks at a second person's stories (by itself, PageDown, swipe, or a press on them in the row), light or dark, with real glass.
   The round buttons (pause, sound, close) lose the picture behind them: plain white (241,241,243) in light, plain grey in dark, where the first person's show its colour. They stay readable and work.
   Cause: the box that slides (`ref={track}`) is as wide as one person; from the second on it lies wholly outside the view, and `dom-snapshot.ts` leaves out a box out of view with all that is in it.
   Repair: `patches.cjs` (five places in glass-story-viewer.tsx: the box is as wide as all people). Script: `g.cjs`; slide, swipe, dark, right to left: `h.cjs`.
   Not this way: a `translate` on each person instead of on the box. The glass is right then, but the slide begins later (three layers), and `.work/new/story-viewer.cjs` failed twice at "back: where the one before was".
