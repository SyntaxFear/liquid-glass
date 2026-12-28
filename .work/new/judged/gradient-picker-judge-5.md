# Gradient Picker, judge-5: 100. Passed.
Judged afresh at `92dae9b0` (`new100/w3-pads`). A: none. B: none. The first time, at `3f644bea`: 92, below.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## What was open, tried again
1. By keyboard alone: Tab from the first of three to the field, `#123456`, Enter: the first has changed, the others not. Focus picks nothing; a press, Enter, Space or a key that moves one does, and the picked one has `aria-current`.
2. Tab in the middle of a drag: the hand keeps its own, also with Delete pressed; one commit at the end.
3. + by Enter up to the most: the focus is on a colour and no longer on `body`.
4. 200 px wide: the bin and the plus go into a second line, the angle can be read.
5. Long words in a place of 160 px are cut inside the button.

## What else changed, looked at
- Delete on the last colour keeps the focus.
- The builder's own: scenes, edges, shoot (two demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. My own of the first time were run again: 41 quick moves and one commit, open at 390 x 700 and 320 x 480.

## Not seen
Safari, Firefox, a real phone, a screen reader.

---

# The first time: 92
Judged at `3f644bea` (`new100/w3-pads`). A: 1. B: 4.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 4 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
All in `src/components/liquid-glass/glass-gradient-picker.tsx`.
1. **A** (with the keyboard only the last colour can be changed). Every drop on the bar is a stop for Tab, and `onFocus={() => pick(i)}` picks it. The way from the first drop to the mixer leads over all the others, so by the time the focus is in the area, the hue or the field, the last one is picked. Tried: focus on the first of three, Tab to the field, `#123456`, Enter: the third has changed. The first and the second cannot be reached by any key; coming back with Shift+Tab picks the last too. Repair: make the bar one stop for Tab, as the kit's groups are: `tabIndex={i === picked ? 0 : -1}`, so that Tab goes on with the one that is picked. As the arrow keys move a drop, give another key to go to the next and the one before (for example Ctrl with ← and →, which now do nothing), and say it in the page's Accessibility and in `aria-keyshortcuts`. Or leave the stops as they are and let the focus alone pick nothing: only a press, Enter, Space or a key that moves it do. The second needs no new key. Whichever: a case that goes there by Tab and not by `focus()`.
2. **B** (Tab while a drop is held). Hold the second of three, press Tab, move on: the hand now has the third, which jumps under it, and the second stays. While `drag.current` is set, focus must not pick (`onFocus`), or Tab is stopped as the other keys are.
3. **B** (the focus is lost at the most). + by Enter until `maxStops` is reached: the button goes off and the focus is on `body`. The button beside it has the answer already ("a button that is off loses the focus"): the same line for `at.stops.length === max - 1`.
4. **B** (a narrow panel). In a place 200 px wide the angle has no width left at all, and the button with the kind runs under the bin. Let the row wrap (`flex-wrap`, `How` with a least width of about 9.5rem), or let the word on the button go there.
5. **B** (the button with long words). `typeNames={{ linear: 'Geradlinig verlaufend' }}` in a place of 160 px: the words run out of the button over what stands beside it. `<span className="tabular-nums">{text}</span>` → `min-w-0 truncate tabular-nums`.

## Run
- The builder's own: scenes, edges, shoot (two demos) ALL PASS; CHECK PASS (it had 4 at `ce667ddf`), CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: beside the panel and all sizes of Color Picker, held, off; light, dark, without WebGL2, forced colours; in dark and white places and on a panel; open at 390 x 700 and 320 x 480, where it scrolls.
- 16 ways to write a gradient against what the browser takes; 41 quick moves and one commit; angles of 400, a thousand million, "12,349", nothing, "--5"; a kind that is not among `types`; more colours than `maxStops`; the wheel over the angle; a finger in a Sheet at 390 x 667.

## Not seen
Safari, Firefox, a real phone, a screen reader.
