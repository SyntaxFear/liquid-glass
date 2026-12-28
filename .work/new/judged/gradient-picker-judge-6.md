# Gradient Picker, judge-6: 97. Passed. No A.
Check looked at again at 3f644bea: CHECK PASS. What follows is of the commit before it.

Commit ce667ddf. Parts 20, surface 20, sizes 15, colours 15, hover, focus and off 10, motion 15, demos, page and head of the file 2 of 5 (B1, B2, B3).

Run: scenes, edges, shoot (both demos) and consistent pass. **`check` does not: 4 FAILED**, though the handoff says PASS. My own: open and with a drop held, on glass over red to orange in light, and in dark; 320×480 by finger, where the pane scrolls; right to left without WebGL; one colour past another with Shift and an arrow (the focus goes with it), one less, one more, an angle typed under zero, the next kind; ten ways to write a gradient. The shared commit only exports, and Color Picker's lines are otherwise the same.

## B
1. `node .work/tools/check.cjs j6 gradient-picker`, all four small, and none seen by a user; the lead cannot join it in before they are gone:
   - `imports  :` is the check misreading `'from ' : ''` in `formatGradient`. From `${type === 'conic' ? 'from ' : ''}${round(angle)}deg`, to `${type === 'conic' ? `from ${round(angle)}` : round(angle)}deg`.
   - both demos: `a gradient in a demo`. A comment `gradient-ok: a gradient is what is chosen here` in each.
   - the page has `swatches`, which the file does not name. Name it in the comment over `Shared` ("…its `swatches`, its pipette and its words are taken here too").
2. A gradient whose places are lengths (`red 10px`, `calc(50% + 10px)`) or that has `currentColor` is good CSS, and the picker shows pink to indigo for it without a word, while the head of the file and the page say any way CSS allows. From "any way CSS allows", to "with places in percent or as angles, or with none", and one sentence: what it cannot read is shown as the default, and `parseGradient` gives `undefined` for it.
3. `red -20%, blue 130%` comes in as 0 % and 100 %, which is another gradient. Say so in the same sentence (places are from 0 to 100 %).

## Afterwards, at 92dae9b0 (run at 3e2bc01e)
Changed after the score, looked at again: Tab goes past the colours without picking, Enter, Space, a press or a move picks; the focus goes along when one is moved or taken away; the row wraps in a narrow place, long words are cut. Diff read; scenes, edges, shoot (both demos, looked at), check, consistent pass; the panel looks as before. 97 stands, no A.
