---
slug: country-picker
title: Country Picker
name: GlassCountryPicker
file: glass-country-picker.tsx
kind: choosing
after: multi-select
sdk: Combobox
---
## decided
A Combobox that knows the countries. What it alone does: the list itself (codes, names in the page's language, flags), finding a country by its code or by what people call it (UK, Holland), and the ones you suggest standing first.

| Piece | Part |
| --- | --- |
| the field, the list, the keys, the form | `GlassCombobox`, unchanged to look at |
| the flags, the globe, the names | `glass-countries.tsx`, moved out of Phone Input, which uses it too |
| the best match first | UI SDK's filter that gives points; Combobox and Multi Select now take a `filter` |
| the language | `usePageLocale` |
| the server | `useWritten`: its HTML has only the country that is chosen |

Glass: the field and the list, as Combobox. The value is the ISO code of two letters. Left open and decided: a list of codes and no list of names (the browser has them, in every language it knows); English names are found on every page; a held country that is not among `countries` keeps its name and can't be chosen; no "nearest to you" guess, since the browser doesn't know the country; `useCountryOptions` for several countries instead of a second component. Keyboard, phone, reduced motion and no WebGL2: Combobox's.
## page
```ts
{
    slug: 'country-picker',
    tempo: true,
    group: 'components',
    title: 'Country Picker',
    name: 'GlassCountryPicker',
    description: 'A field that takes one country. All of them are in it, with their flags and their names in the page\'s language, and one is found by its name, its code or what people call it.',
    verb: 'Settle',
    signature: 'Every country, under its flag and in the page\'s language, found by a name, a code or “uk”.',
    hero: 'glass-country-picker-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The country of an address, a passport, a company.',
          'A few countries that you serve, out of all: `countries`.',
          'Several countries: `useCountryOptions` gives the same list to Multi Select.',
        ],
        avoid: [
          'A telephone number: use Phone Input, which has the countries in it.',
          'The language of a page, which is no country.',
          'Three or four countries: use Select or Radio Group, where they are seen without typing.',
        ],
      },
      { type: 'install', item: 'country-picker' },
      {
        type: 'note',
        text: 'The behaviour (the arrow keys, the filter, the form, positioning, ARIA) comes from UI SDK\'s Combobox, so Country Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const [country, setCountry] = useState<string | null>(null)

<GlassField name="country">
  <GlassFieldLabel>Country</GlassFieldLabel>
  <GlassCountryPicker value={country} onValueChange={setCountry} suggested={['GE', 'TR']} className="w-full" />
</GlassField>`,
      },
      {
        type: 'p',
        text: 'The value is the country\'s ISO code of two letters, `FR`, and that is what the form sends. The names are the browser\'s own, in the language of the page (`<html lang>`) and in that language\'s order; the flags are its emoji, so on Windows most browsers show the two letters instead.',
      },
      {
        type: 'p',
        text: 'A country is found by its name, by its English name on a page in another language, by its code, and by what else it is called: UK, Holland, Ivory Coast. Marks, points and an `&` need not be typed: “cote d\'ivoire” and “trinidad and tobago” are found. A code or such a name written whole comes first, then the names that begin with what is typed, then the others; and written whole it is taken as the field is left, as a name is.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-country-picker-form', title: 'A few countries, in a form' },
      {
        type: 'p',
        text: '`countries` are the only ones there, in any order. A country that is held and no longer among them keeps its name and can\'t be chosen again. With `autoComplete="country"` or `"country-name"` the browser may fill it in: both the code and the name are understood.',
      },
      { type: 'demo', id: 'glass-country-picker-several', title: 'Several countries' },
      {
        type: 'p',
        text: '`useCountryOptions` takes `countries`, `suggested`, `suggestedLabel`, `allLabel` and `locale`, and `chosen`, the codes that are chosen now, so that the server writes their names. It returns the `options` and the `filter` that Multi Select and Combobox take.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: 'string | null', description: 'The ISO code of the country (controlled), in capitals or not. `null`: none.' },
          { name: 'defaultValue', type: 'string | null', description: 'The country at first, when the field keeps it itself.' },
          { name: 'onValueChange', type: '(value: string | null) => void', description: 'Called with the code of the country that is chosen, `null` when it is cleared.' },
          { name: 'countries', type: 'string[]', description: 'Only these, by their codes; one that is no country\'s is passed over. Default all, which `COUNTRIES` lists: those of ISO 3166-1, and Kosovo.' },
          { name: 'suggested', type: 'string[]', description: 'The ones that stand first, in your order.' },
          { name: 'suggestedLabel', type: 'string', default: "'Suggested'", description: 'The heading over them.' },
          { name: 'allLabel', type: 'string', default: "'All countries'", description: 'The heading over the rest, where some are suggested.' },
          { name: 'locale', type: 'string', description: 'The language of the names. Default the page\'s (`<html lang>`).' },
          { name: 'placeholder', type: 'string', default: "'Country'", description: 'Shown while none is chosen.' },
          { name: 'empty', type: 'ReactNode', default: "'No country found'", description: 'Shown when nothing matches.' },
          { name: 'start', type: 'ReactNode', description: 'The icon while none is chosen. Default a globe; the flag takes its place.' },
          { name: 'clearable', type: 'boolean', default: 'true', description: 'A clear button that pinches off the field\'s end while there is text.' },
          { name: 'clearLabel', type: 'string', default: "'Clear'", description: 'The clear button\'s accessible name.' },
          { name: 'announcement', type: '(change) => string | null', description: 'What a screen reader hears as the list changes, in your language; UI SDK\'s own option. Default its English words (`3 results`).' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall, as Input.' },
          { name: 'disabled / readOnly / required', type: 'boolean', default: 'false', description: 'Dimmed and not interactive; keeps its value and does not open; the form is not sent without a country.' },
          { name: 'name / form', type: 'string', description: 'Submits the code under this name; a GlassField\'s `name` does it too. `form` is the id of a form elsewhere on the page.' },
          { name: 'shake', type: 'boolean', default: 'true', description: 'Shake from side to side when the value fails its check, as Input does.' },
          { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: '`quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page\'s tempo.' },
          { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'Which glass the field is made of, as on Input; the list is always frosted. Without it, the nearest `GlassSurfaceProvider` decides.' },
          { name: 'className', type: 'string', description: 'On the glass: its width (18rem by default) and its corners.' },
          { name: 'inputClassName', type: 'string', description: 'On the native input inside.' },
          { name: '…', type: 'input props', description: 'Every other native prop goes to the input: `aria-label`, `autoComplete`, `autoFocus`, `onBlur`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The WAI-ARIA combobox pattern: an input with `role="combobox"` that opens a `listbox` named as the field is. Name it with a GlassField\'s label or an `aria-label`.',
          '↓ and ↑ open the list and move through it while the caret stays in the field; Enter takes the highlighted country, Escape shuts the list and puts the last choice back, Tab moves on.',
          'The flags are hidden from screen readers: the name beside each says the same.',
          'With reduced motion the list is there and gone at once and the droplet does not travel; without WebGL2 it is a plain frosted field and list.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'country-picker',
    title: 'GlassCountryPicker',
    description: 'Settle: a field that takes one country, with every flag and every name in the page\'s language, found by a name, a code or what people call it. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-country-picker.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'country-picker', text: 'Country Picker: one country out of all, with its flag, found by its name, its code or what people call it. `useCountryOptions` gives the same list to Multi Select.' },
```
## task
Add a country field to my address form, with Georgia and Turkey first and the rest below.
## also
country select|country dropdown|country list|nationality|flag picker|region picker
## skill
| Settle | One country out of all of them, with flags, found by name, code or nickname | `GlassCountryPicker` | `country-picker` |
## imports
| `GlassCountryPicker`, `useCountryOptions` | `glass-country-picker` | `value` / `defaultValue` / `onValueChange` (ISO codes), `countries`, `suggested`, `locale`, and all of `GlassCombobox`'s field props |
## agents
- `glass-country-picker.tsx` (settle): GlassCombobox with the countries in it. It holds codes and no names: `Intl.DisplayNames` has them, and `ALSO` only what people write and neither a name nor a code says. `found` gives points (UI SDK ranks by them): a code or another name written whole, then a name that begins so, then one that has it. The headings are in an option's keywords and must find nothing. The first render has only the country that is held (`useWritten`): the server may spell the others otherwise.
- `glass-countries.tsx`: a country's flag, the globe that stands for none, and the names in a language. Phone Input and Country Picker share it.
## index
export { COUNTRIES, GlassCountryPicker, useCountryOptions, type GlassCountryOptions, type GlassCountryPickerProps } from './glass-country-picker'
## shared
Done in commits that begin with "Shared:".
1. `glass-phone-input.tsx`: its flag, globe and names now come from the new `glass-countries.tsx`. Nothing else changed.
2. `glass-field-list.tsx`, `glass-combobox.tsx`, `glass-multi-select.tsx`: an optional `filter`. Left out, everything is as before.
3. `glass-field-list.tsx`: an option may have `names`, other whole names that choose it as the field is left or filled in; `plainName` (how a name is compared), `placeOf` (where a text has what is typed) and `arranged` (some first under a heading, the rest under another) stand there for the pickers. Without `names` everything is as before.

For the lead, in `content.ts`:
- Combobox's and Multi Select's props, after `loadOptions`: `{ name: 'filter', type: '(item: { label?; keywords? }, query: string) => boolean | number', description: 'Finds the options in place of the letters they contain. A number ranks: the highest stands first, 0 is left out.' },`
- Combobox's and Multi Select's `options`: the type gets `names?`, the text "`names` are its other whole names: one written out, or filled in by the browser, chooses it."
- Phone Input's page, `avoid`: from 'Choosing a country and nothing else: use Combobox.' to 'Choosing a country and nothing else: use Country Picker.'
- A reset of the form tells `onValueChange` in every Combobox (judge-1 found it here); NEW.md has it otherwise. Left as it is.
- `RELEASES`: `{ kind: 'improved', page: 'combobox', text: 'Combobox and Multi Select take a `filter` of your own, which may also rank what it finds.' }`
## edges
- The value: small letters, `''`, `null`, no country at all, one that is not served, refused, 80 ms late: in the test.
- Data: none, all, the same one suggested twice, one suggested that does not exist, other countries while the list is open, its own gone, another language while one is held.
- In a form: name, required, error, reset, fieldset off, Enter in the list does not send, filled in by the browser and left with Tab: by a name, a code, another name, without marks; a name two countries have takes none.
- Pointer and finger: a press, a tap, the clear button.
- Keyboard: Enter, Tab with a whole name and with half a one, arrows, Escape.
- Open and close: opens on the country that is held; Escape in a Dialog shuts the list alone; the rest is Combobox's.
- Where it stands: by machine in nine places; `w-40` with the longest name.
- Glass and theme, motion: Combobox's, by machine.
- React and the server: by machine; the server's HTML has the held country alone, and `chosen` gives several their names.
## results
check: PASS (on the joined files). consistent: CONSISTENT. tsc: the known errors of dialog-lab. hooks: PASS. shoot: 12 of 12. edges: ALL PASS (Basic, Empty, Long). scenes: ALL PASS; five things taken out one at a time, each failed its own case.
For the shared changes: typing.cjs ALL 55 PASS (Phone Input, Combobox and Multi Select among them).
Opening the list of 250 with the glass drawn by the processor: 0.37 s until the first frame.
Not tried: Safari, Firefox, a real phone, a screen reader. A browser's own autofill is only imitated. Chromium here has the names of about fifty languages; in one it lacks it falls back to its own.
Judged at cc5d4381 with 92 and 92: both A (names as people type them; what is written whole or filled in was lost) and the B are repaired, their cases are in the test.
