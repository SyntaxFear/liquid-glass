All seven components are repaired, and the judge's points are in. `consistent.cjs` says CONSISTENT, `check.cjs` passes, and types show only the two known errors. Nothing is committed.

## Per component
- **Listbox:** now on `GlassPanel`.
  - Rows light and hover at 10%, headings are `GROUP_LABEL`, and an empty list shows `GlassEmptyState` `sm`.
  - Judge: the strip behind a stuck group name takes the panel's colour (`#f7f7f9` / `#08090a` at 80%, 10.25 px blur). It shows only while rows pass under it, and the list is cut 1 px inside the rim.
- **Tree View:** `GlassPanel`, Listbox's rows and `GlassEmptyState`.
  - The dragged row is Sortable List's lifted glass, not a white card. It now imports `glass-sortable-list`.
  - Folders fold at Collapsible's speed. The rename field has no white box, and the drop line is the kit's blue.
- **Sortable List:** `GlassPanel`; the handle is a `GlassSoftButton` (still 40 px wide and as tall as its row); the room is 5%.
  - Empty stays one line of text: `GlassEmptyState` would pull in UI SDK, and the docs promise "No packages".
- **Kanban:** wells at 5%, `PLATE` cards, `GlassChip` counts, `GlassSoftButton` tools.
  - Judge: the first card keeps its top line, cards answer the pointer, and the late time is `red-300`.
- **Scroll Area, Marquee:** the components needed no redesign; their white demo boxes became `GlassPanel` or `PLATE`.
- **Resizable Panels:** its `data-glass-panel` clashed with `GlassPanel`'s, so a panel placed inside one lost its glass. It is now `data-glass-resizable`. The demos use `GlassPanel`, and the mail list is a `GlassListbox`.
- **Glow left behind by a drag:** fixed with a new `engine.dim(pointerId)`, which calls the existing `lift` and `unflash`. Nothing changes for code that doesn't call it. Sortable, Tree View and the resize handle use it.

**`kit-ok` (3)**
- Kanban card hover: a plate answers with more of its own cover.
- Scroll thumb at 50%: it needs 3:1.
- Resize line at 30%: with `grabber={false}` it is the only sign that it is held.

## Tests
- **Listbox:** 7 of 7, before the judge's strip and rim change. After it, the row and strip insets and the highlight's resting place passed again.
- **Sortable List:** mouse, keys, Escape, focus and reduced motion passed. They ran before `dim` and before the handle's press light came back.
- **Kanban:** moving a card and its count passed on the final code. Fold focus and moving a column passed earlier. Hover passes in both themes, and every column has the 1 px over its first card.
- **Tree View:** drag passed on the final code. Rename, highlight travel and reduced motion passed earlier.
- **Resizable Panels, and lists in a `GlassDialog`:** 11 of 11 on the final code.
- **Glow (dark, brightness 0–255):** Sortable 8.0 → 10.9, Tree 8.0 → 7.2, Resizable 8.0 → 8.0.
- **Audits:** every demo passed in light, dark, phone and no WebGL. The last sheet was stopped before `resizable-panels-basic` ran again; it had passed before the handle's `dim` call.

## Not verified
- Safari, Firefox, right-to-left, and a real finger drag.
- Smoothness: software rendering only.
- A faint sharp copy of the row shows through the stuck strip's blur here. Please look at it on a real graphics card.
- The original's own demos were not compared after the engine addition.

## `content.ts`, old → new
1. **`variant` row, Listbox and Tree View**
   - EN: `A panel on the page, or a pane of glass over what lies behind it.` → `A glass panel that lies on the page, or a pane that floats over what is behind it.`
   - TR: `Sayfada bir panel ya da arkasındakinin üzerinde camdan bir levha.` → `Sayfaya yaslanan camdan bir panel ya da arkasındakinin üzerinde yüzen bir levha.`
2. **Listbox text**
   - EN: `It is a plain panel, since it is mostly read.` → `It rests on one glass panel, however many rows there are.`
   - TR: `Düz bir paneldir, çünkü en çok okunur.` → `Kaç satır olursa olsun tek bir cam panele yaslanır.`
3. **Listbox registry entry:** `a plain panel, or a pane of glass over a map` → `on a glass panel, or a pane that floats over a map`
4. **Sortable List `signature`**
   - EN: `A plain list until you take a row: then that one is glass, and the rest make way for it.` → `A quiet list until you take a row: then that one rises as glass of its own, and the rest make way for it.`
   - TR: `Sen bir satırı alana kadar düz bir liste: sonra o satır cam olur, geri kalanı ona yol verir.` → `Sen bir satırı alana kadar sakin bir liste: sonra o satır kendi camıyla yükselir, geri kalanı ona yol verir.`
5. **Sortable List `variant`**
   - EN: `On a plain panel, or` → `On a glass panel, or`
   - TR: `Düz bir panelin üzerinde ya da` → `Camdan bir panelin üzerinde ya da`

## `AGENTS.md`, old → new
- **listbox:** `in a plain `PANEL`, or` → `on a GlassPanel, or`. Replace the sentence `A group's name takes the panel's colour by `bg-inherit`, so the elements between keep it.` with `A group's name has a frost in the panel's colour only while rows pass under it (`useStuck`, `data-stuck`); the list's clear 1 px border keeps rows off the rim.`
- **tree-view**, add: `The row in the hand is Sortable List's glass (`LIFTED_GLASS`).`
- **sortable-list**, add: `No GlassEmptyState here: it would bring UI SDK along.`
- **kanban**, add: `Columns are wells and cards `PLATE`, no pane for either.`
- **resizable-panels**, add: `Panels are marked `data-glass-resizable`, never `data-glass-panel`, which is GlassPanel's.`
- **Rule on the light of a press**, add: `A press that becomes a drag ends its light with `engine.dim(pointerId)`.`

## Shared files
- Merge the `engine.ts` addition together with my files, because they call it.
- `glass-filters.tsx` needs `before:hidden` on `LIST`, or its list gets a grey box. The `files` tree already has it.