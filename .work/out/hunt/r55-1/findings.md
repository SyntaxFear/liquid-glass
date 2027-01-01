# Round 55, hunter 1
Apps: lib1.tsx (library: navbar, tabs, dialog, forms; lib1a/lib1b mouse, lib1c finger, casc glass)
## B1 cascader: with one list open, a name of 15 letters is cut ("Home and gar…") though 120 px of the pane stand empty beside it
glass-cascader.tsx:382, `shrink-0 flex-col` + ` only:grow` (patches.cjs); casc.cjs: 2 of 2 fail, pass with it.
yard.tsx (boat yard: yard1 mouse, yard2/yard3 finger, yard4 keys + StrictMode, yardg glass)
## B2 story-viewer (docs): a Like Button in `actions` given per picture stays red on the same person's next picture
key.cjs over story.tsx: Plain fails, Keyed (`key={story.id}`) passes. Words for the page, content.ts, paragraph after the reply demo: "From one picture to the next of the same person they stay: give a heart `key={story.id}`, or the next one is red too."
tax.tsx (a terminal in the tax office, all written on Virtual Keyboard: tax1/tax2 mouse and finger (T=1), tax3/tax4 keys, StrictMode and RTL=1), van.tsx (courier's phone: van1 finger, van1M mouse, van2 scanner without a reader, van3 keys), taxg/vang glass: nothing.
No A. Seen, left: 40.5 in a Number Input turns to 41 (step 1, old part); keyboard stays on its figures as another field is chosen; a Hold Button kept for the next item stays done without `resetAfter` or a `key`.
