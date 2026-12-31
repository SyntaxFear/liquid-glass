# r52-2
Run: `[T=1] [PART=2] [PROD=] bash r.sh <scenes> <script>` (T: a finger at 390 px).
## B1 font-picker (Combobox): after a choice, the next press leaves the caret in the old name
Pick System Mono, look at it, press the field again and type "ari": it reads "System Moarino", "No font found". The first press takes the whole name ("as an address bar does"), the ones after a choice do not, since the focus never left. glass-combobox.tsx, onValueChange: `fresh.current = true` (patches.cjs 1). b.cjs.
## B2 Form (in the lesson's sheet with Booking Slots): a submit button outside the form (`form="lesson"`, in the sheet's foot)
The server says what is wrong with a field: the focus stays on the button and the field is not brought into view. `here` takes that button for a place the visitor went on to. patches.cjs 2-5. b.cjs.
## B3 pdf-viewer: a document that asks for its password says so to nobody who cannot see it
"This document cannot be shown" is said aloud, "This document has a password" is not: after a press on "Staff" there is silence. glass-pdf-viewer.tsx:1182 `role="status"` (patches.cjs, last). m1.cjs, step 10 (`live`).
## No A.
