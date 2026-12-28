# Dynamic Island: judged 87 and 88
Lines are in `src/components/liquid-glass/glass-dynamic-island.tsx` as of e9c22536. Each A was reproduced; each needs a case in `dynamic-island.cjs` that fails before.

## A
1. **The droplet's open pane is thrown away when the first activity ends**, and what was typed in it is lost: `[timer, song]` → `[song]`. The open one moves from the droplet's Slot to the pill's and mounts anew (265, `ids.length > 1`). Drop that condition so the places become `[undefined, open]`; 270 `const there = !!(shown[0] || shown[1])`. It becomes the pill only once its pane has finished closing. Test text and focus.
2. **After one press by hand, an island that the parent opens takes the focus** (161, 174): press, the parent shuts it, type elsewhere, the parent opens it: the letters land in the pane. The same after a press that the parent refused. Forget the press when it shuts, and when the parent did not open it, but a parent that answers 80 or 600 ms late must still get the focus in.
3. **Reduced motion and no WebGL2: what ends is gone in one frame**, an open pane with it (`go` 130, `land` 120). Write the sizes at once, call `rest` after the 150 ms fade and not before an open pane has closed; clear the timer in the cleanup and when it comes back. The droplet the same (245: also fade when `second` goes).
4. **News is not always read out** (281–288, 313): the same activity again is silent; of two at once only the first is written. `filter` and join the labels; make equal words a new text (`<span key={n}>`), or clear it when one leaves. One that only waits, third or later: read it when it is shown, and say so on the page.
5. **An empty second pill stands under the pane when an activity comes and opens at once** (the call demo), about 250 ms: the trigger never gets `data-glass-ready`, so its fallback colours stay. 178: add `data-glass-morphing:bg-transparent! data-glass-morphing:border-transparent! data-glass-morphing:shadow-none!` (tried, works).
6. **The type sizes never arrive**: all three measure 15 px, the trigger's own `text-[15px]` wins. 73, 74: `text-[13px]!`, `text-sm!`. Test the computed size.
7. **A pill alone is cut as if a droplet stood beside it** (181, always `7rem`): "Arrives in 1…" at 158 px with 240 free. Alone `min(20rem,100cqw-2.25rem)`, with a droplet `min(20rem,100cqw-6rem)`.

## B
1. A pill with only an icon is an oval, 42×32, 48×40, 54×48. When not round and `trailing == null`: `px-[7px]!`, `px-[10px]!`, `px-[13px]!`.
2. `contentClassName="p-6"` drops the `w-80` (202), and the pane is 288 px. Use `ownWidth` from `glass-parts`.
3. Right to left, Latin words lose their beginning (195): `dir="auto"` on the truncated span.
4. The page: no `default: '-'`; the UI SDK note; `tempo: true` beside the slug; real numbers under results.
5. The basic demo's grid is centred on the stage, not the island (21, 67): the glass has almost nothing to bend. `top-1/2` → `top-11` and look at the picture, or correct the comment.
6. Unproven: the red Decline mark over the gold circle may be under 3:1. Measure it.
