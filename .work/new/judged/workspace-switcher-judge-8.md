# Workspace Switcher, judge-8, second time: 100 at 3bf43205, no A
(96 with one A at 3a2f83f2; that first time follows.) A1 is repaired: the mark lies on the logo alone, in three sizes, glass and plain, light and dark, with and without WebGL2. B1 is repaired: a new one at the front does not take the place of the one that is open. The changes are read whole and bring nothing new. check, consistent, shoot, scenes, edges: all pass.

# Workspace Switcher, judge-8: 96 at 3a2f83f2, one A

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 17 of 20 (A1) |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 14 of 15 (B1) |
| demos | 5 of 5 |

## A
1. `compact` on its way to another: the dark square of the turning mark lies over the whole button, not over the logo. In `variant="plain"` always, and in glass without WebGL2: a grey square of 40 px, wider than the logo and with corners outside of the round button. (With WebGL2 the glass one happens to look right.) `glass-workspace-switcher.tsx`, the `!written && busy` span: from `absolute inset-0` in the button, to a `relative` box around the Logo alone that holds both. A case for it: the square's box equals the logo's, in glass and plain, without WebGL2.

## B
1. Nobody says which is open (no `value`, no `defaultValue`), nothing was chosen yet, and the app puts a new one at the front of `workspaces`: the button goes over to that one by itself, and `onValueChange` hears nothing. Repair: keep the first one that was seen, for as long as it is in the list.

## Tried
A promise with a value of the parent's that comes after it; back to the first while the way to the other runs; one that fails after two others; names and details too long, Arabic, one that is off; three sizes, compact and plain, none open; light, dark, right to left, with and without WebGL2.

## Ran
check, shoot, scenes, edges: pass. consistent: 1 to do, `bg-white` in the sidebar demo (line 27). Other demos draw a page the same way, so no point is off; the lead's list of known ones needs it.
Not seen: Safari, Firefox, a phone, a screen reader.
