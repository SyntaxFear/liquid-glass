# r46-8, the glass itself
## A: engine.ts:4304 (`shifted`), and 4361 (`restTimer`). What never rests holds the rest up by its own kind.
An answer streams in, a <span> a word every 40 ms; meanwhile a list is swapped, filtered, opened or a route turns. Pinned glass and an open Select keep the old page until the answer ends.
chat.tsx/chat2.cjs (WAIT 14 s before, 6 s after): Spans 32076 px (twice), SpansSelect 56037 px in main; docs3 the same; Text (one text node) 9 px. never.tsx/never.cjs: Route_Stream 34606, Gone_Stream 35003, Open_Stream 25754 (production, dark, 390).
Why: every record of a new element calls shifted(), which starts shiftTimer (80 ms) anew. Round 45 parted style, words and class; React's coming and going and what grows still share one timer that never ends.
Same line of thought, B: a class or data-state written every 50 ms or frame starves restTimer: Colour_Lights, Colour_LightsRaf, Colour_Meter 36278 px, docs3 the same.
Repair: patches.cjs (waits 500 ms at most). All of the above 0 to 6 px; busy.tsx, late.tsx, table.tsx as before.
Cost (price.cjs): about two looks a second while it streams; at rest 0/0/0.
## False: an open menu over a page that changes, tested before its opening had ended (7 to 12 s here); 0 px at rest (pop.cjs).
## Known, seen again: WizardPlain 12726, Boxed 10205, DetailAbsBack 12470, Cover 24168; bgClassFade in `over` 0 to 321 with and without the patch.
