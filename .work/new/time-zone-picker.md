---
slug: time-zone-picker
title: Time Zone Picker
name: GlassTimeZonePicker
file: glass-time-zone-picker.tsx
kind: dates
after: time-picker
sdk: Combobox
---
## decided
A Combobox that knows the time zones. What it alone does: the list itself (city, the zone's name in the page's language, how far it is from Greenwich on a day), finding a zone by what people know of it (a big city that is no zone, a country, PST, +5:30), and the visitor's own standing first.

| Piece | Part |
| --- | --- |
| the field, the list, the keys, the form | `GlassCombobox`, with its `filter` |
| some first, the rest under them; the compared names | `arranged`, `placeOf`, `plainName` of `glass-field-list.tsx`, as Country Picker |
| the countries | `glass-countries.tsx` |
| the language, the day | `usePageLocale`, `useToday` |

Glass: the field and the list, as Combobox. The value is the IANA name. Left open and decided: browsers give out some names from before a city was renamed (`Asia/Calcutta`); the picker shows and gives the one of today, and understands both. `local` is a word for the visitor's own, in `defaultValue` and `suggested`; it is known only once the page is alive, so the field is empty until then and nothing is called. The list goes from west to east. It is made when the field is first focused: naming 418 zones takes the browser a while. City names are in English, since browsers do not give them out. Keyboard, phone, reduced motion and no WebGL2: Combobox's.
## page
```ts
{
    slug: 'time-zone-picker',
    tempo: true,
    group: 'components',
    title: 'Time Zone Picker',
    name: 'GlassTimeZonePicker',
    description: 'A field that takes one time zone. Each stands under its city with its name and how far it is from Greenwich that day, and is found by a city, a country, PST or +5:30.',
    verb: 'Sync',
    signature: 'Every time zone from west to east, the visitor\'s own first, found by “mumbai”, “pst” or “+5:30”.',
    hero: 'glass-time-zone-picker-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The time zone of an account, a calendar, a team.',
          'Where the other side of a call is: `date` shows the distance on that day.',
          'Several zones: `useTimeZoneOptions` gives the same list to Multi Select.',
        ],
        avoid: [
          'A time of day: use Time Picker.',
          'The country of an address: use Country Picker.',
          'Asking at all, where the visitor\'s own is right: the browser knows it.',
        ],
      },
      { type: 'install', item: 'time-zone-picker' },
      {
        type: 'note',
        text: 'The behaviour (the arrow keys, the filter, the form, positioning, ARIA) comes from UI SDK\'s Combobox, so Time Zone Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'

<GlassField name="zone">
  <GlassFieldLabel>Time zone</GlassFieldLabel>
  <GlassTimeZonePicker defaultValue="local" onValueChange={save} className="w-full" />
</GlassField>`,
      },
      {
        type: 'p',
        text: 'The value is the zone\'s IANA name, `Asia/Tbilisi`, which `Intl` and every date library take. `defaultValue="local"` begins at the visitor\'s own, which only the browser knows: a page from a server fills it in as it comes alive, and `onValueChange` is not called for it. The form sends it as any other. Where a city was renamed, the value is the name of today, `Asia/Kolkata`, and the old one is understood.',
      },
      {
        type: 'p',
        text: 'A zone is found by its city, by the big cities on the same clock (Mumbai, San Francisco), by its country, by its name, by letters such as PST or CET, and by its distance: `+4`, `utc+5:30`. When many are found alike, the best known come first. Countries are found where the browser can say which zones they have.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-time-zone-picker-meeting', title: 'For the day of a call' },
      { type: 'p', text: 'In Next.js with Cache Components, put this example in a `<Suspense>`: its Date Picker only knows today when the page is asked for.' },
      {
        type: 'p',
        text: 'Summer time moves a zone by an hour, and not on the same day everywhere. With `date` the list shows how far each is from Greenwich on that day, and not today.',
      },
      { type: 'demo', id: 'glass-time-zone-picker-several', title: 'Several zones' },
      {
        type: 'p',
        text: '`useTimeZoneOptions` takes `zones`, `suggested`, `suggestedLabel`, `allLabel`, `date` and `locale`, and `chosen`, the zones that are chosen now, so that the server writes their cities, and one that was stored under an old name is known by it. It returns the `options` and the `filter` that Multi Select and Combobox take.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: 'string | null', description: 'The IANA name of the zone (controlled). `null`: none.' },
          { name: 'defaultValue', type: 'string | null', description: 'The zone at first, when the field keeps it itself; `local` is the visitor\'s own.' },
          { name: 'onValueChange', type: '(value: string | null) => void', description: 'Called with the IANA name of the zone that is chosen, `null` when it is cleared.' },
          { name: 'date', type: 'string', description: 'The day whose distances from Greenwich are shown, `2026-07-01`. Default today.' },
          { name: 'zones', type: 'string[]', description: 'Only these, by their IANA names. Default all the browser knows, and `UTC`.' },
          { name: 'suggested', type: 'string[]', description: 'The ones that stand first, in your order; `local` is the visitor\'s own, and the default. An empty list: none.' },
          { name: 'suggestedLabel', type: 'string', description: 'The heading over them. Default `Your time zone`, and `Suggested` where you give `suggested`.' },
          { name: 'allLabel', type: 'string', default: "'All time zones'", description: 'The heading over the rest, where some are suggested.' },
          { name: 'locale', type: 'string', description: 'The language of the zones\' names. Default the page\'s (`<html lang>`). The cities are in English.' },
          { name: 'placeholder', type: 'string', default: "'Time zone'", description: 'Shown while none is chosen.' },
          { name: 'empty', type: 'ReactNode', default: "'No time zone found'", description: 'Shown when nothing matches.' },
          { name: 'start', type: 'ReactNode', description: 'The icon before the text. Default a clock.' },
          { name: 'clearable', type: 'boolean', default: 'true', description: 'A clear button that pinches off the field\'s end while there is text.' },
          { name: 'clearLabel', type: 'string', default: "'Clear'", description: 'The clear button\'s accessible name.' },
          { name: 'announcement', type: '(change) => string | null', description: 'What a screen reader hears as the list changes, in your language; UI SDK\'s own option. Default its English words (`3 results`).' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall, as Input.' },
          { name: 'disabled / readOnly / required', type: 'boolean', default: 'false', description: 'Dimmed and not interactive; keeps its value and does not open; the form is not sent without a zone.' },
          { name: 'name / form', type: 'string', description: 'Submits the zone under this name; a GlassField\'s `name` does it too. `form` is the id of a form elsewhere on the page.' },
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
          '↓ and ↑ open the list and move through it while the caret stays in the field; Enter takes the highlighted zone, Escape shuts the list and puts the last choice back, Tab moves on.',
          'A row is read with its city, the zone\'s name and its distance from Greenwich.',
          'With reduced motion the list is there and gone at once and the droplet does not travel; without WebGL2 it is a plain frosted field and list.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'time-zone-picker',
    title: 'GlassTimeZonePicker',
    description: 'Sync: a field that takes one time zone, by its city, its country, letters such as PST or its distance from Greenwich, with the visitor\'s own first. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-time-zone-picker.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'time-zone-picker', text: 'Time Zone Picker: one time zone, found by a city, a country, PST or +5:30, with the visitor\'s own first. `date` shows how far each is from Greenwich on another day.' },
```
## task
Add a time zone field to my settings page that starts at the visitor's own time zone.
## also
timezone|time zone select|utc offset|gmt|iana|world time
## skill
| Sync | One time zone, found by city, country, letters or offset, the visitor's own first | `GlassTimeZonePicker` | `time-zone-picker` |
## imports
| `GlassTimeZonePicker`, `useTimeZoneOptions` | `glass-time-zone-picker` | `value` / `defaultValue` (`local`) / `onValueChange` (IANA names), `date`, `zones`, `suggested`, and all of `GlassCombobox`'s field props |
## agents
- `glass-time-zone-picker.tsx` (sync): GlassCombobox with the browser's zones in it. No list of zones and no offsets are kept here: `RENAMED` only turns a browser's old names into today's, `CITIES` has the big cities on another's clock (and says who comes first among equals), `LETTERS` what PST and its like stand for, by the zone's English name. The whole list is made at the first focus, because naming 418 zones takes some 50 ms; before that there is only the zone that is held. A zone's distance is taken at noon in Greenwich, since the clocks change at night. `local` is known after hydration and is held as a value until something else is chosen: a new `key` would throw somebody out who is typing already.
## index
export { GlassTimeZonePicker, useTimeZoneOptions, type GlassTimeZoneOptions, type GlassTimeZonePickerProps } from './glass-time-zone-picker'
## shared
Nothing beside what country-picker.md lists. Time Picker's page could say under `avoid`: 'A time zone: use Time Zone Picker.'
## edges
- The value: old names, an alias (`US/Eastern`), `Etc/UTC`, `''`, one that is not served, one no browser knows, refused, 80 ms late, a day that is none: in the test.
- A page from a server whose script comes late, with somebody typing in it: focus and text stay (by hand, `scenes.run` with `ssr` and the scripts held back).
- Data: a Multi Select with stored old names, none, all, one suggested twice, one that does not exist, another day while the list is open.
- In a form: name, required, error, reset (to nothing, and to `local`), fieldset off, Enter in the list does not send.
- Pointer and finger: a press on the field, on the mark, a tap, the clear button.
- Keyboard: Tab into it and typing at once, Enter, Tab with a whole name, arrows, Escape.
- Open and close: opens on the zone that is held; Escape in a Dialog shuts the list alone; the rest is Combobox's.
- Where it stands: by machine in nine places; `w-40` with the longest name; no row is wider than the list.
- Glass and theme, motion: Combobox's, by machine.
- React and the server: by machine; the server's HTML has the held city, `local` comes after.
## results
check: PASS (on the joined files). props: PASS. consistent: nothing of this file. tsc: the known errors of dialog-lab. hooks: PASS. shoot: 12 of 12. edges: ALL PASS (Basic, Empty, Long). scenes: ALL PASS; today's distances in place of the day's fail two cases. The visitor's own zone on a page from a server was tried by hand (`scenes.run` with `ssr`): Asia/Calcutta there gives Kolkata, no hydration error.
Opening the list of 419 with the glass drawn by the processor: 0.62 s until the first frame (Country Picker's 250: 0.36 s); the first letter 0.35 s.
Not tried: Safari, Firefox (it does not say which zones a country has, so countries find nothing there), a real phone, a screen reader.
Judged by judge-2 at d2aabbb1 with 90: the four A and the three B are repaired, their cases are in the test. Countries' other names now stand in `glass-countries.tsx`, for both pickers.
Then 96 from judge-1 and 98 from judge-2 at c109bb18; the small ones they name are in as well.
