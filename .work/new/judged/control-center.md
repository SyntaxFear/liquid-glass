# Control Center: judged 79 and 92
Lines in `glass-control-center.tsx`. Every A was reproduced and needs a case that fails before.

## A
1. **The buttons break for good at the first press anywhere**, in the hero demo too: press Bluetooth, the Timer's icon vanishes, Notes and Camera lose their disc (44 → 20 px). Any render of the parent with an icon written inline does it: GlassSoftButton puts `Face` in a GlassSwap, which takes a new icon element for another icon and wraps the whole face in an `inline-flex` span. 285 `asChild={asChild}` → `asChild`; 289 → `{cloneElement(asChild ? onlyChild(children) : <button type="button" />, undefined, face)}`; 283 stays. Test with icons made in render.
2. **A form hears nothing of a slider moved by hand**: no `input`, no `change` for a tap or a drag. As `controls/RangeSlider.tsx:129, 235` and `glass-knob.tsx:284, 299`: `tellForm(hidden, 'input')` when a hand's value stands, `'change'` once on letting go (340, 379).
3. **A slider whose parent answers 80 ms late loses input**: a drag to 75 commits 57, a press to 86 never commits, five quick ArrowUp end at 51 and not 55. Hold the value with `useAnswers` (327 on), as Wheel Picker does, compare and send the held one (379), commit once it stands. No commit after a refusal; reset still works uncontrolled. Cases for drag, press and five keys at 80 ms.

## B
1. Escape in the middle of a pull closes the dialog around it (428): put the value from before back, let go, `preventDefault` and `stopPropagation`.
2. A name beside a description is cut early: "Offline …" at 20rem (215). Always `line-clamp-2 wrap-break-word whitespace-normal`; look at the picture.
3. A slider's name stands twice, group and slider (420): the thumb has it. Check that the tooltip does not need it.
4. 320 px with 200% text: cells of 19 px, icons cut, words over the slider below. Padding and gaps in px, `overflow-clip` on the tile (455).
5. The page: `avoid` names `GlassSwitch`, the export is `Switch`; a horizontal slider shows only its icon, so "from two columns on it shows its words" is false for it; the UI SDK text is a `note` behind `install`; "A touch screen shows no tooltip: give a control whose icon does not speak for itself two columns."
