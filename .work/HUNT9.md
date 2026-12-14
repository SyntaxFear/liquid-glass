# Hunt, round 9
Read `.work/HUNT.md` to `.work/HUNT8.md` first: all hold here too, with these changes.
- Round 8 found 5 A; all are repaired and merged. List: `.work/out/hunt/round8.md`. What is marked LEFT or DECIDED there or in the earlier lists, and what earlier hunters put under "seen, left", stays: do not report it again. main = d2a70db; before round 8 = e9729e9; before all hunts = 0649715 (tree `before`).
- **First duty: what the repairs of round 8 broke:** `git -C /home/user/liquid-glass diff e9729e9 HEAD -- src scripts`. The large ones: `onlyChild`/`settled` in 22 files, Message Scroller (`shift` where all was written anew, a touch passed on, `follow` and your own code), Message (`useArriving`), Code Block while it is written, RadioGroup and Choice Card telling the form, RangeSlider's cancelled touch, Dialog and Sheet over the keyboard, `--glass-surface-dark`, Action Bar's way back.
- Standing tests now also: ground.cjs, forms (hunt/r8-2/s4.cjs), slanted thumbs in scroll.cjs, two HTML cases in scroller.cjs, install.sh opens pages in `next dev`. All green on main but the made-up flick ("older ones come"), which is the test's own.
- An A: run it twice in `main`, and say in one sentence who meets it in which normal use. Three conditions at once, or something only a script can bring about, is no A. B: five at the most, each with a tried one-line repair.
- No page reaches the outside (lib.cjs sees to it; whoever launches a browser of their own sees to it themselves). Stop only what you started, by its process id.
- "No A finding" is the answer we hope for, and the honest one if it is so. Do not lift a B, do not lower an A.
- Pictures and numbers: `.work/out/hunt/r9-<your number>/`. Findings first, short.
