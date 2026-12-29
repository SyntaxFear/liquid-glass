# Hunt, round 24: the hundred a third time, as those who use them
The owner asked, 29 December: "are you sure that we have tested new components and gave run same loop like we ran for previous components?" So the loop of rounds 1 to 20 runs over the hundred, on the finished version, until a whole round finds no A.

Round 22 found 12 A, round 23 with harder questions 18; all are repaired (changelog 4.34.1 in `src/docs/content.ts`; standing tests `.work/new/kit-round22.*` and `.work/new/round23/`; findings in `.work/out/hunt/r22-*` and `r23-*/findings.md`). The question now is a plain one: **is there anything left that somebody meets in ordinary use?** So this round goes by what people do, and the bar for an A is held to the letter (below).

Read `.work/HUNT.md` (why, what a finding is), `.work/STYLE.md`, section 4 of `.work/NEW.md` (the faults that came up most), the "Rules" and "What the components share" of `AGENTS.md` and its lines for your components. Each of these components passed two judges, one hunter and round 22; what they saw is in `.work/new/judged/<slug>-*.md` (what is written there as left or decided stays: do not report it again). So the easy faults are gone: be the visitor and the developer who does the ordinary thing nobody tried.

## Limits
- **Edit no source, commit nothing, push nothing, install nothing, start no agents.** Write only in your folder `/home/user/liquid-glass/.work/out/hunt/r24-<your number>/`. No pictures left that you do not need.
- One browser run at a time, each about a minute at most, `timeout 110` in front; `nogl: true` wherever the glass is not the question (real glass at least once a component, light and dark, and look at the picture). Eight of you share 4 cores: no judgement of speed; a timing that fails is tried alone again.
- No sound is heard, no real microphone or camera, no page of a test reaches the outside. Stop only what you started, by its process id. Nothing on the owner's computer; no message to anyone (but for the count below): your final message is your report.
- Trees: `main` = now (with round 22's repairs). `docs3` = before them. `b100` = before the hundred. `old` = the original.

## Tools (from /home/user/liquid-glass)
- `DIR=.work/out/hunt/r24-<n> node .work/tools/scenes.cjs main <name>`: builds your `<name>.tsx` (each export without props is a scene, written as a developer who read only the docs page would) and runs your `<name>.cjs` (`module.exports = async ({ open, ok, settle }) => { const p = await open('<name>/Scene', { nogl: true }); … ok('what must be true', bool, 'what it was'); await p.done() }`). `open` takes `in` (`Flex`, `Column`, `Grid`, `Panel`, `Card`, `Dialog`, `Sheet`, `Accordion`, `Scrolled`), `theme`, `dir`, `lang`, `width`, `height`, `touch`, `reduced`, `nogl`, `forced`, `zone`. A build takes seconds: put many components in one file. See `.work/new/<slug>.tsx` and `.cjs` for patterns.
- `PATCH=<file.cjs>` with it puts tried repairs in while building: `module.exports = [['glass-x.tsx', 'from', 'to'], …]`.
- `node .work/tools/try.cjs main <script.cjs>` opens the docs' demos (`open('glass-dock-basic', …)`); `BARS=1` shows scroll bars as on a Mac with a mouse; `eye.cjs`, `shoot.cjs`, `sheets.cjs` take pictures (see their heads).

## Left on purpose, do not report again
What `.work/HUNT23.md` lists under this heading, and: words measured in px are written in px in Funnel, Gantt and Gauge; a toggle group, choice card or any `value` answered after more than 300 ms counts as refused (`useAnswers`, the kit's rule); Cascader and Tree Table keep what they fetched until they get another `key`; Address Input's `regions` that come while one types there; a list prop is mutable in its type (`as const`); `tiles` of a map with a random server name; Booking Slots under 304 px; XY Pad's three decimals; numeric ids where the type says string; text at 200 % on a phone where words touch but can be read.

## For every component of your list, none skipped
1. **Its docs page, as a visitor.** Open each of its demos (`try.cjs`, real glass at least once) and do all of what it offers, to the end, twice, with the mouse; then by touch at 390 px; then with the keyboard alone. After each step look (a picture, not only a number): is it what one expects, does it come to rest, is anything cut, doubled, off its place, left behind?
2. **Three small programs, as a developer**, each what somebody would really build with it, from the docs page alone (Usage code, props table, sentences), with state of your own, saving to a pretended server that takes 200 ms, and with other parts of the kit around it: in a Dialog or Sheet, in a Card in a grid that folds on a phone, beside a Toaster. Use them for a minute as a hurried person would: change your mind, go back, do two things at once, resize, turn dark.
3. **Its limits as the page states them**: `min`, `max`, `disabled`, `readOnly`, `loading`, empty, `required` in a form that is sent; the labels in another language; every callback told once, in the right order, with the right value.
4. **Compare**: if a native element or a well-known app does the same job (a real dock, a phone's lock screen, Google Maps, Excel's grid, VS Code's editor), what does a hand do there by habit that does nothing or something else here?
What was asked in rounds 22 and 23 (odd data, busy parents, hydration, sizes) is asked again only where you have a reason to doubt.

**As soon as you are through with a component, before the next one:** `echo "<slug> A=<n> B=<n>" >> /home/user/liquid-glass/.work/out/hunt/r24-<n>/progress.txt`, one line a component, once. The owner is shown a count made of these lines every five minutes, so write each when it is true and not all at the end. **Right after each line** run `/home/user/liquid-glass/.work/tools/status.sh r24 3` and hand its output, unchanged, to the tool `mcp__hearthbot__update_progress_checklist` (`text`): that is the count the owner sees. It is the only one of those tools you use; if it is not there or refuses, go on without it. And write each finding into `findings.md` of your folder as you find it.

## What counts
- **Before you call it an A**, ask: would the maker of a good commercial kit stop a release for it? Does it need no more than one condition that is not everyday? If either answer is no, it is a B. A habit from another app that is not served is a B unless something is lost.
- **A**: a normal use that a visitor or a developer who read the docs page meets; plainly wrong to them, or something is lost; one sentence who meets it; shown twice in `main`. What needs a rare mix, a rare timing or is an uneven pixel is a B.
- **B**: small; with a tried one-line repair; five at the most in all.
- A finding comes with the exact repair, as small as can be, tried with `PATCH` in every place the changed line touches (put it in `patches.cjs`: [file, from, to]), and the script that shows it (fails now, passes with the repair). If no small repair is to be had, say what should be done or what the docs should say.
- "No A in these" is a good and honest answer. Do not lift a B to an A, and do not play an A down.

## Report (your last message, under 60 lines)
A findings first: component | who meets it, doing what | what happens | file:line, from → to | script. Then B the same way. Then what you covered and how, what you could not, "seen, left" in one line.

## Lists
1. storage-meter, cookie-consent, flip-clock, testimonial, duration-picker, shopping-cart, month-picker, coupon, booking-slots, receipt, stopwatch, ticket, world-clock, pricing-table
2. treemap, virtual-list, gauge, footer, joystick, confetti, xy-pad, share-sheet, equalizer, quick-look, seat-picker, lock-screen, battery, hotspot
3. poll, lyrics, sankey-chart, tree-table, heatmap, page-header, radar-chart, scroll-progress, funnel-chart, sign-in-buttons, candlestick-chart, result-page, scatter-plot, onboarding-checklist
4. masked-input, workspace-switcher, barcode-scanner, dock, call-controls, flow-diagram, transfer-list, org-chart, json-viewer, gantt-chart, comment-thread, word-cloud, activity-feed, leaderboard, playlist
5. language-switcher, download-button, card-input, browser-tabs, drawing-canvas, dynamic-island, story-viewer, control-center, magnifier, notification-center, viewer-360, user-menu, map, app-switcher, pdf-viewer
6. gradient-picker, masonry-grid, cascader, back-to-top, address-input, radial-menu, country-picker, theme-switcher, time-zone-picker, like-button, font-picker, follow-button, icon-picker, hold-button
7. analog-clock, weather-card, wheel-picker, product-card, number-keypad, card-stack, virtual-keyboard, flip-card, calculator, tilt-card, shortcut-recorder, spotlight-card, code-editor, bento-grid
8. No list (write no progress lines, only findings): every repair of round 23 (`git diff 9261d08b..HEAD -- src/components src/docs`), read and tried in uses its hunter did not try: is it right, whole, does an ordinary use that worked before (`docs3` tree, or a check-out of 9261d08b in your folder) work as it did? Above all Map (a map that nobody has moved now fits itself again at a new size: with `value`, `defaultValue`, `fit`, `goTo`, full screen, a turned phone), PDF Viewer's late pages, Playlist's address, Slide to Confirm and Hold Button (`spendKey`), Poll, Browser Tabs' look at each new width, Wheel Picker's mask (light, dark, over a picture, in glass), Card Stack, `useSame` and `real` in every chart, Marquee's `CARDS`, the promise test in Load More, Command, Stepper and Message Scroller, Weather Card's width, Back to Top and Floating Action Button's `style`. Then the same causes in the old 120: a key still down after an overlay shuts, a first look taken at mount while hidden, `instanceof Promise`, one id twice.
