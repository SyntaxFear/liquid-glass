# Round 48, hunter 6: no A, no B

| Component | Neighbours taken |
|---|---|
| comment-thread | Select (order), Toast (Undo), Dialog (report) |
| dock | App Switcher, Action Bar, Toast, Sheet |
| sankey-chart | Toggle Group, Table, Tabs, Number Input |
| dynamic-island | Banner, Slide to Confirm, Progress Circle, Dialog |
| icon-picker | Tree View, Color Picker, Tabs with Emoji Panel, form in a Dialog |
| footer | Theme Switcher, Select, Cookie Consent, letter form with Toast |
| call-controls | Menu, Popover with Reaction Bar, alert Dialog |
| confetti | Questionnaire in a Dialog, Slide to Confirm with Progress Circle |
| booking-slots | Stepper, Hold Button, Time Zone Picker, form |
| onboarding-checklist | Menu, Sheet with a form, File Upload, Toast |
| gradient-picker | Color Picker, undo history, Sheet |
| radial-menu | Drawing Canvas, alert Dialog, Toast |
| map | Radial Menu, Sheet with a second map, Carousel, Tabs |
| spotlight-card | Switch, Select, Read More, Like Button, Flip Card, Tabs, Dialog |

Seen, left:
- A toast at `side="bottom"` lies over a dock at `bottom-4` (the developer's own choice; `offset` is there).
- Onboarding Checklist: when `value` is emptied from outside, the last open step stays the open one, so none is unfolded until pressed.
