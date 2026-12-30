# Round 40, hunter 6
Scripts: `./run.sh kit marks` (faults 1 to 4: fails now, passes with PATCH=patches.cjs), `ONLY=radial ./run.sh kit ends` (5). kit.tsx holds the parts.

A1 wheel-picker: with a padding of yours (`p-6`, `p-4`, `pt-10`; a developer who puts it on a ground of its own, `rounded-xl bg-white p-4`) the band no longer lies behind the chosen entry: it stands as much too high as the padding, its edge runs through the word (24 px of 36 with p-6). glass-wheel-picker.tsx 263-268: `top` is counted from the box's edge, the wheels stand inside the padding. patches.cjs 1, 2. Date Reel (glass-date-reel.tsx 365) has the same `top`: read, not tried.

A2 (the lead may call it a B: seen at the first look at a phone, `max-sm:hidden` works, and GlassButton has had it from the start) user-menu, and with it app-switcher, radial-menu, wheel-picker, country-picker, flip-clock: `hidden` and `hidden sm:flex` do nothing. On a phone the menu that was to be hidden stands there. `inline-flex` (`inline-grid`, `inline-block`) comes after `hidden` in Tailwind's sheet. patches.cjs 3 to 9 and 10, 11; the same in every part of the kit that has `inline-flex` at its root.

B1 radar-chart, heatmap, wheel-picker, country-picker (every field on GlassInputGroup): `absolute top-4 right-4` and `fixed …` do nothing (`relative` comes after them in the sheet; it is pushed 16 px out of its place). Panel, Avatar and Radial Menu have the line that helps (`place`). patches.cjs 10 to 13. All charts with `not-prose relative min-w-0` have it.

B2 json-viewer, barcode-scanner, comment-thread, viewer-360: `fixed bottom-4 inset-x-4` on a phone is as wide as the window and 16 px out of it at the right (`w-full` of the kit's `placed`/`fills`). glass-parts.tsx 193, 195. patches.cjs 14, 15.

B3 radial-menu: pull towards an action, Escape, let go: they are shut, and the action runs all the same. glass-radial-menu.tsx, `keys`. patches.cjs 16.

Standing tests with patches.cjs: json-viewer, viewer-360, wheel-picker, radial-menu, user-menu, app-switcher, flip-clock, country-picker, radar-chart pass; heatmap 70 PASS, none failed, cut off at 109 s before its end.
Seen, left: `p-*` on Country Picker (every field with its droplet) pads both pieces, and on User Menu's pill (40 px high) more than fits; Radial Menu's focus on the body when all actions are taken away; Heatmap and Radar say no `null` when the cell or spoke that is read is taken away; Playlist with `tracks={[]}` keeps the player for the song that plays, over an empty list.
