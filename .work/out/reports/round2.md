# Repairs named by the round-two judges (K = src/components/liquid-glass, D = src/docs/demos)
Must:
- progress 89. (1) K/controls/Progress.tsx:83: the next upload starts almost full and runs backwards (100 → unknown → 12 %): `step` never touches `s.fill` while indeterminate: first line inside `if (indeterminate) {` → `s.fill = { x: 0, v: 0 }`. (2) the running stretch then vanishes in one frame when the value comes: let it finish as Progress Circle's does.
- copy-button 93, `variant="text"`: the focus ring runs through the sentence: K/glass-copy-button.tsx:239 FOCUS → FOCUS_INSIDE, `-mx-1.5 … px-1.5` → `-mx-1 … px-1`.
- chip 94: pressed, the check is glued to its word (1 px): K/glass-chip.tsx:74 `check: 'size-2.75!'` → `'size-2.5!'`, `shift` 5 → 6 px both ways (3 px; same width); look at sm (:73) and lg (:75) in the same way. Read AGENTS.md on chip first (pad, check, shift go together).
- aspect-ratio 94: the tiny copy is sharp at the right edge: K/glass-aspect-ratio.tsx:163 drop the `backdrop-blur-[20px]` span and blur the copy itself, enlarged: `blur-[20px] scale-[1.35]` on the <img> (tried by the judge). Correct the comment and note the AGENTS.md line that explains the backdrop-filter.
Smaller, do them too:
- typography: K/glass-typography.tsx:308 both `calc(100%+0.12em)` → `calc(100%-0.06em)` so GlassLink's line is at the height of a prose link's; look at 13, 16, 18 px.
- code-block: D/glass-code-block-fold.tsx: take `"mean"` out of the two harbour rows (a lone `}` on a line of its own).
- video-player: K/glass-video-player.tsx:694 `bg-black` off the root, onto a layer inside, `absolute inset-px rounded-[inherit]` (a dark hairline round the corners over a pale picture).
- listbox: a hairline under a stuck group name: K/glass-listbox.tsx:208 `after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-current/15 after:opacity-0 after:transition-opacity after:duration-150 data-stuck:after:opacity-100`. ONE frost for what sticks on a panel: Listbox's STUCK (:90), Event Calendar's FROST (:208) and Table's (glass-table.tsx:90; Table is being changed by another builder: do not edit it, export the constant from glass-parts.tsx and say so).
- tree-view: the easing string from STEPS/PAST/PEAK is written twice (:195 and glass-listbox.tsx:127): one exported function; a failed row hides `trailing` (:638).
- sortable-list: the row's `transition` names only what changes.
- kanban: a board wider than its place fades at the side (`useSideFade`; a held card lies in the top layer: check it is not masked), or `kit-ok` if it is a full bleed; :173 opacity may fade under reduced motion; :172 `select-none` on the other branch.
- scroll-area: default labels "Previous" and "Next" (props table in content.ts EN + TR: put it in the report).
- resizable-panels: on a phone the basic demo truncates names: larger minSize or no time there.
- marquee: the quotes demo has the round pause button of the other two.
- alert: the blue glass one is 4.36:1 over a cream shape: K/glass-alert.tsx:70 a darker blue such as `#0070e040`: measure.
- banner: a `PICKED_GREEN` beside PICKED_RED in glass-parts.tsx for :84 (and glass-stat.tsx:91 has a green too: that file is another builder's, say so).
- empty-state: `kind="error"` takes Alert's error circle: K/glass-empty-state.tsx:71 `'warning'` → `'error'`.
- top-loading-bar: over a warm picture the bead turns grey: :211 `tint={0.3}` → about 0.5, look at "Guides" in the basic demo; without WebGL2 the bead takes the line's colour.
- rating: :210 `has-[:focus-visible]:outline-offset-2` → 0 (the ring reaches over its neighbours).
