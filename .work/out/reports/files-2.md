All eight components and `glass-file.tsx` are repaired in `trees/files`, including the judge's list, and nothing is committed. `consistent.cjs` says CONSISTENT, `check.cjs` passes, and types show only the two known `dialog-lab.tsx` errors.

**What each now uses**
- **file-upload:**
  - The rows rest on one GlassPanel (corners 14, thumbs 6), which is a quiet fill inside a dialog.
  - Retry is a GlassSoftButton `sm` beside the ×. The × uses `softButton('sm','bare',true)`, so Alert's `CLOSE` is no longer used here.
  - The avatar's badge is `CORNER_DISC`, centred on the picture's edge; the arrow is Glyph `upload`; the `lg` corners are 28.
- **glass-file:** pictures fade in 150 ms.
- **image-cropper:** the pill sits 8 px in and is concentric with the stage. There is a white/8 ring on the stage, Glyph `rotate`, and 150 ms for the grid. The dialog demo's stage was already 24, concentric with the pane, so I left it. In that demo the pill is 4 px off concentric.
- **signature-pad:** three GlassSoftButtons and Glyph `undo`. When disabled, the buttons no longer dim twice.
- **rich-text-editor:** the bubble's tools are `softButton('md','bare')`, filled when on. The address row uses GlassSoftButton. Glyph `undo` is in; the address placeholder is at 60.
- **editable-text:** the pencil is a GlassSoftButton, and the hover ground is 10 instead of 6.
- **emoji-picker:**
  - The hand, skin tones and kinds are GlassSoftButton. The kinds are 28 px with a 4 px gap.
  - It now uses GlassEmptyState, `FIELD_BOX`/`FIELD_TEXT`, `data-glass-part` and `BUTTON_FALLBACK`.
  - The demo's white bubble is now a GlassMessage.
- **color-picker:** the format button is a GlassSoftButton and the pipette is `softButton('lg')`. It also uses `FIELD_BOX`, `data-glass-part` and `BUTTON_FALLBACK`.
- **filters:**
  - The chip's parts, "and" and "Clear all" are bare soft buttons; the pane's operator is a quiet one.
  - Fields are `FIELD_BOX` with a 14 px icon.
  - Wrapped rows stand 12 px apart under a finger (16 at `sm`).
  - I fixed a focus ring of my own that the chip cut off.
  - The demos use GlassPanel and GlassCodeBlock.

**`kit-ok` (5)**
- file-upload: the running dashed line; UI SDK's remove part is itself the button (twice).
- image-cropper: white handles over a picture.
- rich-text-editor page demo: the box stands for a page.

**Tests**
- **Final code:** t1 (upload, avatar, signature) 18 pass; t2 (editor, emoji, filters, colour, editable, cropper) 26 pass; t8 (fields, colour parts arriving) 4 pass. One t1 run timed out loading the page under load; the rerun passed.
- **Before the judge's edits:** t3 (disabled, dialog, phone) 12 of 13. The miss was focus returning after a dark dialog closed. It was timing: t4 repeated it with a proper wait and passed all 12 checks. t6 (wrapped rows) 2 pass.
- **Audits, also before those edits:** 99 of 100. The miss is contrast 4.09 on "❤️" in Message's reaction pill in dark. It is an emoji, so a false alarm.
- **Glass on glass in Filters:** proved on a private copy with the `lists` Listbox and `dates` Calendar. The options pane holds 0 canvases and 0 hosts, and its first row is 8 px under the header, in light and dark. The number and search panes work too.
- **Emoji heading:** it is no longer marked as a choice, and a picture taken during the press shows no flood of light.

**e2.py:** it had already run before it was deleted. I checked the diff, and nothing was missing.

**Not verified**
- The merged result beyond that Filters test. The calendar pane was never opened with the `dates` Calendar.
- Full audits after the judge's edits; I stopped mine as you asked.
- Undo under RTL in Signature Pad: the check there asserts nothing. It is proved in the editor, with the same Glyph.
- Firefox, Safari, and motion frame by frame.
- Reduced motion was tried only on a file row and the reaction bar.

**Where I followed the original over the rulebook**
- What one types in is 16 px on phones and 14 from `sm` up, as in the original's Input.
- The editor's own placeholder stays at 50, as in Textarea.

**`content.ts`:** no props table changed. Optional, file-upload description:
- EN: `the files stand under it as rows, each` → `the files stand under it as rows on a panel of glass, each`
- TR: the same addition, `cam bir panelin üstünde satırlar olarak`. I did not look up the exact Turkish sentence.

**`AGENTS.md`**
- file-upload, after "not with a `gap` of the column.", add: `The rows lie on one GlassPanel whose room is the list's inside it: a panel with room of its own would not fold to nothing.`
- emoji-picker, at the end, add: `The pane's three blocks are data-glass-part, not data-glass-item: only a cell is a choice.`
- image-cropper, at the end, add: `The controls stand 8 px in, so their pill runs round the corner of the stage (28).`

**Shared files:** I need nothing more. The changes to panel, parts, popup, RangeSlider and the `.work/tools` files in my tree are not mine.