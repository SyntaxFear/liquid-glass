# r56-2
## B1 footer: a field of yours beside the links presses them out of the footer on a tablet
Who: a site that puts "Write to me" (an email field and a button) in its GlassFooter between the brand and the links (or after them), seen at 740 to 800 px: `nav` may shrink to nothing (48 px at 768), its links are cut at the footer's edge, or run into the field; up to 1000 px all groups stand in one tall column.
glass-footer.tsx, GlassFooterLinks: `grid min-w-0 flex-1 gap-x-8 ` -> `grid min-w-0 flex-1 gap-x-8 @2xl/footer:min-w-[min(100%,21rem)] ` (three groups; less room: a line of its own). Footers without such a part are the same to the pixel (fw.cjs, 7 widths).
footmail.cjs (on foot2.tsx): fails now at 768, passes with patches.cjs. Why no A: a part of one's own there is not in the docs, and only at some widths.
No A. No other B.
## Seen, left
- Combobox, Time Zone, Country Picker: field emptied by keys, Enter brings the last choice back, as it stays highlighted (x1.cjs on box.tsx); "2 results" stays in the status after the list is shut.
- Scatter Plot without points is some 72 px lower, the page below moves; colours go by place when a group is removed and no groups are given.
- Map on a phone: long place names cut at its edge after its own fit, or under the zoom buttons.
- Hold Button inside a Context Menu's trigger: a finger's hold confirms and opens the menu (o1.cjs on hold.tsx).
## Apps
till, bees, reel, blood, desk (Desk, Letter); small: rec, foot, foot2, casc, hold, box, seat.
