# Browser Tabs again at 6d9fa5d7, judge-7: 97, no A open. Passed.
Parts 20 · surface and light 20 · sizes 15 · greys and contrast 15 · hover, press, focus 10 · motion 13 · demos and page 4.
Ran again: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and my own scenes from the first time, with the diff read. (One line of the scenes, "narrower, on the way and not at once", failed once while my own test ran beside it, and passed alone: it reads the width at one moment only.)
- A1 is gone: from the first tab to the fourth the ground is seen at 9 places on its way, also after a close, and to and from a pinned one. A2 is gone: pinned 40 and four of 172 fill the 744 px, let go again all fit.
- At 200% a tab is 256 px and shows its name; the last one closed by the unseen button leaves the focus on the plus.
## B, no need to be judged again
1. Right to left, between two tabs that are not as wide as each other (to or from a pinned one, or with a held width), the ground begins in the wrong place: it stood at 232 and is at 100 in the first frame; from a pinned one it begins at 892, outside the bar. It hangs by its right end there (`start-0`), and `far` is made of the left ends. Line 194: where the row runs from right to left, `(was.left + was.width) - (is.left + is.width)`.
Not seen: Safari, Firefox, a real phone, a real screen reader.

---
The first time:

# Browser Tabs at 088158a4, judge-7: 92, two A open
Parts 20 · surface and light 20 · sizes 13 · greys and contrast 15 · hover, press, focus 9 · motion 10 · demos and page 5.
Ran: CHECK PASS, CONSISTENT, scenes, edges and shoot ALL PASS, and scenes of my own (beside Button Group in three sizes, light, dark, plain on a panel, over colour, in the hand; tabs changed from outside; nine added; four closed at the end; the asking dialog by key and by mouse; Escape in a drag in a dialog; finger, forced colours, text at 200%). Lines in `glass-browser-tabs.tsx`.
## A
1. **The ground of the chosen tab never slides: it jumps.** Measured every 40 ms for 800 ms, chosen by key and from outside: one place from the first sample on, and no animation runs on it. `useMark` asks `from.mark.isConnected`, but React has taken the old mark out of the page before it calls the new one's `ref`, so it is always false. The header, the handoff and the agents' line say that it slides, and the own test only asks that it does not under reduced motion, which is true of a mark that never moves. Repair: Sidebar's way (`glass-sidebar.tsx:264`, `492`): every tab has its mark in the page always, `opacity-0` where it is not the chosen one, so the old one is still there to be measured; or keep the last place and width in the row's own px, not the element. The case: sampled over 300 ms the mark is at three places or more between the two.
2. **A tab that is pinned, or let go, from outside leaves the widths as they were.** Five tabs in 820 px: pinned, the four keep 146 px and 129 px stay empty; unpinned again, five of 172 px stand in a row of 743 (`scrollWidth` 875), so the last goes out of sight though all have room, until the window is resized. `useShares` looks at `count` alone: tell it how many are pinned too (`${items.length}/${pinned}`), and `onAdd` that comes or goes. Pin and Unpin in a menu is what `pinned` is for.
## B
1. Text at 200%: `least` and `most` are px, so at 700 px no tab shows one letter of its name. Times the root's font size over 16 in `share`, and the pinned `w-9/10/12` are rem already.
2. The unseen button that closes the seen tab is taken away with the last one, or before a tab that may not be closed, and the focus falls to `body`: `follow.current` also where the active element is that button.
3. With a finger the cross is 23 by 31 px to press (measured), beside a tab that is all press: `pointer-coarse:before:-inset-x-1.5!` or more, there is room at the end.
## Good
The next cross lies where the last one was, focus after the asking dialog, Escape in a drag in a dialog is the drag's, forced colours.
## Not seen
Safari, Firefox, a real phone, a real screen reader.
