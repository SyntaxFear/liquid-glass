# Round 55, hunter 3
Apps: recipes.tsx (a recipe book on the web). `bash run.sh <app> <script>`
yard.tsx (a boat yard office): gantt, funnel, tree table, user menu, map, receipt, wheel, flip clock: nothing.
radio.tsx (a radio amateur log): flip clock, world clock, code editor, map, lyrics, follow, wheel: nothing. small.tsx: late data, search, tabs, DST: nothing.
## B1 navbar (older part, met in recipes.tsx): on a dark page in a browser without WebGL2 the page one is on is hardly marked
glass-navbar.tsx:457 `bg-black/[0.075] in-data-[glass-tone=dark]:bg-black/[0.34]` has no `dark:` of its own, as Tabs (glass-tabs.tsx:62) and Tab Bar have: without glass nothing says the tone, and 7.5 % of black on dark is not seen. Repair in patches.cjs (Tabs' words). Shows it: b1.cjs (`bash run.sh recipes b1`).
No A in the fifteen. recipes.tsx, yard.tsx, radio.tsx each: mouse, finger 390, real glass, StrictMode; keys alone whole only in recipes.tsx (rec5). Pictures taken away; `pic/` must be there for the scripts.
