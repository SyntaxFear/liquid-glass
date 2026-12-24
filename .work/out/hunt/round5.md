# Round 5, collected
## R5-3 fields and forms (hunt/r5-3; `[PATCH=1] node lab.cjs main <script>`)
- R5-3.1 [A,T, original too] Search, reduced motion: the four layers never appear: glass-layer step `if (still)`: done by the lead.
- R5-3.2 [B,2] `w-full` in a flex row beside a button: Input, Textarea, Input Group, Native Select, Combobox, Multi Select, Tags, Password, Phone, Number, Color Picker push the button out; Select, OTP, dates, Search give way.
- R5-3.3 [B,2] only max-w-xs in a narrower place: Select, Search, OTP, Color Picker, Date Reel stick out.
- R5-3.4 [B,1] Date Reel step 5, 0933 + Enter sends 09:33. R5-3.5 [B,1] Password max-w-full alone 0 px wide. R5-3.6 [B,1] Filters: first condition goes, next chip jumps 39 px left ("and" goes at once). R5-3.7 [B,1] date field turning to two lines while one types (none).
## R5-4 data, lists, calendar (hunt/r5-4; patches.cjs, `[PATCH=1] [TREE=before] node lab.cjs <script>`) -> l5
- R5-4.1 [A dev,T, from round 4 in the menu] Item: an action that asks a server: row folds, comes back, vanishes: onSelect may return a promise, the "it was kept" wait starts when it settled; docs EN+TR: return the promise, or removes: false.
- R5-4.2 [A dev,T] Sortable List empty with max-h-…: 12 px tall: min-h-0! only with items.
- R5-4.3 [B,2,T, from round 4] a hidden list that changes as it is shown grows out of nothing: slideHeight `!seen`, stretch in glass-sortable `!seen`.
- R5-4.4 [B,2,T] Event Calendar's drop pane over the sticky head while it lands: clip-path in write().
## R4-10 the real site (hunt/r4-10): NO A -> w5
- R4-10.1 [B,3,T] Phone Input / Select with search, reduced motion or no WebGL2: open far down, type a letter: the first match is out of sight: rowInSight also on childList.
- R4-10.2 [B,1] content.ts:1938-1939 Navbar: "turn into a cross on a phone" EN+TR.
- R4-10.3 [B,2, original's demo] sweep-options on a phone: control off centre, 24 px left, 1 right.
- R4-10.4 [B,1-2, original] Popover's solid button dark without WebGL2: words black: dark: twins.
- R4-10.5 [B,2] Rich Text toolbar stuck over text without WebGL2: 16 px frost.
- Split Button `remember`: small second lines white on (1,135,236) 3.7:1.
## R5-7 review of round 4's code (hunt/r5-7; fix.diff; keep.cjs) -> w5
- R5-7.1 [A,T, NEW from round 4] Dialog, Sheet (Command) with w-160 run off a phone: noWider with the phone's limit: dialog:279, sheet:216, command:604.
- R5-7.2 [A dev,T, original] Carousel ignores w-…: ownWidth :312 both ways.
- R5-7.3 [B,2,T, NEW] glass-toast:433 closest('button,a,[role=button]'). R5-7.4 [B,1,T, NEW] questionnaire:538. R5-7.5 [B,1] Collapsible trigger w-…: ownWidth :89.
- R5-7.6 [lead] Video Player: the video under a poster is visibility:hidden: Safari starts a muted autoPlay only while visible: with autoPlay do not hide it that way.
- R5-7.7 [lead -> l5] Item menu: a red action that asks first: row folds, dialog, row returns.
## R5-1 sizes and layout (hunt/r5-1; fix.diff; `node lib.cjs main <mx|pop|real|shot|demos>.cjs`)
- R5-1.1 = R5-7.1 (w5). R5-1.3 = R5-7.2 (w5; with setWidth).
- R5-1.2 [A dev,T, NEW from round 4] `w-fit` (w-auto in a row) makes seven vanish: Slide to Confirm, Stepper, Stat Group, Accordion, Prompt Input, Kanban, Event Calendar (Timeline, Table, Data Table, Video Player, Aspect Ratio, Resizable Panels before too): `setWidth` = ownWidth without fit|auto|min|max. (l5)
- R5-1.4 [B,2,T, NEW] Navigation Menu max-w-full is an empty bar: `w-full max-w-max`. (w5) R5-1.6 [B,1, NEW] it ignores sm:w-60, grow, basis; Tab Bar sm:w-60. (w5)
- R5-1.5 [B,2, NEW] Range Picker / date with time beside words shrinks to two lines before the words wrap; Color/Emoji Panel, Signature Pad shrink. (l5)
- R5-1.7 [B,2] Password max-w-full / w-fit 0 px; Signature Pad, Pagination too. (l5) R5-1.10 [B,1, NEW] max-w-none taken as full. (l5)
- R5-1.8 [B,2] Dialog ignores h-60: h-fit behind ownHeight. (w5) R5-1.9 [B,1] Popover, Menu, Dropdown ignore p-0. (w5)
## R5-2 opening, closing, focus (hunt/r5-2; patches.cjs, `[PATCH=1] EXTRA=small.tsx node lab.cjs <tree> small.cjs`) -> o5
- R5-2.1 [A,T, original too] a form (method=dialog, type=submit) in a pane inside a Dialog closes the Dialog too: UI SDK hears submit on every pane: a WeakSet of events that closed one; `alert` needs the same (not tried).
- R5-2.2 [A,T, original too] Popover's form under reduced motion / no WebGL2: Enter closes it and onSubmit never runs: it unmounts before the event is through: the hold stays 1 ms.
- R5-2.3 [B,1,T, original] Dropdown Menu over="center" without WebGL2: a press held 200 ms runs the item under it.
- seen: after a double tap on the trigger (touch) Dialog, Sheet, Command open with the focus on body.
## R5-6 navigation, buttons, controls (hunt/r5-6): no new A
- R5-6.1 = R5-1.2, also Compare Slider :474, Tab Bar :522 (81 px, "Ho…"), Pagination :187; w-max too. (l5) R5-6.2 = R5-7.2. (w5)
- R5-6.3 [B,1] Accordion label whose words change within 450 ms of closing: left. R5-6.4 [B,1] Breadcrumb w-fit, two levels: "Home" cut to "H…". (l5)
## R5-9 motion and cost (hunt/r5-9; `FIX=1 DEV=1 node <script>.cjs <main|before|e7>`) -> l5
- R5-9.1 [A dev,T, NEW from round 4] Chip Group / Attachment Group with flex-col: adding one makes a second column for 250 ms: slideHeight: a column does not wrap on the way (glass-parts:235).
- R5-9.2 [B,2] glass under a Chip Group / Filters keeps the old picture after a line folded: followGlass, without bringing the engine into glass-chip.
## R5-5 chat, files, media (hunt/r5-5; `PATCH=|1|alt|copy bash go.sh <scene.tsx> <script.cjs> <out.txt> <main|before>`) -> c5
- R5-5.1 [A,T, NEW from round 4] Message Scroller loses the place when something above gets shorter or goes (deleted, a Trace folds), throws the end when something above grows: ALT in patches.cjs (anchoring auto, list of anchors, hold leaves what the browser did, at the end growth above at once).
- R5-5.2 [A,T, old] Copy Button text: copying the sentence by hand copies "CopyNX-4821": sr-only select-none.
- R5-5.3 [B,1, NEW] Copy Button text in a label ticks it, in a link follows it: preventDefault. R5-5.4 [B,1] photos that wrap: tray 90 px right of the last photo.
## R5-8 one kit, all states (hunt/r5-8): NO A
- R5-8.1 [B,2] disabled Toggle Group, Split Button, Toolbar (and Button Group) keep a bright body: dim the body when the whole group is off.
- R5-8.2 [B,1, original] Input's text 1 px lower than Textarea, Native Select, Number Input. R5-8.3 [B,1] Voice Input's ring lies on its edge (-2), siblings 2 px outside. R5-8.4 [B,1] Toolbar: two pressed toggles side by side touch as two pills; Toggle Group joins them.
- Owner: Select's placeholder looks filled in (H3.7), "the strongest oddity in the whole kit".
## R5-10 the real site (hunt/r5-10)
- R5-10.1 [A site,T, old] Action Bar, Banner, Navbar demos slide over the site's header: header z-[41], gaza-band z-[42]: done by the lead.
- R5-10.2, .3 [B] Select's chosen row only by weight (original's); Message's pill over the words on a phone (meant): left.
