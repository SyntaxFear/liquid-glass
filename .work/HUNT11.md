# Hunt, round 11
Read `.work/HUNT.md` to `.work/HUNT10.md` first: all hold here too, with these changes.
- Round 10 found 8 A, all old; all are repaired and merged. List: `.work/out/hunt/round10.md`. What is marked LEFT, DECIDED or "Left" there or in the earlier lists stays: do not report it again. DECIDED by the owner: GlassSelect 48 px; the two loading marks; which way a chevron points in Trace and Sidebar.
- The history of `consistency` was written anew (dates, smaller commits; the files are the same). Marks: before all hunts 0649715 (tree `before`), before round 10 bbd8a30 (tree `o8`). `git diff bbd8a30 consistency -- src scripts` is all of round 10.
- Standing tests: ways.cjs has about 35 cases now (`cd .work/out/hunt/r9-2; PROD=1 SCENES=ways node lab.cjs <tree> ways.cjs`). All standing tests are green on main. A flick in scroller.cjs and "Wayfare" in scroll.cjs fail now and then on a busy machine: the tests' own.
- An A: run it twice in `main`, and say in one sentence who meets it in which normal use. Three conditions at once, or something only a script can bring about, is no A. B: five at the most, each with a tried one-line repair.
- Do not edit the source, commit or push. A folder of your own, `.work/out/hunt/r11-<your number>/`, and a lab of your own. Browsers muted, no real microphone. No page reaches the outside. Stop only what you started, by its process id. Five of you share four cores: one browser at a time each, scripts of about a minute.
- "No A finding" is the answer we hope for, and the honest one if it is so. Do not lift a B, do not lower an A.
- Hand back: findings first, short, with the tried repair and the script that shows it; then what you covered; then "seen, left" in one line.
