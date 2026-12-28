# Language Switcher, judge-1, second time: 99, passes
Commit 22659681. No A, no B left.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 |  |
| surface and light | 20 | 20 |  |
| sizes, spacing, corners, type | 15 | 14 | 1 |
| greys, colours, contrast | 15 | 15 |  |
| hover, press, focus (and what the keys do) | 10 | 10 |  |
| opening, closing, moving | 15 | 15 |  |
| the demos and the page | 5 | 5 |  |

1. In `w-24` only `D.` of `Deutsch` is left, so little that `display="code"` says more. No repair needed; a word on the page beside `className` would do.

## Tried again and right
- `w-24`: both icons inside the padding, the name cut. The other widths and looks by the builder's own case.
- A press with Ctrl and with Shift, and a middle press: a new tab, and the switcher of this page stays `English`.
- No languages: the button is off.
- The diff read: tags with extensions, `no` and `nb`, a tag without a country before one of another country.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.

---
# Language Switcher, judge-1, first time: 95
Commit b76fdf95. 1 A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 |  |
| surface and light | 20 | 20 |  |
| sizes, spacing, corners, type | 15 | 12 | A1 |
| greys, colours, contrast | 15 | 15 |  |
| hover, press, focus (and what the keys do) | 10 | 8 | B1, B2 |
| opening, closing, moving | 15 | 15 |  |
| the demos and the page | 5 | 5 |  |

## A
1. **In a narrower button the globe and the chevron stand outside the glass.** `className` is said to be for its width. `w-24` with `Deutsch`: both icons are past the edges, over the page; `w-44` with `Português (Brasil)`: 4 px from the edge, the padding gone. The name never becomes shorter: `max-w-48 truncate` (`glass-language-switcher.tsx:170`) has no box around it that is as narrow as the button. Repair: what stands inside a GlassMenuTrigger may be no wider than it (`min-w-0 max-w-full` on the row of its contents, `min-w-0` on the name, `shrink-0` on both icons). Case: `w-24` and `w-40`, both looks, `sm`, `md`, `lg`: icons inside the padding, the name with `…`.

## B
1. A link opened in a new tab (Ctrl, ⌘ or Shift with a press) also changes the switcher of this page: it says `Deutsch` while the page stays English, and `onValueChange` runs. A middle press is right. `:207`: leave `setValue` out when the press had one of those keys, for example in an `onClick` of the link instead of `onSelect`, if Enter still comes there.
2. `languages={[]}` opens an empty pane of 14 px. With none, let the button be off.

## Tried and right
- Twenty odd tags in one list: `zh-Hant-HK`, `sr-Cyrl-RS`, `iw`, `tl`, `ckb`, `und`, `en_AU`, `nb` beside `no`; the quiet names in English, German and Arabic. A page whose `lang` is `en_US` or empty, a `locale` of `en_US`.
- Looked at: Arabic, Georgian, a code, plain on a panel, the open menu, light and dark; both demos in light, dark, phone, no WebGL.

A note, not of this component: `.work/out/` came into this branch with 674 files of build output through the merge of `consistency` (6f5f200c).
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.
