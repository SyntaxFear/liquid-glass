# r33-8 (repairs of round 32, shared parts)
- refuted (candidate): scroll-area `edges="line"`, sheet cut by `clip-path: inset(calc(...))`: `clipShape` of dom-snapshot.ts cannot read calc(), but its NaN makes an empty clip, so the glass over it pictures nothing of the sheet (veil.cjs: same colour with line and none, light and dark, hybrid and liquid). Only the hairline itself is missing behind clear glass: not seen.
No A.
B1 icon-picker, emoji-picker (both panels): by the arrow keys along the row of kinds, the first one past its edge gets the focus with 4 to 12 of its 28 px in sight (Chromium does not scroll to what is partly seen; docs3 fails the same with 14 kinds, and worse in a narrow place). glass-picker-board.tsx:446, patches.cjs, board2.cjs (5 lines fail, all pass with it).
Seen, left: icon panel whose width changes while a cell is pointed at by the keys: the mark is on no cell in sight afterwards (board.cjs); rowheader keeps aria-colspan 8 at fewer columns.
Numbers
- coming and going (life.cjs, 327 old demos + 10 of controls/, 16 times each, StrictMode): listeners, observers, timers, nodes, <html>/<body> style, inert as before. top-loading-bar +16 timers: the demo's own.
- in the middle (mid.cjs, about 125 demos of the shared parts, drag and press on up to 7 places each): no error, page scrolls and takes a press, no listener left.
- at rest (life.cjs MODE=rest, busy.cjs open/away/busy): nothing without end. Select, Color and Date Picker with real glass come to rest 6 to 12 s after opening here (software GL, spring steps are capped), popover 3 to 4 s; then 0 frames, 0 mutations (stay.cjs).
- engine (eng.cjs), 0 / 1 / 40 / 0 pieces: 0 frames, 0 timers at rest; 30 / 1 context; textures 2 / 4 / 82 / 2; heap 4.86 -> 5.62 MB after 36 rounds of 40; listeners and observers the same.
- two of the same (two.cjs, 214 demos): no id twice but those the demo writes itself.
- repairs: hold button (fix.cjs), browser tabs (fix.cjs; its 4 fails are at 60 ms, while the tabs still arrive), virtual list and magnifier (rows.cjs; the one console fail is my scene's own prop), scroll area (veil.cjs).
