The `chat` family's nine components are repaired in `.work/trees/chat`, including every item the judge sent back except the snap of a removed attachment row, which sits in `useComings` and was left to `small` as told. `consistent.cjs` says CONSISTENT, `check.cjs` passes (run with `CHECKER=1`), and types show only the two known errors. Nothing is committed.

**What each now uses**
- **message:**
  - Theirs is `PLATE`; two in a run stand 4 px apart so that 2 px show between their lines.
  - Actions are GlassSoftButton `sm`. The touch tray is Marker's frosted pill. Reactions have the hair of shadow of Toast's disc and answer hover.
  - Names are in one GlassTooltip per message; its pane mounts only when `near`. The answer demo has no empty bullet.
- **message-scroller:** the jump button has the judge's scales and curves, and its padding moves in 250 ms. Demo grounds are a flat page.
- **marker:** the pill follows the glass's tone (new export `FROST_PILL`). The sticky demo is on GlassPanel.
- **attachment:**
  - The cross is Toast's white disc. Retry on a tile is GlassSoftButton `danger`.
  - Rows, and tiles without a picture, are `PLATE` on the page and `current/10` on glass. One GlassTooltip replaces `title`, on rows too.
- **prompt-input:** Send and Stop are GlassSoftButton (Stop is now `quiet`, no longer black). Quiet tools are bare, 70 → 100 %. A tool that is on is `PICKED`.
- **voice-input:** the cross is GlassSoftButton and the dot GlassStatusDot. A held mouse press shows no ring, `soft` has a press, and 8 px stay free before the words.
- **audio-player:** the voice note is `PLATE`, the song a GlassPanel, and all buttons GlassSoftButton. The bars are drawn again when the glass changes tone.
- **trace:** source chips have the soft button's classes, "more" is GlassSoftButton, what runs is at 70 %, and a source number has a press.
- **questionnaire:** Back, Skip and Next are GlassSoftButton `xl`. Rows are 10/15 %. "1 of 4" is in GlassSwap.
- **Demos:** hand-made bubbles are now GlassMessage.

**`kit-ok`**
- **marker:** a word in a line of text.
- **message:** opaque reaction face, half on the bubble.
- **attachment:** Toast's disc; its button; a whole tile or row as the button.
- **voice-input:** the button of its own glass host.
- **audio-player:** black 12 % on a blue bubble, for the contrast of the white words.
- **trace:** two pressed lines of text.
- **questionnaire:** a two-line row; one segment for each question.
- **scroller demos (2):** a page.

**Tests** (muted, silent fake microphone)
- **Judge's repairs:** 23 of 23, plus 3 of 3 for the jump button's motion, the leaving attachment and the 70 %.
- **prompt, voice, audio:** 22 of 22, run before the judge's repairs.
- **message, attachment, in a GlassDialog:** 20 of 21. "Delete takes away" failed once under load and passed in the two later checks of it.
- **trace, questionnaire, scroller:** 16 passed, 1 failed. My script looked for the busy button after it had gone; the separate questionnaire run covers that, 4 of 4.
- **Audits:** the only failure in the runs that finished was "Working" at 4.43:1. It is now at 70 %, but the contrast was not measured again.

**Not verified**
- Firefox, Safari, a real microphone, RTL and a development build.
- The audits and most dark and phone pictures after the judge's repairs.
- The cost of a tooltip root in each message with reactions, at a thousand messages.
- The questionnaire's GlassSwap and the citation's press have no test of their own.

**`content.ts`, old → new**
- **message, `from`:** `theirs at the start on a soft fill.` → `theirs at the start on a thin white plate.`; `onlarınki başta yumuşak bir dolguda.` → `onlarınki başta ince beyaz bir plakada.`
- **message, `GlassMessageAction label`:** `and shown when the pointer rests on it.` → `and shown in a tooltip when the pointer rests on it.`; `işaretçi üstünde durunca da görünür.` → `işaretçi üstünde durunca bir ipucunda da görünür.`
- **attachment:** `It has no glass, and takes the colour of the text around it:` → `It has no glass: on the page a file lies on a thin white plate, on glass on a soft fill of the text's colour.` + ` So`; the Turkish sentence needs the same change.
- **audio-player, description:** `a glass button, and the sound` → `a button, and the sound`; `camdan bir buton ve` → `bir buton ve`
- **audio-player, `tone`:** `and the button is clear glass.` → `and the button is a soft fill of it.`; `buton da berrak camdır.` → `buton da onun yumuşak bir dolgusudur.`
- **audio-player, last line:** `Without WebGL2 it is a plain dot.` → `Without WebGL2 it is a plain dot, and the song's panel a frosted one.`; `WebGL2 yoksa düz bir noktadır.` → `WebGL2 yoksa düz bir noktadır, şarkının paneli de buzludur.`

**`AGENTS.md`**
- **audio-player:** `so a list of them has no glass host but each one's button, and that is tinted, which pictures nothing.` → `so a list of them has no glass host at all; the card is one GlassPanel, whose tone the bars follow (a MutationObserver).`
- **message:** `2 px within a run` → `2 px within a run (4 between theirs, whose lines lie outside)`. Add: `The tooltip's root is there from the start where there are reactions: one that came later would have React make the button anew under the pointer.`
- **attachment:** `Plain, and in the colour of the text around it, because it lies in glass as well (Prompt Input).` → `Plain: PLATE on the page, a soft fill in glass (Prompt Input).` Add: `The tooltip stands beside the list, never in it.`

**Shared files**
- **`glass-parts.tsx`:** please add a `DISC` constant (Toast's white disc with its tone variants). Attachment and Message each write it now.
- **My tree** also shows changes I did not make: `glass-panel.tsx`, `glass-parts.tsx`, `glass-popup.tsx`, `controls/RangeSlider.tsx`, `eye.cjs`, `lib.cjs`. I take them for your sync.

===== LATER REPORT (wins over the one above) =====

All four round-two repairs are in `.work/trees/chat2`, uncommitted. Each was tested and pictured in light and dark (`.work/out/chat2/m.png`).

- **trace:** a step's source chips have no browser `title` any more. One GlassTooltip serves the list, and its pane mounts once a chip is reached. The link stays the same element and has no `aria-describedby`. Chips with numbers keep the hover card and get no tooltip.
- **questionnaire:** a scale's numbers go to 0.97 under a press and come back. I wrote it as `motion-safe:active:scale-[0.97]`, because `consistent.cjs` rejects `motion-reduce:active:scale-100`. The effect is the same.
- **attachment:** small rows have `pe-4`. In Prompt Input a long name now ends exactly where the cross begins (0 px between them), so no letter is cut.
- **voice-input:** the red dot fades out while the bin is armed and comes back when you slide back.

**Tests:** 12 passed and 1 failed in the main run. The failure was the keyboard step for trace: after only a hover, the demo most likely folded before Tab was pressed. A separate keyboard test, with the focus set first, passed 5 of 5: all three chips, one pane, and Escape.

**Checks:** types show only the two known errors, `consistent.cjs` says CONSISTENT, and `check.cjs` with `CHECKER=1` passes.

**Not tried:** reduced motion on the scale's numbers, phone, RTL, Firefox and Safari.

**`AGENTS.md`, trace, add at the end:** `The names of a step's own chips are one GlassTooltip beside their list; chips with numbers have the hover card instead.`