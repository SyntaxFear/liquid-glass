# Hunt, round 20
Read `.work/HUNT.md` to `.work/HUNT19.md` first: all hold here too, with these changes.
- Round 19 is repaired: `.work/out/hunt/round19.md`. Trees: `main` = now, `docs3` = before round 18's repairs, `old` = the original. Your folder: `.work/out/hunt/r20-1/`.
- One hunter, about 20 minutes, a report under 25 lines. Two B at the most. An A is something an ordinary visitor or developer meets, not a rare timing.

Subject
1. What round 19 changed (`git diff ca52e21c..HEAD -- src/components`): Date Reel with a parent that keeps the value (answers at once, late, refuses; all three modes; taken away while it waits), Date Range Picker typed, cleared, reset, in a Field and `required`.
2. Refusals elsewhere: every control that takes `value` and `onValueChange` with a parent that keeps the old value without rendering (Slider, Knob, Rating, Tabs, Tab Bar, Toggle Group, Listbox, Select, Combobox, Multi Select, Number Input, Color Picker, Tags Input, Switch, Checkbox, Radio Group, Choice Card, Carousel, Pagination, Sortable List, Kanban, Tree View, Resizable Panels, Accordion). Does it show what the parent holds, and does the form send what is shown?
