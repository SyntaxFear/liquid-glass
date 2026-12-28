# Dynamic Island at e1048fe5, judge-inputs: 96, one A open
| kit's parts | surface | sizes, type | colour | hover, focus, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 9 / 10 | 12 / 15 | 5 / 5 |

Lines are in `src/components/liquid-glass/glass-dynamic-island.tsx`.

## A
1. **At the top of a window the pane opens out of the window.** With `from="top"` (in `Slot`, on GlassPopover) the glass is thrown up past its place first: pill at 36 px, pane measured at -4, -19, -3, 10, 18 … 25 px. Its upper half, with the words, is cut off. At `top-4`, the place the header comment recommends, it is 20 px worse. `from="bottom"` (tried): 60, 52, 33, 27 … 25 px, never above its place, and downwards is the way it grows. Case: the pane's canvas on every frame of the opening, never above the pill's top by more than the glass's own margin. Look at it once: it now settles from below. (The frames were slow here, software drawing: the way is certain, how long one sees it is not.)

## B
1. A `ref` of yours is called twice (null, element) at every render, so each second of a timer: the inline `ref` of the root. `useCallback` with `[ref]`, as Notification Center has it.

## The old list, tried again
Text and focus stay in the droplet's pane as the first activity ends and as two others come before it. A parent 300 ms late: the focus goes in, and back to the pill after Escape. The sizes are 13, 14, 15 px; an icon alone is a circle at each. A pill alone uses the room of the droplet. The rest by its own cases and by reading.

## Ran
Demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: three sizes, alone, with a droplet and with long words over blue to red in both themes; frames of a droplet that goes and one that comes; the page's width on every frame at 420 px (never wider); five quick presses with a late parent; inside a Dialog (the first Escape shuts the pane alone).

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.

## Again, at 6b47a6cf: 99
The A is closed: it opens downwards, and `falls` watches every frame. The B is closed: the ref is kept. Its scenes pass here. No A open.
