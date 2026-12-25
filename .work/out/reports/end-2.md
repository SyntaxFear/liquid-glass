The `nav` family is repaired in `.work/trees/nav`: all nine components are done and nothing is committed. One change to know about first: Stepper's wells lost their glass caps, as STYLE.md's "Decided" section asks.

## Per component
- **Sidebar**
  - `plain` is a flush `GlassPanel` instead of the white `PANEL`; `glass` has corners of 26 (rows 14 + room 12).
  - The trigger is a 40 px `GlassButton`, and the small chevron a bare `GlassSoftButton`.
  - Rows are 40 px (were 36), 15 px type, corners 14, `current/10`, `data-glass-item`. Quiet words use `QUIET`.
  - A badge given a number rolls (`GlassCounter`). The folding sums are untouched.
- **Navbar**: actions, menu button and cross have `GlassSoftButton`'s look at 40 px. Sheet rows are `/10`. Links in the bar have no hover fill, as in Tabs.
- **Navigation Menu**: rows are `/10`, the card `/10 → /15`. The no-script panel is a frost, not white.
- **Breadcrumb**: the dots on glass are a `GlassSoftButton`. Colours are `INK`/`QUIET`, chevrons 60%.
- **Pagination**: the summary is `INK`, the gap dots 60%.
- **Stepper**: wells are `PLATE` with a fill that lands on `SPRING`, so there is no canvas per step. The default blue is `#1e6ef4` for wells and tube, so the white number reads. Pressing is 0.97.
- **Table of Contents**: corners 14, quiet words follow the glass, rows in the pill light up.
- **Toolbar**: tools are `/10`, pressed `/15`, with the kit's 0.97 press.
- **Action Bar**: no code change; it takes Toolbar's.
- **Demos**: the pagination list, breadcrumb fold, long contents and action-bar changes rest on `GlassPanel`.

## `kit-ok`
- **Navbar:** `softButton` classes, because they go on the user's element or ours.
- **Sidebar:** the group label and a row without `href` are rows; the rail is an edge one drags.
- **Pagination:** Tabs' own white highlight for `liquid`.
- **Stepper:** the kit's own check timing, as a transition.
- **Demos:** pages, a window or a board under glass (navbar ×3, navigation-menu-navbar, contents basic and pill, toolbar ×3, action-bar basic and photos); a picture that is pressed.

## Tests
- `consistent.cjs`: CONSISTENT. `tsc`: only the two known errors.
- `check.cjs`: CHECK PASS with `CHECKER=1`. Without it, it fails Stepper with "no demo", because no Stepper demo changed.
- `shoot.cjs`: all 24 demos pass in light, dark, phone and no WebGL.
- Behaviour: 54 of 54 pass (21 + 14 + 19). They cover click, keys, focus return, folding, dragging, the phone sheets, and reduced motion on Stepper and Toolbar. Scripts are in `.work/out/nav/scripts/`.
- My one mislabelled `eye.cjs` sheet was retaken; its captions now match.

**Not verified:**
- the cost of the `plain` sidebar's glass while a long page scrolls or it folds
- Firefox, Safari and RTL
- anything of these inside a `GlassDialog`
- a badge count rolling, and the no-script panel

**To judge:** the current row and a hovered one are the same grey, as the rulebook says. In dark, the `plain` sidebar is near black, which is `GlassPanel`'s own look.

## `content.ts`, old → new
- **Sidebar text**
  - EN `It is plain by default, since it is read all day.` → `By default it is a GlassPanel along the edge of the page, since it is read all day.`
  - TR `Varsayılan hâli düzdür, çünkü bütün gün okunur.` → `Varsayılan hâli sayfanın kenarı boyunca bir GlassPanel'dir, çünkü bütün gün okunur.`
- **Sidebar `variant`**
  - EN `A panel of the page, or a pane that floats 12 px from the edges.` → `A panel along the edge of the page, or a card that floats 12 px from the edges.`
  - TR `Sayfanın bir paneli ya da kenarlardan 12 px uzakta yüzen bir cam.` → `Sayfanın kenarı boyunca bir panel ya da kenarlardan 12 px uzakta yüzen bir kart.`
