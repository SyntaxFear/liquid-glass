# result-page at cc54eb8c, judge-figures: 97, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 7 / 10 | 15 / 15 | 5 / 5 |

## B
1. glass-result-page.tsx, before `const s = SIZE[size]`: a button of it that goes with the change takes the focus with it. "Try again" on an error, then `pending` with no buttons: the focus is on nothing, before and after the answer. (In the demo it stays, as React keeps the first button.) Repair, tried, its scenes ALL PASS with it: `result-page-judge-figures.patch` beside this file; the focus goes on from the title, only if it was in the page's result. With a case.

## Ran
Its scenes (18), edges, shoot: ALL PASS; the demos looked at in light, dark, phone and no WebGL. The four kinds in both sizes and themes side by side. The code read whole. A focus elsewhere on the page is left alone as the answer comes. Page Header's B is in (f584a031): its scenes (30) ALL PASS; the Shared 69258a8f read.

## Not seen
Safari, Firefox, a real phone, a screen reader.
