# Card Stack, judge-f: 91, two A open. The old ones are gone.
Lines in `glass-card-stack.tsx` at 7a6607e1.
## A
1. **A dialog or popover opened out of a card drives the pile behind it and is torn down by it.** The kit's overlays lie in the page inside the card, in the top layer, so `contains(target)` is true. ArrowRight in the dialog: card 2 on top, the focus out of the modal, 1.2 s later the dialog is gone. A drag of 160 px over its text does the same. `layerOf = (el) => el.closest('[popover],dialog')` as `glass-sortable.ts:195` (better: exported from there); 354 and 418 also return when `layerOf(target) !== layerOf(front / currentTarget)`. 417's comment is not true. Cases: Dialog and Popover in a card, ArrowRight, and a drag.
2. **The page gets wider when the pile is moved without being resized** (309-328 measure once): in a flex row whose side panel opens, 1153 px in a 900 px window, at rest. In the second slide of a Carousel the dragged card is cut 10 px beside the pile. Measure in a ref, when `held.moves` becomes true (381) and in the layout effect at 288 when something is out or back; both properties `0px` where `step` ends (257) with nothing held. Cases: a sibling 0 → 420 px; a pile in the second slide.
## B
1. A dragged card goes under its neighbour on the right: `zIndex = '1'` on the frame while the room is given.
2. Focus on "Next card" and the list falls to one or none: BODY (284-288 watch only the pile). A flag for the row of buttons too, then `front ?? root`.
3. A card taken out of the list vanishes in one frame, with reduced motion too: draw its last child `inert`, `aria-hidden` over the pile for 150 ms, opacity 1 → 0.
4. Review demo, "Start again" shows "3 of 3": `key={round}`.
5. `card-stack.cjs`, "and what comes in later takes no focus" asks only for "not A"; the focus does go to C. Expect C and rename.
6. `ref` of yours is not in the type and overwrites the root's (442): add it, set both.
7. 22 and the basic demo: "one that comes back can be caught on its way"; a card that leaves cannot.
