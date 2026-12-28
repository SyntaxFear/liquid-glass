# Time Zone Picker: judge-2, 90 (at d2aabbb1). Goes back.

| | |
| --- | --- |
| the kit's own parts | 15 of 20 (A2, A3, A4, B1) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 7 of 10 (A1) |
| opening, closing, moving | 15 of 15 |
| demos and page | 3 of 5 (B2, B3) |

## A
1. **`defaultValue="local"` throws the visitor out of the field on a page from a server.** The script came 1.5 s late, somebody was in the field and had typed `ber`: as the page came alive the focus went to `body`, the text was gone and Tbilisi stood there (a phone's keyboard shuts). The same field without `local` keeps the focus and `ber`. It is `key={local && today ? 'local' : ''}`: the input is another element. Keep the element: hold the value here until the visitor chooses (`value` given to the Combobox, `local` while nothing was said), and leave it alone if the field has the focus or a text by then.
2. **Old names in a Multi Select are no zones of the list.** `useTimeZoneOptions({ chosen: ['Asia/Calcutta', 'Europe/Kiev', 'US/Eastern'] })` with the same `value`: the chips read `Asia/Calcutta`, `Europe/Kiev`, `US/Eastern`, Kolkata stands in the list as not chosen, and choosing it gives `[…, 'Asia/Calcutta', …, 'Asia/Kolkata']`. Chrome itself says `Asia/Calcutta` to everybody in India (`resolvedOptions().timeZone`), so stored lists are full of it. In `useZones`, for a `held` name that is not in the list, give the option under the name it was given, with today's city and row: `{ ...theirs, value: 'Asia/Calcutta' }`, in the place of today's. Then it is one zone, once.
3. **A zone's own long name finds others, or nothing.** "Pacific Standard Time" finds only Hermosillo and Mazatlán, "Eastern Daylight Time" nothing, "Moscow Time" nothing. The names compared are `longGeneric` ("Pacific Time"). In `othersOf` add the `long` ones of January and July, in the page's language and in English, and compare without `standard` as well, so that "moscow time" has Moscow.
4. **`usa` finds Jerusalem and Lusaka, `uk` finds Nuuk and Kyiv, `england` nothing.** The page says "by its country", and Country Picker beside it knows all three (`glass-country-picker.tsx:51` and `:64`). Move those other names to `glass-countries.tsx` and have both read them.

## B
1. On the way to the placeholder's own example the list is empty twice: `+5` 20 zones, `+5:` and `+5:3` "No time zone found", `+5:30` two; `utc+` and `+` also nothing, and `+530` never finds one. `DISTANCE` could take an unfinished one (`:`, `:3` as what begins so) and three digits as h:mm.
2. `WRITTEN` has most marks and not all: Araguaína, Ciudad Juárez, Cuiabá, Eirunepé, Lomé, Maceió, Río Gallegos, Santarém, Büsingen, N’Djamena.
3. "new delhi" and "washington dc" find nothing, "delhi" and "washington" do.

## Ran
`check`, `consistent`, `eye`, `scenes`, `edges`: all pass. Mine: the whole list read (no city twice, all from west to east, each with its second line), 70 things typed, ten languages with `+5:30` and `+4` (Arabic, Persian and Bengali digits are right), a Multi Select with old names, a page from a server whose script comes late, with and without `local`.
Not seen: Safari, Firefox, a real phone, a screen reader.
