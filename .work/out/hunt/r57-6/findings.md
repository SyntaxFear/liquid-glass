# r57-6
Apps: power.tsx (a power company: pw1, pw2 mouse/finger, pw3 keys + StrictMode, pwg glass), aqua.tsx (an aquarium: aq1, aq2, aqk, aqg). `PROD=1 TOUCH=1 ./run.sh <tsx> <cjs>`.
- sankey-chart: power (kWh of a month that comes late, fails once, is emptied; read by mouse, finger, keys, by a button; kept over months; dark, glass): right.
- gauge: power (a load that comes late, a battery in an island's pane with a target, every second), aqua (water in degrees in a tile): right, glass light and dark.
- month-picker: power (drives the chart: late, failed, cleared; in a sheet's form, sent early, refused, reset, keys past min), aqua (in a dialog's form, typed 'ap', given up, again): right, glass light and dark.
- seat-picker: aqua (two feedings, seats of both kept, one taken by another while it is read, one too many, given back and undone, shown again read-only in a sheet's form; mouse, finger, keys, glass): right.
- pricing-table: power (asks in an alert first, refused, failed, taken, your own plan by another period, compared), aqua (a plan that opens a form in a dialog, given up and asked again): right.
- bento-grid: power (a dashboard: a gauge two rows high, buttons, a tile that is a link), aqua (a picture, a ticket that comes and its download), tram: right at every width used, glass.
- onboarding-checklist: power (steps done by a sheet's form, by a page, by hand and taken back, folded, dismissed), tram (read-only: a dialog, a download that goes on under the lock screen): right; the focus goes along.
## A1 lock-screen `inline`: a phone on a page of yours (the docs' first demo, their own "use it for") slides over the page's Navbar as one scrolls, and covers it
Who: every visitor of a landing page that shows the docs' phone under the kit's GlassNavbar: at 390 px the whole bar, name and menu, is under the lock screen and cannot be pressed; at 900 px its middle with the links. The same over a Scroll Progress' bar, an island, a Tab Bar, a fixed checklist (z-40 or less).
Why: glass-lock-screen.tsx:352 `absolute z-50`, and the box around it (`relative overflow-clip`) makes no layer of its own, so 50 counts on the whole page; Navbar is z-40.
Repair tried: patches.cjs (glass-lock-screen.tsx:336, the box is `isolation: isolate` while the cover is there). phone.tsx/.cjs: 4 fail (twice), 0 with it, StrictMode and glass too; a Navbar inside the phone is still covered. Its own tests pass.
- lock-screen: race (a phone on a page): A1; tram (over a story, a call, a half-written text, a download; a check that fails, wrong, right; keys, finger, glass): right.
- spotlight-card: power (three offers with buttons and a toast), aqua, tram, race (two of glass over a picture, a select in one; 390 px, right to left, dark): right.
- footer: power, aqua, race (groups folding on a phone, controlled, real links and buttons, glass, right to left): right.
- scroll-progress: aqua, race (beads over the page's parts, the page growing late, finger, right to left): right.
- download-button: power, aqua, tram, race (a file that is there, one that is not, icon alone, mouse, finger, keys): right.
- dynamic-island: power, aqua, tram, race (one to three activities coming and going, buttons in the pane, Escape, press outside, keys): right.
- story-viewer: used in the apps by mouse, finger and keys (opened from its ring, forward, back, shut, focus back): right.
- pdf-viewer: power (on the Bills page), tram (the rule in a dialog, the book in a sheet), mouse, finger, keys, dark: right.
