# r34-8 (repairs of round 33, shared parts)
A1 chart (all on useReading): a Range Slider of the page that sets `active`: every press on its track is undone at once (10, then null; thumb at the start). glass-chart.tsx:457,483,541. patches.cjs, drive.cjs (16 fail, all pass with it).
(Re-graded: the chart is a B, as round 33 graded two charts that share one `active` on a finger.)
A1 flip-card: a press on a field anywhere but on its text (icon, https://, padding, chips' room; 16 to 26 % of a field 342 px wide) focuses it AND turns the card over, mouse, finger, real glass. Page: "Links, buttons and fields on a card keep their own press." glass-flip-card.tsx:62 PRESSED + [data-slot=input-group],[data-slot=command]. flip3.cjs (SHORT=1), flip2.cjs.
counters: 12 parts in 3 places x 3 languages, no finding (count.cjs)
B1 chart: final repair in patches.cjs (the first four entries); closing stays as it was for everything but sliders. A wider one (close only what is read here) was tried and dropped: scatter-plot's standing test lost the first key after a fast click.
Promises tried in the 16 shared parts: parts.cjs, about 75 lines, none fails (its FAIL lines are expectations of the test: snap rests clear of the fade, confirm comes as the thumb lands, my own rejected promise, UI SDK's `query` warning).
pdf viewer, map, held pad key: pm.cjs, no finding (its FAIL lines: the page is told once more on return; the zoom button goes to whole steps).
flip card with 560 demos (flip.cjs), 20 dragged (flip3.cjs without SHORT): only fields.
