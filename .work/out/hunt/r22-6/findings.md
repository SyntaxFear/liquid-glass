B hotspot: double click on a point opens and shuts the card (GlassPopover stays open). repair in patches.cjs; hotspot-double.cjs
A sign-in-buttons: `error` that is the same twice is not said the second time (sign-in-again.cjs, scenes Kept and Cleared). Repair in patches.cjs. One line of its own test ("and goes with the next press") then has to change: a promise that ended well with the error still given shows it.
B virtual-list: className flex-1 in a column keeps max-h-96; fill.cjs fails in main (Column), passes with fill-patch.cjs (boardHeight)