- **`GlassSidebarMenuButton size`**: EN `36 px, or 48` → `40 px, or 48`; TR `36 px ya da avatar` → `40 px ya da avatar`
- **`GlassSidebarMenuBadge`**
  - EN `A count at the end of the row;` → `A count at the end of the row, which rolls when it is given as a number;`
  - TR `Satırın sonunda bir sayı;` → `Satırın sonunda bir sayı, sayı olarak verilince yuvarlanarak değişir;`
- **`GlassSidebarTrigger`**
  - EN `The button that folds it and brings the sheet; or your own, a GlassButton: its class` → `The GlassButton that folds it and brings the sheet; or your own, a GlassSoftButton where it stands on glass: its class`
  - TR `Onu katlayan ve paneli getiren düğme; ya da kendi düğmen, bir GlassButton: sınıfı` → `Onu katlayan ve paneli getiren GlassButton; ya da kendi düğmen, camın üstünde duruyorsa bir GlassSoftButton: sınıfı`
- **Stepper signature**
  - EN `Radio Group's wells joined by Progress' tube:` → `Round plates joined by Progress' tube:`
  - TR `Progress'in tüpüyle birleşen Radio Group yuvaları:` → `Progress'in tüpüyle birleşen yuvarlak plakalar:`
- **Stepper `color` default**: `#3291FF` → `#1e6ef4`
- **Stepper accessibility**
  - EN `Without WebGL2 the wells and the tube are plain CSS.` → `Without WebGL2 the tube is plain CSS.`
  - TR `WebGL2 yoksa yuvalar ve tüp düz CSS'tir.` → `WebGL2 yoksa tüp düz CSS'tir.`

## `AGENTS.md`
- **Stepper:** `on the controls/ renderer: the wells are Checkbox's cap (useGlassCap) with the number and the check as plain DOM over it, the tube is` → `the wells are PLATE with a fill, plain DOM and no canvas; on the controls/ renderer the tube is`
- **Sidebar:** `hand-written and plain, with no host but the GlassCard of variant="glass"` → `hand-written, on one host: a GlassPanel, or the GlassCard of variant="glass"`

## Shared files
- `glass-panel.tsx`: please add `slack?: GlassLayerProps['slack']` and pass it to its `GlassLayer`. Sidebar would give it `SLACK`, as its glass variant already does, to save pictures of the page while it folds.
- `glass-menubar.tsx` (another family) still has `hover:bg-current/6`. Navigation Menu's words are now `/10`, so the two should match.

===== LATER REPORT (wins over the one above) =====

Stepper's glass wells are back and all the judge's repairs are in, in `.work/trees/nav`. Types show only the two known errors, `consistent.cjs` says CONSISTENT and `check.cjs` passes.

**Stepper**
- The wells are `useGlassCap` again and sit next to Checkbox and Radio Group as one family in light, dark and phone.
- I kept the `#1e6ef4` blue, the 0.97 press and the word colours. The fill now runs on the cap's own spring; my `SPRING` fill went with the plate.
- In the vertical stepper, a press pulled the well about 2 px off its tube, so the row now shrinks towards the well.
- Behaviour 10 of 10; all three demos passed `shoot.cjs`, before that last small fix.

**Judge's repairs**

| Where | Change | Measured |
| --- | --- | --- |
| Sidebar, glass | `tintAmount="tinted"` | group name 4.55:1 in dark, 6.01:1 in light |
| Sidebar, folded group | hairline instead of the chevron, comment corrected | still a named button, folds with Enter, width 64 |
| Sidebar, plain | `SLACK` passed to `GlassPanel` | see "Not tried" |
| Sidebar demo, dark | `dark:border-transparent` on the frame | one line in the picture |
| Table of Contents, open pill | blue on the words only | wash is grey in both themes |
| Toolbar, red in dark | `red-300`, tone pair too | Delete 5.07:1 in Toolbar; 3.09:1 at worst over Action Bar's photos, at four scroll positions |
| Action Bar | count at full strength | 6.03:1 at worst in dark |

