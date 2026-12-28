# follow-button at 250e9a45, judge-figures: 99, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 10 / 10 | 15 / 15 | 4 / 5 |

## B
1. src/docs/demos/glass-follow-button-basic.tsx:18: at 390 px the three buttons are as wide as the frame and touch both of its edges; narrower they go out of it. `items-center justify-center gap-3` -> `flex-wrap content-center items-center justify-center gap-3 px-4` (not tried).

## Ran
Its scenes, edges and shoot at 250e9a45: ALL PASS; its demos looked at in light, dark, phone and no WebGL. The code read whole. Beside Button and Soft Button in three sizes, both looks, light and dark: the same heights and light. Edges with the branch's own edges.cjs. The Shared commits weighed: 549d404d lets be only a hidden span straight in a control whose own canvas is at opacity 0, as Toggle's flood is: right. 5c2a789d lends that flood: right. Without 549d404d edges fails 47 lines, so the two must be joined together.

## Not seen
Safari, Firefox, a real phone, a screen reader.
