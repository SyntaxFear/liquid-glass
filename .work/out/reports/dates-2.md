All six components of the `dates` family are repaired, and every point the judge raised is fixed. `consistent.cjs` says CONSISTENT, and types show only the two known errors in `dialog-lab.tsx`. `check.cjs` passes with `CHECKER=1`; without it, the check only looks at demos changed in the tree.

## What changed
- **Event Calendar**
  - The white box is now one GlassPanel. Its contents are cut 1 px inside, so nothing covers the panel's edge line.
  - The sticky day names stand on the panel's own frost, as Table's header does in the `data` tree.
  - Events have a light or dark cover that follows the glass tone, so the hour lines barely show under the words. Neutral uses the panel's own ink. All corners are 11 px.
  - Day numbers are GlassSoftButton, "3 more" uses `softButton('sm','bare')`, empty states are GlassEmptyState, and the agenda scrolls in a GlassScrollArea. Rows use `LIST_ROWS` and hairlines are `current/15`.
  - The details stay a `SURFACE_CARD` with `POP`. Text that was 11 px is now 12.
  - **Judge:** hour events no longer carry `data-glass-pick`; bars and agenda rows do. `ON_DISC` uses `PICKED`. The lifted event hides its times when its box is under 2.75rem; I used that instead of 2.5 because "– 12:30" needs about 44 px.
- **Calendar**
  - The arrows and the title are the kit's bare buttons. Colours for today follow the glass tone.
  - **Judge:** days and months shrink to 0.97 under a press, and a chosen month fades to blue.
- **Date Picker and Date Range Picker**
  - Presets, Clear and Today use `softButton`.
  - **Judge:** the hint is at least 12 px. An empty part is as wide as its hint and a filled one as wide as its digits, so gaps are even both ways; a part shifts slightly once, when it fills. `turn` uses `data-glass-part`, and the time row uses `FIELD_BOX`.
- **Time Picker**
  - Presets are GlassSoftButton.
  - **Judge:** each column has one `PICKED` mark that travels with Listbox's `STEPS` and `PAST`.
- **Chart**
  - Quiet words use `QUIET`, inks follow the glass tone, and the legend rows and the drawing curve are the kit's.
  - The zero line is heavier only when there are negative values.
- **Demo `glass-event-calendar-details`:** the colour buttons are GlassSoftButton, and the name field is 16 px on `current/10`.

## `kit-ok` (5)
- **Calendar, month or year cell:** a grid cell that is picked the way a day is.
- **Date Picker, typed part (`rounded-md`):** a marked piece of text; rounder corners would cut the figures.
- **Event Calendar, empty slot:** as large as its place, seen only with the keyboard.
- **Event Calendar, row in the day's list:** two lines, with corners concentric to the pane.
- **Chart, zero line at 30%:** only with values on both sides of zero.

## Tests
| Test | Result |
| --- | --- |
| Event Calendar (click, drag, keys, focus return, create, month, remove) | 16 pass |
| Calendar and pickers | 19 pass |
| Judge's repairs | 19 pass |
| Gaps after typing (desktop, phone) | 2 pass |
| Chart, and the range picker's sheet on a phone | 4 pass |
| Inside a GlassDialog, light and dark | 8 pass |
| `shoot.cjs`, 17 demos in 4 views | 68 pass |

After the judge's repairs I re-audited only five demos (20 pass, included in no row above); your message to stop came as that run was ending.

**Not verified:**
- Firefox and Safari.
- Right-to-left.
- A real touch drag of an event.
- `disabled`.
- A dialog since the judge's repairs.
- Frame rates.
- The landing test saw only 6 frames, because the machine was slow.

## `content.ts` (Event Calendar, accessibility list)
- **EN old:** `Without WebGL2 the held event is a plain frosted one.`
- **EN new:** `Without WebGL2 the panel under the days and the held event are plain and frosted.`
- **TR old:** `WebGL2 yoksa tutulan etkinlik düz, buzlu bir parçadır.`
- **TR new:** `WebGL2 yoksa günlerin altındaki panel ve tutulan etkinlik düz ve buzludur.`

I searched the other five pages' text for the words this work touches and found nothing untrue. No props changed.

## `AGENTS.md`
- **Date Picker, old:** `each over the unseen digits that give it its width`
- **Date Picker, new:** `each over the unseen digits that give it its width, or while it is empty over its hint, so that the gaps are even`
- **Time Picker, add:** `The blue in a column is one mark behind the rows (useMark), placed by counting rows of 40 px and moved with Listbox's STEPS and PAST; it stands in a data-glass-part of its own, because the way in moves that element's translate.`
- **Event Calendar, add:** `The days lie on one GlassPanel, and the board is cut 1 px inside it, or the sticky head would cover its line. Only events a line tall carry data-glass-pick: the light of a choice is as wide as it is high.`
- **Chart, after "3:1 on the page and the panel", add:** `on glass they go by its tone`

## Shared files and merging
- I need no changes in shared files.
- `TONE.neutral.wash` and `TONE.neutral.solid` follow the page and not the glass. I worked around that inside Event Calendar; other components on glass may want it fixed centrally.
- My own files are the six components and that one demo. The changes to `RangeSlider.tsx`, `glass-panel.tsx`, `glass-parts.tsx`, `glass-popup.tsx` and `.work/tools` in this tree are not mine.
- "Done" in the details demo keeps Popover's black button, since that part belongs to the original.
- My scripts and pictures are in `/home/user/liquid-glass/.work/out/dates/`.