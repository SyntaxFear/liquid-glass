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