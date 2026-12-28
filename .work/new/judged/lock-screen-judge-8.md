# Lock Screen, judge-8: 94 at d7088e90, one A
Lines in `glass-lock-screen.tsx`, found by their words.

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 17 of 20 (A1) |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 12 of 15 (A1) |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos | 5 of 5 |

## A
1. `inline` on a light page: what lies on it is a flat middle grey, and its quiet words are hardly read. In the first demo, light and on the phone: "The jeep leaves at six" and "2 min" are rgb(208 207 207) on rgb(98 98 98), 3.9:1, at 13 px (4.5 is asked). The very same scene on a dark page has the pane nearly black, and so has the one over the whole window on a light page; without WebGL2 it is right too. Neither the picture nor its `dim` is in it: the pane is as grey over teal as over the sunset. So the glass in the box is lit by the light page round it, though the lock is dark (`data-theme="dark"`, `bg-neutral-900`), and `data-glass-tone` on it does say `dark`.
   Where it comes from I have not found; painting the page or the box another colour afterwards does not change it, so it is read once, as the glass is made. Repair: whatever makes the window's case right for `inline` too. A case: the ground of a GlassItemGroup on an `inline` lock, on a light page and a dark one, the same within a few steps, and its quiet words 4.5:1. Scene: a `GlassLockScreen inline` with a wallpaper and one GlassItem, 340 × 440, light, with glass.

## B
1. A right code whose parent keeps the lock shut (or opens it only later) leaves "Checking" and a field that takes nothing until Cancel. In `ask`: `if (right === true) return open()` → `setState('idle')` after `open()`.

## Your two choices
The darker track and the lighter dim word on a picture: right, they are read on a white wallpaper too. The two buttons over the slide where it is narrow: right.

## Ran
check, consistent, shoot (2 demos), its scenes, edges: all pass. Own scenes: over the window without a wallpaper, over strong colours and over a white one, wide, on its side at 320 high, dark from right to left, in a box with both buttons; a wrong code and the right one typed straight after it, locked again.
Not seen: Safari, Firefox, a phone and its keyboard, a screen reader.
