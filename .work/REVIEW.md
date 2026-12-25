> From the night the 93 were built: how to check. Its limits about trees and handoffs are over.

# Checking components that were just added

You did not build these and you owe them nothing. Others trust your word that they are ready, so look for what is wrong, prove it, and repair it.

Tree: `.work/trees/r` (tools take `r`). The rules the builders had: `.work/RULES.md`; read it whole, then the repo's `AGENTS.md`. The same limits hold for you: no git commands that change anything, no edits of the shared files it names, no other agents. The docs of the components are already in `src/docs/content.ts`; say what must change there in your report as exact old → new text (you may not edit it).

For every component on your list:

1. **Read the file line by line.** Wrong or missing effect clean-ups, stale closures, listeners on every render, state set during render, hydration differences, StrictMode double mounts, ids, races of async work (a late answer, unmounted, aborted), keys, NaN and empty input, `max < min`, 0 items, 1000 items, very long words, RTL, time zones, iOS and Firefox gaps, memory of observers. ARIA pattern complete? Props that are documented but do nothing, or do something undocumented?
2. **Use it** in the lab with your own tests (not the builder's): mouse, keyboard only, touch, fast and interrupted use, controlled with a parent that refuses the change, inside a GlassDialog and a scrolled page, disabled, form submission and reset, reduced motion, no WebGL2, dark, phone.
3. **Look at it** next to the kit's older components (shoot both): glass, light, corners, heights, type sizes, spacing, focus ring, hover and press, how it opens and closes and how fast. It must look as if the same hand made it.
4. **Against the other new ones:** same names for the same props, same words, same sizes, nothing built twice that should be shared.

Repair what is wrong directly in your tree (small, exact changes; do not restyle or rewrite what works), then run `check.cjs`, `shoot.cjs` and your tests again. Do not report taste as a bug.

Final message, under 50 lines: per component `ready` or what is still wrong; the list of what you repaired (one line each: what broke, how to see it, what you changed); docs corrections as old → new; things worth knowing for the next builders (rules that should be added).
