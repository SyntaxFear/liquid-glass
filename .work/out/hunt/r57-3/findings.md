# Round 57, hunter 3
- virtual-list: archive (late, fails once and asked again, filter kept over pages, a follow button in each row, out into a sheet and back; mouse, keys, finger, glass): right.
- equalizer: archive (presets from a select, by hand, Escape while held, keys, finger; kept, undone): right.
- xy-pad: archive (a filter in a sheet), pipes (a robot's lamp through zero, off without a battery, two fingers at once with the stick): right.
- joystick: pipes (drives, drains a battery, a dialog comes while it is held by mouse and by key, turned off as it charges, four ways, two fingers; glass): right.
- battery: pipes (three sizes of one charge, low, charging, no reading, in a dialog; glass): right.
- org-chart: pipes (late, chosen, folded, a team gone and back, one that is off, a phone's outline turned on its side; keys, glass): right.
- font-picker: run (suggested, found by kind, a search without an answer put back; the poster follows): right so far.
- flip-clock: pipes (seconds, two places, in a tab that is hidden), run (a fixed start): right.
- wheel-picker: pipes (two wheels in a form, keys, flung, refused), run (none chosen, asked for): right.
- gradient-picker: run (a poster's ground: ready one, drag, add, take away, angle, kind; mouse, keys, finger): right so far.
- calculator: run (in a popover beside a field, in a sheet by keys; Not possible; a value null without onValueChange stays 0): right so far.
- funnel-chart: run (three years, one late, one step uncounted, read by mouse, key, tap; one sign-up more): right so far.
- testimonial: archive (four people, one whose press fails), run (in a page), kin (its words written beside it, longer, unfolded, short again, in the font and on the paper chosen; right to left): right.
- follow-button: archive (in a virtual list and under a card, same person in both; refused), pipes (own words, refused), run (cancelled by details.cancel), kin (pressed twice while it saves, then refused): right.
- calculator also: kin (a tape whose lines go back into it, a page that rounds its result), small (German, copied and pasted, per cent, divided by nought): right.
- funnel-chart also: kin (a step that comes and goes with a sum), small (steps taken away while one is read, all nought, German): right.
- activity-feed: archive (held back, own entry not, older ones), pipes (a log that begins empty), kin (an answer written in an entry while others like the same photo, unfolded, taken back; Arabic), small (held ones taken back, a key for each filter): right.
## No A, no B.
## Seen, left
- In a grid without columns on a phone (`grid md:grid-cols-2`, left in rounds 28, 40, 42): at 390 px an Input with a value, `w-full`, straight in a padded panel makes that panel 365 of 358 px, Combobox 397, Country Picker 389, Font Picker 425; within a GlassField nothing sticks out (grid.tsx, grid1.cjs). `grid-cols-1` cures it.
- Gradient Picker opened again keeps the colour picked last in the mixer, while the focus goes to the first on the bar.
- Calculator: Backspace after a paste takes the whole number (written so in glass-sum.ts).
- Virtual List: after a row is deleted the focus is on the first control of the next row, not on its Delete.
- The gradient-picker line in progress.txt was written some minutes before its last tests (kin2, paper, kin4) had run; they found nothing.
