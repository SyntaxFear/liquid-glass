# Result Page at cc54eb8c, judge-inputs: 98, no A
| kit's parts | surface | sizes, type | colour | hover, press, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 9 / 10 | 15 / 15 | 4 / 5 |

## B
1. The focus is lost when the button that was pressed goes with the answer. In your own first demo: "Do not wait", Enter, and the focus is on `<body>`, though the page warns of just this for a form. As a result is often waited for with a button of its own (cancel, try again), the part should do it: in the effect on `kind`, if the focus was in here and is nowhere now, put it on the title (`tabIndex={-1}` for that moment). Or else give the demo's button one place in both states.

## Ran
Its own scenes; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: four kinds on a page and in cards of glass over blue to red, both themes; pending, done, warning, error and pending again, three frames of each (the mark and the words come in together, nothing under them moves by a pixel); in a Dialog with `autoFocus`.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness, paper.
