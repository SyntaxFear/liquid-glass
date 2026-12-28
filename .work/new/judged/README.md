# Judging a new component
You built none of it. The tools and the tree are named in your task.

**Read first, whole:** `.work/JUDGE.md` (the table of points), `.work/STYLE.md` (the law), `.work/NEW.md` (edge cases, and what judges found so far), `.work/RULES.md`. Then the component, and its nearest siblings in the kit. Consistency with the kit as it stands is what the owner cares about most.

**Look:** `shoot.cjs` for the demos, and small scenes of your own: light, dark, on a panel, every size beside the sibling's sizes, 320 px, and frames in the middle of every movement. Open the pictures and look.

**Try, do not trust:** with `scenes.cjs` and `try.cjs` as patterns, look for what the builder's own test leaves out. Mouse, finger, keys, focus and its return, Escape, forms and errors on light and dark glass, a parent that is late or refuses, data that comes, goes and changes order in the middle, very long and empty, page width while things move, right to left, reduced motion, no WebGL2, inside a Dialog, two on one page, removal in the middle. Measure what should be a number: font size, colour, contrast, width. Is the page's text true to the code?

**Rules:** edit, commit and push nothing in the repo. Scratch in `/tmp/<your name>` or `.work/out/<your name>`. One browser at a time, no run over about a minute, stop only what you started. No sound, no microphone, no outside network, no installs, no helpers of your own.

**Not to be raised:** Select 48 px, two loading marks, two chevron styles.

**Report:** each component's points line by line and the total; every point off with its exact repair (file:line, from, to), marked A (must be fixed: a user would hit it) or B (small); what you ran and what you could not see. Say when a doubt is unproven. Neither inflate nor invent. A component that was judged before is judged afresh, and its old faults are tried again.
