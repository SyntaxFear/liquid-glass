# Address Input, judge-1, second time: 100, passes
Commit 84d0df1c. No A, no B.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 |  |
| surface and light | 20 | 20 |  |
| sizes, spacing, corners, type | 15 | 15 |  |
| greys, colours, contrast | 15 | 15 |  |
| hover, press, focus (and what the fields do) | 10 | 10 |  |
| opening, closing, moving | 15 | 15 |  |
| the demos and the page | 5 | 5 |  |

## A
None. A1 is repaired: the country emptied and the same one taken again: `Reno`, `NV`, `89501` are still there.

## B
None. B1 is repaired: Hungary writes the town before the street.

## Tried again and right
- The difference read: the country, the two rows of countries, and which country a suggestion was found in.
- Sixty suggestions, ↑ to the last, the arrow, a street emptied, a region by its name, a country with a letter less left so, a reset.
- Looked at: the three demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader, a browser that fills it in by itself, writing with an input method.

---

# Address Input, judge-1, first time: 96
Commit 35f3e843. 1 A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the fields do) | 10 | 7 | A1 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 4 | B1 |

## A
1. **The same country chosen again empties the state.** `US`, `Reno`, `NV`: empty the country field, write `united states` and take it: the country is the same, the state is gone, and nothing says so. On the way it was still in the value (`country: null, region: "NV"`). `move`: `if (was && country)` also holds where `was` is `country`. Repair: `was && country && was !== country`. Case: a country emptied and chosen again: state, city and code stay; another one: the state goes, as now.

## B
1. The page says "the order its country has". In Hungary the town stands before the street (town, street, code), and `HU` is in the row of `s a z c`. `c s a z`, or its own row.

Not counted: with every message shown each touches the label under it (0 px). It is GlassFieldset's own 20 px, so it is the kit's, not this component's.

## Tried and right
- Sixty suggestions in a low window: beside the field, never over it, as wide as it; ↑ goes to the last, Enter takes it, a region by its name becomes its code. The arrow asks again for what stands there; an emptied street shuts the list and leaves the rest.
- A region given by its name in the value; a country with a letter less, left so: the country comes back.
- A form that is reset while the value is yours: it stays as you have it.
- Looked at: on a card with the list open, Japan with every message, 390 px from right to left in dark; the three demos in light, dark, phone, no WebGL.
- The kit's fields that were changed on this branch (`glass-field`, `glass-input-group`): `kit-fields` ALL PASS.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader, a browser that fills it in by itself, writing with an input method.
