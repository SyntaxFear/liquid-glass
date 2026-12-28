# Dynamic Island, after its repairs, at 6b47a6cf, judge-figures: 98, no A. Still passed.
The three B are repaired. `from="bottom"`: the pane opens below the pill's top edge and settles upwards into place, light and dark, inside the window on the three frames I looked at; shut, the ring is back on the pill.

---

# Dynamic Island at e1048fe5, judge-figures: 97, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 9 / 10 | 14 / 15 | 4 / 5 |

All seven A and six B of the first judging: tried again or read in the code, repaired. Lines are in `src/components/liquid-glass/glass-dynamic-island.tsx`.

## B
1. **The focus ring looks out over the pane.** Tab to the pill, then the parent opens it: the focus rightly stays on the pill, but the top of its ring is a blue arc above the edge of the open pane, light and dark. 201: on the trigger, while it is open, `data-[open]:focus-visible:ring-0! data-[open]:focus-visible:ring-offset-0!` (not tried; check the attribute the trigger has).
2. The basic demo: centred on the island, the grid now stands out over the top of the stage, and on a phone over its rounded corners and sides. `overflow-clip` on a box round the grid, or fewer rows above.
3. Its own test is not steady. Three runs, three outcomes: "no WebGL2: back in the middle of it" failed twice, "the droplet fades", "the pill too" and "with none there is no island" once each. I could not make the component do it: 63 times out and back at gaps of 10 to 200 ms, with glass, without, and with less motion, always ended right. So the waits are too short for a busy machine: wait for the state, not for 400 ms.
4. The droplet and the pill do not melt into one body on the way (the notes say why). One point, no repair asked.

## Ran
Edges 69, shoot ALL PASS, its scenes three times (see 3). My own: every size beside Button on a light and a dark panel, with an icon alone; frames on the way of the droplet and of a pane; words that change while one types in the pane; the order turned round while open; from one open to the other; seven lists in half a second, right to left at 320 px, three ways of drawing; the size changed; all gone while open, and back; width of the page on every frame, never wider.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.
