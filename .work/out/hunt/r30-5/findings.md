# Round 30, hunter 5: findings as found

## B1 duration-picker (also Wheel Picker, Date Reel): glass-reels.ts, `frame()`: `if (moving) this.wake()`
Goes on through wake(), which sets `last = performance.now()` at the END of the frame's callback: the next dt lacks all work the page did in the frame.
Plain page, work per frame 0 / 10 / 40 ms: one arrow key turns for 0.7 s / 1.8-3.1 s (still 60 fps) / hardly moves (stands part way; `took` 92, 149, null = stopped, not landed).
Real glass (software): wheel stood at 0:30 for 8 s and more while 1:30 was held, announced and sent.
Repair: `if (moving) this.raf = requestAnimationFrame(this.frame)`: 0.57-0.71 s in all nine. Script r.tsx + r.cjs (twice failing, passes with patches.cjs). Seen with glass: form.cjs, form2.cjs.
Not A: value right, needs a page busy in every frame.

## A1 card-stack: a GlassButton on each card (engine.ts, measure(): `dialog: host.closest(…)`)
At rest, light and dark, page/popover/dialog/sheet: the top card's button melts (COHESION) with the buttons of the hidden cards behind (inert, content opacity 0): a lopsided blob hangs from it, in dark the rim is broken off.
engine.ts `dialog: host.closest('dialog, [role="dialog"], [role="alertdialog"]')` -> add `, [inert]`. m.tsx + m.cjs: 295 / 300 / 295 / 300 other pixels in main (twice each theme), 0 and 0 repaired; two buttons side by side melt as before, also in a part inert as a whole. patches-a.cjs

## B2 time-zone-picker (GlassCombobox: also Combobox, Country Picker, and what is built on it)
Someone whose zone field is first in a dialog (or who came by Tab): the text is selected, a press on the field drops the selection, so typing "berl" gives "Tbilisiberl" / "No time zone found". On the page a first press takes the whole name.
Cause: Chrome collapses the selection only after `click`. Repair: patches-b.cjs (onMouseDown on the input). Script: z.tsx + z.cjs, fails in main, ALL PASS repaired.
