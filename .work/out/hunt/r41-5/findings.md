# r41-5
## A1 onboarding-checklist: `mx-4` runs it out of a phone at the right
Who: whose phone page has no padding of its own and gives its parts `mx-4` (or `mx-4 max-w-md`). At 360 px the card ends at 368, the page goes sideways. Round 40 repaired this for every part by `noWider`; this one writes `max-w-full` by hand. glass-onboarding-checklist.tsx:176. edge.cjs All.
## A2 card-input: `max-w-full` alone makes the field 32 px wide, its three inputs 0
Who: a developer who writes `className="max-w-full"` so that it stays on a phone, in any block, row or grid that does not stretch it. Nothing can be written. The kit's own table (glass-parts.tsx) says: as `w-fit`, i.e. 28rem here. glass-card-input.tsx:294. edge.cjs Pay.
## B1 duration-picker (Wheel Picker too): `mx-auto` in a plain block leaves it at the left
Round 40 repaired it for Input & co. (`inline`), not here. glass-wheel-picker.tsx:201. cls.cjs C='mx-auto'.
## B2 json-viewer: `w-fit` makes it 0 px wide (89 with a title): its rows lie in a box that has no width of its own
glass-json-viewer.tsx, the root's className: `noContent` as Card Input and Weather Card have it. c.cjs, first line (89, 0 → 372, 372).
No A or B: bento-grid, xy-pad, poll, code-editor, cascader, user-menu, app-switcher, weather-card, playlist, hotspot (a.cjs … e.cjs).
