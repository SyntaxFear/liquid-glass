# Language Switcher: judge-2, 91 (at b76fdf95). Goes back.

| | |
| --- | --- |
| the kit's own parts | 16 of 20 (A2, B1, B2, B3) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 13 of 15 (B2) |
| demos and page | 2 of 5 (A1) |

## A
1. **No search engine sees the links.** The page and the head of the file say that search engines follow them. The menu's rows are only in the page while it is open: with the footer example shut there is no `<a href>` in it at all, and the server's HTML has none either. So the one reason to use `href` that is named first is not true. Either write the links out for whoever has no menu (an unseen `<nav>` with them that leaves as the page comes alive, or a `<noscript>` as Navigation Menu does; a crawler that runs scripts then sees none again, so a hidden list that stays is surer), or take the promise out of the page and the file and say what is so: put `<link rel="alternate" hreflang>` in the head. Test: the links in the server's HTML, or the words gone.
2. **A tag with an extension takes the whole page down.** `languages={['ar-EG-u-nu-latn', 'ar', 'en']}`: `Intl.DisplayNames.of` takes no extensions and throws `invalid_argument` while rendering. Such tags are what one writes for Arabic with Latin digits or a 12 hour clock. Ask it for `locale.baseName`, in `ownName` and in `namedIn`. As the only Arabic one it does not throw, which is why it is easily missed.

## B
1. `fr-BE` in a list of `['fr-CA', 'fr']` finds Français (Canada): both count 2 and the first wins. A tag without a country is the nearer one for a country that is not in the list.
2. A press with Ctrl, ⌘ or the wheel opens the other page in a new tab, and this page's switcher then says "Deutsch" too, though it is still the English one. Only a press that leaves the page is a choice.
3. `lang="no"`, which most Norwegian pages have, does not find `nb`, and the other way round: the button is a globe alone. Take the two for the same.

## Ran
`check`, `consistent`, `scenes`, `edges`, `eye` pass. Mine: twelve lists with twelve pages (`iw` and `he`, `en_US`, three Chinese ones, two Serbian ones, capitals, a German page, Cebuano, Hawaiian), a page language that is none, the footer's links shut and open.
Not seen: Safari, Firefox, a real phone, a screen reader.
