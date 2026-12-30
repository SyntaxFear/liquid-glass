# Round 42, list 2
## A1 seat-picker in a GlassField with a label (its page: "Name the whole with an `aria-label` or a GlassField"): the Field takes the first seat for its control
Who: a visitor of a booking form who presses the words "Your seats" over the plan: seat A 1 is picked (or let go, if it was theirs), and is sent with the form. And whoever hears the page: the first seat is "Your seats, checkbox" in place of "A 1, Front, $48"; the Field's error and hint are said at that one seat.
Why: UI SDK's `findControl` takes the first `[role=checkbox]` in the Field; `activateControl` clicks it. (Gradient Panel had the same in round 34, repaired by `data-slot`.) Transfer List, Shortcut Recorder, Equalizer, Icon and Gradient Panel, Rating: tried, right.
Repair: glass-seat-picker.tsx, after `{...props}`: `data-slot="checkbox-group"` (patches.cjs 1). Then the label gives the focus to a seat and picks nothing. label.cjs: 3 fail in main, all pass with it.
