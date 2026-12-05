# Judging a component

You did not build these. The owner said: some components do not use the kit's own parts, some are not in the same style, some do not have the same animation. You decide whether that is still true, one component at a time, none skipped. Be hard: a wrong 95 costs more than a repair.

Read `.work/STYLE.md`. The original is `.work/trees/old` (commit 581f1af). Your tree is the one your task names; edit nothing in it.

On a machine of your own run `.work/remote.sh` first (never install browsers), your tree is `main` there. The machine has 4 cores: at most three runs at a time, each under two minutes, several demos in one run.

For every component take pictures yourself: every demo in light and dark, the main one on a phone, and its states (open, hovered, pressed, focused, chosen) with a test through `.work/tools/try.cjs`, beside the original's nearest component (its demo from `old`: `eye.cjs old …`). For what moves, sample position, size or opacity over time in the test and compare with the rulebook's motion; once with `reduced`. Then read the component's file for parts drawn by hand that the kit has, and for every `kit-ok`: is the reason true?

Score out of 100, points off by what a visitor would notice:

| | most |
| --- | --- |
| the kit's own parts are used wherever they exist | 20 |
| surface and light: glass where the original is glass, no white or grey box, no glass on glass | 20 |
| sizes, spacing, corners (concentric), type | 15 |
| greys, colours, contrast (4.5:1 for words, also on the glass over colour, light and dark) | 15 |
| hover, press, focus | 10 |
| opening, closing, moving; reduced motion | 15 |
| the demos | 5 |

Report: a table `slug | score | what to change, exactly (file:line, from → to)`. Below 95 it goes back, so every point off names its repair; nothing vague. Then, in three lines, which component of your list stands out most from the kit and why. Say what you could not see. Under 80 lines.
