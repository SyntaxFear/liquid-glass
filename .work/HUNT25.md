# Hunt, round 25: the hundred a fourth time, every demo and every place
The owner asked, 29 December: "are you sure that we have tested new components and gave run same loop like we ran for previous components?" So the loop of rounds 1 to 20 runs over the hundred, on the finished version, until a whole round finds no A.

Rounds 22, 23 and 24 found 12, 18 and 5 A; all are repaired (changelog 4.34.1 in `src/docs/content.ts`; standing tests `.work/new/kit-round22.*`, `.work/new/round23/`, `.work/new/round24/`; findings in `.work/out/hunt/r2*-*/findings.md`). The rounds end when one finds no A. The bar for an A is held to the letter (below), in both directions. This round does what round 24 left thin: every demo to its end, in dark real glass, by finger and by key; and the ordinary places and languages.

Read `.work/HUNT.md` (why, what a finding is), `.work/STYLE.md`, section 4 of `.work/NEW.md` (the faults that came up most), the "Rules" and "What the components share" of `AGENTS.md` and its lines for your components. Each of these components passed two judges, one hunter and round 22; what they saw is in `.work/new/judged/<slug>-*.md` (what is written there as left or decided stays: do not report it again). So the easy faults are gone: be the visitor and the developer who does the ordinary thing nobody tried.

