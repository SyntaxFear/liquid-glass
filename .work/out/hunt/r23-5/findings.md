# Round 23, hunter 5
Run: DIR=.work/out/hunt/r23-5 [PATCH=.work/out/hunt/r23-5/patches.cjs] ONLY=… node .work/tools/scenes.cjs main <file>
A1 virtual-list: an id on two pages leaves rows in the page for good, up to 8 over each other after a new entry. b, ONLY=Pages; a, ONLY=ListTwice (its `gap` line is row 0, B1).
A2 poll, `multiple` with a `value` that answers late (80, 250, 900 ms): of two answers pressed at once the first is lost. e, ONLY=Choices.
A3 weather-card with `hours`: in a wrapper in a grid or a flex row its place is as wide as all the hours; a 390 px phone page becomes 1424 px. f; its own first demo is 457 wide in a grid, h.
B1 virtual-list: row 0 is always in the page, so Tab into a scrolled list jumps to its top. e, ONLY=TabIn.
B2 barcode-scanner: hidden with display: none it goes on reading and calls onScan (0 x 0 px passes "is it seen"). b, ONLY=ScanHide. The camera itself stays on.
B3 language-switcher, treemap, lyrics: a readonly list (`as const`) is a type error. types.tsx with tsconfig.json.
Seen, left: Storage Meter (label) and Workspace Switcher (name) of 72 letters widen a wrapper in a grid on a phone; same width question, not looked into: Browser Tabs 576, Card Input 448, Code Block 631, Code Editor 630, Org Chart 570, Seat Picker 476 (basic demos in a plain grid at 390, h).
