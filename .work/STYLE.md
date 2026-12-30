# The rulebook: one kit, one hand

The measure is the original's 23 components at commit `581f1af`. Where this file and the original differ, the original wins: say so in your report.

## Which part for what

| It is… | Use | Proof in the original |
| --- | --- | --- |
| a button on the page | `GlassButton` / `GlassButtonGroup` (32, 40, 48 px) | glass-button.tsx `sizes` |
| a button on glass, on a panel, in a row | `GlassSoftButton` (28 `sm`, 32 `md`, 40 `lg`, 48 `xl`), or the classes `softButton(size, variant, iconOnly)` + `data-glass-pick=""` where UI SDK's part is itself the button | Search's chips 28, Toast's `BUTTON` 32, Popover's close 40, Dialog's `ACTION` 48 |
| a close, a "more", a previous/next inside a surface | the same, `variant="bare" iconOnly` (opacity 70 → 100, no fill, hovered neither) | GlassToastClose |
| a cross on the corner of a thing (an attachment, a picture) | Toast's: a white disc of 22 px with a hair of shadow, by its classes; never black | glass-toast.tsx, the disc at `-top-1.5 -left-1.5` |
| words over a picture | a frost of their own (Aspect Ratio's strip, Marker's pill): `PLATE` has none and does not carry them | glass over a picture is always frosted |
| the one meant answer | `variant="solid"` in a surface, `GlassButton material="tinted"` on the page | Dialog's `solid` |
| a panel content of the page rests on (table, list, tree, board, code, sidebar) | `GlassPanel` (one pane, never one per row) | Accordion's tiles |
| a card that floats or holds a scene | `GlassCard` | glass-card.tsx |
| what opens over the page | `useGlassPopup` (grows out of its control) or `<GlassCard {...SURFACE_CARD}>` + `POP` | Select, Menu, Popover, Tooltip |
| a pane over everything | Dialog's / Sheet's pane | glass-dialog.tsx |
| a small thing there are many of (a message, a board's card, a mark on a line, "+7") | `PLATE` (no canvas, no blur) | the fallback look of the kit's glass |
| a panel in a panel or in any glass | `GlassPanel` again (it turns into a quiet fill, `bg-current/5`) | no glass on glass |
| a box that stands for a page or a screen, with glass over it (the demos of Banner, Navbar, Top Loading Bar, Message Scroller) | a flat ground, `// kit-ok: a page`: a panel would put glass on glass | the scenes behind the original's glass are flat |
| what a camera reads (QR Code's sheet) | solid white, `// kit-ok: <why>` | |
| a row that is chosen or pointed at | `ROW`: 40 px, `rounded-2xl`, `px-3.5`, `bg-current/10`, `data-glass-item`; lists that stay: `LIST_ROWS`, `ROW_CORNERS` | Menu's row |
| a thing that is picked | `PICKED` (small words), the blue `#0088ff`/`#0091ff` (marks, large) | Dialog's `solid` |
| a hairline | `LINE` / `GlassSeparator` | Button Group's separator |
| a status, a label | `GlassStatusDot`, `GlassChip`, `GlassBadge` | Badge |
| a count that changes | `GlassCounter` | Tabs' first demo |
| a word or an icon that changes in a button | `GlassSwap` | Button |
| a shortcut, a loading mark, an empty list, a picture that waits, a scroll box, a person | `GlassKbd`, `GlassSpinner` (`label=""` inside something busy), `GlassEmptyState size="sm"`, `GlassSkeleton`, `GlassScrollArea`, `GlassAvatar` | |
| a glyph the kit has | `Glyph` | Select's, Menu's marks |

A part of the kit is never drawn again. If it cannot be used (hundreds of rows, a cycle of imports, UI SDK's own element), use its exported classes; if that is impossible too, write `// kit-ok: <why>` on the line above.

## Numbers

- **Fills on a surface:** rest `bg-current/10`, hover `bg-current/15`. Rows: rest nothing, hover or highlight `bg-current/10`. Bare buttons have no fill, hovered or not: 70 → 100 %. The disc behind a dialog's icon is `bg-current/8`. A quiet ground (nested panel, zebra, a well): `bg-current/5`. No other step of `current` as a fill. Hairlines `current/15`.
- **Words:** the surface's own colour; stepped back `QUIET`, which is a grey on the page and 70% of the glass's own words on any glass (so it dims once: never put `opacity-*` on it or around it). `INK`, `LABEL` and `TONE.*.text` follow the glass in the same way. Icons, chevrons, placeholders, the second line of a row in an opened list and what is pending `opacity-60`, a shortcut `opacity-50`, as in the original; group headings `GROUP_LABEL`; disabled `opacity-40`.
- **Type:** 12, 13, 14, 15, 16, 17, 18, 20 px and up; what one types in is 16 px (Search, Input: a smaller field makes an iPhone zoom), as are Accordion's and Popover's titles; the controls' weights are `font-medium` for rows and chips, `font-semibold` for buttons and titles. Button words 13 / 14 / 15 by size.
- **Corners:** controls `rounded-full`. Panels 20 (Accordion's own tiles are 18: leave them), toasts 22, cards 28, popovers 26, menus `rounded-3xl`, dialogs 38, rows `rounded-2xl` in a menu and 14 in a panel. What lies inside runs concentric: outer less the room between. No `rounded-md`, `-lg`, `-xl` on a control.
- **Focus:** `FOCUS`, or `FOCUS_INSIDE` where the outside is cut.
- **Shadows:** a panel or a plate `0 1px 2px / 0.05`; a pane its own. No others.

## On a GlassPanel

- It is never the scroll box: with `overflow-auto` its glass scrolls away with the rows. Put a GlassScrollArea, or a box of yours, in it. `overflow-clip` on it is fine (only its hair of shadow goes).
- Its glass is light or dark by what is behind it, not by the theme. So no `dark:` colours for words on it: the surface's own colour, `opacity-*`, `bg-current/*`. Where a colour must be, write both `dark:` and `[[data-glass-tone=light]_&]:` / `[[data-glass-tone=dark]_&]:`, as `PLATE` does.
- What sticks in it (a header, a first column) needs a ground of its own while something is under it: the panel has no solid colour to borrow. A frost, and not inside a mask or an opacity, where a frost sees nothing.
- No glass control on a fill (`PLATE`, a chosen row, `bg-current/*`): glass takes a half-clear ground for a solid one, and 5% of black turns it black. A soft button there. On the panel itself, or a panel in a panel, it is right.
- One pane to a list. Over 2400 px, or 3 million px², it stays CSS frost.
- Its place (`absolute`, `fixed`, `sticky`) goes in `className`, and so does `hidden sm:flex`: a root writes its own as `[:where(&)]:relative` and `[:where(&)]:inline-flex`, which weigh nothing.

## Soft buttons side by side

`gap-1` at least; rows of them that wrap `gap-y-4` (`sm`) or `gap-y-3` (`md`), or under a finger one takes the presses of the row above.

## Light

`data-glass-pick=""` on every button and choice that lies on glass, `data-glass-item=""` on rows. Never a light of your own.

## Motion

- Press: glass swells by itself; soft controls `active:scale-[0.97]`, 150 ms (`PRESS`).
- Colour and opacity: 150 ms. 200 ms only for a surface's fade in and a chevron that turns (Accordion's).
- Small surfaces come and go with `POP`; menus grow out of their trigger; what folds uses `FOLD` / GlassCollapsible.
- Something that lands: `SPRING` 0.6 s. A plain part that moves: `EASE` 250 ms. A lens or a highlight: `SPRINGS.slide` or its CSS form in Listbox (`STEPS`). Leaving: 150 ms, `cubic-bezier(0.23,1,0.32,1)`.
- No other duration or curve, unless the component IS that motion (a marquee, a spinner, a skeleton): `// kit-ok: <why>`.
- Reduced motion: opacity only.

## Demos

The stage is grey. A demo never draws a white box (but for one that stands for a page, see the table): content rests on `GlassPanel` (or stands on the stage), scenes behind glass are flat coloured shapes or the 13×7 grid. Buttons in demos are the kit's. Pictures stay pictures.

## What must not change

Names of props, exports, keyboard, ARIA, forms, SSR, what `AGENTS.md` says to leave alone, and the look of the original's components (Button … Sweep in `CONSISTENCY.md`) with their demos.

## Decided

- The one meant button in a surface is blue everywhere of ours (Dialog's). Popover's own black one stays as the original has it.
- Kanban's columns are quiet wells (`bg-current/5`, corners 20) on the page and its cards `PLATE`: no pane for each column.
- A message, an audio bubble, Timeline's marks: `PLATE`. Stepper's wells are Radio Group's glass caps. One's own message stays blue (`PICKED`).

## Like with like (from the look at the whole kit)

- **A chosen row is grey** (`current/10`) in every list, a demo's too; blue is for a mark, a button, a small thing that is picked.
- **A chevron that opens something:** 16 px (14 only in a control of 28 px), `opacity-60` on an element that is not dimmed already; it turns in 200 ms on `cubic-bezier(0.2,0.8,0.2,1)`.
- **A cross:** the glyph's own pen, 2.
- **A heading in a panel:** `text-[17px] leading-6 font-semibold`.
- **A search over a list that has opened:** 16 px glass; in a pane of our own `FIELD_BOX`, in a field's list the original Select's bare one over a hairline.
- **A box that stands for a page:** white, 20 px corners, a hairline, `#1c1d20` in dark.
- **The meant button on the page:** `#0088ff` / `#0091ff`.
- **What sticks on a panel** has the panel's ground, `#f7f7f9` / `#08090a`, and never covers its rim.
