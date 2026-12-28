# Virtual Keyboard: judge-2, 88 (at 918c103b). Goes back.

| | |
| --- | --- |
| the kit's own parts | 14 of 20 (A1, B1, B2) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 11 of 15 (A2, A3) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos and page | 3 of 5 (A2, A3 are in the page's own words) |

## A
1. **A field with a list loses its text at the second key.** GlassCombobox beside the keyboard: `b` writes b and the list opens with Banana; as the pointer comes down on `a` the list shuts and the field is empty, and the key then writes `a` alone. So nothing longer than one letter can be searched, and Return chooses nothing. To UI SDK a key is a press outside of what is open. The same way must be expected of Search, Command, Multi Select, Phone Input's countries, Tags Input with suggestions, and a Popover with a field in it. A press on the keyboard has to be no press outside while the field that is written in has the list: keep UI SDK's listener from hearing it, or have the kit's lists and panes cancel an `outside-press` whose target is in a `[data-glass-keyboard]` (`heedless` in `glass-parts.tsx` is where that is decided for panes; a shared change, so ask the lead). Test: "ban" and Return in a Combobox, and in a field in a Popover.
2. **The page's own first example runs out of a phone.** `className="fixed inset-x-4 bottom-4 mx-auto"` at 390 px: the pane lies from 16 to 406 px, `p` and Delete are cut. `upTo` gives `max-w-full`, which is the window for a fixed one. Write a class that is right (`w-[min(40rem,calc(100%-2rem))]`), and put exactly this line into the scenes.
3. **"Two or three have room" is not so.** `extra={['www.', '.com', '.org']}`: the space bar gets `span 0`, is 27 px wide with its word outside it, and return falls into a row of its own. With `['@', '.com', '.org']` the space bar is as wide as a letter. `bar` needs a least width (4 columns, say) and the keys beside it have to share what is left (`beside` 3 or 2 each); what is still too many: leave out the last ones, or say in the page how many columns there are.

## B
1. `writeAside` in `type="number"`, the focus on the keys: a point after `1` is no number to the browser, so the value becomes empty and the next digit stands alone (and the console warns). With the focus in the field it is right. Keep what is written so far until it is a number, or leave such a field to the first way.
2. `data-drawer-no-drag` has a brother, `data-carousel-no-drag` (AGENTS.md: both, on whatever is dragged with a hand of its own).
3. `qwertz` has no ß and `azerty` no é, è, à, ç, so "Straße" and "café" cannot be written. ß has room in no row; `extra: ['ß']` in the page's text for it, or a word that says so, would do.

## Ran
`check`, `consistent`, `eye`, `edges` pass; `scenes` passes alone (58 s; two parts ran out of their 15 s while two other runs were on). Mine, each written with the keys: an OTP Input, a Number Input, a Phone Input, a Password Input, a Date Picker's parts, a number field, a Rich Text Editor with a new line and a deletion, a Prompt Input sent with return: all right. A Combobox, four rows of `extra`, a Russian layout, the usage line at 390 px.
Not seen: Safari, Firefox, a real touch screen, a screen reader.
