The small family is repaired in `.work/trees/small`, uncommitted. Knob and Split Button components are unchanged. No other family's files or shared files were edited.

## What each component uses now
- **Toggle, Toggle Group:** the colour runs in over 250 ms on the kit's curve and out in 150 (was 320 / 200). Word colour changes in 150.
- **Split Button:** already built from Button Group and Dropdown Menu; looked at open.
- **Floating Action Button:** `sm` is GlassButton's `lg`, 48 px (was 44). Both demos rest on GlassPanel.
- **Copy Button:** `soft` is GlassSoftButton itself; height, fill, type, padding and corners measured equal. The check is `Glyph`. `text` has round ends and lights the glass.
- **Chip:** with no tone it is Search's chip: 28 px, 13 px type, 10 px of room (8 before an icon), fill 10%, 15% hovered. Press is 0.97 and lights the glass. Its cross is bare.
- **Kbd:** a `PLATE` with the surface's own words (was a white cap with a lip). Type is 12 and 13 px.
- **Avatar:** only the figure's opacity (75 to 70). The glass demo rests on GlassPanel.
- **Avatar Group:** "+7" is a `PLATE` with the row's notch. As a button it has hover, press and light.
- **Rating:** the light over the stars is gone, because the rulebook forbids a light of one's own; the swell stays. Colours follow the glass, and the focus ring is round.
- **Knob:** row demo rests on GlassPanel.
- **Choice Card:** each plain card is a GlassPanel, and a quiet fill inside a dialog. No hover wash: I tried 5% and the card sank into the page.
- **Radio Group:** `LABEL`, `INK` and `QUIET` in place of fixed greys, so its description is slightly darker than Checkbox's (`neutral-500`).

## `kit-ok`
- **Toggle:** neutral tone is solid white on a dark page.
- **Floating Action Button:** 56 px, because 64 would hide a row of a phone's list.
- **Copy Button `text`:** a pressed word that wraps with its sentence.
- **Chip:** the main button fills the capsule; the cross is 16 px (24 to press) in a chip of 28.
- **Avatar:** the white bar on the "busy" dot.
- **Avatar Group:** the number is a disc the size of the avatars.

## Tests
- `consistent.cjs`: CONSISTENT. Types: only the two known errors.
- `check.cjs`: with `CHECKER=1`, CHECK PASS for the 12. Without it, 5 fail with "no demo named…", because it only counts changed demos. Radio Group gets the type check only.
- `shoot.cjs`: 124 of 128 audits pass. The other 4 are the disabled "Pickup" in `radio-group-row` (2.48:1, 3.83:1 dark), dimmed to 40% as the rulebook says. I left it.
- **Behaviour:** 48 of 49 pass in the final runs (mouse, keys, focus return, disabled, reduced motion, inside a GlassDialog). The miss is "check is drawn", read after the button had probably gone back to Copy; a separate run read the check drawn (dash 25 px, offset 0).
- The state pictures mixed up with the `lists` builder's tree were all taken again.
- **Not verified:** Firefox, Safari, right-to-left, smoothness, a development build. Knob had no behaviour test. Filters, Tags Input, Multi Select, Prompt Input, Description List, Code Block, Command and Questionnaire use these parts and were not looked at: chips are 4 px narrower, and the small Copy is `font-medium` with less padding.

