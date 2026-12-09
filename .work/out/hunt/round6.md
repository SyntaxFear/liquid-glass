# Round 6, collected
## R6-4 lists, data, dates (hunt/r6-4; `[PATCH=1] [PROD=1] EXTRA=<scene>.tsx node lab.cjs <main|before> <script>.cjs`)
- R6-4.1 [A dev,T, old] Input, Password Input lose letters with `value` + `onChange` (no onValueChange): input:276, password:295; not tried: Search, Number, Tags, Phone, Combobox, Input Group. (f6)
- R6-4.2 [B,3] Chart pane cuts series names on a phone ("M… 1,400,000") with free room: chart:694. (l6)
- R6-4.3 [B,3] Data Table stickyColumn + selectable + detail on a phone: the pinned cell covers all: do not pin over ~60% of the box: table `measure`. (l6)
- R6-4.4 [B,2] Event Calendar by keyboard: PageDown to an empty page puts the focus on body :1032. R6-4.5 [B,1] Day view Home/End :1025. (l6)
- R6-4.6 [B,2] Item: a blue action that removes, from the swipe tray: vanishes at once (menu folds). (l6)
- R6-4.7 [B,1] Calendar Arabic: week numbers in Latin digits. R6-4.8 [B,1] Listbox: focused option removed -> focus to its neighbour. (l6)
## R6-2 overlays, forms, focus (hunt/r6-2; `[PATCH=1] [NOGL=1] node lab.cjs <main|before> <script>.cjs`) -> o6
- R6-2.1 [A,T, old] Lightbox on touch: the tap on the dark that closes it also presses the page under it (or opens it again): touchend preventDefault once.
- R6-2.2 [B,2] Emoji Picker in a low window: categories hang over the pane: list min-h-18 :633 against :748.
- R6-2.3 [B,2] a Popover shuts when one presses the pile of toasts sent from it. R6-2.4 [B,1] after Show less / Clear the focus is on body.
- R6-2.5 [B,1] Select, Phone lists wider than a 195 px window; Date pane 4 px. R6-2.6 [B,1] double tap on Popconfirm asChild: focus stays on the button.
## R6-1 review of round 5's code (hunt/r6-1; fix.diff)
- R6-1.1 [A,T, NEW] two fields side by side run out of a phone's row (Date+Time, Select+Select 18 px; three dates 328 px): `holds` least width (R5-1.5, a B). Lead: take `holds` out. (s6)
- R6-1.2 [A dev,T, NEW] Breadcrumb with w-fit never folds: noWider at :212. (s6)
- R6-1.3 [B,2,T, NEW] a list jumps back to its row when options are added while open: rowInSight. (s6)
- R6-1.6 [B,2, NEW] `w-fit sm:w-80` on containers: ours wins. (s6)
- R6-1.4 [B,2,T, NEW] Item swipe: a promise that fails is swallowed. R6-1.5 [B,2, NEW] row in a wrapper no longer folds. R6-1.7 [B,1-2, NEW] menu cut off when its row goes in the same press. R6-1.8 [B,1, NEW] `chosen` never forgotten. (l6)
## R6-7 the same animation (hunt/r6-7): NO A
- R6-7.1 [B,2-3,T, old] pressing the button inside Phone, Date, Range, Time, Multi Select, Tags gives no light where Password and Number do: glass-popup:1420 `choices: grows || field`. (o6)
- R6-7.3 [B,1,T] Filters reduced: "and" teleports: motion-reduce:transition-none! :707. R6-7.5 [B,1] data-glass-pick on the value part :499. (o6)
- R6-7.2 [B,2] Listbox, Tree View, Item: rows under one that your code takes out jump: LEFT (rule: no more small repairs that need new machinery). R6-7.4 [B,1] Item undone within 100 ms: left, l6 may cover it.
## R6-5 media, files, drawing, text (hunt/r6-5; patches.cjs, `[PATCH=1] EXTRA=fix.tsx node lab.cjs main $PWD/three.cjs`): NO A  -> m6 (bundle)
- R6-5.1 [B,2,T] Slider, Compare Slider: after a press or drag by mouse the arrow keys do nothing: focus the input as Knob does (data-by-hand).
- R6-5.2 [B,2,T] Rich Text: undo opens the bubble over the Undo tool: `stepped` flag in glass-editor.
- R6-5.3 [B,2,T] Signature Pad: signed on after the pad got wider: the part beyond is out of sight later: width grows in lift().
- R6-5.4 [B,1-2] Video: poster goes before the first picture is there: LEFT.
## R6-3 three whole apps from the docs (hunt/r6-3; patches.cjs, `[PATCH=1] node lab.cjs <tree> <script>`) -> m6 unless said
- R6-3.1 [A dev,T, old] Menu, Dropdown Menu item with an async onSelect (Dialog's own "ask" snippet): the menu stays open under the dialog.
- R6-3.2 [A dev,T, old] Data Table's toolbar on a phone: the filter field has 0 px to write in: flex-wrap :689, flex-[1_1_10rem] :691.
- R6-3.3 [A dev,T, old] Sidebar rows with `current` + onClick: the phone's sheet stays open: :546 + a docs line.
- R6-3.4 [A dev,T, original too] Popover's, Menu's, Dropdown Menu's trigger ignores h-10, px-0: ownHeight.
- R6-3.5 [B,3,T] Stepper's panel begins 0 px under the names: pt-6. 
- R6-3.6 [B,3] in a plain flex column Tabs, Toggle Group, Button Group, Reaction Bar stretch with an empty track. (s6)
- R6-3.9 [B,2,T part] dev warnings: Tab Bar value+defaultValue :513, Calendar month+defaultMonth :641, Timeline "trigger has no accessible name".
- docs lines EN+TR: .7 Slider/Progress 448 px (layout.md too), .8 Navbar's margin collapses, .10 Kanban renderCard brings its own padding, .11 Select's label in a form, .12 Banner's onOpenChange with a Navbar top-14.
- LEFT: .13 (UI SDK), .14 (original, documented).
## R6-6 people with other settings (hunt/r6-6; `X=none.tsx node mk.cjs main`, `node run.cjs main <script>`) -> a6 unless said
- R6-6.A1 [A,T, old] Message in StrictMode development: messages of one person are not joined (cleanup takes data-glass-followed off neighbours): `if (el?.isConnected) return`. (c5)
- R6-6.A2 [A,T, old, originals too] forced colours: no focus mark on tools, tabs, page numbers, dots: outline rule in glass-layer:342.
- R6-6.A3 [A,T, old] GlassMark black on black in forced dark: forced-colors:bg-[Mark]!.
- R6-6.A4 [A, old, original] Tab Bar with a 24 px browser font cuts its labels: size-7 -> size-[28px] :498.
- one-liners: B1 Date Reel forced-color-adjust-none :865 (T); B2 Color Picker's and swatches' colours (T); B3 a border for shapeless buttons in forced colours; B4 OTP scrap (T); B7 aria-hidden="true" on glass-canvas; B9 empty Toaster takes room before React: fixed :438; B11 print: ticked boxes, radios, progress vanish: print-color-adjust exact; B13 FOCUS_INSIDE in Navbar/Banner demos.
- LEFT: B5, B6, B8, B10, B12, B14. Ask the owner: reduced transparency; mixed rem/px text at 200%.
## R6-8 the real site and copying from it (hunt/r6-8; `python3 copy.py <item>`, fixtry.py) -> d6
- R6-8.1 [A dev,T, old, original] after its own install command a page's code does not compile: `@/components/liquid-glass` (index.ts) ships only with the whole kit: seven pages cannot import their own component, 16 more in shown code, 10 in hidden examples; llms rule 3, SKILL.md :178, :484.
- R6-8.2 [A dev,T, old, original] `npm run build` fails in a new Vite app: glass-wave-renderer.ts:555 parameter property (erasableSyntaxOnly).
- R6-8.3 [A dev, old] Installation "By hand": "no npm package" is untrue: @ui-sdk/core, react 0.1.0-beta.13; README line 13.
- B1 48 pages show code that needs another item without saying so. B2 usage snippets Event Calendar, Tab Bar type errors. B3 bg-stage in Color Picker's panel demo. B4 File Upload tooltip warning. B5 unused import in Button Group's usage. B6 Video "Maximum update depth" once: look.
## R6-9 chat (hunt/r6-9) -> c6 (by the hunter)
- R6-9.1 [A,T, from rounds 5 and 6] after sending, the box stops following the answer once its Trace folds.
- R6-9.2 [A,T, old] a hidden chat loads its whole history, forgets place and count.
- R6-9.3 docs: go to a message without `smooth`. .4 docs: keep the key. .5 docs: key={chat.id}.
