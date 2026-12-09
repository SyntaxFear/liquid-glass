The `feedback` family is repaired in `/home/user/liquid-glass/.work/trees/feedback`: 9 component files and 10 demos changed, nothing committed. All checks pass.

**Per component**
- **alert**: actions and close are `GlassSoftButton` (32 px quiet, 28 px bare). `plain` is now `PLATE` with the tone's wash over it (before: a flat wash with no edge). Second lines are 70% of the alert's own words, because a page grey was faint on the dark washes. The demo list is on `GlassPanel`.
- **banner**: close and pause are bare `GlassSoftButton`s, and pause/play changes with `GlassSwap`. Messages fade in 150 ms (was 100). On a `tone` the marks are at 100%, because 70% falls under 3:1. The "Show again" demo button is a `GlassButton`.
- **empty-state**: `sm` actions are `GlassSoftButton` (`solid` or `quiet`). It no longer imports Alert.
- **skeleton**: the bars are `current/10` (was 12). Demos use `GlassPanel` and concentric corners.
- **collapsible**: the row has 14 px corners, 14 px side room, a `current/10` hover and `data-glass-item`. The chevron is Accordion's (down, turns over in 200 ms, 60%). Read more is a 28 px `GlassSoftButton` with `GlassSwap` (was a blue text link).
- **Progress**: label and figure use `INK` and `QUIET`, so they are right on glass. The fallback fill takes 250 ms.
- **progress-circle**: the figure at `md` is 12 px (was 11).
- **top-loading-bar**: it runs out, and steps to a known value, in `SLIDE`'s 250 ms (were 220 and 400). The demo's nav is soft buttons.
- **spinner**: only the fallback droplet's shadow changed, to the kit's. The top bar's bead got the same.
- **separator**: read and looked at, nothing to change.

**`kit-ok`**
- Banner: its action is darker, not lighter, on a flat colour, to keep white words at 4.5:1.
- Empty State: the float (2 lines) is its own motion.
- Progress Circle: the fill spring; and 10 px for "100%", because the ring has 31 px of room.
- Top Loading Bar: the creep.
- Demos banner-basic, banner-messages, top-loading-bar-basic and -known: each stands for a page.

**What changes for other families**
- `GlassAlertAction` (also `GlassItemAction`) is `GlassSoftButton`, with all its props. A `bg-*` of the caller's no longer removes the soft fill; nobody in the repo passes one except Banner.
- `CLOSE` is now `softButton('sm', 'bare', true)`: 70 → 100%, no hover fill, icon 14 px. Its element needs `data-glass-pick=""`.
- Floating Window: drop `opacity-80` from `` `${CLOSE} opacity-80` ``. File Upload: drop `disabled:cursor-not-allowed disabled:opacity-30`.
- Under a finger, the close button's press area is 32×44 px (was 44×44).

**Tests**
- `consistent.cjs` says CONSISTENT. `tsc` shows only the known `dialog-lab.tsx` errors.
- `check.cjs` passes with `CHECKER=1`. Without it, it fails spinner, separator and progress-circle only because their demos are unchanged.
- `shoot.cjs`: 27 demos × 4 (light, dark, phone, no WebGL), all audits pass.
- Behaviour, first run: 36 of 38 pass. The two failures, "alert closes by key" and "bar gone", were fixed waits too short for the loaded machine.
- Behaviour, second run: 10 of 10 pass, those two included. The dialog tests used a temporary fixture, since removed; after them I only changed the alert's second-line colour.

**Not verified**: Firefox, Safari, RTL, frame timing, the "100%" figure at `md`, and other families' components after the `CLOSE` change. A side-by-side with an open Toast was not made: its demo only shows its buttons.

