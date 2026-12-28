# story-viewer at 72fcddf4, judge-figures: 93, one A. Not passed yet.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 13 / 15 | 6 / 10 | 15 / 15 | 4 / 5 |

## A
1. glass-story-viewer.tsx, `onPointerDown` and `onPointerUp`: a press on the picture while one writes also goes on. On a phone that press is how the keyboard is put away: one comes to look at the picture again and is at the next story, with the words still in the field; after the last story, at the next person's. A press beside an open menu of `actions` (GlassSelect) does the same. Repair, tried: the drag keeps whether the story was `busy` as it began (or till 50 ms before: a menu shuts first), and a press then does nothing more. A sweep and a pull stay as they are.

## B
1. The same file, the lines at the top, `bg-white/40`: over a white picture what has gone by cannot be told from what is left. From `bg-white/40` to `bg-neutral-500/80`: told apart over white, dark and grey, looked at.
2. glass-story-viewer-reply.tsx and the page's words on `actions`: the field is the same one for everybody, so words begun for Ana stand there for Ben. In the demo `<form key={person.id}`, and half a sentence on the page. (Not in the component: a button of `actions` that has the focus would lose it as the next person comes.)

A and B 1 are in `story-viewer-judge-figures.patch`; with it its scenes ALL PASS and tsc is as before.

## Ran
Its scenes (96), edges (77) and shoot: ALL PASS. The code read whole. My own, over white, wide, square and dark pictures: light, dark, no WebGL, 800 by 600, a phone of 320 by 600 and one that lies (700 by 340), with a field: looked at. Thirty stories; a caption of 200 words; the row after it, with its rings; the wide one with itself out of focus round it; the discs beside the frame on a light page: as they should be.

## Not seen
Safari, Firefox, a real phone, a screen reader, a film with sound; how smoothly it grows out of the avatar (a software renderer here: only that it does).

# Again at 31388714: 100, no A. Passed from me.
The A and both B are repaired, and what changed is read whole. My own cases on it, by touch and by mouse: a tap that puts the keyboard away stays at the story, so does a press beside an open GlassSelect, and the words for one person are not there for the next. Its scenes and edges ALL PASS. No point of mine open.
