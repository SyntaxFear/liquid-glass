- hotspot: usage, open by the page, controller, plain button, off, mark, side, tinted, form in the card, by mouse, key, finger, reduced, rtl; glass picture. All kept.
- barcode-scanner: usage without a reader, continuous, own detector, front, constraints, light, other camera, refused, none, typed in a form, stream, dialog by finger, disabled, reduced (g2). All kept.
- calculator: every sum of the page, by mouse, finger, keyboard, copy, paste of ten kinds, controlled with an error, off and focus back, de/ar, own height (g1). All kept.
- footer: usage at 1280, 600, 390, one line, glass, controlled, find in page, reduced, keys, foot of the window (g3). All kept.
- map: usage, tiles by function, wheel before and after a press, ctrl, drag, throw, pinch, page scroll, keys 0 + - arrows, places by key, Escape, goTo, fit, value, fixed, maxTileZoom, shapes alone (g3, g3b). All kept.
- duration-picker: both usages, form with min/max/required, refusing parent, value between steps, days to seconds in German, keys, typed numbers, flick and tap, reset (g4, g5). All kept.
- month-picker: usage, range, checks and messages, keys through years, Escape twice, letters, reset, German, readOnly, off, finger (g4, g5). All kept.
- gradient-picker: button and panel, words of CSS in and out, drops by key and mouse, Escape with a drop held, Delete, angle, types, maxStops, presets, form and reset, readOnly, disabled, finger (g5). All kept.
- bento-grid: usage at five widths, rtl, tall tile, tile that is a link with its own button, glass with three columns (g6, g7). All kept.
- dynamic-island: usage, third waits, open keeps its place, opened by the page while one types, droplet by finger, gone with the focus, gone while open, presses beside, read out (g8). All kept.
- radial-menu: press, pull and let go, pull back, hold, keys, letters, disabled, corner, spread, rtl, 14 actions on a phone (g8). All kept.
- candlestick-chart: usage, table, slider keys, a gap, ISO moments, own line, empty, new rows, tap, mouse, glass (g9). All kept.
- result-page: usage from pending to done, a form's place with autoFocus, error to warning with the button pressed, four kinds in panels, print, glass (g9). All kept.
- pricing-table: usage, a Promise that works, fails, gives false, is called off; others off meanwhile, own plan by period, link, priceLabel, comparison, phone dark, glass (g9). All kept.
- download-button: address with the server's name, 500, stopped, own work with progress, stopped by key, resetAfter, unknown length, in a row, off, in a dialog that is shut (g9, g10). All kept. (A name with ä is saved as 'download' by this machine's Chromium from a bare link too.)
## B calculator: Tab into it, paste a number, Enter: the number is gone (0)
Enter presses the key that has the focus, the first one, "Delete"; after a typed digit it is "=". glass-calculator.tsx, onPaste: `walks.current = false` before the number is taken (patches.cjs). calc-paste.cjs on scene file a: fails now, passes with it; a walked-to key is still pressed by Enter.
- Console, development under StrictMode, every scene of a to e pressed, taken away and put back: silent.
