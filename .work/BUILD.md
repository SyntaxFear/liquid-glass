# Repairing a family (brief for a builder)

The owner looked at every component and said: ours do not use the kit's own components inside where they could, some are not in the kit's style, and some do not have its animation. Repair that for the components on your list until someone who puts them beside the original's cannot tell who made which.

## Where

Your tree is `.work/trees/<name>` (a git worktree, already installed). Edit only there, and only: your components' files in `src/components/liquid-glass/`, their demos in `src/docs/demos/`. Shared files (`glass-parts.tsx`, `glass-panel.tsx`, `glass-soft-button.tsx`, `engine.ts`, `glass-layer.tsx`, `index.ts`, `content.ts`, `AGENTS.md`, the original's own components) are not yours: ask for a change in your report, with the exact text. Files of other families: read them, do not edit them. Commit nothing; no other git commands that change anything. No installs, no dev servers. Only Chromium is here.

## Read first

`.work/STYLE.md` (the rulebook) whole; the lines of `AGENTS.md` about your components (they say what must not be broken and why); the heads of `glass-panel.tsx`, `glass-soft-button.tsx`, `glass-parts.tsx`. `.work/RULES.md` for how code, comments and demos are written here (what it says of handoffs is over; where it says PANEL, GlassPanel is meant now).

## For every component, none skipped

1. Read the file whole. List its parts (buttons, closes, rows, panels, hairlines, counts, glyphs, labels, empty and loading states, what opens, what moves).
2. Replace what the kit has. Fix surface, sizes, greys, corners, type, light (`data-glass-pick`, `data-glass-item`) and motion after the rulebook. A value the component truly needs stays, with `// kit-ok: <why>`; "it was so" is no reason. Fixing the look must not become a way round the check.
3. Keep behaviour, keyboard, ARIA, forms, SSR, props and exports. Correct the head comment and JSDoc where they no longer say what is true.
4. Its demos: no white boxes, no hand-made buttons.
5. **Look.** `node .work/tools/eye.cjs <name> .work/out/<name>-x.png 2 700 <demo> <demo:dark> <demo:phone> <the original's nearest demo>`, then Read the picture. Judge it as a designer: does it look like the original beside it? Edges, concentric corners, contrast of quiet words, spacing, dark, phone. Take pictures of states too (open, hovered, pressed: a test with `p.screenshot`). Look at every demo of yours at least once in light and dark.

## Checks before you report

From the repo's root, for your tree: `node .work/tools/consistent.cjs <name> <file parts…>` says CONSISTENT; `npx tsc --noEmit` in your tree shows only the two known errors of `dialog-lab.tsx`; `node .work/tools/check.cjs <name> <slugs…>` passes (what it says about docs goes in the report); `node .work/tools/shoot.cjs <name> <demos>` audits (contrast, names, targets, overflow at 390 px); and a behaviour test of your own (`try.cjs`, see its head and `lib.cjs`) for every component where you changed an element or how something moves: click, keyboard, focus return, disabled, reduced motion, inside a GlassDialog when it is used there.

The machine has 4 cores for everybody and draws WebGL in software: a run takes 20 to 60 seconds and may wait for a slot. Put several demos in one run, keep each run under two minutes, kill nothing that is not yours, never let a sound be heard.

## Report, under 60 lines

Per component: what it now uses instead of what (one or two lines), every `kit-ok` with its reason, test results as numbers, what is not verified. Then: docs corrections for `content.ts` as exact old → new (EN and TR) where the text or a props table is no longer true; corrections for `AGENTS.md`; changes you need in shared files. No praise.
