# Round 4, collected
## R4-5 data, lists, dates (hunt/r4-5; tried repairs exact in patches.cjs; `[PATCH=1] [TREE=before] node lab.cjs <script>`)
- R4-5.1 [A,T, original too] Date Reel minuteStep > 1 with AM/PM after the minutes: 0930 typed saves 09:05: onBlur rounds the value of the render before (:788).
- R4-5.2 [A dev,T] Kanban, Event Calendar with `max-h-…` or `flex-1` beside something: no board: only h-/size- count as a height; flex-1: min-h-0 + contain-intrinsic. Not tried: glass or a drag in the contained box.
- R4-5.3 [A dev,T] Sortable List, Listbox, Tree View, Chip Group (and a single Chip) do not shrink in a flex row: min-w-0.
- R4-5.4 [B,1] empty Sortable List with w-fit is 12 px wide.
## R4-4 navigation and layout (hunt/r4-4; patches.cjs, `[PATCH=1] node run.cjs main <script>`)
- R4-4.1 [A,T, original too] Accordion pills: a question of 35+ letters runs out of a phone's window: accordion:198 `min-h-14 w-max max-w-[calc(100cqw-2px)] py-3.5 leading-5`, text-pretty; LABEL_QUICK :200 the same, not tried. (n4)
- R4-4.2 [A,T] Navigation Menu does not shrink in a flex row / centred grid: min-w-0 :213. (d4)
- R4-4.3 [B,3] controls renderer (Switch, Checkbox, Radio, Slider, Stepper, Progress, Knob...): `.dark` section in a light page: themeOf runtime.ts:384: nearest of [data-theme],.dark,.light. (n4)
- R4-4.4 [B,2] Carousel 12+ slides on a phone: the dots widen the page. (n4)
- R4-4.5 [B,1] Scroll Area horizontal in items-start: max-w-full on the root. (d4)
- R4-4.6 [B,1] docs: GlassSidebarTrigger goes in GlassNavbarActions. (n4)
## R4-6 chat, files, media, text (hunt/r4-6; `[PATCH=1] node run.cjs main <script>`, patches.cjs, all1.cjs)
- R4-6.1 [A,T] Message Scroller: older messages that load push away what one reads (basic demo, 9 of 10): createKeeper returns `look: hold`. e.cjs d.cjs f.cjs (c4)
- R4-6.2 [A dev] a documented size does nothing: GlassImage `size-24` (aspect-ratio:154, T); `w-60` on Prompt Input :636, Stat Group :251, Kanban :345, Event Calendar :1678; B: Compare Slider, Trace, Stepper. (d4)
- R4-6.3 [A,T] Message of attachments only: no React/Copy/Reply, Tab stops with no ring. (c4)
- R4-6.4 [B,2] two plain answers in a row 4 px apart (24 meant); questionnaire, QR touch. (c4)
- R4-6.5 [B,2] Copy Button text: long value that wraps leaves the comma alone at the right. (c4)
- R4-6.6 [B,2] Video Player: poster of another shape shows the video beside it: bg-black :730. (c4)
## R4-3 overlays in one another (hunt/r4-3; `[PATCH=1] node run.cjs main <script>`, patches.cjs) -> p4
- R4-3.1 [A,T] something opened by your own button inside a Popover (Sheet; any of six when the popover stands in a Sheet), Hover Card (all), Event Calendar renderEvent: the pane shuts and nothing appears, then the button is dead: `useHoldsFocus` in glass-parts (popup.js:762 of UI SDK). Chain the user's onFocusCapture, type the contexts, check Tab out of the popover.
- R4-3.2 [B,1] Popconfirm, Emoji Picker uncontrolled in a closing pane: onOpenChange(false) never called, reopened they come back open.
- R4-3.3 [B docs] Menu, Dropdown Menu pages: a dialog an item opens stands beside the menu, not in it (EN+TR).
- R4-3.4 [B,1] glass Banner in a Dialog pictures the page: left.
## R4-1 fields and forms (hunt/r4-1; `DEMO=<demo> TREE=<main|before> node run.cjs <script>`)
- R4-1.1 [A,T] GlassSheetClose type="submit" closes the sheet without submitting, what was typed is lost: as glass-dialog.tsx:365; sheet:278; props table EN+TR. (p4)
- R4-1.2 [A,T] a long form in Sheet/Dialog does not scroll, Save is below the window: `[&>form]:min-h-0` in PANE_LAYOUT dialog:116; a line in both docs. (p4)
- R4-1.3 [B,2, new from round 3] Native Select and nearly every field ignore a small max-w-…: our max-w-full wins. (d4)
- R4-1.4 [B,2] Date Picker with time / Range in a column of 200-220 px: last figures under the calendar button. (open, x4)
- R4-1.5 [B,2, original too] GlassSelect stays 256 px in a narrower box: max-w-full. (d4)
- R4-1.6 [B,1] Filters in a narrow column: "Oct 10…" cut to "O" with no dots. (open, x4)
- R4-1.7 [B,1] 02301990 typed becomes 02/03/0199, taken as whole. (open, x4)
- R4-1.8 [B,1] 2130 with withSeconds on 12 h: 02:13:0_. (open, x4)
## R4-2 what opens out of a control (hunt/r4-2; `PATCH=patch1.json|patch2.json node run.cjs main <script>`) -> x4
- R4-2.1 [A dev,T, NEW from round 3] a scripted click (Testing Library, detail 1, no coordinates) within 400 ms of the opening is swallowed: isSecondHalf: `event.isTrusted &&` (glass-parts).
- R4-2.2 [B,2,T] Popconfirm's TOO_SOON swallows every pointer press in 400 ms wherever it lands: use heedlessClick; keep tooSoon for trigger-press.
- R4-2.3 = R4-1.4 Range Picker under ~230 px.
## R4-8 every documented prop (hunt/r4-8; patches.cjs, `PATCH=1 node run.cjs main cls.cjs`; proof.png)
- R4-8.1 [A,T, originals too] your width in className ignored: Stat Group, Kanban, Event Calendar, Prompt Input, Slide to Confirm, Dialog and Sheet content, Compare Slider, Stepper, Trace, Empty State, Accordion, Navigation Menu, Search, Select, Popover content (exact lines in the hunter's patches.cjs). (d4)
- R4-8.2 [A,T, original] Search material="tinted" is a hard red rectangle: rounded-[24px] on the outer box search:564; look at it opened. (s4)
- R4-8.3 [A,T, original] GlassButton asChild disabled on a link is not disabled: glass-button:111 as soft-button:41-46. (s4)
- R4-8.4 [B,2] Split Button `tint` does nothing: Button Group under a menu draws GlassPopupAnchor without tint (:211). (s4)
- R4-8.5 [B,3,T] Sparkline w-full alone is a square: chart:1350. (d4)
- R4-8.6 [B,3,T] Toolbar vertical with a wordy Select: ellipse: corners by size :406. (s4)
- R4-8.7 = R4-4.5. (d4)
- R4-8.8 [B,2] Questionnaire disabled dims twice :203. (s4)
- R4-8.9 [B,1,T] Avatar w-12 alone vanishes :180. (d4)
- R4-8.10 [B,2] Dialog, Sheet content: rounded-, p- ignored too. (d4)
- R4-8.11 [B,2] surface="liquid" on fields, light: two looks (Input family white; Combobox, Multi Select, Tags, Phone, dates grey): the field anchor takes INPUT_GLASS. (s4)
- R4-8.12 [B,1] snippets that use a part they do not import: input-0, tooltip-0, image-cropper-0, qr-code-0, data-table-0, filters-0, resizable-panels-0, item-0; docs leave out surface "clear" of Navbar, Banner. (s4)
## R4-9 motion (hunt/r4-9; `[PATCH=1] node run.cjs <tree> <script>`, patches.cjs, scenes/) -> m4
- R4-9.1 [A,T, NEW from R3-9.2] Chip Group / Attachment Group with mx-auto, window got wider, one chip removed: all jump 200 px and glide back: useComings `out()`: only the negative margin.
- R4-9.2 [B,2,T] Multi Select rtl: last chip goes, text jumps 76 px: from.x in rtl.
- R4-9.3 [B,2-3] Item: Archive/Delete from the three-dot menu: the row is gone in one frame (swipe folds it): fold as useSwipe's fold(), focus to the next row.
- R4-9.4 [B,2] Data Table without pages: panel jumps 44 px while rows glide: box height glides too.
- R4-9.5 [B,2] Sortable List, item deleted from outside: panel shorter at once, last row outside it for 450 ms: height on the same spring.
## R4-7 review of round 3's code (hunt/r4-7; fix.diff; `node lab.cjs main hook.cjs|again.cjs`, `SSR=1 node lab.cjs main hyd.cjs`; DEVELOPMENT build)
- R4-7.1 [A dev,T, NEW] `asked && !useGoes()`: a hook in a condition: emoji-picker:738, popconfirm:117, date-range-picker:201, floating-window:764, tour:351, and AGENTS.md. (p4)
- R4-7.2 [A,T, NEW] controlled Dialog/Alert/Sheet in a Dialog closed by code: inner onOpenChange(false) never called, comes back over the next opening: useGoesAlong one commit later. (p4)
- R4-7.3 = R4-1.3 max-w on Native Select, Input, Textarea... (d4)
- R4-7.4 [B] Sortable List: own style.minWidth gone after a drag: Map. (m4)
- R4-7.5 = R4-3.2, also Command dialog, Date Range Picker. (p4)
- R4-7.6 = R4-1.8 withSeconds 213015. (x4)
## Found by the fixers, open
- Event Calendar: after an event was dragged and dropped it shows unblurred under the sticky head when one scrolls (main too).
