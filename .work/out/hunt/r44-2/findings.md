# r44-2
## sankey-chart: A 1 (every chart that reads: useReading in glass-chart.tsx:471)
A1. The pointer flicks over the edge of a chart whose `active` the page answers in a `startTransition` (or `useDeferredValue`), no throttling, ordinary pace: 4 of 15 passes, 8 of 15 at 4x, the lens and its pane stay for good though the pointer is gone; `onActiveChange` never tells null. A chart that keeps its own: 3 of 12 at 6x with a quick flick. Why: `set(null)` compares with the value last drawn, which is still null. Repair patches.cjs[0]; script flick.tsx/.cjs, flick1.
Held: swept, keys, Escape, data changed 6 times on the way (ends as a fresh one), lazy + data in two parts, taken away on the way (nothing runs), finger at 6x dark phone.
## app-switcher: A 0, B 0
value/open answered in raf, transition, deferred, 80 ms at 4x: keys, mouse, five quick presses, double presses 80 to 300 ms, apps that come late in two parts, links; rests; glass picture.
## hotspot: A 0, B 0
The docs' list demo with `open` answered in raf and transition at 4x: from point to point, 0 1 2 1 0 at 90 ms, from the list, Escape, Done; picture that comes late (width/height); phone dark in glass: fine.
## footer: A 0, B 0
Groups pressed 3 and 4 times quickly, open kept by the page in raf / transition / 80 ms, wide in the middle of the folding and back, 4x: right each time, nothing runs. variant glass.
## sign-in-buttons: A 0, B 0
Three quick presses are one (a promise of yours, and `pending`/`error` set in a transition), fails, again, gone meanwhile, 4x. Round 43's plate behind the error on glass: whole, looked at in light.
## transfer-list: A 0, B 0
value answered in raf, transition, deferred, 80 ms, refused; two over, one more over, one back by a double click within 150 ms at 4x: value, form and lists agree. Options that get fewer in the middle of the sliding, filter typed. Dark phone in glass after a move at 4x.
## code-editor: A 0, B 0
Typed at 12 ms a letter at 4x with the value answered in raf / transition / deferred / 80 ms: line breaks with indent, pairs, in the middle, erased, undone: the value, the field and the coloured lines are the same. 800 lines: caret stays in sight, pages. Round 43's change: brackets after an emoji are marked rightly.
## storage-meter: A 0, B 0
Data changed six times at 160 ms at 4x (none, one, four, two, none, four): both bars end as a fresh one (glass within a third of a px); lazy, data in two parts, taken away on the way; dark and light in glass.
## org-chart: A 0, B 0
value answered in raf / transition / deferred at 4x; three branches folded and opened within 90 ms, ends as it was with the lens on its plate; four plates pressed quickly; another team four times on the way; phone width and back while it folds.
## scroll-progress: A 0, B 0
Text that comes after a second in two parts, with and without `from`: right share; quick wheel at 4x, to the end, text made shorter; phone in glass.
## call-controls: A 0, B 0
Pressed once, twice, three times at 170 ms at 4x with pressed answered in raf, deferred, or its own: right. In a `startTransition` two presses within the transition both tell `true` (UI SDK's Toggle asks what is drawn; as Toggle Group in the brief): what is shown is what the page has. Clock over the minute, Leave pressed twice (once asked), failed, again, gone with its tooltip.
## onboarding-checklist: A 0, B 0
value answered in raf / transition at 4x: three ticked within 90 ms, one pressed three times, done by its button (the one before opens, focus kept), folded three times; dark in glass, both variants.
## cascader: A 0, B 0
value answered in raf / transition / deferred / 80 ms at 4x: four steps at 60 ms, keys, typed and Enter, pressed three times, anyLevel three steps at 40 ms; loadChildren slow and fast out of order, failed twice and again, left in the middle and opened again; dark phone in glass.
## magnifier: A 0, B 0
Flicked over, swept, gone and back in 70 ms, picture and detail that come late and change, keys, Escape and Enter at once, finger dragged and tapped with `rest` at 6x, taken away; with and without WebGL2.
## All
Theme turned from light to dark in the middle of the movements of app-switcher, sankey, storage meter, org chart and footer: as one that was dark all along; with reduced motion the same end, nothing runs. Standing tests of the ten charts with patches.cjs in: all pass.
