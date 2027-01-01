# Hunter 5, round 57
## What was done
- run (a lantern run for charity): ticket, sign-in-buttons, stopwatch, barcode-scanner, map, notification-center; mouse, keys, finger, light, dark, glass.
- bits (a bank's proof in a dialog, swim lanes, parking tickets, a parcel counter, flats that are filtered, a vet's news): the same parts alone; nothing to report.
- bake (a bakery's back room): card-stack (orders answered, refused, undone, flicked while one is asked), gantt-chart (orders on days, dragged, escaped, put back), candlestick-chart (ticks, weeks, buys at the day read), treemap, shopping-cart (in a sheet, paid twice), ticket, notification-center; mouse, keys, finger, dark, glass, StrictMode.
## B1 docs: gantt-chart, treemap, candlestick-chart (and chart, sankey, word cloud, scatter, radar, funnel): the page does not say that what is read is `null` again at a press elsewhere
Who: a developer who puts a button beside the chart that acts on `active` ("Put it back" on a task). With `onActiveChange={setRead}` and the button disabled without one, the press puts the reading away first and the button does nothing, with mouse and finger. Heatmap's and Flow Diagram's row of `active` say it; these do not.
src/docs/content.ts, the `active` row of each page: add " It is `null` again at a press elsewhere: for a button that acts on it, keep the last one yourself."

## court (gantt-chart, quick-look, time-zone-picker, call-controls, stopwatch, notification-center)
m, k, t for parts a, b, c: right. Glass light and dark: right (the time zone list only needs about 25 frames to open). DEV a, b, c: no messages. No A, no B.
