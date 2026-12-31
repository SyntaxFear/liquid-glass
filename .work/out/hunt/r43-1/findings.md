# r43-1
Scenes: a.tsx, a.cjs (sankey, seat).
## sankey-chart
data (null, empty, late, new), nodes (label, tone, color), tone, color, height 100-600, amounts, inLabel/outLabel, ofSourceLabel, fromLabel/toLabel/valueLabel, format (inline function, Intl), locale, empty (string, node), active (name, place, unknown, null), defaultActive, onActiveChange (arguments), className: each holds.
## seat-picker
rows (gap, label, null, objects), value (with ids not on the plan), defaultValue + reset, onValueChange, taken (later: let go and said), max 0/1/2, tiers, stage (word, false), legend, size sm/md/lg, name, form (another form), disabled (Field), readOnly, free/taken/pickedLabel, maxLabel, goneLabel, className w-60, ref: each holds. Round 42's `data-slot` (label names the group, a press on it focuses and picks nothing): whole.
## stopwatch (b.*, Watch/Kept/Pics/Demos)
defaultValue (0, hours, 99 h, NaN), running/defaultRunning, onRunningChange (running, ms), laps/defaultLaps, onLapsChange, onReset, precision 0/1/2 changed while it runs, lappable, size, variant, disabled, all labels, lapName, locale (de, ar-EG), className (w-full p-2), div props: each holds.
## shortcut-recorder (b.*, Rec)
value/defaultValue (null too), onValueChange, refuse, bare, onRecordingChange, placeholder, size, name/form/required, disabled, labels, className, ref, surface/material/shake: each holds. Seen, left: `material="tinted"` without a bg class shows no field, as the original's Input.
## word-cloud (b.*, Cloud)
data (null, zero, empty label, 120), height 80-500, format (inline function, Intl), locale, active/defaultActive/onActiveChange, wordLabel, valueLabel, empty, className w-40: each holds.
## coupon (d.*, Cou/CouKept/Pics)
offer (text, node, 17 letters), title, description (null), code (another one: untaken again; none; 32 letters), expires (past, null, other year), onApply (undefined, false, promise, reject), applied (kept, undone)/defaultApplied, onAppliedChange, variant, all labels, expiresLabel, copyLabel/copiedLabel, locale, className: each holds.
## follow-button (d.*, Fol)
pressed/defaultPressed, onPressedChange (cancel, promise that fails), onPressError, label/pressedLabel/undoLabel, aria-label, errorLabel, icon/pressedIcon/null, iconOnly, five tones, variant (changed later, ref kept), size, disabled, controller (toggle), surface, className w-60: each holds.
## app-switcher (e.*, App/Open)
apps (icon, img, letter, long name, disabled, href, target, none), value (null)/defaultValue, onValueChange (not for the open one), columns 1/3/4/9, children, empty, label, size, variant, icon, align, open/defaultOpen/onOpenChange, surface liquid, tempo, className, ref; keys in four directions, focus in and back: each holds.
## result-page (e.*, Res/Pics)
kind (all four, changed: said, focus goes to the title when its button goes), title (90 letters), children, details, actions, size, icon, art, level, autoFocus, className, ref; Action variant, onClick, asChild: each holds.
## booking-slots (f.*, Book/Fetch; label.*)
slots (bad, zoned, twice, disabled, labelled, none), value (disabled one, null, other month)/defaultValue, onValueChange, loading + onMonthChange (fetching), min/max, children, variant, name/required/disabled/readOnly/form reset, hourCycle, weekStartsOn, locale, today, empty, all labels, className w-full, ref/id: each holds, but for:
**B1** a press on the label of the GlassField around it (the page's own form example, "Yoga for beginners") does nothing, where on every other field, Seat Picker too, it goes to the control ("A press on it goes to the control", glass-field.tsx). UI SDK's label takes the listbox for the control, and that cannot have the focus. glass-booking-slots.tsx, the listbox: `onFocus={() => (within.current = true)}` → patches.cjs 1 (`tabIndex={-1}`, and what focuses the list goes to its time). label.cjs: 2 fail now, pass with it; `.work/new/booking-slots.cjs` passes with it.
## barcode-scanner (f.*, Scan/Demos2)
onScan (value, format, typed), active/defaultActive/onActiveChange, continuous (again after it was away), formats, detector (object, none: unsupported), facing + constraints (as asked of getUserMedia), stream, manual, onProblem (three), disabled, labels (partly, empty), className h-60 w-72; focus from button to button: each holds.
## joystick (g.*, Joy/Pics)
onValueChange (0,0 at the end, also turned off while held), onHold (seconds add up), axis, directions 4/8, deadZone 0/0.8/2, size, label/aria-label/GlassField, format, locale, color, disabled, ref/id, keys with Shift and Escape: each holds.
## playlist (g.*, Play/Pics)
tracks (without a title, peaks, none), value/defaultValue, onValueChange, shuffle and repeat kept by a parent that refuses and at first, onShuffleChange/onRepeatChange, repeat one at a song's end and off again, title (word, node), trackActions (none for one), moreLabel, speeds, tone, labels, locale ar-EG, ref, className h-80 w-72: each holds.
## drawing-canvas (h.*, dim.*)
value (refused: gone after 300 ms; kept; null from the parent begins without steps back), defaultValue and reset, onValueChange, brush/defaultBrush/onBrushChange whole and in part, colors (names, one, none, a colour that is not among them), children, toolbar, size, name/form/required/disabled/readOnly, locale ar-EG, surface, labels, className, drawingToPng (scale 1/2/3, ink, background, null), drawingToSvg, all keys: each holds. In a picture a disabled bar's Undo seemed darker than its neighbours: measured, all are at 0.40.
## hotspot (i.*)
x/y (edges, ltr and rtl, two widths of the box), label, children (none: a button with onClick), mark (letter, number), side and align (all twelve, ltr and rtl; left/right go under on a phone), pulse (gone once opened, false, disabled), open (refused, closed by the parent)/defaultOpen/onOpenChange (reason), controller, cardClassName (w-80, wider than a phone: 374 of 390), material/surface/disabled/className, GlassHotspots className: each holds. `tint` was given wrongly by my scene (it is a number), so not seen here. Seen, left: with a GlassPopoverTitle on it the card is named by that title, not by `label`.
