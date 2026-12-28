---
slug: font-picker
title: Font Picker
name: GlassFontPicker
file: glass-font-picker.tsx
kind: choosing
after: color-picker
sdk: Combobox
---
## decided
A Combobox that shows fonts. What it alone does: each name is written in its own font, in the list and in the field, and a font is fetched only when its name comes in sight.

| Piece | Part |
| --- | --- |
| the field, the list, the keys, the form | `GlassCombobox`, with its `filter` |
| the name in its font | `nameStyle` of an option, new in `glass-field-list.tsx` |
| what is in sight | one IntersectionObserver on the list, through an option's `nameRef` |
| kinds and suggested | the list's groups, `arranged` as in Country Picker |

Glass: the field and the list, as Combobox. The value is the family. Left open and decided: which fonts and where they come from is the page's business (`fonts`, `loadFont`), so nothing goes to another server by itself; without `fonts` the common system ones are there. While one types the field is in the page's font. No sample text of its own: the name is the sample, the page shows the rest. Keyboard, phone, reduced motion and no WebGL2: Combobox's.
## page
```ts
{
    slug: 'font-picker',
    tempo: true,
    group: 'components',
    title: 'Font Picker',
    name: 'GlassFontPicker',
    description: 'A field that takes one font. Every name is written in its own font, in the list and in the field, and a font is fetched when somebody looks at it, not before.',
    verb: 'Typeset',
    signature: 'Fonts that show themselves: each name in its own letters, fetched as it scrolls into sight.',
    hero: 'glass-font-picker-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The font of a text, a document, a theme.',
          'Hundreds of fonts, of which somebody looks at a few: `loadFont`.',
          'The fonts that a document has already, before all others: `suggested`.',
        ],
        avoid: [
          'Two or three fonts: use Choice Card with a sample of each.',
          'Bold, italic, a size: use a Toolbar with Toggles and a Number Input.',
          'Any other long list: use Combobox.',
        ],
      },
      { type: 'install', item: 'font-picker' },
      {
        type: 'note',
        text: 'The behaviour (the arrow keys, the filter, the form, positioning, ARIA) comes from UI SDK\'s Combobox, so Font Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'

const [font, setFont] = useState<string | null>('Georgia')

<GlassFontPicker aria-label="Font" value={font} onValueChange={setFont} />

<p style={{ fontFamily: font ?? undefined }}>The text it is for</p>`,
      },
      {
        type: 'p',
        text: 'The value is the font\'s family, and that is what the form sends. Without `fonts` the list has those that most computers come with (`SYSTEM_FONTS`); a phone has fewer. A name whose font is not there, or not yet, is written in `--font-sans`.',
      },
      {
        type: 'p',
        text: 'A font is found by its name and by its `category`: “mono” finds every monospaced one. A `category` is the heading the font stands under, and the categories come in the order in which `fonts` first has them.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-font-picker-fetched', title: 'Fetched as you look' },
      {
        type: 'p',
        text: '`loadFont(family)` is called once for each font, when its name comes in sight or near it, and for the one that is chosen. Add its stylesheet there, or load a `FontFace`. Return a promise, and a font that could not be fetched is asked for again when it is next seen. This example fetches from Google Fonts, which then hears of your visitors: fonts on your own server work the same way.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'fonts', type: '(string | { family; label?; category?; css?; symbols? })[]', default: 'SYSTEM_FONTS', description: 'The fonts, in your order. `css` is what goes into `font-family` where it is not the family, such as `var(--font-inter)`; `symbols`: its letters are pictures, so its name is written in the page\'s font.' },
          { name: 'loadFont', type: '(family: string) => void | Promise<unknown>', description: 'Called once for each font whose name comes in sight, and for the one that is chosen.' },
          { name: 'value', type: 'string | null', description: 'The family of the font (controlled). `null`: none.' },
          { name: 'defaultValue', type: 'string | null', description: 'The font at first, when the field keeps it itself.' },
          { name: 'onValueChange', type: '(value: string | null) => void', description: 'Called with the family of the font that is chosen, `null` when it is cleared.' },
          { name: 'suggested', type: 'string[]', description: 'The ones that stand first, by their families, in your order.' },
          { name: 'suggestedLabel', type: 'string', default: "'Suggested'", description: 'The heading over them.' },
          { name: 'allLabel', type: 'string', default: "'All fonts'", description: 'The heading over those without a `category`, where some are suggested.' },
          { name: 'placeholder', type: 'string', default: "'Font'", description: 'Shown while none is chosen.' },
          { name: 'empty', type: 'ReactNode', default: "'No font found'", description: 'Shown when nothing matches.' },
          { name: 'start', type: 'ReactNode', description: 'The icon before the text. Default `Aa`.' },
          { name: 'clearable', type: 'boolean', default: 'true', description: 'A clear button that pinches off the field\'s end while there is text.' },
          { name: 'clearLabel', type: 'string', default: "'Clear'", description: 'The clear button\'s accessible name.' },
          { name: 'announcement', type: '(change) => string | null', description: 'What a screen reader hears as the list changes, in your language; UI SDK\'s own option. Default its English words (`3 results`).' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall, as Input.' },
          { name: 'disabled / readOnly / required', type: 'boolean', default: 'false', description: 'Dimmed and not interactive; keeps its value and does not open; the form is not sent without a font.' },
          { name: 'name / form', type: 'string', description: 'Submits the family under this name; a GlassField\'s `name` does it too. `form` is the id of a form elsewhere on the page.' },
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
          '↓ and ↑ open the list and move through it while the caret stays in the field; Enter takes the highlighted font, Escape shuts the list and puts the last choice back, Tab moves on.',
          'What is typed is in the page\'s own font, so it can be read whatever is chosen. For a font of symbols, `symbols` keeps its name readable as well.',
          'With reduced motion the list is there and gone at once and the droplet does not travel; without WebGL2 it is a plain frosted field and list.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'font-picker',
    title: 'GlassFontPicker',
    description: 'Typeset: a field that takes one font, each name written in its own letters and each font fetched when its name comes in sight. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-font-picker.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'font-picker', text: 'Font Picker: a list of fonts that show themselves, in the list and in the field. `loadFont` fetches each when its name comes in sight.' },
```
## task
Add a font picker for the headings of my editor, with the fonts of my own server.
## also
typeface|font family|font select|google fonts|typography picker
## skill
| Typeset | One font out of many, each name in its own letters, fetched as it is seen | `GlassFontPicker` | `font-picker` |
## imports
| `GlassFontPicker`, `SYSTEM_FONTS` | `glass-font-picker` | `fonts`, `loadFont`, `value` / `defaultValue` / `onValueChange` (families), `suggested`, and all of `GlassCombobox`'s field props |
## agents
- `glass-font-picker.tsx` (typeset): GlassCombobox with fonts in it. A name has its font through an option's `nameStyle`, a quoted family with the page's font behind it (a generic one, `system-ui`, must not be quoted). One IntersectionObserver a list, 160 px ahead, calls `loadFont` once a font; one that fails may be asked for again. While one types, the field is in the page's font, or a font of symbols would make it unreadable. Nothing is fetched by the kit itself.
## index
export { GlassFontPicker, SYSTEM_FONTS, type GlassFont, type GlassFontPickerProps } from './glass-font-picker'
## shared
Done in the commit "Shared: Saint and St are one …":
- `glass-field-list.tsx`: an option may have `nameStyle` (how its name is drawn, in the row and in the field) and `nameRef` (the element of its name in the row). `arranged` leaves an option the heading it has.
- `glass-combobox.tsx`: the field takes the chosen option's `nameStyle` while nothing is typed.
Without them everything is as before.

For the lead, in `content.ts`: Combobox's `options` get `nameStyle?` in the type, with "`nameStyle` is how its name is drawn, in the row and in the field once it is chosen."
## edges
- The value: one that is not in the list, `''`, refused, 80 ms late, cleared: in the test.
- Data: none, 600, the same family twice, quotes in a name, a very long one, css of your own, symbols, other fonts while the list is open, its own gone.
- Fetching: the held one at once, only what is in sight or near, each once, one that fails or throws again, what typing brings up.
- In a form: name, required, error, reset, fieldset off.
- Pointer and finger: a press, a tap, the clear button. Keyboard: Enter, Tab with a whole name, arrows, Escape.
- Open and close: Escape in a Dialog shuts the list alone; the rest is Combobox's.
- Where it stands: by machine in nine places; every row stays 40 px, whatever its font.
- Glass and theme, motion, React and the server: Combobox's, by machine.
## results
check: PASS (on the joined files). props: PASS. consistent: CONSISTENT. tsc: the known errors of dialog-lab. hooks: PASS. shoot: 8 of 8. edges: ALL PASS (Basic, Many, Empty, Long). scenes: ALL PASS; two things taken out one at a time, each failed its own case.
Opening 600 fonts with the glass drawn by the processor: 0.8 s until the first frame.
Not tried: Safari, Firefox, a real phone, a screen reader. The fetched example was not seen with its fonts: no test may reach the outside, so its list was seen in the page's font, and `loadFont` was tried with a stand-in. Georgia, Verdana and Trebuchet are not on the test machine either.
Judged by judge-2 at fd4a93c9 with 94: "serif" found the sans serif ones; repaired, with a case.
Then 98 and 98 at 31444a09; the small ones they name are in as well.
