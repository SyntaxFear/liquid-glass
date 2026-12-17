# Round 11, stopped by the owner on 25 December 2026, about 25 minutes after it began
None of the five hunters handed in a report. What follows was read out of their scripts, patches and measurements by the lead. **Nothing here is repaired, none of it was run twice, and no A or B was given.** Verify each before repairing. Run a hunter's script from its folder: `SCENES=… PROD=1 [PATCH=1] node lab.cjs <main|o8> <script>`; `PATCH=1` applies its `patches.cjs`.

## R11-1 review of round 10's code (hunt/r11-1; size.cjs, over.cjs, from.cjs; size-main.txt, size-o8.txt, size-fix.txt): three faults that ROUND 10 made, repairs tried
- .1 [likely A, FROM ROUND 10] **A label is squeezed to a few letters.** `wrap-anywhere` on the labels (LABEL in glass-parts, Checkbox, Radio Group, Switch, Field) lets them shrink beside a full-width neighbour. Beside an input with `w-full`, Switch's "Notifications" is 30 px wide and 59 high (before: 79 and 20); beside long text 10 px wide and 195 high; Radio Group's "Monthly" 12 px. Tried: `wrap-anywhere` -> `wrap-break-word` in LABEL, Checkbox, RadioGroup, Switch and Field's hint, `min-w-0` on Field's inner span. Then those rows are as before. Not solved by it: `horizontal` GlassField in a very narrow place (label 0 px wide, 257 high; before 0 and 20), `w-fit` Field ("Department" 38 px, 60 high; before 20).
- .2 [B?, FROM ROUND 10] `null` as a value: `<Checkbox checked={null}>` is now ticked and a RangeSlider with `value={null}` shows 50: `own ?? true` -> `own === undefined ? true : own`, the same in RangeSlider.
- .3 [B?, FROM ROUND 10] Dialog's footer: a plain text link or a small button of yours in it became 48 px tall (`[&>:is(a,button)]:min-h-12`; before 20, 28 and 32): only what carries `data-glass-pick` or `data-glass-host`.
- .4 [B?, FROM ROUND 10] GlassSoftButton's hover fill may stay after a tap on a touch screen: `not-disabled:…:hover:` is no longer inside `@media (hover:hover)`. A patch is written (HOV in patches.cjs).
- Right: a press on the dim with a list open, in Dialog, side Sheet and bottom Sheet, 11 to 18 kinds of popup each, also out of a popover, a menu and another dialog.
- Not reached: Slide to Confirm's two lines in all sizes, late or debounced parents, Tabs' OFF_AS_ONE.

## R11-2 shop, booking, community (hunt/r11-2; src/, scenes/, s1-s5.cjs, t1-t3.cjs, live.txt): apps built, tests half done
- .1 [?, original too] **Action Button behind an open Dialog can still take the focus**, because its `role="status"` stands inside the button and UI SDK leaves live regions alive behind a modal. Written, not confirmed: the status beside the button (patches.cjs). The same shape: Attachment, Message status, Video Player (their holder is not a tab stop), see live.txt.
- Seen in the logs, not judged: carousel: a warning of UI SDK's about `swipe` with `scrollend`; Combobox "İzmir": the value `i̇zmir` comes from the test page's own `toLowerCase`.
- Not reached: the community at all, the booking's end, dark pages.

## R11-3 every component in every container (hunt/r11-3; boxes.tsx, m1.cjs, s1.cjs, s2.cjs): about 11 containers of 25 pictured
- .1 [likely A or B] **Something as wide as its place (a Progress, a Video Player, a picture, a table) is 0 px or very small in a Message bubble, an Alert with title and text, and an Accordion item**, because these are as wide as their content. Tried and measured for the bubble: 0 -> about 290 px (`has-[>div>.peer>.w-full]:w-80`). Alert `w-full` and Accordion `has-[…]:w-[…]`: written; result not read.
- Not reached: Toolbar, Sidebar, Navbar, Resizable Panels, Kanban, Event Calendar, Floating Window, Prose, and all keyboard and press questions.

