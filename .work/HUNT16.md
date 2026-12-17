# Hunt, round 16
Read `.work/HUNT.md` to `.work/HUNT15.md` first: all hold here too, with these changes.
- Round 15 is repaired: `.work/out/hunt/round15.md` (what is LEFT there or in round11.md to round14.md stays; do not report it again), `git log 8d67cd4a..HEAD`, cases at the end of `r9-2/ways.cjs`.
- Trees: `main` = now. `docs3` = the same, under a check. `old` = the original.
- A folder of your own, `.work/out/hunt/r16-<your number>/`: your scripts in it, no copies of projects. One browser at a time, scripts that end in about a minute, `nogl` wherever the glass is not the question.
- Same limits: no edits of the source, commits, pushes, installs, agents; muted, no real microphone, nothing outside. About 35 minutes. Hand back under 45 lines: findings with exact tried repairs (`patches.cjs`) and scripts; covered; not covered; "seen, left" in one line.
- A: a normal use, one sentence who meets it, shown twice in `main`, plainly wrong to a visitor. Rare mixes and uneven pixels are B; four B at the most. "No A finding" is the honest answer if it is so.
- A repair you hand back is as small as can be, and tried in every place the changed line touches. If a small repair is not to be had, say what the docs should say instead.

Subjects
1. What round 15 changed (`git diff 8d67cd4a..HEAD -- src/components`), and every line that rounds 13 to 15 changed in glass-tabs, glass-dialog, glass-toast, glass-date-reel, glass-accordion, glass-popover, glass-message-scroller and glass-parts, tried where nobody has tried them: the parents they stand in, classes of the user's, rtl, 390 and 320 px, dark, real glass, controlled and not.
2. The documentation taken at its word, the next forty components by length of their page (round 15 took the first twenty): the Usage code as it stands, every prop of the table that round has not tried, every sentence that promises something.
3. The documentation taken at its word, the remaining sixty.
