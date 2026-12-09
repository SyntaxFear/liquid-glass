# Family `over`: all ten components repaired, judge's list done

Nothing is committed. Types show only the two known `dialog-lab.tsx` errors. `consistent.cjs` says CONSISTENT. `check.cjs` passes, but only with `CHECKER=1`: without it, it stops on "no demo named glass-command-basic" because I didn't change that demo.

**One accident to know about.** At about 10:36 UTC I ran `mv <my fixture> /dev/null`, which replaced the machine's `/dev/null` with a regular file for about a minute. I restored the device (char 1,3, mode 666) and checked it. If another builder had an odd shell failure at that moment, this is a likely cause.

## Per component
- **command**: Back and Retry are `GlassSoftButton` md. The field is 16 px (was 17), the placeholder and empty text 60 %. A page that leaves uses the leaving curve.
- **context-menu**: the wash is `current/10` (was 8). While the menu is out, a GlassItem's own wash steps aside. The rows demo is `GlassPanel` + `GlassItem`; pressing a row now marks the day done.
- **menubar**: words hover at `current/10` (was 6) and light on a press. The fold demo has your dark colours.
- **hover-card**: link corner 2 px, as Typography's link. The list demo is on `GlassPanel` with the kit's row classes; the loading demo's picture has 10 px corners.
- **popconfirm**: both answers are `GlassSoftButton` lg. Red is now red words on a soft fill, as Dialog's destructive answer (was solid red). Title 16 px, gap 10. While busy, only the quiet answer dims. The rows demo uses Panel, Item, soft button, Empty State and `GlassButton`.
- **tour**: Skip, Back and Next are `GlassSoftButton` xl. The dots are 100/40 %. The demos use Panel, Scroll Area, Item and Toggle Group.
- **lightbox**: controls fade in 200 ms (was 300), and the strip shrinks on a press. The play badge and the demo's "+2" are frosted; the demo player's button is a `GlassLightboxAction`.
- **floating-window**: minus and close are `GlassSoftButton` sm bare; `CLOSE` and `opacity-80` are gone. Fades take 150/200 ms. In the call demo, hanging up is the red-words button.
- **tooltip**: the shortcut is 50 %, as Menu's.
- **sheet**: under reduced motion it fades where it stands. The sides demo's hairlines are `current/15`.

## `kit-ok`
- popconfirm: corners 30, not 26, so they run round the 40 px answers.
- lightbox: the dark takes 300 ms, because it lies behind the flight home.
- lightbox: the strip buttons and the thumbnail are pictures.
- floating-window and sheet: the grabber at 25 % is a mark, not a fill.
- floating-window: the title bar is a handle, and the pill's body is the window's own glass.
- Demos: two flat pages (menubar-fold, floating-window-basic) and the colour swatches.

## Judge's repairs, measured
| Repair | Result |
|---|---|
| Sheet closing, reduced motion | 4 sides, Navbar, Sidebar: 0 px of movement, faded out by 158–176 ms, gone at 197–348 ms. With motion it still travels out. |
| Context menu wash | one wash, light and dark |
| "Remove" contrast | 5.16 light, 9.55 dark |
| Slider numbers, window in all 4 corners | lowest 4.96 light, 4.89 dark; 70 % is enough over this demo |

## Other tests
- **Behaviour:** all pass in the end: mouse, keys, focus return, busy and failed states, 44 px targets, and popconfirm and context menu inside a dialog.
- **Corrected tests:** three first failures came from fixed waits or a hidden control, so I changed those tests, not the components.
- **Audits:** `shoot.cjs` passed for 14 of my demos, run before the judge's repairs.

## Not verified
- **Browsers:** no Firefox or Safari, no right-to-left.
- **Smoothness:** WebGL is drawn in software here, so I can't judge it.
- **Not tested on their own:** the menubar's press light, command's leaving curve and the three small demo colour/corner edits.
- **Not run through `shoot.cjs`:** command-basic on a phone and without WebGL2, hover-card-basic and -loading, menubar-basic, popconfirm-basic, context-menu-basic, lightbox-basic, floating-window-several, and both tooltip demos.

## `content.ts` (line 9400, Context Menu)
- **EN:** `here the button that opens the row, so the keyboard finds the menu where the focus already is` → `here the row itself, so the keyboard finds the menu from the button in it that has the focus`
- **TR:** `burada satırı açan düğme; böylece klavye menüyü odağın zaten bulunduğu yerde bulur` → `burada satırın kendisi; böylece klavye menüyü, satırın içinde odağı taşıyan düğmeden bulur`