**`content.ts`, old → new**
- Alert signature: `A quiet wash of one colour with its mark;` → `A plate with a quiet wash of one colour and its mark;`. TR: `Tek renkten sakin bir zemin ve işareti;` → `Tek renkle hafifçe boyanmış bir plaka ve işareti;`
- Alert text: `a wash of its tone, the tone\'s mark, and soft buttons` → `a plate with a wash of its tone, the tone\'s mark, and soft buttons`. TR: `tonundan bir zemin, tonun işareti ve yumuşak butonlar` → `tonuyla hafifçe boyanmış bir plaka, tonun işareti ve yumuşak butonlar`
- Alert `variant` row: `A quiet wash of the tone, or` → `A plate with a quiet wash of the tone, or`. TR: `Tonundan sakin bir zemin ya da` → `Tonuyla hafifçe boyanmış bir plaka ya da`
- Alert, new row after `GlassAlertAction asChild`: `{ name: 'GlassAlertAction variant / size', type: '\'quiet\' | \'bare\' | \'solid\' | \'danger\' / \'sm\' | \'md\' | \'lg\' | \'xl\'', default: '\'quiet\' / \'md\'', description: t('GlassSoftButton\'s: `solid` for the one that is meant; 28, 32, 40 or 48 px.', 'GlassSoftButton\'ınkiler: asıl buton için `solid`; 28, 32, 40 ya da 48 px.') },`. `check.cjs` looks for `size` in `glass-alert.tsx`; its JSDoc has it.

**`AGENTS.md`, old → new**
- Alert: `hand-written and plain, React alone; only` → `hand-written, on PLATE with the tone's wash as an element over it, React alone; only`
- Alert: `` `GlassAlertAction` is also the soft pill of Banner and of a small Empty State `` → `` `GlassAlertAction` is GlassSoftButton, and Banner's action is it at 28 px; `CLOSE` is its bare circle as classes, for a part of UI SDK that is the button ``
- Collapsible, add: `The chevron is Accordion's (down, turned over in 200 ms); Read more is a GlassSoftButton, because the text may lie on glass.`

**Shared files**: no changes needed. `.work/tools/eye.cjs` and `lib.cjs` show as modified in this tree; I did not edit them. Pictures are in `/home/user/liquid-glass/.work/out/feedback/`.

===== LATER REPORT (wins over the one above) =====

All six repairs are in `/home/user/liquid-glass/.work/trees/feedback`, nothing committed. `consistent.cjs` says CONSISTENT, `check.cjs` passes, and `tsc` shows only the two known `dialog-lab.tsx` errors.

1. **Alert, glass**: `tintAmount="tinted"`, and the description is at full strength on glass. Contrast at the worst pixel under each text, the same in light and dark:

   | Text | Desktop | Phone |
   | --- | --- | --- |
   | Red alert, title | 4.74 | 4.51 |
   | Red alert, description | 6.39 | 4.63 |
   | Red alert, button | 6.53 | 5.21 |
   | Blue alert, title | 5.10 | 4.57 |

   - The yellow disc is at `-top-20 -left-6` and looks right.
   - I also darkened the demo's teal disc (`#30b0c7` → `#2596ab`), because the blue title was 4.39 on a phone. The phone margins are thin.
2. **Collapsible**: `min-h-0` added. In `glass-collapsible-button` the height used to stay at 132 px until about 300 ms, then jump to 0. Now it goes 132, 88, 52, 31, 19, 12 … 0 in about 200 ms. It also opens under reduced motion.
   - **Trace** closes smoothly in `glass-trace-tools`, and in `glass-trace-basic` both while running and when done. One earlier `glass-trace-basic` sample showed no movement for 600 ms. I think my click fell on its own automatic folding, but I did not prove that; two controlled runs were fine.
3. **Skeleton on glass**: `#174833` alone left the numbers at 3.79 over the blue disc and "Time" at 4.35. I also changed the blue disc to `#0a5fd6` and lowered the pale dome by 16 px. Now labels are 4.97 and numbers 5.95, in light and dark.
4. **Demos**: all done as you listed.
   - The spinner's check is `Glyph` in `TONE.green.text`, with "Sent" kept for screen readers.
   - The empty places in `glass-top-loading-bar-known` are `bg-current/5`.
5. **Progress without WebGL2**: `glass-breathe` runs (tested), with `GlassStyles` on the page. The width transition has the kit's curve; I did not sample it.
6. **Top bar's bead**: I compared -4, -2 and 0 px and chose `top-0`. The bead is whole and hangs from the edge; at -4 its top was cut flat, at -2 a little.

**Not tried**: I stopped the last picture and audit run as you asked, so the spinner, separator, progress-circle and `glass-top-loading-bar-known` demo changes have no picture or audit after the change. The new `bg-blue-600` contrast is not measured either. Firefox, Safari and right-to-left are still untested.

**`AGENTS.md`**, add to Collapsible: `The panel keeps min-h-0: in a flex column it would otherwise stay as tall as its content and go all at once.` No other docs or shared files need a change.