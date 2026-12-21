# Wheel Picker, second time: 91 and 97
The old faults are gone. Lines in `glass-wheel-picker.tsx`.

## A
1. **Years are cut at their natural width**: `[1990 … 2049]` shows 2026 in the band and "20…" in every row above and below. The width is measured in `font-medium` (46.656), the rows are in normal weight (46.688). 589: `truncate` → `truncate px-px` (tried, works). Case: no row has `scrollWidth > clientWidth`.

## B
1. **The unit is torn, not given up whole** (609): three wheels at 320 px are 2 to 3 px short and all three units are cut; at `w-40` half letters. Without `truncate`, a wrapping flex one row high: `flex h-9 flex-wrap overflow-hidden leading-9` with `<i className="h-9 w-px" /><span className="whitespace-nowrap">{unit}</span>` (tried). See that 2 px at 320 do not cost all units.
2. At 220 px a wheel without a unit loses figures while its neighbours keep their units (582): `shrink-0` when it has no unit and its longest entry at most 4 characters (tried).
3. The basic demo narrows by 8 px at "1 hour" and moves under the finger: `unit="h"` or a fixed width.
Leave: the red and the grey of "nothing chosen" are Date Reel's.
