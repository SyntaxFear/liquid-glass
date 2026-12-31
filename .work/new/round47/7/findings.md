gradient-picker: Floating Window, Editable Text, Popconfirm, Sortable List, CSS written by hand (a.tsx Editor; gp, gp2, g1): right. No A, no B.
radial-menu: Kanban, Editable Text (Rename), Command (Find), an action that changes what is off (a.tsx Board; rm, g1): right. No A, no B.
map: Filters over it, a Command that flies to a shop that is filtered away, Emoji Picker and Editable Text in its card, + 0 - typed there (a.tsx Finder; mp, g2): right. No A, no B.
card-input: Slide to Confirm (the bank refuses once), Stepper, Popconfirm, in a Sheet, mouse and finger (a.tsx Pay; ci, g3): right. No A, no B.
ticket: Context Menu round it, Slide to Confirm, Popconfirm and Copy Button on it, used, given back, valid again (b.tsx Door; tk, g4): right. No A, no B.
shortcut-recorder: Command dialog opened by the keys that were recorded and binding the other, Floating Window (Escape), Kbd, Popconfirm, a field beside it (b.tsx Keys; sr, g4): right. No A, no B.
flip-clock: Date Picker with time (a part taken out and written again), Range Slider, Toggle, a Floating Window that is sized and folded (b.tsx Launch; fc, g4): right. No A, no B.
## A1 story-viewer: a story one goes back to stands still for ever
Who: everybody who presses the first third of the picture (or ←, Home, "Previous") to see the last story again; in the docs' own first demo too, `main` and `live`. The line at the top stays at 0 while the button still says "Pause"; it goes on neither to the next story nor to the next person. Its picture still lies there (the layer under the new one), so `onLoad` does not come again and `ready` stays the other story's.
glass-story-viewer.tsx, Scene, before `const plays`: patches.cjs 1. Shown by story.cjs (S=story, scenes b) and demo.cjs (the docs' demo).
## A2 story-viewer: a picker with a field in `actions` holds the story for ever
Who: a visitor who answers a story with an emoji from the + of a Reaction Bar (or any popover with a combobox in it) in `actions`, picked or Escape. The field in the popover says aria-expanded=true as it leaves; that it is taken away is not looked at, so `busy` stays.
glass-story-viewer.tsx:502, `childList: true`: patches.cjs 2. Shown by story.cjs.
funnel-chart: Filters over it, a Data Table whose chosen row is read in it and back, Resizable Panels made narrow and folded (b.tsx Sales; fu, g4): right. No A, no B.
spotlight-card: a Sortable List's grid of them (dragged, by keys), Editable Text, Popconfirm, Context Menu in each (c.tsx Shelf; sp, g5): right. Seen, left: while a card is dragged the light stays where the drag began. No A, no B.
cookie-consent: Command dialog (Cookie settings), Context Menu, Popconfirm that ask again and the focus back, Tour, Action Bar and Floating Window at the same foot, a word in a field meanwhile (c.tsx Visit; ck, ck2, g6): right. Seen, left: on a phone a Floating Window that is opened lies whole under the card until it is answered. No A, no B.
scroll-progress: Timeline that loads more, Data Table that is filtered to a few and to nothing, a Tour that scrolls the box (c.tsx Story, Story2; sg, sg2, g6). No A, one B:
## B1 scroll-progress: `from` with the box that scrolls itself: no line at all, and no word why
Who: a developer who has a ref on the box (as other libraries' `container`) and hands it over as `from` ("which text"); his page scrolls too or not. glass-scroll-progress.tsx, boxOf and shareOf: patches.cjs 3 and 4. Shown by sg.cjs (last line).
joystick: a Map it flies (goTo in onHold), Popconfirm that comes while it is held, Toggle Group that changes its axis while it is held with the keys, Slide to Confirm that turns it on (c.tsx Drone; js, g6): right. Seen, left: a question that comes under a held mouse does not stop it. No A, no B.
