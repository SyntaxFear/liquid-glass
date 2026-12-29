# Time Zone Picker, judge-1, first time: 96, passes
Commit c109bb18. (I had begun on the version before it and found two A there: `uk`, `usa`, `turkey`, `holland`, `england` found nothing or the wrong zone, and old names in a Multi Select stood as `Asia/Calcutta` and were not ticked. Both are right in this commit, tried again.) No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 7 | B1, B2 |
| opening, closing, moving | 15 | 14 | B3 |
| the demos and the page | 5 | 5 | |

## B
1. `us` + Enter takes Ushuaia, while `uk` takes London. `glass-time-zone-picker.tsx`, `CITIES`, `America/New_York` and its like, or `alsoCalled('US')` in `glass-countries.tsx`: add `US` as a whole name.
2. `5:30`, `gmt 4` and `+5.5` find nothing. `distanceOf`: a missing sign after `gmt`/`utc`, or before a colon, is a plus; `.5` is `:30`. `bombay` too: one word more at `Asia/Kolkata`.
3. The first letter in the full list takes 0.35 to 0.7 s here, with the glass drawn by the processor. A list of 419 rows; worth a look if Combobox ever draws only the rows that are seen.

## Tried and right
- 70 words typed: cities, big cities without a zone, countries in the names people use, PST and its like, distances with and without zeros, IANA names.
- Values: old names, aliases, `Etc/GMT+5`, `CET`, one that does not exist, `''`, `null`. Tab with a whole name, an old name, a city on another's clock. What a form sends.
- `zones` with old and unknown names, `suggested`, `date` in July. A Multi Select with three stored names: the cities, ticked, kept as they were given.
- Looked at: the three demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox (it does not say which zones a country has), a real phone, a screen reader.
