# Round 53, hunter 1: no A, two B
## B1 scroll-area (Virtual List and every list in it): without WebGL2, a list of rows with Hold, Copy or Like buttons in a GlassPanel makes the page itself longer
Unseen words are `sr-only fixed!`; without WebGL2 the panel has a `backdrop-filter`, which holds what is fixed, and the box that scrolls between them does not cut it. lab.tsx (24 dishes): 283 px of nothing under the page (1195 for 912). glass-scroll-area.tsx:208 `min-h-0 grow` -> `min-h-0 grow contain-paint`. tall2.cjs over lab.tsx; areas.cjs over areas.tsx: the boxes' heights and places the same with and without it.
## B2 cascader in a GlassField: the pane is called "Choose" (later by the choice), not by the field's label
glass-cascader.tsx:638, patches.cjs; areas.cjs. (UI SDK names it by its trigger, whose own label is itself a reference and so is not followed.)
Apps, no more found: fire.tsx (fire1 mouse, fire2 finger, fire3 keys, fireg/holdg glass), wed.tsx (wed1, wed2, wed3, wedg), lab.tsx (lab1, lab2, lab3 keys right to left, labg), prop.tsx (prop1, PHONE=1 prop1, propg). Run: bash r.sh <scenes> <script>, PATCH=$PWD/patches.cjs in front for the repairs.