## `content.ts`, old → new
- **Toggle, EN:** `in 320 ms, and goes back into the point of the next press in 200` → `in 250 ms, and goes back into the point of the next press in 150`
- **Toggle, TR:** `320 ms içinde yayılır` → `250 ms içinde yayılır`; `200 ms içinde çekilir` → `150 ms içinde çekilir`
- **Floating Action Button size:** `44 or 56 px.` → `48 or 56 px.`; `44 ya da 56 px.` → `48 ya da 56 px.`
- **Copy Button:** `a quiet fill, never glass on glass` → `a GlassSoftButton, never glass on glass`; `sakin bir dolgu, cam üstüne cam asla` → `bir GlassSoftButton, cam üstüne cam asla`
- **Kbd signature:** `a cap goes down by its own lip` → `a cap darkens and goes down by a pixel`; `kapak kendi kenarı kadar iner` → `kapak koyulaşır ve bir piksel iner`
- **Kbd `listen`:** `, and its lower lip with it.` → `, and darkens.`; `1 px iner, alt kenarı da kaybolur` → `1 px iner ve koyulaşır`
- **Rating description:** `swells on a spring while a soft light runs over the ones before it` → `swells on a spring and settles`; `yay gibi şişerken öncekilerin üzerinden yumuşak bir ışık geçer` → `yay gibi şişer ve yerine oturur`
- **Rating, reduced motion:** `no star swells and no light runs` → `no star swells`; `yıldız şişmez, ışık geçmez` → `yıldız şişmez`
- **Choice Card:** `The cards are plain panels, since they are mostly read.` → `Each card is a GlassPanel, frosted enough to read on.`; `Kartlar düz panellerdir, çünkü en çok okunurlar.` → `Her kart bir GlassPanel'dir: üzerindeki yazı rahat okunacak kadar buzlu.` (escape the `'`)

## `AGENTS.md`
- **copy-button:** `a soft fill of Button Group's item heights` → `a GlassSoftButton`. Replace the last sentence with `The check is Glyph in a span with data-glass-draw, whose dash the path inherits.`
- **chip:** add `With no tone it is Search's chip (GROUND).`
- **avatar-group:** add `The number is a PLATE one px inside its box, or the notch's mask would cut its line.`
- **choice-card:** add `Each plain card is a GlassPanel; its focus ring needs outline-solid, because the panel sets outline-none.`

## Shared files and tools
- No shared component needs a change.
- `eye.cjs` writes `.eye0.png`… to one shared place, so builders running at once get each other's pictures. Fix: add `process.pid` to that name.

===== LATER REPORT (wins over the one above) =====

All repairs from both judges are in `.work/trees/small`, uncommitted. `consistent.cjs` says CONSISTENT, and types show only the two known errors.

**First judge**
1. **`useComings`:** a leaving chip or row now keeps the width it had (`w`, `maxWidth: 'none'`). Sampled on every frame, it held:
   - long chip: 240 px
   - `w-full` chip: 240 px
   - long tag in Tags Input: 217 px

   Under reduced motion it is gone at once. File rows, Filters and Multi Select use the same function but were not tried.
2. **Avatar:** `kit-ok` is on the 10 and 11 px initials, on the 10 px letters of a badge, and on the "+5". The tick is `Glyph` check. The three demos' panels have the usual 20 px corners.
3. **Split Button:** the chevron has the usual stroke of 2. The list opens and Escape gives the focus back.
4. **Copy Button:** it now also keeps room for `errorLabel`. A refused copy stays 180 px wide.
   - **Side effect:** a button with a short label is wider at rest. The small "Copy" in a panel's head now has clear space on both sides, because it holds "Not copied". A shorter default `errorLabel` would narrow it; I left the word alone.

**Second judge**
- **Rating:** `data-glass-pick` is on the stars unless `readOnly`. The box round a star is square (32 px at `md`, 40 at `lg`), so the focus ring is a circle 2 px off. The row at `md` is still 32 px tall, and press, arrow key and taking the score away work.
- **Choice Card:** the focus ring is 2 px off, seen in a picture.

**Tests:** three targeted runs, all passing (7, 4 and 7 checks). I looked at new pictures of the changed demos, mostly in light only. My earlier test files were started again but stopped before they gave a result, so they do not count for this round.

**Not tried:** Firefox, Safari, right-to-left, and the new `glass-parts`, `glass-popup` and `glass-panel` beyond these tests.

**`content.ts`, one more correction (Copy Button)**
- **EN:** `The button has room for both words from the start` → `The button has room for all it may say from the start`
- **TR:** I did not look up the Turkish sentence; it needs the same change.