Navigation Menu's words already hover at `current/10` in its own bar. In a Navbar they have no hover fill, like the links beside them.

Two margins are thin: the 4.55 and the 3.09 were measured only over the demos' colours, so a brighter background could fall below the limit.

**Stepper docs corrections**
- **Still stands in `content.ts`:** `color` default `#3291FF` → `#1e6ef4`.
- **Dropped:** the signature and the "Without WebGL2" line (EN and TR), and the Stepper line for `AGENTS.md`. The current texts are right again.
- My Sidebar corrections all stand.

**Not tried**
- What `SLACK` saves while the plain sidebar folds or the page scrolls.
- The well's position in the vertical stepper under RTL.
- Firefox and Safari.

===== LATER REPORT (wins over the one above) =====

Round two is done in `nav2`, and nothing is committed. Types show only the two known errors, `consistent.cjs` says CONSISTENT, and `check.cjs` with `CHECKER=1` passes.

**Breadcrumb**
- With `variant="glass"` the body keeps its own `GlassLayer`. The menu grows out of a `bare` anchor inside the dots and opens 8 px under the body.
- 18 of 18 pass in light, dark and reduced motion: the trail stays the same size while open, and closing, Enter, arrows, Escape and focus return work. The demo's comment is corrected.
- **`AGENTS.md`**, old: ``` `variant="glass"` is Button Group's body and, with levels folded, the menu's anchor (`GlassPopupAnchor`) in place of its GlassLayer; ```
  - New: ``` `variant="glass"` is Button Group's body, which keeps its glass while the menu is open: the menu grows out of a `bare` GlassPopupAnchor in the dots, as Toolbar's, and `edge` in `sizes` is the way from the dots to the body's edge, so change it with `dots`; ```
- **`content.ts`**:
  - EN `With levels folded, all of that glass grows into the menu and comes back.` → `With levels folded, the menu grows out of the three dots and the trail stays.`
  - TR `Katlanan düzey varsa o camın tamamı menüye büyür ve geri döner.` → `Katlanan düzey varsa menü üç noktadan büyür, yol yerinde kalır.`

**Small ones**
- **Stepper:** `kit-ok` on the exclamation mark, and the panel's fade is `duration-150`.
- **Table of Contents:** `kit-ok` on the ring. Both scrolling lists are now `GlassScrollArea`; following, pressing and focus pass (6 of 6). A long list now has faded ends and a slim thumb.
- **Navbar:** `kit-ok` on the two lines and on the shadow. `GlassCard` has no edge on a white page before the glass draws.
- **Sidebar:** `kit-ok` on the icon and on the list. The `nav` is itself what scrolls, and 64 px leaves no room for a thumb.
- **Toolbar:** `kit-ok` on the hover fill.
- **Navigation Menu:** the old panel leaves on the kit's curve; one panel still gives way to the next (1 of 1).

**Not tried:** Firefox, Safari, RTL, and the breadcrumb's `sm` and `lg` menu distance, which is calculated but not measured.

===== LATER REPORT (wins over the one above) =====

The last list is done in `.work/trees/last`; nothing is committed. Types show only the two known errors, and `check.cjs` with `CHECKER=1` passes. `consistent.cjs` was clean before its 12:36 update. Its new rules now flag 11 lines in files I touched, none written by me: 3 turning chevrons, 4 crosses, 2 search icons and 2 demo blues. I left them for you to assign.

**A. Scroll bar**
- **Cause:** nothing was still growing. The rows rise 6 px as they arrive, the browser counts that as more to scroll, and UI SDK never measures again.
- **Fix:** `GlassScrollArea` shows no bar until things have arrived, then has UI SDK measure again. This holds for any popup.
- **Tested:** no bar at any time in the pill (desktop, phone, reduced motion); a list that really overflows keeps its bar. The demo's corners are 20.

**B. Hover:** the three quiet links go from 0.7 to 1 in light and dark. My search of the kit found no others.

**C. Motion**

