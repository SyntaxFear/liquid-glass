All seven components are repaired and all the judge's points are in the `data` tree (`/home/user/liquid-glass/.work/trees/data`), uncommitted. Three things need a decision or a look: a faint corner on `bare` tables, Item's look for a chosen row, and the seven demos I didn't audit.

I did not make the changes in `glass-parts`, `glass-panel`, `glass-popup`, `RangeSlider` and `.work/tools/*` that also show in this tree. I take them for your sync.

## Per component
- **Table**
  - `PANEL` is now one `GlassPanel`.
  - The sticky header has one CSS frost as wide as what is seen of the row. Each pinned cell has its own frost, so a row that slides or folds takes it along.
  - Where something stays, the sides go under a masked frost; otherwise the mask stays. The shadow at the pinned edge is a hairline.
  - A chosen row or a row under the pointer is `current/10`. `stack` cards are `current/5` wells on the one pane.
  - Frosts reach 16 px past their edge and are cut back, because Chromium lets sharp text through at a frost's own edge.
- **Data Table**
  - The chevron and the sort names are `GlassSoftButton` (`sm`, `bare`), and "3 selected" rolls on `GlassCounter`.
  - Pending rows are at 60%. With `stickyColumn` their words dim by colour, because a frost inside an opacity sees nothing.
- **Item**
  - The group is a `GlassPanel` with 6 px of room. Rows have 14 px corners (16 on a card), and their hairlines give way beside a filled row.
  - The three dots are a `GlassSoftButton`. The tray lights and presses as the kit does, and a row leaves in 150 ms.
  - Quiet words are a colour, not an opacity: with an opacity they took the press of the row.
- **Description List:** `GlassPanel`.
- **Status Dot:** its colours follow the glass's tone. The still ring is at 40%.
- **Timeline:** discs are `PLATE`, and both lines are cut out behind them.
- **Stat:** transitions are 150 ms.
- **Demos:** the white box in Status Dot is a `GlassPanel`, and Item's unread mark is a `GlassStatusDot`.

## Judge's points
- **Table T1:** both grounds changed (header too) and the 1 px rim is in. I also dropped the frost's saturation.
- **Table T2:** the room measures 9, 9, 8, 9 px (the 9s include the rim px).
- **Table T3:** the edge is drawn in `after:`.
- **Data Table:** the divider is grey under the hand and blue in focus (tested). The chevron's curve is changed.
- **Timeline:** by calculation the dots are 3.98:1 light and 3.92:1 dark on the stage. `PACE` is now 250–600 ms.
- **Stat:** the percentage is 0.00 px off the words. Labels on glass have no dimming; I did not measure their contrast.
- **Demos:** the three edits are in.

## `kit-ok`
- `glass-data-table.tsx:483`: Resizable Panels' 30% line under the hand.
- `glass-item.tsx:382`: the raw button is the title itself, its press spread under the row.
- `glass-item.tsx:461`: tray buttons are as wide as the finger leaves them.
- `glass-item.tsx:472`: neutral's solid colour, by the glass's tone.
- `glass-status-dot.tsx:87`: the pulse is the part itself.

## Checks
- `consistent.cjs` says CONSISTENT, and types show only the two known errors.
- `check.cjs` passes, run with `CHECKER=1`. Without it, it reports "no demo named" for components whose demos I had not changed.
- **Behaviour:** 32 pass, 0 fail on the final code: mouse, keys, focus return, swipe, reduced motion.
- **Dialog and RTL:** 8 pass, on a build before the judge's repairs; not run again.
- **Audits:** 31 pass, 0 fail, before you stopped them. All Table and Data Table demos are covered; Item only in part.

## Not verified
- Safari, Firefox, real phones and scroll speed. `stickyColumn` has a frost per pinned cell while scrolled sideways, so try the 100-row demo on a phone.
- Audits of Description List, Status Dot, Timeline and Stat. I never looked at `glass-data-table-server`, `glass-description-list-edit`, `glass-status-dot-count`, `-shapes`, `glass-timeline-days`, `-sides` or `glass-stat-sizes`.
- **Known flaw:** a `bare` table with a sticky header and column, on a card over strong colour, shows a faint square at the card's corners. Chromium does not cut a frost by its parent's round corners.

## `content.ts` (old → new)
- **table, description**
  - EN: `plain and quiet. Only what the rows go under is glass: a header that stays at the top while they scroll.` → `on one pane of glass. A header that stays is frosted while the rows go by under it.`
  - TR: `sade ve sakin. Yalnızca satırların altından geçtiği şey camdır: kaydırırken üstte kalan başlık.` → `tek bir cam panelin üstünde. Üstte kalan başlık, altından satırlar geçerken buzlanır.`
- **table, header text**
  - EN: `one pane for the whole row, and nothing in the table is drawn by the engine: long tables cost no more than their rows.` → `one pane for the whole row, and the engine draws only the panel: one canvas, however many rows.`
  - TR: `bütün satır için tek parçadır ve tabloda motorun çizdiği hiçbir şey yoktur: uzun tablolar satırlarından fazlasına mal olmaz.` → `bütün satır için tek parçadır ve motor yalnızca paneli çizer: kaç satır olursa olsun tek tuval.`
