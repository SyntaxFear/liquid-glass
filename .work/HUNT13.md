# Hunt, round 13
Read `.work/HUNT.md` to `.work/HUNT12.md` first: all hold here too, with these changes.
- Round 12 is repaired: `.work/out/hunt/round12.md` (what is LEFT there or in round11.md stays; do not report it again), `git log 7a2c6834..HEAD`, cases at the end of `r9-2/ways.cjs` and the new `r9-2/carry.cjs`.
- Trees: `main` = now. `docs3` = the same, under the full check. `b12` = before round 12's repairs. `b11` = before the second half of round 11. `old` = the original.
- A folder of your own, `.work/out/hunt/r13-<your number>/`. The full check runs beside you for the first hour: no judgement of speed, one browser at a time, `timeout 170` in front, `nogl` wherever the glass is not the question.
- Same limits: no edits of the source, commits, pushes, installs, agents; muted, no real microphone, nothing outside. About 50 minutes. Hand back under 60 lines: findings with exact tried repairs and scripts; what was covered and what not; "seen, left" in one line.
- A as before: a normal use, one sentence who meets it, shown twice in `main`. B: five at the most. "No A finding" is the honest answer if it is so. We are near the end: do not lift a B to an A.

Subjects
1. What rounds 11 and 12 changed (`git diff fd97f33..HEAD -- src/components` or, if that commit is not there, `git diff b11..HEAD` by the trees), tried hard in the uses it was not tried in: `useValue` now keeps the last value given (every caller), the drags that stop events at the window (does anything around still need them: a Carousel, a page's own listeners, a finger that scrolls), the toast's own `children`, the engine's ground rule in all containers and themes, `sr-only fixed!`.
2. A whole dark app on a phone with real glass, by finger: tab bar, sheets, lists with swipes, chat, forms with the keyboard open, pickers; look at your pictures.
3. A small real app with a router (TanStack Router is in node_modules) and slow data: navigation while anything is open, promises that end after the page has gone, Suspense and transitions around the kit, lists that refetch while one works in them, optimistic answers that are taken back.
4. Keyboard and screen reader through nested layers: Escape, Tab order and focus return in Dialog in Sheet in Dialog, with every kind of field and menu in them; names, roles and live words of what changed; forced colours and reduced motion in the same places.
5. Right to left with real Arabic and Hebrew words, German and Finnish long words, text at 200 %: middle and large components in Tabs, Accordion, grids, flex rows, cards at 390 and 320 px.