## `AGENTS.md`
- **tour:** ``the dialog's pane, `POP` and `paneButton` `` → ``the dialog's pane, `POP` and GlassSoftButton (`xl`, Dialog's buttons)``
- **context-menu, add:** ``While the menu is out, a GlassItem's own wash (`data-glass-item-press`) is off, or the row would have two.``
- **sheet, add:** ``Under reduced motion `data-[closed]` holds its place and fades it: UI SDK puts it at the edge at once.``

## Shared file: one change I'd make
In `glass-parts.tsx`, `DANGER_SMALL` fills with `bg-current/10`, and `current` is red there. "Remove" therefore sits on pink, while Dialog's destructive answer sits on neutral grey. Use the grounds of `SOFT_LOOKS.danger` instead: `bg-neutral-900/10 hover:bg-neutral-900/15`, `dark:bg-white/10 dark:hover:bg-white/15`, and the same per `data-glass-tone`. By calculation the red stays at about 4.9:1 in light; I haven't measured it.

===== LATER REPORT (wins over the one above) =====

# Round two: all five points done in `over2`

Nothing is committed. Types show only the two known errors, `consistent.cjs` says CONSISTENT and `check.cjs` passes with `CHECKER=1`. My test fixture is removed.

1. **Sheet A, your repair works.** Ordinary load never triggered the fault here, even with the old behaviour, so I forced "outside" and "inside" into one batch. Reading the last entry left 0 of 32 panes empty (four sides, 8 times each). Reading the first left 16 of 16 empty.
2. **Sheet B, cured.** All four sides, and all four at a half-open step, now stand still while they fade. I also found that the effect that makes the glass follow the pane never ran if the sheet began closed. It now lives in the pane (`Moving`) and also records where the pane stands.
3. **Popconfirm C, cured with the judge's proposal.** The blue measures `#0088ff` at rest and `#0081f2` pressed and pending; in dark, `#0091ff` and `#00a0ff`. Those are only the normal hover shades.
   - The same light still brightens Popover (I measured a blue there turning `#00a5ff`) and Dropdown Menu's `over`. Both are the original's, so I left them.
   - From the code, Emoji, Date, Time and Color Picker, Filters and Menu are not affected.
4. **Small ones.**
   - Command's chevron is 60 %, and Tour's dots take 150 ms.
   - Menubar keeps a set of the menus it left. Running fast along the bar leaves one menu open, and it closes.
   - Lightbox ends when the picture is home: 431 ms idle, 1408 ms on a busy page, at the same place both times, with a two-second limit. Under reduced motion it doesn't wait.
5. **The other two families.**
   - **Calendar:** both edits are in. Only one-line events answer with light. I didn't look at the 36 px cut itself.
   - **File Upload:** a failure's words appear whole in a GlassTooltip, only when they are cut. "Uploaded" is 6.67:1 and a failure 6.0:1 on a light page (11.27 and 10.44 in dark).
   - **Editable Text:** the pill's ground is now solid, because at 95 % the next row still showed through.
   - **Chart:** the focus ring has 6 px of room. The pointer still reads the right month, on a phone too, and the page is no wider.

**New `kit-ok`:** Lightbox's two-second limit.

**Not verified:** Firefox, Safari and right-to-left; a sheet dragged by hand after the `Moving` change.

## `AGENTS.md` (`content.ts` needs nothing)
- **lightbox:** ``The dialog stays mounted for the way home because the dark takes 300 ms to go: keep that longer than `PACE.home` needs.`` → ``The dialog stays mounted until the picture is home: UI SDK waits for what moves in it, so an unseen span (`wait`) has a transition that `home` ends when the flight is at rest.``
- **sheet:** ``under reduced motion `data-[closed]` holds its place and fades it, because UI SDK puts it at the edge at once`` → ``under reduced motion `HELD` fades it where it stood (`--glass-sheet-held`, written by `Moving`, which must stay in the pane: closed there is none to follow), because UI SDK puts it at the edge at once``
- **menubar:** ``and the old one goes on the frame the new one has its glass (`ready`)`` → ``and all that were left (`leaving`, a set) go on the frame the new one has its glass (`ready`)``
- **popconfirm, add:** ``Its list takes `--glass-soft` alone as its filter: Popover's light of a press would turn the blue answer cyan.``
- **chart, add:** ``What is pressed reaches 6 px past the drawing for the focus ring, so a point is read against its parent's box.``

===== LATER REPORT (wins over the one above) =====

# Round three: all three points done in `over3`

Nothing is committed. `consistent.cjs` says CONSISTENT, `check.cjs` passes with `CHECKER=1`, and types show only the two known errors.

1. **Lightbox:** your proposal works. Under reduced motion the dark and the picture now fade together, in 200 ms and out 150 ms. Sampled, their opacities are equal on every frame, and the lightbox is gone 228 ms after closing. I measured the fade in on a second opening, because the first was one very long frame on this loaded machine.
2. **Menubar:** no frame without a pane on ten fresh pages. The same run on the `over2` state had empty frames on all ten, with gaps of 162 to 255 ms.
   - A menu that is left now stands still until the next one is really drawn. A menu that is drawn late only clears the ones before it.
   - Escape and a press outside, straight after a change, leave nothing behind.
   - **This changes a shared file:** `glass-popup.tsx` has two new functions, `keep` and `whenDrawn`. Popups that don't call them take the same path as before.
   - `glass-navigation-menu.tsx` shares the code, so I changed two lines there. A fast run leaves one panel, and Escape leaves none (3 of 3 pages).
3. **Small ones:**
   - **Breadcrumb:** its glass body is now a surface (`swell={false}`), so it no longer swells either. On dark, a press lights the area round the dots (134,137,147 there), while the far end stays at 38,39,42 and the quiet levels stay readable.
   - **Editable Text:** the pill's words now start exactly where the row's words do, and the next row's first letter is covered.
   - **File Upload:** the tooltip opens under the words, clear of the file's name.

**Not verified:** Firefox, Safari, right-to-left, and whether the pill, now 14 px further left, is cut inside a box that clips.

## `AGENTS.md` (`content.ts` needs nothing)
- **menubar:** ``and all that were left (`leaving`, a set) go on the frame the new one has its glass (`ready`), or a frame would show none`` → ``and all that were left (`leaving`, a set) stand still (`keep` of GlassPopup) until the new one is really drawn (`ready`, `whenDrawn`): a first opening takes several frames, and they would show none. One drawn late clears only those left before it``
- **breadcrumb:** ``is Button Group's body, which keeps its glass`` → ``is Button Group's body as a surface (`swell={false}`: a press lights the dots and not the trail), which keeps its glass``
- **lightbox, add:** ``Under reduced motion `write` leaves the track's `transition` to its classes: `none` there would stop the fade.``