- **table, `stickyColumn`:** `its shadow comes` → `its hairline comes`; `gölgesi ancak` → `ince çizgisi ancak`
- **table, last list line**
  - EN: `only the frost and the shadow fade in. It needs no WebGL2.` → `only the frost fades in. Without WebGL2 the panel is a plain frosted one.`
  - TR: `yalnızca buz ve gölge belirir. WebGL2 gerekmez.` → `yalnızca buz belirir. WebGL2 yoksa panel düz ve buzludur.`
- **table, item, description-list, `variant`:** `On a plain panel of its own` → `On a GlassPanel of its own`; `Kendi düz panelinde` → `Kendi GlassPanel'inde` (escape the `'`)
- **table and item, `selected`:** `a wash of blue` → `a soft fill`; `mavi bir zemin` → `yumuşak bir zemin`
- **item, card text**
  - EN: `, and they take the corners of the card around them.` → `: they lie on the card around them.`
  - TR: `hiçbir şey koymaz; çevrelerindeki kartın köşelerini alırlar.` → `hiçbir şey koymaz: çevrelerindeki kartın üstünde dururlar.`
- **item, last line:** `the menu is a plain frosted list` → `the panel and the menu are plain frosted ones`; `menü sade, buzlu bir listedir` → `panel ve menü sade ve buzludur`
- **description-list, last line:** `, and it needs no WebGL2.` → `. Without WebGL2 the panel is a plain frosted one.`; `hareket etmez ve WebGL2 gerekmez.` → `hareket etmez. WebGL2 yoksa panel düz ve buzludur.`
- **`README.md:148`:** `on a plain panel` → `on a pane of glass`

## `AGENTS.md`
- **table:** `plain, React alone, no host in it` → `on one GlassPanel, no host in a row`. Replace the parts on the shadow element, the mask's second ground and `--glass-table-side` with: "each pinned cell has its own frost in `after:`, reaching 16 px past it and cut back; `data-glass-table-side` on the box turns it on; no mask where something stays, since a frost in a mask sees nothing."
- **item:** `Plain, no host in a row.` → `On one GlassPanel, no host in a row.` Add: "quiet words are a colour, never an opacity, or they take the row's press."
- **description-list:** `plain, no script of its own` → `on GlassPanel, no script of its own`.
- **timeline:** add "discs are half clear, so the hairlines begin under them and the blue line's box has a mask with a hole for each (`useDrawn`)."

## For you to decide
- **Shared files:** I need no changes.
- **Item's chosen row:** it is now grey, as the rulebook says for a row. If you want blue back, it is one class in `glass-item.tsx`.

===== LATER REPORT (wins over the one above) =====

T1 to T5 are done in tree `table2`, uncommitted. One square corner remains, at the bottom start. I changed three files: `glass-table.tsx`, `glass-parts.tsx` (`FROST_STUCK`) and one line of `glass-data-table.tsx`.

- **T1:** the cover is now 35% in `FROST_STUCK` and in the pinned cells. It looks right in Listbox and Event Calendar over orange too. 20% with a 24 px blur was worse: the page behind bled in at the edges and corners. With a row's words scrolled under them, the lowest contrast on orange, yellow and purple is **5.74:1** for the header and **5.98:1** for its pinned cell; the first column was never lower. Over colour the box is faint, not gone.
- **T2:** the frosts have corners of their own, and `bare` takes its card's radius. In the pictures (both writing directions) the top corners and the end side are clean, and so is the bottom start corner once the table is scrolled to its end.
  - **What remains:** halfway down and scrolled sideways, the bottom start corner still shows a faint square over strong colour. Cutting it on every scroll would lag a frame behind, in plain sight.
  - **Added:** pinned cells that have gone under the header start their frost below its corner, or they stuck out there. The header and the corner cells also have a second frost, blur alone, because words showed at the thin edge.
- **T3:** the header's frost is there at once; the pinned column's too, for the same reason.
- **T4:** the ring is 2 px, whole and inside the rim, and goes with the focus. Without WebGL2 the ground is solid in Table, Data Table and Event Calendar, light and dark.
- **T5:** the column line stays at 15% under the hand and only gets thicker; blue is for focus alone. I took `active` out the same way but tested only hover.

**Checks:** 27 behaviour tests pass, 0 fail. `consistent.cjs` says CONSISTENT, `check.cjs` with `CHECKER=1` passes, and types show only the two known errors.

**Not tried:** Safari, Firefox, a real phone, and scroll speed. The extra frosts and the work on each scroll make the 100-row demo worth a try on a phone.

**`AGENTS.md`**
- **`FROST_STUCK`:** `in the panel's colour; -inset-4 in a box that cuts it, never inside a mask` → `35% of the panel's colour once the glass is there, solid without it; -inset-4 in a box that cuts it, never inside a mask; in a round corner it ends with the box and has the radius itself, since Chromium cuts a frost neither by round corners around it nor by a round clip-path.`
- **`glass-table.tsx`:** after `because a frost is thin at its own edges;` add `in the table's corners (data-glass-table-corner on the header, and the last row) it ends with the cell, is round itself and lies twice (TWICE); under() starts the frosts of rows gone under the header below its corner; the focus ring is an after: of the pane, because the box's own mask and frosts would cover it;`

**`content.ts`, table, last list line:** nothing fades in any more. This replaces my earlier correction for that line:
- EN: `Nothing in it moves but what you scroll. Without WebGL2 the panel is a plain frosted one.`
- TR: `İçinde kaydırdığından başka hiçbir şey hareket etmez. WebGL2 yoksa panel düz ve buzludur.`