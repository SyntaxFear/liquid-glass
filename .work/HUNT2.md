# Hunt, round 2
Read `.work/HUNT.md` first: it holds here too (what counts as real, the tools, the limits, the report), with these changes.
- Round 1 found about 100 differences by looking at one KIND of thing across all components. All are repaired and merged; the list is `.work/out/hunt/round1.md`. Do not report them again, unless a repair did not hold or **broke something**: the repairs are large (menus scroll and have a limit, labels swap, forced colours, the page's scroll bar room under dialogs, autofill, reset, tones), so look for what they broke.
- Now you take a FAMILY and **use it as people do**, from the first press to the last, each component beside its siblings in the family AND beside the original's nearest: open, type, choose, change one's mind, go back, resize the window, switch the theme while it is open, do it by keyboard, on a phone (touch), with a long value, with none, with an error, twice in a row, fast. Dark first: the owner's page is dark, his bars always visible (`BARS=1`).
- `tree main` is the merged state. The state before round 1 is tree `before`; the original is tree `old`.
- For every finding save a picture (or numbers) of the fault: `/home/user/liquid-glass/.work/out/hunt/r2-<your number>/`. The owner wants to see before and after.
- Findings under "noticeable 2" only if they are wrong, not merely different.
