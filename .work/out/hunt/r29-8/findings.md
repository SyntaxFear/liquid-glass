# r29-8 (repairs: patches.cjs; script: bs.cjs, 7 fail in main, all pass with them)
A: none.
B1 booking-slots (round 28's own repair, in part): the time that has the focus is taken meanwhile (`disabled: true`), or goes while the window is left: the focus is lost to the page. docs3 kept it (the first only in a GlassField). patches 1-2.
B2 otp-input: with a `value` of yours a form's reset empties the input but not the cells: 1234 is seen, '' is sent, or "missing" with `required`. patches 3-4.
B3 knob: with `label` in a GlassField with a `name` the form gets nothing, though its page says the Field's name does it. patch 5.
B4 seat-picker: `value` and `defaultValue` both given: a reset leaves it, its page says it goes back; the last of the four on useAsked. patch 6.
Seen, left: Activity Feed's button in a GlassScrollArea with padding stands 44 px from its top, 12 before round 28 (the area's own scroll padding of 32).
Seen, left: after a server's error the focus goes to the first time, star, or tool of a group, not to the chosen one; Rich Text Editor and Drawing Canvas in a fieldset that is off can still be reached by Tab (nothing can be written) and UI SDK warns of their tooltips in development.
