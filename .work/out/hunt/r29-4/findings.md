Round 29, hunter 4. List 4.

Seen, left: hotspot (and GlassPopover the same, pin.cjs): a page that pins a new note, open, by a press on the bare picture while another note is open: the new note is made but shuts at once (focus-out, UI SDK).
B1 comment-thread, first docs demo: its decorative grid (13 x 40 px) is not clipped, so copied into a page it makes a phone's page 65 px too wide at 390, 80 at 360. src/docs/demos/glass-comment-thread-basic.tsx:35; patches.cjs, wide.cjs. Same line unclipped in 90 of 91 demos with that grid (counted by grep, only this one run).
