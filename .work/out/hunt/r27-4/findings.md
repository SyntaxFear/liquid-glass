# r27-4 (repairs: patches.cjs; script: five.cjs, fails in main, passes with PATCH)
A: none.
B1 wheel-picker, glass-wheel-picker.tsx:617: required wheel with nothing chosen, form sent: the first entry stands twice in the band (grey behind red), clearest with a long word. Demo "form".
B2 code-editor, glass-code-editor.tsx:245: a page that writes another text at once (upper case): the caret goes to the end after a letter typed in the middle; the restore made for this is used up one render too early. GlassInput and GlassTextarea jump as well (React's habit).
B3 cascader, glass-cascader.tsx:507: a kept value whose loadChildren throws at once (not a rejected promise): the page falls over; opened by hand the same loader says that it could not load.
Seen, left: charts' onActiveChange does not say null when the step being read goes from the data (useReading, shared).
