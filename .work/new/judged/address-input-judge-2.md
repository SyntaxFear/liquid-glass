# Address Input: judge-2, 97 (at 35f3e843). Passed.

| | |
| --- | --- |
| the kit's own parts | 18 of 20 (B1) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 14 of 15 (B1) |
| demos and page | 5 of 5 |

No A.

## B (no new judging needed)
1. `Street`, `glass-address-input.tsx`: with "548" written, France chosen after the United States and the list opened again, it shows the two American addresses until the French answer is there (a second with a slow service). Enter in that moment turns the country back to the United States. The last answer may show what still matches only where it was asked for the same country (`asked` knows it); otherwise the list says that it loads.
2. `IE`: the county is asked for, and an address in Dublin ("Dublin 4") is often written without one. By the file's own rule, only what is certain, `r?` is safer.

## Ran
`check`, `consistent`, `edges`, `eye` pass; `scenes` passes alone (two parts failed while two other runs were on). Mine: a street found, chosen by arrow and Enter and sent in a GlassForm; the fields by Tab in the order they are seen; from the United States to France by hand; an address with two parts given from outside; the messages under what is missing, the focus in the first; a service of 0.9 s, left while it loads (no list opens behind the visitor); twenty-one countries' fields and their words; light, dark at 390 px.
Not seen: Safari, Firefox, a real phone, a screen reader, a browser's own filling in, a real address service.
