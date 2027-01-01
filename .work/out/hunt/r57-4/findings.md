# Round 57, hunter 4
## B1 tree-table (glass-tree-table.tsx:533): the header's columns jump when the rows come
Who: a visitor of any page whose `data` comes late (empty first). Measured at 1280: kWh at 417 px, then 647 px. `TEST=empty ./run.sh power`: 2 FAIL now; with `PATCH=$PWD/patches.cjs` right at 1280; at 390 it gives 176 → 217 px (the names are wider than the room) instead of 136 → 217.
## B2 poll (docs, content.ts:11174): "The arrow keys go from answer to answer" is not so with `multiple`
There Tab goes from box to box, and Space after an arrow unticks the one that was just ticked (`./runk.sh power c`, kpoc6: "days fri ~ days "). Say: "The arrow keys go from answer to answer and do not vote. Space does. With `multiple`, Tab goes from box to box."

## Result
No A, two B. 14 of 14 looked at in three apps: `power` (a power company's customer page), `archive` (a sound archive), `quiz` (a quiz host's desk), each by mouse, keys and finger, in the development build by mouse, and in real glass light and dark.

## Seen, left
- masonry-grid: a card unfolded makes its column long; when more are loaded by a button outside the grid, a card below it goes to another column.
- tree-table on a phone: "Not loaded" beside a name pushes the figures out to the side until the next try.
- radial-menu above a Tab Bar at 390 px: one action lies over a tab (`spread`, in its docs).
- address-input: UI SDK's unseen status can keep "Loading" after a single street was chosen.
- Refused vote: UI SDK's word in the console.