## R11-4 props as the docs promise (hunt/r11-4; gen.cjs, auto.cjs, a1.cjs, g1-g10.cjs; auto-1..3.txt): props half walked
- .1 [likely A, UI SDK's rule underneath] **A time typed on a 12-hour clock is read wrongly once the page changes to a 24-hour language.** 2:30 PM typed, page turned to Turkish: the field shows 02:30 (the form still sends 14:30), and the next step saves **02:31**. Time Picker, Date Picker, Date Reel; Date Range Picker surely too (not tried). Tried in the first three: a layout effect on `[hourCycle, locale]` that sets the value again: 14:30, then 14:31.
- The rest of auto-*.txt is raw comparison ("DIFF" is not yet a fault: most are a typing dot or an entrance caught at another moment).

## R11-5 tablet, pen, touch laptop, speed (hunt/r11-5; penscroll.cjs, pentap.cjs, drag.cjs): only the pen
- .1 [likely A, old] **Scrolling the page with a pen from a card of Kanban moves the card**, as a mouse would (a finger scrolls). `event.pointerType === 'touch'` -> `!== 'mouse'` in glass-sortable.ts, glass-event-calendar.tsx, glass-tree-view.tsx, and Item's swipe. With the patch: 14 of 14 walks change nothing.
- .2 [?] Under a slanted pen scroll Sidebar's "Toggle sidebar" holds the page; a few others change something (pen-scroll.txt, not judged).
- .3 Pen and finger differ in where the focus goes in Select, Phone Input, Date Picker (pentap.txt): probably UI SDK's rule, not judged.
- Not reached: turning the tablet, mouse and finger in turn, everything about speed.

# What became of them (25 December, after the move)
Each was shown to fail on fd97f33 and to pass after the repair; cases at the end of `r9-2/ways.cjs`.
- R11-1.1 done (`wrap-break-word`). LEFT: a `w-fit` Field squeezed by a long text beside it, a horizontal Field whose control leaves the label no room.
- R11-1.2, .3 done. R11-1.4 was named wrongly: hover is still inside `@media (hover:hover)`. The real fault, also FROM ROUND 10: a hover colour of yours on GlassSoftButton lost to ours (specificity). Done.
- R11-2.1 done: the status stands beside Action Button.
- R11-3.1 done for Message, Alert, Accordion (what carries `w-full` right inside).
- R11-4.1 done for Time Picker, Date Picker, Date Reel. Date Range Picker has no time and is not affected.
- R11-5.1 done, Event Calendar, Tree View and Item's swipe too. .2 and .3 not judged.

# The second half (r11b-1 to r11b-5), 25 December, and what became of it
Each case below failed on b4941ac and passes now (end of `r9-2/ways.cjs`); picture 165.
- A, done: unseen words and fields far down in a scrolling box made the page itself longer (Action Button, Counter, Number Ticker, Split and Copy Button, Combobox, Multi Select, Phone, Tags); a Message with words and a bar shrank to the bar; an Action Button in a Tooltip lost its action; Navigation Menu lost the focus to the first word; a drag on a Slider, Switch, Knob, Signature Pad, tabs or handle also moved the Sheet or the Carousel around it; glass on a wash under 50 % took the wash's tone; a pen's tap on a menu over its button ran the item that came up under it; Carousel lost its slide when the device was turned.
- B, done: long labels (Switch, Checkbox, Radio), Calendar's warning, Table's `variant` and Attachment's `lightbox` changed while there, Accordion tiles' and Sheet's cut rings, Escape on the editor's tools, Pagination beside something else (0 px, then words in two lines), Compare Slider under a pen, Tour when turned.
- LEFT: Rating under a finger still moves a Sheet; Attachment's tooltip over a field takes the press; the first ring's top 4 px in Accordion tiles; a `w-fit` Field squeezed by a long text.
- Not reached, for round 12: see `.work/HUNT12.md`.
