# Round 35, hunter 7
Dock: none. Seen, left: in a flex row beside a long text it gives way and scrolls (61 px on a phone).
Control Center: none. Seen, left: description={0} is a bare 0; a disc without icon stays empty; its pane is parted between two CSS columns (all panes of the kit are).
Confetti: none.
B onboarding-checklist: a step whose `action` is a condition that is false (`action: free && <GlassSoftButton/>`) or whose `description` is '' has a chevron that unfolds an empty strip (and it opens by itself as its turn comes). glass-onboarding-checklist.tsx:206 `const more = …`, patches.cjs 3; dur.cjs Steps.
Scatter Plot: none (round 34's change to the chart's reading tried with a native range and a second plot).
Gauge: none. Seen, left: before the script the tube's canvas is empty (value, label, ends are there), as every control of the renderer.
Theme Switcher: none; round 34's change (useWritten) tried: server and first render agree with a value the server does not know, stored and own.
Download Button: none.
Country Picker: none. Seen, left: at 160 px (two columns on a phone) the cross takes 50 px and France reads 'F.' beside its flag (every GlassCombobox; clearable={false} gives the room back); 60 px beside a long text on a phone, as every field gives way.
Analog Clock: none.
Sign-in Buttons: none.
Virtual Keyboard: none. Seen, left: a word of ten letters for return runs to its key's edge at 360 px.
A duration-picker (its box is Wheel Picker's, which has the same): in a flex row beside a sentence that does not fit on one line it is pressed together under its content. At 390 px beside "How long the oven stays on." (15 letters too many) "min" is gone; beside two lines both words are gone and "1 30" is left; beside three or four lines, or with four units, the wheels stand out of their band, over the text or out of the page (22 px); on 1000 px beside a long sentence the units go as well. A wheel of long entries shows none at all. glass-wheel-picker.tsx:201 `min-w-0` -> `min-w-0 shrink-0 ${givesWay(className)}` (and the import), as Gauge and Analog Clock have it. dur.cjs Rows: fails now, passes with patches.cjs but for `narrow` (a box of 96 px, where the words give way as decided).
Seen, left: before the script the band stands there without its figures (Wheel Picker and Date Reel draw them by script).
