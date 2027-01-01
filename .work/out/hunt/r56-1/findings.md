# Round 56, hunter 1
Apps: car.tsx (second hand cars: car1 mouse/finger T=1, car2 keys + StrictMode, car3 drags, dark, glass): nothing.
esc.tsx (an escape room on a phone: esc1 finger, M=1 mouse, esc2 keys + StrictMode, R=1 right to left and dark, escg glass): nothing.
proj.tsx (a cinema's projection room: proj1 mouse, T=1 finger, proj2 keys + StrictMode, R=1 Farsi and dark, projg glass): nothing.
## B1 flow-diagram (and sankey-chart, the same line): a colour on one step alone changes the whole drawing
Who gives `nodes={[{ id: step, tone: 'blue' }]}` for where an order is: named alone, it counts as the first of all. In the page's own example "Reorder" and "Pack" change sides; where a way leads back to the first step (Draft, Review, back to Draft) the drawing begins at "Review" and Draft stands under it. It jumps to and fro as the order goes on. glass-flow-diagram.tsx:109, glass-sankey-chart.tsx:115 (patches.cjs 1, 2: the order of those named holds among themselves). flow.cjs over flow.tsx: 4 FAILED, ALL PASS with it. Not an A: the page says that their order counts, nothing is lost, and all steps in `nodes` hold it still.
With it the standing test flow-diagram.cjs:102 must tap `[data-step="1"]`, not "2": n6, named alone, had pushed n1 to the second place. Sankey's test passes.
blood.tsx (blood donation: blood1 finger, M=1 DK=1 mouse and dark, blood2 keys + StrictMode, bloodg glass and dark): nothing. Its 2 FAILED in blood2 are the script's own Tab search going past a button that had the focus already.
over.tsx (ticket and spotlight-card as glass over a picture, light on a phone, dark on a desk): nothing.
