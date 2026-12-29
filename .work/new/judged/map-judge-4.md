# Map, judge-4, looked at once more at f308fc8b: stays 99 and passed.

The B of the second time is repaired (nothing is told in StrictMode). A disc with the focus goes all the way it was sent. In the dark without WebGL2 the buttons and the card have a ground of their own over light tiles and can be read. Its scenes: ALL PASS, twice. check: PASS.

---

# Map, judge-4, second time: 99, no A. Passed (commit 39984293).

20, 20, 15, 15, 10, 14 (B1), 5.

## B
1. In StrictMode, which is on while one develops, a map with a place chosen from the start does not keep the parent's `value`: it flies to the place, tells 87 steps of `onValueChange` and an `onValueCommit` that nobody's hand made, and goes there with a flight where it should be there at once. React runs the effects twice, and `begun` is still true at the second run. In production it is right. Repair, line 1062, in the cleanup where the map is made: after `live.current = null` add `begun.current = false`. Tried and taken back: 0 steps told, the view is kept, and the map's scenes pass. `begun` stands further down in the file, which does no harm.

## Seen again
- All six of the first time are repaired: the disc at 161 over a card that begins at 220; `1+0-20` stays in the field and 0 on the map shows all; an Arabic name beside the cross and an English one on a page from right to left; a press shuts the card of a `fixed` map; a flight that is stopped is told, and a plain press tells nothing; the page speaks of CORS.
- New: at 320 px all places are shown larger, and nothing is cut off; the attribution runs its own way.
- Again: a throw, Tab, a Dialog in the dark, another size, pressed from one place to the next, with and without WebGL.
- check, consistent, its scenes, the three demos: pass.

Not run by me: edges, hooks, tsc. Not seen: Safari, Firefox, a real phone, a screen reader, a real tile server, a pen.

---

# Map, judge-4, first time: 91, two A. Not passed (commit 8e472868).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 7 of 10 (A2, B2) |
| opening, closing, motion | 12 of 15 (A1, B3) |
| demos and page | 4 of 5 (B4) |

All repairs but B4 were tried together in `glass-map.tsx` and taken back: each does what it should, and the map's own scenes passed with them.

## A
1. A place that is chosen from the start lies under its own card (`defaultSelected="old"`, three places, 388 px wide, 18 rem high: the disc's middle at 272, the card from 220 on; the same with and without WebGL). The effect waits one frame for the size, but the ResizeObserver tells the size after that frame, so `reveal` finds `size.w` at 0 and goes. Repair: let the map call it. In `createMap`, beside `first`: `let shows: (() => void) | null = null`; in the observer, `if (first)`: `flyTo(to, false, true); shows?.(); shows = null; return`; in what it gives back: `sized: (show: () => void) => void (shows = show)`; in the effect, in place of the `requestAnimationFrame(show)` and its return: `live.current?.sized(show)`. After it: 161 and 220.
2. In a field on a card (`detail` is "anything of yours") a 0 cannot be written, and the map flies off to show everything: `1+0-20` became `1+-2`. Repair, `onKeyDown` of the root: `if (event.key === '0')` → `if (event.key === '0' && ground.current?.contains(event.target as Node))`. After it the field has `1+0-20`, and 0 on the map still shows all.

## B
1. A name that runs the other way than the page lies under the cross of the card (an Arabic name on an English page, an English one on a page that runs right to left): `me-8` stands on the `dir="auto"` itself, so the room is kept on the wrong side. Repair: `<div className="me-8 text-[17px] leading-6 font-semibold wrap-break-word"><p dir="auto">…</p></div>`.
2. `fixed`: a press on the ground does not shut the card, as it does on every other map. `down` returns before it. Repair, on the stage: `onClick={fixed ? () => latest.current.does.press() : undefined}`.
3. A way that the parent's `value` began, stopped by a press: the map stays where it was stopped (zoom 5, half way) while `value` goes on saying Vienna, zoom 11, and nothing is told; the same `value` given again does nothing. Repair: `let halted = false` beside `dragged`; in `down`, before `if (motion)`: `halted = !!motion`; in `up`, `else rest()` → `else { if (halted) does().change(now(), (mine = true)); rest() }`. After it the parent has what is seen, and a plain press still tells nothing.
4. The page does not say what the tile server must allow. From a server without CORS the ground is there, but buttons and card are plain, white panes over a coloured map, and each picture is asked for a second time and refused, in red in the console (tried with a server of my own, with and without the header). Repair, after "The ground is laid out of square pictures": "For the glass to show the map, the server must send CORS headers, as most do. Without them the map is there, and the glass over it is plain." (Another page says it already, `content.ts:1543`.)

Please put A1, A2 and B3 into `map.cjs`: its tests pass with and without the repairs, so they do not see these.

## Tried
check, consistent, its scenes (ALL PASS), the three demos in light, dark, phone and no WebGL. Mine:
- Over a GlassCard, light and dark: corners, light, words, cross. In a Dialog in the dark.
- Tiles from another origin: with CORS the glass has the map in it.
- Thrown: 60 steps, each smaller than the last, no jump, and it rests where it said. A zoom by its button: no jump, nothing comes back.
- Hidden, given another view, shown again; another size; a place that moves; all the way out and in by the wheel.
- Tab: the map, its places as one stop, the buttons. 320 px both ways with a very long name, long words and a long attribution: nothing sticks out.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader, a real tile server, a pen.
