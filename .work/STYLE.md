# The rulebook: one kit, one hand

The measure is the original's 23 components at commit `581f1af`. Where this file and the original differ, the original wins: say so in your report.

## Which part for what

| It is… | Use | Proof in the original |
| --- | --- | --- |
| a button on the page | `GlassButton` / `GlassButtonGroup` (32, 40, 48 px) | glass-button.tsx `sizes` |
| a button on glass, on a panel, in a row | `GlassSoftButton` (28 `sm`, 32 `md`, 40 `lg`, 48 `xl`), or the classes `softButton(size, variant, iconOnly)` + `data-glass-pick=""` where UI SDK's part is itself the button | Search's chips 28, Toast's `BUTTON` 32, Popover's close 40, Dialog's `ACTION` 48 |
| a close, a "more", a previous/next inside a surface | the same, `variant="bare" iconOnly` (opacity 70 → 100, no fill) | GlassToastClose |
| the one meant answer | `variant="solid"` in a surface, `GlassButton material="tinted"` on the page | Dialog's `solid` |
| a panel content of the page rests on (table, list, tree, board, code, sidebar) | `GlassPanel` (one pane, never one per row) | Accordion's tiles |
| a card that floats or holds a scene | `GlassCard` | glass-card.tsx |
| what opens over the page | `useGlassPopup` (grows out of its control) or `<GlassCard {...SURFACE_CARD}>` + `POP` | Select, Menu, Popover, Tooltip |
| a pane over everything | Dialog's / Sheet's pane | glass-dialog.tsx |
| a small thing there are many of (a message, a board's card, a mark on a line, "+7") | `PLATE` (no canvas, no blur) | the fallback look of the kit's glass |
| a panel in a panel or in any glass | `GlassPanel` again (it turns into a quiet fill, `bg-current/5`) | no glass on glass |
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

- **Fills on a surface:** rest `bg-current/10`, hover `bg-current/15`. Bare things and rows: rest nothing, hover or highlight `bg-current/10`. A quiet ground (nested panel, zebra, a well): `bg-current/5`. No other step of `current` as a fill. Hairlines `current/15`.
- **Words:** the surface's own colour; stepped back `opacity-70` (glass) or `QUIET` (page); group headings `GROUP_LABEL`; disabled `opacity-40`.
- **Type:** 12, 13, 14, 15, 17, 20 px and up; the controls' weights are `font-medium` for rows and chips, `font-semibold` for buttons and titles. Button words 13 / 14 / 15 by size.
- **Corners:** controls `rounded-full`. Panels and tiles 20, cards 28, popovers 26, menus `rounded-3xl`, dialogs 38, rows `rounded-2xl` in a menu and 14 in a panel. What lies inside runs concentric: outer less the room between. No `rounded-md`, `-lg`, `-xl` on a control.
- **Focus:** `FOCUS`, or `FOCUS_INSIDE` where the outside is cut.
- **Shadows:** a panel or a plate `0 1px 2px / 0.05`; a pane its own. No others.

## Light

`data-glass-pick=""` on every button and choice that lies on glass, `data-glass-item=""` on rows. Never a light of your own.

## Motion

- Press: glass swells by itself; soft controls `active:scale-[0.97]`, 150 ms (`PRESS`).
- Colour and opacity: 150 ms. 200 ms only for a surface's fade in.
- Small surfaces come and go with `POP`; menus grow out of their trigger; what folds uses `FOLD` / GlassCollapsible.
- Something that lands: `SPRING` 0.6 s. A plain part that moves: `EASE` 250 ms. A lens or a highlight: `SPRINGS.slide` or its CSS form in Listbox (`STEPS`). Leaving: 150 ms, `cubic-bezier(0.23,1,0.32,1)`.
- No other duration or curve, unless the component IS that motion (a marquee, a spinner, a skeleton): `// kit-ok: <why>`.
- Reduced motion: opacity only.

## Demos

The stage is grey. A demo never draws a white box: content rests on `GlassPanel` (or stands on the stage), scenes behind glass are flat coloured shapes or the 13×7 grid. Buttons in demos are the kit's. Pictures stay pictures.

## What must not change

Names of props, exports, keyboard, ARIA, forms, SSR, what `AGENTS.md` says to leave alone, and the look of the original's components (Button … Sweep in `CONSISTENCY.md`) with their demos.
