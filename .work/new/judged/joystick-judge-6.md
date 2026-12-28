# Joystick, judge-6, second time: 97. Passed. No A.
Commit 4422c684, judged afresh. Parts 20, surface 20, sizes 15, colours 13 of 15 (B1), hover, focus and off 10, motion 14 of 15, demos 5.

The old faults are gone, tried again: the marks are white or black by the glass, on a Card and a Panel over red and over white, in both themes, also after the ground or the theme changes under them; with a label of its own in a disabled Field it is off and dimmed once; arrows under a held stick no longer scroll; `axis` changed while held is heard at once. The rest of the change was read whole: no colour in the dead zone is right, and one axis says one figure.

## B
1. On a white ground inside a dark page the white disc is hardly seen, since the well is white there too. Slider's thumb has the same: a matter for the renderer's shadow (`controls/`), the lead's, not to be repaired here.

---
# The first time
Joystick, judge-6: 92. Back for two repairs.
Commit 695d3d5a. Lines in `glass-joystick.tsx`.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, corners, type | 15 of 15 |
| greys, colours, contrast | 11 of 15 (A1) |
| hover, press, focus, off | 7 of 10 (A2, B1) |
| moving, reduced motion | 14 of 15 (B2) |
| the demos | 5 of 5 |

## A
1. **The marks cannot be seen on glass over colour** (`draw`, `bg.strokeStyle = tokens.textMuted`; the SVG's `stroke-neutral-600 dark:stroke-neutral-400`). They go by the page's theme and not by the glass they lie on. Measured in a GlassCard over green and over red: 1.07 and 1.01 to 1 on a light page, 1.19 and 1.29 on a dark one; 3:1 is the rule. With `axis` they are the only thing that says which ways it goes, and a glass card over a scene is where a joystick stands. From the theme's grey to the ink of the surface (`INK`, which follows `data-glass-tone`) at the strength that keeps today's look on the page: read as the computed colour of an element that wears it, and drawn again when the tone changes (as Audio Player's bars do); the SVG `stroke-current` with the same. Case: contrast of a mark on a Card over a strong colour, both themes, at least 3.
2. **With a `label` in a disabled GlassField it still steers.** The label dims to 40%, the stick does not, and can be pushed (`button.disabled` false). The page says a disabled Field turns it off. The own Field hides the one around it. In `GlassJoystick`: `const around = useFieldControl()`, and on its `Field` `disabled={disabled || !!around?.disabled}` (tried: off, both at 40%). The builder's scene has the field only without a label.
   For the lead: Knob and Slider with a label of their own have the same fault in the kit already.

## B
1. Arrow keys while the pointer holds the stick scroll the page (four presses: 160 px): `if (drag.current) return` stands before `preventDefault`. Prevent it for the four arrows first.
2. `axis` or `directions` changed while a key is held: it goes on the old way (`axis="x"`, still 0,−1 and `onHold` runs) until the key is up. Let go, or lean anew, in an effect on `axis` and `directions`.

## Ran
Its test, `check`, `consistent` and `shoot`: all pass, pictures looked at. My own scenes: beside Knob in three sizes, light and dark; held, half, full, on the way back, by keys; on a Card, a Panel, a dark box in a light page; in a Sheet by finger (it stands still); 320 and 500 px; forced colours; reduced motion; a new size and new renders while held; Escape and a key that goes on; a second button; `onHold` by keys and by mouse. Apart from the above no fault.
Not seen: Safari, Firefox, a real phone, a screen reader.
