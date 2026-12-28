# Address Input, second time: judge-2, 98 (at 5d11932f). Passed.

The first judging (97, at 35f3e843) is in the history of this file. Its two small ones are repaired: no suggestion of the country before, and the county of Ireland may be left empty.

| | |
| --- | --- |
| the kit's own parts | 18 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos and page | 5 of 5 |

No A.

## B (not this component's own)
1. When the browser fills in the country, UI SDK writes in the console a second later that `query` was asked to be "United States" and stayed "France". What is shown and sent is right. It is the same with GlassCountryPicker and with a plain GlassCombobox whose `value` is the user's, so it belongs to `glass-field-list.tsx` (`fill`), one repair for all. It makes `scenes.cjs … address-input` fail now and then: the warning is late, and the page of that part is sometimes closed before it.

## Ran
`check`, `consistent` and `edges` pass; every part of `scenes` but the console line above. The change read; the filling in tried four times on this version and on the one before, and on the two other components.
Not seen: Safari, Firefox, a real phone, a screen reader, a real browser's filling in.
