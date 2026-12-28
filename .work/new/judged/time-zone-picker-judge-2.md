# Time Zone Picker, second time: judge-2, 98 (at c109bb18, read and run at 31444a09). Passed.
First judging: 90 at d2aabbb1 (this file's history). All four A and the three B were tried again and are gone.

| | |
| --- | --- |
| the kit's own parts | 19 of 20 (B1) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos and page | 4 of 5 (B2) |

No A.

## B (no new judging needed)
1. A Multi Select that holds one zone under both its names (`['Asia/Calcutta', 'Asia/Kolkata']`) shows "Asia/Calcutta" and "Kolkata": in the `held` map the second takes the first's place, so the first has no option and stands there as it is written. Give the ones left over a label too (`cityOf(zoneOf(zone, true))`).
2. "utc 5", a distance with no sign, finds nothing. That is a guess either way; leaving it is fine.

## Ran
`check`, `consistent`, `scenes`, `edges` pass, and Country Picker's scenes, whose names moved to `glass-countries.tsx`. Mine: the script 1.5 s late with "ber" typed (the focus, the letters and the element stay); `local` in a form, chosen, emptied and reset twice; an old name in a Multi Select taken off and put back; twenty things typed on a German page, `mitteleuropäische sommerzeit`, `+04`, `-0`, `uk`, `bst` among them.
Not seen: Safari, Firefox (their time zone lists differ), a screen reader.
