# Treemap, judge-4, first time: 99, no A. Passed (commit 9d8649d6).

20, 20, 15, 14 (B1), 10, 15, 5.

## B
1. In light, on the page's grey (without a Panel), the numbers on the purple tiles have 4.4 to 1 with their ground, and those on brown and pink 4.6; all others 4.9 and more, and in the dark 4.6 at least. Under 4.5 is too little for 12 px. Repair in `glass-treemap.tsx`, the paths of the tiles: `fillOpacity={0.26}` → `{0.22}`. (Computed from the colours of the page, not tried.)

## Tried
check, consistent, its scenes and the Scatter Plot's (ALL PASS), both demos in light, dark, phone and no WebGL, and the first demos of Radar and Funnel, whose code was touched. Mine:
- On a Panel over a Bar Chart, light and dark: words, corners, pane and lens are of one kind.
- Eight groups: six colours, then two grey, each with its name. One tile that is nearly all: the values stand at its foot. One alone; nothing.
- 320 px by a tap, right to left with the keys: millions with cents, very long words, Arabic. No number is cut, no word is torn.
- In a Dialog in the dark: the pane stays inside.
- The keys from the largest to the smallest, and past the ends; Escape.
- New data while one is read: the tiles travel (84 to 98 px, frame by frame, 1 px over and back), the same name stays read; one left; none. Reduced motion: at once.
- Scatter Plot at this commit: at 320 px with the long numbers no point lies under its values any more (0 of 24, before 24 of 24), and check passes.

Seen, and nothing taken off: the glass writes a name that is cut without its "…". It draws the words itself; I did not look whether it is so in older parts.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
