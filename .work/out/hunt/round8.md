# Round 8, collected
## R8-2 forms (hunt/r8-2; `[PATCH=1] ./run.sh <script>.cjs`): done by the lead
- R8-2.1 [A,T, old] Radio Group (required, value ""), Choice Card (value null, kept by parent): the error stays after a choice: tellForm on the first choice. Typing test misses it: scene Every in forms.tsx with s4.cjs.
- R8-2.2 [B,3,T] react-hook-form: Save does not go to the wrong field of parts with no focusable ref: docs line.
## R8-1 review of round 7's code (hunt/r8-1; will.cjs): NO A. Done by the lead
- .1 [B,2,T, old] Message Scroller: your code goes to a message from a timer while words come: thrown back to the end: follow(). .2 [B,2,T, old] ChoiceCardGroup multiple value null throws. Comment in component-grid.tsx.
## R8-7 keys and listening (hunt/r8-7; fix.diff, n4.cjs): NO A. Done by the lead
- .1 [B,3,T, old] Action Bar: after a question in a dialog the focus is on body. .2-.4 [B,2/2/1,T] forced colours: Emoji cell, empty date part, Data Table's column edge.
## R8-4 phone (hunt/r8-4; patches.cjs, kb.cjs, slant.cjs, turns.cjs): done by the lead
- .1 [A,T, original too] RangeSlider (Video timeline, Cropper zoom): a slanted scroll moves it and it stays: onPointerUp pointercancel. scroll.cjs misses slanted. .2 [A,T, Dialog original too] Dialog, Sheet ignore the on-screen keyboard: --keyboard-inset. .3 [B,2,T] Emoji Picker 11.5->9rem.
## R8-3 newcomer (hunt/r8-3; onlychild.diff, mk.cjs, scan.cjs) -> o8
- .1 [A dev,T, old, original by reading] asChild with a plain element from a server component crashes `next dev` (React.lazy wrapper): onlyChild() in glass-parts for 22 files. B: .2 agent without terminal: `init -d` first, `--overwrite`; .3 adding a second later: `--overwrite`; .4 by hand: eslint globalIgnores; .5 Number Ticker <Suspense> line.
## R8-5 chat and AI (hunt/r8-5; fix.diff, `HOW=marked` t2.cjs, t5, t6): done by the lead
- .1 [A,T; a) from our rounds 5/6, b) old] Message Scroller with Markdown as an HTML string: a) scrolled up the text runs away, b) a finger does not get away from the end. .2 [B,3,T, old] Code Block jumps to its start with every token. .3 [B,2,T, old] an answer that is there fades in anew.
## R8-6 looks (hunt/r8-6; fix.diff, scenes/g-one.tsx): NO A. Done by the lead
- .1 [B,4,T, NEW from aa396ea] light section and dark card mixed: controls black: --glass-surface-dark. .2 [B,3,T, NEW] GlassImage in prose loses its corners. .3 [B,2,T] labelled Switch align-middle.
