# Hunt, round 18
Read `.work/HUNT.md` to `.work/HUNT17.md` first: all hold here too, with these changes.
- Rounds 16 and 17 are repaired: `.work/out/hunt/round16.md`, `round17.md` (what is LEFT in any round's file stays; do not report it again), `git log 8abb67cf..HEAD`, cases at the end of `r9-2/ways.cjs`.
- Trees: `main` = now (`docs3` is the same). `old` = the original. A folder of your own, `.work/out/hunt/r18-1/`.
- One hunter, about 25 minutes, a report under 30 lines. Three B at the most.

Subject
1. What round 17 changed (`git diff 20ef3522..HEAD -- src/components`): the wheels by finger, mouse, mouse wheel, keys, `mode="time"` and `"date"`, a day the new month has not, `min` and `max`, a form reset, in a Dialog, reduced motion; the menus with a button of your own at every side and align, at the edges of the screen, `defaultOpen`, controlled `open`, in a Dialog, a Sheet and a scrolled table, with submenus, by keys, reduced motion, StrictMode, dark with real glass.
2. The same kind of fault elsewhere: any other component that takes `asChild` or a trigger of yours, opened with real glass (look for a popup that is there and not seen), and any other control that tells its value late (glides, springs, debounce) and is in a form that is sent at once.
