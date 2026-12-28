# App Switcher at 486c2ce3, judge-7: 97, no A open. Passed.
Parts 20 · surface and light 20 · sizes 14 · greys and contrast 15 · hover, press, focus 9 · motion 15 · demos and page 4.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and scenes of my own (open in light, in dark, right to left, both demos with glass; the button in three sizes, glass and plain, beside a plain Popover; text at 200% in 390 px; presses with a key held; the focus after). Lines in `glass-app-switcher.tsx`.
## B, no need to be judged again
1. Shift, Ctrl, Alt or Cmd with a press on an app without `href` does nothing at all (line 124): there is no link to open beside the page. `if (app.href && (event.metaKey || …)) return`.
2. What stands under the grid begins 10 px from the pane's edge: right for a button, too near the round corner for a plain link or a line of text ("All apps" hangs left of the hairline over it, which is 4 px further in). A word on the page (use a GlassSoftButton, or `px-2`), as the page itself offers "a link to all of them".
3. A name cut after two lines can be read whole nowhere by eye. `title={app.label}` where it is cut, or a tooltip as Browser Tabs has.
## Good
At 200% the grid goes to two columns and every tile keeps its room; up and down follow the cells; the open app is marked, has the focus and is in sight; the plain button is right on the bar, and the pane swells over it.
## Not seen
Safari, Firefox, a real phone, a real screen reader, real smoothness.
