# Hunter 4, round 36
quick-look: no finding (many.cjs, pop.cjs, css.cjs, quick.cjs).
comment-thread: no finding of its own (thread.cjs).
sankey-chart, map, activity-feed, flow-diagram, seat-picker, funnel-chart, month-picker, theme-switcher: no finding (ch.cjs, map.cjs, feed.cjs, seats.cjs, month.cjs, theme.cjs)
A app-switcher (the other half of round 35's): `defaultValue` in a suite whose links change the address without a new page. The app it began with cannot be gone to again: at Mail, go to Calendar by a link in the page and press Mail; or Calendar, Mail, Back, Mail. The pane only closes, however often. glass-app-switcher.tsx:127. patches 1, 2. bapps.cjs
B app-switcher: html of 18 or 20 px gives 2 columns for 3 (the width is in px, padding and gap in rem). patches 3, 4. bapps.cjs
B app-switcher: a page's own `a { color }` in the base layer colours the names (underline is guarded). patch 5. bapps.cjs
B playlist: a double click on another song begins it and stops it at once: silence. patch 6. bdbl.cjs
B word-cloud: in `italic` the longest word is cut to "breakf..." (measured upright). patches 7 to 9. bcloud.cjs
B masked-input: Ctrl+Shift+Z after Ctrl+Z takes one more letter in an `uppercase` field. patch 10. bmask.cjs
