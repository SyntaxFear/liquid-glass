# Hunt, round 22: the 100 components of 4.31.0 to 4.34.0, first whole round
The owner asked, 29 December: "are you sure that we have tested new components and gave run same loop like we ran for previous components?" So the loop of rounds 1 to 20 runs over the hundred, on the finished version, until a whole round finds no A.

Read `.work/HUNT.md` (why, what a finding is), `.work/STYLE.md`, section 4 of `.work/NEW.md` (the faults that came up most), the "Rules" and "What the components share" of `AGENTS.md` and its lines for your components. Each of these components passed two judges and one hunter; what they saw is in `.work/new/judged/<slug>-*.md` (what is written there as left or decided stays: do not report it again). So the easy faults are gone: be the visitor and the developer who does the ordinary thing nobody tried.

## Limits
- **Edit no source, commit nothing, push nothing, install nothing, start no agents.** Write only in your folder `/home/user/liquid-glass/.work/out/hunt/r22-<your number>/`. No pictures left that you do not need.
- One browser run at a time, each about a minute at most, `timeout 110` in front; `nogl: true` wherever the glass is not the question (real glass at least once a component, light and dark, and look at the picture). Eight of you share 4 cores: no judgement of speed; a timing that fails is tried alone again.
- No sound is heard, no real microphone or camera, no page of a test reaches the outside. Stop only what you started, by its process id. Nothing on the owner's computer; no message to anyone (but for the count below): your final message is your report.
- Trees: `main` = now. `b100` = before the hundred. `old` = the original.

## Tools (from /home/user/liquid-glass)
- `DIR=.work/out/hunt/r22-<n> node .work/tools/scenes.cjs main <name>`: builds your `<name>.tsx` (each export without props is a scene, written as a developer who read only the docs page would) and runs your `<name>.cjs` (`module.exports = async ({ open, ok, settle }) => { const p = await open('<name>/Scene', { nogl: true }); … ok('what must be true', bool, 'what it was'); await p.done() }`). `open` takes `in` (`Flex`, `Column`, `Grid`, `Panel`, `Card`, `Dialog`, `Sheet`, `Accordion`, `Scrolled`), `theme`, `dir`, `lang`, `width`, `height`, `touch`, `reduced`, `nogl`, `forced`, `zone`. A build takes seconds: put many components in one file. See `.work/new/<slug>.tsx` and `.cjs` for patterns.
- `PATCH=<file.cjs>` with it puts tried repairs in while building: `module.exports = [['glass-x.tsx', 'from', 'to'], …]`.
- `node .work/tools/try.cjs main <script.cjs>` opens the docs' demos (`open('glass-dock-basic', …)`); `BARS=1` shows scroll bars as on a Mac with a mouse; `eye.cjs`, `shoot.cjs`, `sheets.cjs` take pictures (see their heads).

## For every component of your list, none skipped
1. Its page in `src/docs/content.ts`, taken at its word: the Usage code as it stands; every prop of the table tried once (does it do what is said?); every sentence that promises something.
2. The ordinary use nobody tried: used twice on a page, inside a form that is sent and reset, with the value kept by a parent that answers late or refuses, data that arrives later, changes or is emptied while one uses it, a press right after another, going away in the middle.
3. Mouse, finger, keys; 390 and 320 px; right to left; dark; reduced motion; in Dialog, Sheet, flex row and grid. Not all mixes: where this component is likely to break.
4. Beside its nearest relative among the 120 and among your list: same part, same size, same grey, same motion, same prop names? (`.work/STYLE.md`)
A fault found once: look for it in the rest of your list, and name the others that may have it.

**As soon as you are through with a component, before the next one:** `echo "<slug> A=<n> B=<n>" >> /home/user/liquid-glass/.work/out/hunt/r22-<n>/progress.txt`, one line a component, once. The owner is shown a count made of these lines every five minutes, so write each when it is true and not all at the end. **Right after each line** run `/home/user/liquid-glass/.work/tools/status.sh r22 1` and hand its output, unchanged, to the tool `mcp__hearthbot__update_progress_checklist` (`text`): that is the count the owner sees. It is the only one of those tools you use; if it is not there or refuses, go on without it. And write each finding into `findings.md` of your folder as you find it.

## What counts
- **A**: a normal use that a visitor or a developer who read the docs page meets; plainly wrong to them, or something is lost; one sentence who meets it; shown twice in `main`. What needs a rare mix, a rare timing or is an uneven pixel is a B.
- **B**: small; with a tried one-line repair; five at the most in all.
- A finding comes with the exact repair, as small as can be, tried with `PATCH` in every place the changed line touches (put it in `patches.cjs`: [file, from, to]), and the script that shows it (fails now, passes with the repair). If no small repair is to be had, say what should be done or what the docs should say.
- "No A in these" is a good and honest answer. Do not lift a B to an A, and do not play an A down.

## Report (your last message, under 60 lines)
A findings first: component | who meets it, doing what | what happens | file:line, from → to | script. Then B the same way. Then what you covered and how, what you could not, "seen, left" in one line.

## Lists
1. masked-input, card-input, address-input, country-picker, time-zone-picker, font-picker, icon-picker, language-switcher, cascader, number-keypad, virtual-keyboard, calculator, shortcut-recorder, code-editor, gradient-picker
2. wheel-picker, duration-picker, month-picker, booking-slots, stopwatch, world-clock, analog-clock, flip-clock, joystick, xy-pad, equalizer, seat-picker, battery, storage-meter, gauge
3. heatmap, radar-chart, funnel-chart, candlestick-chart, scatter-plot, treemap, sankey-chart, flow-diagram, org-chart, gantt-chart, word-cloud, leaderboard, poll
4. dock, dynamic-island, control-center, notification-center, user-menu, app-switcher, workspace-switcher, browser-tabs, radial-menu, theme-switcher, like-button, follow-button, hold-button, download-button, back-to-top
5. card-stack, flip-card, tilt-card, spotlight-card, bento-grid, masonry-grid, product-card, shopping-cart, coupon, receipt, ticket, pricing-table, weather-card, testimonial, confetti
6. share-sheet, quick-look, lock-screen, hotspot, cookie-consent, footer, page-header, scroll-progress, sign-in-buttons, result-page, onboarding-checklist, virtual-list, tree-table, transfer-list
7. json-viewer, comment-thread, activity-feed, playlist, lyrics, call-controls, story-viewer, magnifier, viewer-360, map, pdf-viewer, barcode-scanner, drawing-canvas
8. No list, but how the hundred stand beside the 120 (write no progress lines, only findings): (a) what the hundred changed in files of the 120 (`git diff <commit of tree b100>..HEAD -- src/components/liquid-glass` for files that were there before): did one of those changes break or alter a use of the old component? (b) small real apps in which both stand together, each written as a developer would from the docs: a shop with cart, checkout form and receipt; a music app with dock, playlist, lyrics, equalizer; a dashboard with the new charts beside Chart, Stat, Data Table and Filters; a settings page with the new pickers in Field and Form beside Select, Switch and Date Picker; a shell with Page Header, Sidebar, Browser Tabs, Notification Center, User Menu, Command. Desktop and phone, light and dark, real glass; look at your pictures: can one tell which was there first? Two overlays, sticky bars, keyboard shortcuts and Escape of old and new together.
