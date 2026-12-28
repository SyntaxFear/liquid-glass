---
slug: language-switcher
title: Language Switcher
name: GlassLanguageSwitcher
file: glass-language-switcher.tsx
kind: navigation
after: menu
sdk: Menu
---
## decided
A button that says the page's language, and the menu it grows into with the others.

| Piece | Part |
| --- | --- |
| the menu, its glass, its keys, typing to find a row | `GlassMenu`, radio items, or items that are links |
| the plain button | `GlassSoftButton` |
| the globe | `Globe` of `glass-countries.tsx`, as Phone Input |
| names in the page's language | `Intl.DisplayNames`, the page's `lang` through `usePageLocale` |

Glass: the button, which becomes the menu; `plain` has none for a bar that is glass. Left open and decided: no flags, a language is not a country. Names in themselves are a table, since no browser knows all of them (Chromium has no Georgian). A country is only named where the list has the same language twice. A row with an `href` is a real link and no radio: it goes somewhere. A page that is not in the list marks none. Phone, reduced motion and no WebGL2: Menu's.
## page
```ts
{
    slug: 'language-switcher',
    tempo: true,
    group: 'components',
    title: 'Language Switcher',
    name: 'GlassLanguageSwitcher',
    description: 'A button that says which language the page is in, and grows into a menu of the others. Every language is written in itself, so whoever needs it can read it.',
    verb: 'Translate',
    signature: 'A globe and a name that swell into every language the page speaks, each in its own letters.',
    hero: 'glass-language-switcher-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The language of a site or an app, in its header, its footer or its settings.',
          'Pages that exist once in each language: give each an `href`.',
          'A bar that is glass already: `variant="plain"`.',
        ],
        avoid: [
          'A language in a form, such as the ones somebody speaks: use Select, or Multi Select for several.',
          'Hundreds of languages: use Combobox, which has a search.',
          'A country: use Country Picker.',
        ],
      },
      { type: 'install', item: 'language-switcher' },
      {
        type: 'note',
        text: 'The behaviour (the arrow keys, typing to find a row, focus, positioning, ARIA) comes from UI SDK\'s Menu, so Language Switcher needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'

const [language, setLanguage] = useState('en')

<GlassLanguageSwitcher languages={['en', 'de', 'ka', 'pt-BR']} value={language} onValueChange={setLanguage} />`,
      },
      {
        type: 'p',
        text: 'It says what was chosen; loading the words and setting `lang` on the page is your code\'s part. Without a `value` it shows the page\'s own `lang`, and follows it. A tag that is not in the list finds the nearest that is: `de-AT` finds `de`, `zh-TW` finds `zh-Hant`. Where two are as near, your order decides.',
      },
      {
        type: 'p',
        text: 'A language is called by its name in itself, with its country only where the list has the same language twice (`pt-BR` and `pt-PT`). For a name of your own pass `{ value, label }`.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-language-switcher-footer', title: 'Links in a footer' },
      {
        type: 'p',
        text: 'With an `href` each row is a real link, and it opens in a new tab as any other. The rows are on the page only while the menu is open: a search engine learns of the other pages from the `<link rel="alternate" hreflang>` in your page\'s head. `onValueChange` runs just before, to remember the choice. On a panel of glass the button is plain, and the menu opens upwards.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'languages', type: '(string | { value; label?; href? })[]', description: 'The languages, in your order. `value` is the tag, `label` the name where the one from the tag is not yours, `href` the page in it.' },
          { name: 'value', type: 'string', description: 'The language the page is in (controlled).' },
          { name: 'defaultValue', type: 'string', description: 'The one at first, when the switcher keeps it itself. Without it, the page\'s `lang`.' },
          { name: 'onValueChange', type: '(value: string) => void', description: 'Called with the `value` of the language that is chosen.' },
          { name: 'display', type: "'name' | 'code' | 'icon'", default: "'name'", description: 'What the button shows after the globe: the name, `DE`, or nothing.' },
          { name: 'variant', type: "'glass' | 'plain'", default: "'glass'", description: '`plain`: a button without glass, for a bar or a panel that is glass.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The button: 32, 40 or 48 px.' },
          { name: 'icon', type: 'ReactNode', description: 'In place of the globe.' },
          { name: 'locale', type: 'string', description: 'The language of the quiet names. Default the page\'s `lang`.' },
          { name: 'side / align', type: 'UI SDK Menu', description: 'Where the menu lies against the button. Default `bottom` and `start`; it flips where there is no room.' },
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open) => void', description: 'Whether the menu is open: yours to control, or only at first.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed, and opens nothing.' },
          { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'Which glass the button is made of.' },
          { name: 'tempo', type: "'default' | 'quick'", description: '`quick`: the menu opens in 250 ms and shuts in 200.' },
          { name: 'id / aria-label', type: 'string', default: "'Language'", description: 'On the button. `aria-label` is what is switched here; the language is said after it.' },
          { name: 'className', type: 'string', description: 'On the button: its width, its corners, its place.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The button is read as “Language, Deutsch”, and each name is marked with its own `lang`, so a screen reader says it with the right voice.',
          'Enter, Space or ↓ open the menu; the arrow keys move through it, the first letters of a name go to it, Enter takes one and Escape shuts it. The focus returns to the button.',
          'The language the page is in is the checked row, or for links the current one. A list longer than the window opens at it.',
          'With reduced motion the menu fades in place; without WebGL2 it is a plain frosted list.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'language-switcher',
    title: 'GlassLanguageSwitcher',
    description: 'Translate: a button that says the language of the page and grows into a menu of the others, each written in itself, as a value or as real links. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-language-switcher.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'language-switcher', text: 'Language Switcher: the language of the page in a button that grows into the others, each written in itself. As a value, or as a real link to each page.' },
```
## task
Put a language switcher in my footer that links to the English, German and Georgian version of the page.
## also
locale switcher|language picker|language menu|i18n|translation menu
## skill
| Translate | The language the page is in, and the way to the others | `GlassLanguageSwitcher` | `language-switcher` |
## imports
| `GlassLanguageSwitcher` | `glass-language-switcher` | `languages` (required), `value` / `defaultValue` / `onValueChange` (tags), `display`, `variant`, `size`, `side`, `align` |
## agents
- `glass-language-switcher.tsx` (translate): GlassMenu with the languages in it. `NAMES` has each language in itself, since browsers lack some and the server's words must be the page's; a tag it has not is asked of `Intl`. `nearest` finds the row for any tag by language, script and country. A row with an `href` is a link (`menuitem`, `aria-current`), any other a radio.
## index
export { GlassLanguageSwitcher, type GlassLanguage, type GlassLanguageSwitcherProps } from './glass-language-switcher'
## shared
Nothing.
## edges
- The value: a tag that is not in the list, another case or `_`, another country or script, no language at all, none given (the page's own, and as it changes), refused, 80 ms late, the same again.
- Data: none, seventy, the same twice, a very long name, others while it is open.
- In a form: no field. The page says what to use there.
- Pointer and finger: a press, a tap. Keyboard: arrows, letters, Enter, Escape. A link by a press and by Enter.
- Open and close: Escape in a Dialog shuts the menu alone; the focus returns; the rest is Menu's.
- Where it stands: by machine in nine places; 320 px.
- Glass and theme, motion: Menu's, by machine. The server's HTML in four scenes, no complaint as it comes alive.
## results
check: PASS (on the joined files). props: PASS. consistent: CONSISTENT. tsc: the known errors of dialog-lab. hooks: PASS. shoot: 8 of 8. edges: ALL PASS (Basic, Many, Empty, Long). scenes: ALL PASS; three things taken out one at a time, each failed its own case.
Not tried: Safari, Firefox, a real phone, a screen reader.
Judged by judge-1 at b76fdf95 with 95 and one A: in a narrow button the icons stood outside. That, the new tab and the empty list are repaired, with cases. By judge-2 with 91 and two A (a promise about search engines that is not kept, a tag with an extension that threw): the promise is gone, and the tag and the nearer choices have cases.
Then 97 from judge-2 at 22659681, no A; the page now says that the order decides between two as near.
