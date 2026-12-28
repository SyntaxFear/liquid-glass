# Sankey Chart, judge-6, second time: 98. Passed. No A.
Commit 17f341d5, judged afresh. Parts 20, surface 20, sizes and words 13 of 15 (B1), colours 15, hover and focus 10, motion 15, demos 5.

The old faults, tried again: the pane is level with its lens on all fourteen things and flows at 760 and 320 px, on a bar and on a band, with no leap between the two; the name it says again goes from the drawing and comes back; "Share 18%" is whole at 320; what has no known flow stands there without an amount. `level` changes nothing for the charts that do not ask for it. Run: scenes, edges, shoot, check, consistent: all pass. Looked at with glass in light, and in dark on a Card over red.

## B
1. At 390 px, right to left, Market is written "M…" and Food "Fo…": a name of one letter says nothing. `glass-sankey-chart.tsx:407`, from `limitOf(…) >= 20`, to `limitOf(…) >= Math.min(text[k].name, 40)`: whole, or with three or four letters, or left to the pane as the ones beside it are.

---
# The first time
Sankey Chart, judge-6: 93. Back for one repair.
Commit 273931cf. Parts 20 of 20, surface 20 of 20, sizes and spacing 12 of 15 (A1, B1), colours 15 of 15, hover and focus 7 of 10 (A1), motion 14 of 15 (A1), demos 5 of 5.

## A
1. **The pane does not stand beside what is read.** `ReadingGlass` puts it at the very top as soon as the lens is taller than wide (`beside` in `glass-chart.tsx`: `latest.current.height > latest.current.width ? 0 : …`). That is right for a chart whose lens is as tall as the drawing. Here nearly every lens is a bar's, so the pane for Food, Power or Savings hangs over Rent, up to 220 px from its lens, and hides Rent's name and number. A thin band has a round lens and there the pane is level: with the arrow keys it leaps between the two (y 36, 193, 36). The file's head and the page both say "beside it stands how much it is".
   Repair (tried, five pictures before and after): an optional `level` on `ReadingGlass`, `y: !level && height > width ? 0 : clamp(…)`, given by the Sankey. The pane then lies over the name it repeats and over no other. Without `level` nothing changes for the other charts. Case: the middle of the pane is within its own height of the middle of the lens, for every item, or it stands at the drawing's edge.

## B
1. "Of the source" is cut to "Of the sour…" on the pane at 320 px (first and sixth item), and right to left at 390. A shorter word of ours (`Share`), or let that line wrap.
2. A thing whose flows are all `null` or below 0 stands there as "B €0" with no bar: it is not known, not nothing. Leave the amount out where no flow of it has a number.

## Ran
Its test, `edges`, `check`, `consistent`, `shoot`: all pass, pictures looked at. My own scenes: nine flows in four columns with one that leaps over two; at rest, on a bar, on a band and by the keys, light and dark; on a Card over red, in a Panel, beside Funnel Chart; 320 and 390 px by finger, right to left; data changed while it is read, turned round, in unlike out, circles, itself alone, numbers as names, a node named twice.
Not seen: Safari, Firefox, a real phone, a screen reader; the first drawing only in still pictures, since WebGL is drawn in software here.
