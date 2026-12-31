- weather-card, radar-chart, workspace-switcher: app page, Sheet, Dialog, Popover by finger (fuzz, w1, w2): right.
- wheel-picker: a tap within 250 ms of a flick is lost in Chromium on any page (n1.cjs, plain div): not the kit's.
- candlestick-chart, scatter-plot, lyrics, flip-card (w4 to w6, fuzz, glass pictures dark/light): right. Seen, left: Tree Table's demo is centred in a min-height, so it moves as it is folded and a second quick tap falls on the row above.
- tree-table: files (fetched, failed, tried again, ticked, sideways, turned) in all four places: right.
- card-input, country-picker: typed with the keyboard up (760 to 400), held presses, sent, turned, in all four places: right. (In the app page my own fixed bar covers the code over the keyboard: the page's scroll-padding.)
## A1 pdf-viewer: on an iPhone a page number written in the bar is never gone to
Who: a visitor on an iPhone who writes a page number in the reader's bar. The field has `inputMode="numeric"`: those keys have no return there, only Done over them, which leaves the field; `onBlur` throws the number away and the old one stands there again. (Android's keys have Go.) The docs say "Write a number in the bar to go there". The kit's other number fields (Number Input, Gradient Picker's angle, Color Picker) take it as they are left.
glass-pdf-viewer.tsx:973 and 1075: `jump` hands to `take()`, and `onBlur={take}` in place of `onBlur={() => setTyped(null)}`. patches.cjs 1, 2. Shown by pn.cjs (4 fail now, 0 with it).
## B2 a glass button whose icon or word changes while a finger is on it shuts the layer round it (Copy Button in Result Page's demo; any GlassButton with a changing `icon`)
UI SDK judges the touch at its click: the node that was touched has been swapped away, so it counts as outside (`outside-press`). Copy Button: a tap within its own length of "Copied" going back (2000 ms after the last). cp.cjs (6 fail), cp2.cjs (2 fail).
Repair: glass-button.tsx, patches2.cjs (one line, both scripts pass); Copy Button alone, also its soft and text looks: patches.cjs 3-5.