| Item | Result |
| --- | --- |
| 1 Date pickers | Range without presets now starts its queue at 0. Date Picker without presets has the same edit but no demo, so it is untested. |
| 2 Folds | New `FOLD_QUICK` in `glass-alert.tsx`; 0.25 s open and 0.2 s shut measured in Sidebar, only the opening in Data Table. |
| 3 Kanban | Shuts in 0.2 s, to 48 px. |
| 4 Emoji disc | Travels on `glide`, about 4 px past its place. |
| 5 Window pill | Presses to 0.97; its glass does not swell by itself. |
| 6, 7, 9 Curves, reaction, `SLIDE` | Edited as asked, not timed. |
| 8 Numbers | File Upload and Rating roll. A read-only Rating stays plain, as tables have hundreds. A Message count gets its drums only once somebody points at or focuses it. |
| 10 Sidebar edge | No `title`, only `aria-label`. |

**D.** Phone Input's search hairline already measures the same as Select's (1 px, 10%, 20 px in), so I left it. Filters is `-ms-1`.

**`content.ts`, `GlassSidebarRail label`**
- EN `and what it says when the pointer rests on it.` → `and its name (aria-label).`
- TR `ve işaretçi üstünde durunca söylediği.` → `ve adı (aria-label).`

**`AGENTS.md`, add**
- Alert: `FOLD_QUICK` is the same fold in Tree View's times, for what opens and folds again and again (Sidebar, Data Table).
- Scroll Area: what rises into place counts as more to scroll for a moment; `data-arriving` hides the bar until it stands still, then a `scroll` event has UI SDK measure again.
- Message: a reaction's count is plain text until somebody is near it, because a drum is a dozen elements a digit.

**Not tried:** Firefox, Safari, RTL, and the cost at a thousand messages (I avoided it rather than measured it).

===== LATER REPORT (wins over the one above) =====

All nine are done in `.work/trees/end`; nothing is committed. Types show only the two known errors, `consistent.cjs` says CONSISTENT, and `check.cjs` with `CHECKER=1` passes.

1. **Fold:** under reduced motion the Sidebar group now goes 124 → 0 px after its fade and opens again at once. The slow `FOLD` doesn't need this: by reading the code, every place that uses it takes the part out of the page afterwards or, in Item, puts it back.
2. **Pill's quiet rows:** 0.7 at rest and 1 on hover, light and dark. I found no other row in a popup with this fault; Select's and the field lists' group names already use `--glass-base`.
3. **Scroll bar:** none when the pill is opened by a script.
4. **Questionnaire:** blue is `/8` and `/14`; the chosen row looks right in light and dark.
5. **Attachment:** the warning also came from rows, so both are fixed, and a development build is silent on all three demos.
   - The tooltip now belongs to the part that carries the name, not the box around it. A row nobody can press is a `group` with the file's name.
   - This needed one change in `glass-lightbox.tsx`: `GlassLightboxImage` now accepts a `ref`. Tooltip, lightbox, focus return and retry all work.
6. **Item:** at 320 px no word breaks and nothing scrolls sideways in its three demos. Both `actions` and `meta` go under the words when space runs out ("Language" still broke beside "Português"). At 390 px nothing moves.
7. **Prose:** the sheet rule alone was not enough, because GlassProse's own `max-w-[65ch]` overrides it (page 327 px wide). Its default is now `min(65ch,100%)`, and the page is 320. A `max-w-*` of the user's own still wins over the sheet.
8. **Video Player:** the caption values are now `captions-…`, not an `id`, which could repeat with two players on a page. No warning, and the second track can be chosen.
9. **Copy Button demo:** the `<pre>` stays left-to-right on a right-to-left page.

**`AGENTS.md`**
- Attachment, old: `The tooltip stands beside the list, never in it.` → add: `Its trigger is the part that has the file's name (the picture, the button, a row's group), never the list item, so the name is said once.`
- Item, add: `actions and meta wrap under the words where those would have less than 7 or 5rem.`

`content.ts` needs no change.

**Not tried:** Firefox, Safari, a real screen reader, and `FOLD_QUICK` under reduced motion in Data Table.