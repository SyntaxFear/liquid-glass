# Theme Switcher at 8776c2fe, judge-7: 97, passed, no A open
Parts 20 · surface and light 20 · sizes 14 · greys and contrast 14 · hover, press, focus 10 · motion 15 · demos and page 4.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and scenes of my own (the page itself themed by nine switches at once, in three sizes, whole, with words, compact, in a panel and off, by keys: Tab, arrows, Tab, Enter, with what is on `<html>`, in the storage and drawn 60 ms later; the hero turned in both themes; the settings at 390 px, measured). Lines in `glass-theme-switcher.tsx`.
## A
None.
## B
1. In the settings (`plain`, with words) "Light" and "Dark" at rest are (115 115 115) on (234 234 236), 3.95:1, and 4.24 in a white panel; on a dark page 6.6. This is GlassTabs' own grey in its own groove (`glass-tabs.tsx:140`), not of this component, so I do not hold it against it; but words of 13 px need 4.5. Tabs has the darker one already for where it lies over text (52, neutral-600): the lead may want it for every groove that lies on glass.
2. 273: off, the three are `inert`, so who hears the page finds nothing there, while the compact one is a button that says it is off. GlassTabs has no `disabled` to hand on today, so this is one for the lead: with one, handed to UI SDK's control, it would say "Theme, System, unavailable".
3. `glass-theme-switcher-settings.tsx`, 390 px: the switch goes under its words and stands 5 px over the line of the next row, where the words over it have 13. Item's own way of folding; a `py` on the switch, or a shorter row (`showLabel` off on a phone), would do.
## What you asked to be looked at
The script does what the switch does, word for word, and takes a name with `<` in it. Compact, dark and back again, writes `system` and not `light`. A `value` that is there and undefined marks none. `target` leaves the page alone.
## Good
The page is wholly dark 60 ms after the key, also a box with a transition of half a second, and only the sun still turns. All nine say the same. The button says what it will do.
## Not seen
Safari, Firefox, a real phone, a real screen reader, a real server page (the script was read, and tried by your scene).
