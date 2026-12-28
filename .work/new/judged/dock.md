# Dock, second time: 91 and 97
The old faults are gone. Lines in `glass-dock.tsx`.

## A
1. **An icon that comes or goes while the row is grown ends the growing for good**: all tiles drop from 72 to 48 px in one step, `overflow-x: auto` stays on, nothing grows again. 247 counts the grown tiles' transforms. Measure without them: the children's `offsetWidth`, the gaps and the padding against `clientWidth + 1`. Case: grow, add, remove; still grown, and grows again after leaving. (`Changing` does not notice this.)

## B
1. The focus ring runs over the running dot: `FOCUS_INSIDE`, or the dot above it; look at the picture.
2. The page: "the icons grow less, or not at all" where there is little room (eight at 440 to 460 px do not grow); about 24 px of room above in a box that cuts; a word as badge wants `md` or `lg`; the UI SDK text as a `note`.
