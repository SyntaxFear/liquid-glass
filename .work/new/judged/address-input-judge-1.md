# Address Input, judge-1, first time: 95
Commit 35f3e843. 1 A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 14 | B1 |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the fields do) | 10 | 7 | A1 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 4 | B2 |

## A
1. **The same country chosen again empties the state.** `US`, `Reno`, `NV`: empty the country field, write `united states` and take it: the country is the same, the state is gone, and nothing says so. On the way it was still in the value (`country: null, region: "NV"`). `move`: `if (was && country)` also holds where `was` is `country`. Repair: `was && country && was !== country`. Case: a country emptied and chosen again: state, city and code stay; another one: the state goes, as now.

## B
1. In a row of messages each one touches the label under it (0 px; in a GlassForm, whose fields stand 24 px apart, 4 px). `gap-y-5` to `gap-y-6`, as GlassForm has it.
2. The page says "the order its country has". In Hungary the town stands before the street (town, street, code), and `HU` is in the row of `s a z c`. `c s a z`, or its own row.

## Tried and right
- Sixty suggestions in a low window: beside the field, never over it, as wide as it; ↑ goes to the last, Enter takes it, a region by its name becomes its code. The arrow asks again for what stands there; an emptied street shuts the list and leaves the rest.
- A region given by its name in the value; a country with a letter less, left so: the country comes back.
- A form that is reset while the value is yours: it stays as you have it.
- Looked at: on a card with the list open, Japan with every message, 390 px from right to left in dark; the three demos in light, dark, phone, no WebGL.
- The kit's fields that were changed on this branch (`glass-field`, `glass-input-group`): `kit-fields` ALL PASS.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader, a browser that fills it in by itself, writing with an input method.
