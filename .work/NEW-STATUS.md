# The 100: where each stands (kept by the lead)
Passed = 95 or more from two judges and no A open.

| Group | Component | Judged | Stands |
| --- | --- | --- | --- |
| 1 | Heatmap, Gauge, Dynamic Island, Notification Center, Control Center, Dock, Wheel Picker, User Menu, Credit Card Input (97, 97), Card Stack (96, 99) | all 95+ | LIVE as 4.31.0, `main` 2c19f0ba |
| 2 A keys | Masked Input, Number Keypad, Virtual Keyboard, Calculator, Shortcut Recorder | 96 to 99 | passed, tip of `new100/w2-keys` |
| 2 B pickers | Country, Time Zone, Font, Icon Picker, Language Switcher | 96 to 99 | passed, `new100/w2-pickers` 9d94f1d7 |
| 2 C time | Month Picker, Booking Slots, Stopwatch, World Clock, Duration Picker | 97 to 100 | passed, `new100/w2-time` 35be58d1 |
| 2 D charts | Radar, Funnel, Candlestick, Scatter Plot, Treemap | 97 to 100 | passed, tip of `new100/w2-charts` |
| 2 E cards | Flip Card, Tilt Card, Spotlight Card, Bento Grid, Masonry Grid | 97 to 100 | passed, `claude/project-thread-wo1eqc` |
| 2 F buttons | Like, Follow, Hold, Download, Back to Top | 98 to 100 | passed, `new100/w2-buttons` 752fa426 |
| 3 G pads | Joystick, XY Pad, Gradient Picker, Seat Picker, Equalizer | 96 to 100 | passed, `new100/w3-pads` 91b77193 |
| 3 H clocks | Analog Clock, Flip Clock, Battery, Storage Meter, Confetti | 98 to 100 | passed, `claude/project-thread-0ce1ia` 6167d6bc |
| 3 I graphs | Sankey, Flow Diagram, Org Chart | 97 to 100 | passed, `claude/project-thread-99y7vn` 318ad643; Gantt, Word Cloud to come |
| 3 J shop | Product Card, Shopping Cart, Coupon, Receipt | 97 to 99 | passed, `claude/project-thread-ip33vh` 0b04307a; the rest to come |
| 3 K menus | App Switcher, Browser Tabs, Workspace Switcher | 97 to 100 | passed, `new100/w3-menus` 3bf43205; Radial Menu to come |
| 3 L over | Share Sheet, Quick Look (d7088e90), Lock Screen | 98 to 99 | passed, `claude/project-thread-9kayu6` dfbfae8b; Hotspot, Cookie Consent to come |
| 4 M | Footer, Page Header, Scroll Progress, Sign-in Buttons, Result Page, Onboarding Checklist | 97 to 100 | passed, `claude/project-thread-wo1eqc` e6687316 |
| 4 N lists | Virtual List (looked at again), Tree Table, Transfer List | 97 to 100 | passed, `new100/w3-lists`; Cascader, JSON Viewer to come |
| 4 P media | Playlist, Lyrics, Call Controls | 97 to 100 | passed, `new100/w4-media` 9238b869; Story Viewer to come |

Joined = in the docs and the registry on `new100/g1` (fix-g1). Merge order of group 2: time needs Wheel Picker (g1-inputs) first.
Shared for the agents file: Spotlight Card's light, text in its handoff.

Left over from group 1 (small): Credit Card Input cuts a number of 19 digits in windows of 456 to 639 px (perhaps `max-sm:w-lg`).
Also in 4.31.0: Data Table's hidden words no longer widen the page (fixed), Progress Circle in steps fills as one length (fixed).
In the charts branch: the lens over a chart in a Dialog is grey (existing fault, being repaired there).

## Done
All 100 are live: 4.31.0 (10), 4.32.0 (36), 4.33.0 (52), 4.34.0 (2, Map and PDF Viewer). Verdicts: `new/judged/`. Left, small: PDF Viewer, Enter for the next match in the first quarter of a second of a zoom can leave the match out of sight; Credit Card Input cuts 19 digits in windows of 456 to 639 px.

4.34.1 (30 December) and 4.34.2 (1 January 2027) hold the repairs of 37 hunt rounds; the last, folder r58, found no A.