## Limits
- **Edit no source, commit nothing, push nothing, install nothing, start no agents.** Write only in your folder `/home/user/liquid-glass/.work/out/hunt/r25-<your number>/`. No pictures left that you do not need.
- One browser run at a time, each about a minute at most, `timeout 110` in front; `nogl: true` wherever the glass is not the question (real glass at least once a component, light and dark, and look at the picture). Eight of you share 4 cores: no judgement of speed; a timing that fails is tried alone again.
- No sound is heard, no real microphone or camera, no page of a test reaches the outside. Stop only what you started, by its process id. Nothing on the owner's computer; no message to anyone (but for the count below): your final message is your report.
- Trees: `main` = now (with round 22's repairs). `docs3` = before them. `b100` = before the hundred. `old` = the original.

## Tools (from /home/user/liquid-glass)
- `DIR=.work/out/hunt/r25-<n> node .work/tools/scenes.cjs main <name>`: builds your `<name>.tsx` (each export without props is a scene, written as a developer who read only the docs page would) and runs your `<name>.cjs` (`module.exports = async ({ open, ok, settle }) => { const p = await open('<name>/Scene', { nogl: true }); … ok('what must be true', bool, 'what it was'); await p.done() }`). `open` takes `in` (`Flex`, `Column`, `Grid`, `Panel`, `Card`, `Dialog`, `Sheet`, `Accordion`, `Scrolled`), `theme`, `dir`, `lang`, `width`, `height`, `touch`, `reduced`, `nogl`, `forced`, `zone`. A build takes seconds: put many components in one file. See `.work/new/<slug>.tsx` and `.cjs` for patterns.
- `PATCH=<file.cjs>` with it puts tried repairs in while building: `module.exports = [['glass-x.tsx', 'from', 'to'], …]`.
- `node .work/tools/try.cjs main <script.cjs>` opens the docs' demos (`open('glass-dock-basic', …)`); `BARS=1` shows scroll bars as on a Mac with a mouse; `eye.cjs`, `shoot.cjs`, `sheets.cjs` take pictures (see their heads).

## Left on purpose, do not report again
What `.work/HUNT23.md` lists under this heading, and: words measured in px are written in px in Funnel, Gantt and Gauge; a toggle group, choice card or any `value` answered after more than 300 ms counts as refused (`useAnswers`, the kit's rule); Cascader and Tree Table keep what they fetched until they get another `key`; Address Input's `regions` that come while one types there; a list prop is mutable in its type (`as const`); `tiles` of a map with a random server name; Booking Slots under 304 px; XY Pad's three decimals; numeric ids where the type says string; text at 200 % on a phone where words touch but can be read.
And from round 24: World Clock's focus after its last place is gone; a rejected promise that goes on to the console; Scatter Plot's colours without `groups`; the red word in a form whose own fields are disabled while it is sent; Browser Tabs go back to the chosen tab at a new width; Enter held for long opens again what it shut; a double click on Flip Card's words.

## For every component of your list, none skipped
1. **All of its docs demos** (`ls src/docs/demos | grep <slug>`): each opened with real glass, in dark and in light, and done to its end by mouse; at 390 px by touch (tap, drag, swipe, scroll across it); and by keyboard alone (Tab in, all keys the page names, Escape, Tab out). Look at a picture at rest, in the middle and after. Every one of them: that was left out last time.
2. **Its places**: `w-full` and at its own width in a page's header, at the right end of a row, in a grid of two and three columns, in a sidebar of 280 px, in a Dialog, in a Sheet, in a tab that is opened later, at the very bottom and the very right of the window (what it opens stays in sight), over a photo. Does the page get wider? Is anything cut?
3. **Its words**: all its texts and labels in German and in one language with another script (Georgian, Arabic right to left, or Japanese), at 1280 and at 390: nothing torn in the middle of a word, cut without a sign, or lying on something else.
4. **One small program** with a pretended server, as in round 24, but another than what `r24-*` and `r23-*` built.

**As soon as you are through with a component, before the next one:** `echo "<slug> A=<n> B=<n>" >> /home/user/liquid-glass/.work/out/hunt/r25-<n>/progress.txt`, one line a component, once. The owner is shown a count made of these lines every five minutes, so write each when it is true and not all at the end. **Right after each line** run `/home/user/liquid-glass/.work/tools/status.sh r25 4` and hand its output, unchanged, to the tool `mcp__hearthbot__update_progress_checklist` (`text`): that is the count the owner sees. It is the only one of those tools you use; if it is not there or refuses, go on without it. And write each finding into `findings.md` of your folder as you find it.

## What counts
- **Before you call it an A**, ask: would the maker of a good commercial kit stop a release for it? Does it need no more than one condition that is not everyday? If either answer is no, it is a B. A habit from another app that is not served is a B unless something is lost.
- **A**: a normal use that a visitor or a developer who read the docs page meets; plainly wrong to them, or something is lost; one sentence who meets it; shown twice in `main`. What needs a rare mix, a rare timing or is an uneven pixel is a B.
- **B**: small; with a tried one-line repair; five at the most in all.
- A finding comes with the exact repair, as small as can be, tried with `PATCH` in every place the changed line touches (put it in `patches.cjs`: [file, from, to]), and the script that shows it (fails now, passes with the repair). If no small repair is to be had, say what should be done or what the docs should say.
- "No A in these" is a good and honest answer. Do not lift a B to an A, and do not play an A down.

## Report (your last message, under 60 lines)
A findings first: component | who meets it, doing what | what happens | file:line, from → to | script. Then B the same way. Then what you covered and how, what you could not, "seen, left" in one line.

## Lists
1. flip-clock, receipt, gauge, quick-look, sankey-chart, sign-in-buttons, barcode-scanner, gantt-chart, download-button, magnifier, gradient-picker, theme-switcher, analog-clock, flip-card
2. testimonial, stopwatch, footer, seat-picker, tree-table, candlestick-chart, dock, comment-thread, card-input, notification-center, masonry-grid, time-zone-picker, weather-card, calculator
3. duration-picker, ticket, joystick, lock-screen, heatmap, result-page, call-controls, word-cloud, browser-tabs, viewer-360, cascader, like-button, wheel-picker, tilt-card
4. shopping-cart, world-clock, confetti, battery, page-header, scatter-plot, flow-diagram, activity-feed, drawing-canvas, user-menu, back-to-top, font-picker, product-card, shortcut-recorder
5. month-picker, pricing-table, xy-pad, hotspot, radar-chart, onboarding-checklist, transfer-list, leaderboard, dynamic-island, map, address-input, follow-button, number-keypad, spotlight-card
6. storage-meter, coupon, treemap, share-sheet, poll, scroll-progress, masked-input, org-chart, playlist, story-viewer, app-switcher, radial-menu, icon-picker, card-stack, code-editor
7. cookie-consent, booking-slots, virtual-list, equalizer, lyrics, funnel-chart, workspace-switcher, json-viewer, language-switcher, control-center, pdf-viewer, country-picker, hold-button, virtual-keyboard, bento-grid
8. No list (write no progress lines, only findings): every repair of round 24 (`git diff f742cd0a..HEAD -- src`), read and tried in uses its hunter did not try: is it right, whole, does an ordinary use that worked before work as it did? Above all Map (`begin`, `home`, a chosen place, places that change while nobody has moved it), Tree Table (`useHeld`, with parents that refuse, answer at once, answer late), Counter in all that use it (Stat, Number Ticker, Poll, Like Button, Leaderboard, Cart), Coupon's letters, Pricing Table's columns, PDF Viewer, Code Editor's pages, Download Button off without an address (with `disabled`, `asChild`, a late `href`), Event Calendar and Floating Window. Then the same causes in all 220: words torn by `wrap-anywhere` where `wrap-break-word` or a wider place would do (German, Georgian), turned or scaled layers that make a page wider, a first focus in a Sheet that scrolls something away, a `value` answered late in lists with several choices.
