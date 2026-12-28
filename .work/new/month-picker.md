---
slug: month-picker
title: Month Picker
name: GlassMonthPicker
file: glass-month-picker.tsx
kind: dates
after: date-range-picker
sdk: Popover
---
## decided
A month of a year as the value of a form. Date Picker asks for a day; Calendar goes to a month but does not choose one.

| Piece | Part |
| --- | --- |
| the field | Input's glass and sizes (`INPUT_GLASS`, `INPUT_SIZES`), the whole of it one button |
| the way it opens | `useGlassPopup`, `GlassPopupAnchor` as a field, Date Picker's `PANE`, `INSIDE`, `turn` |
| the months and the years | Calendar's own pages (`CalendarPage`, `CalendarChoices`) |
| the title and the arrows, Clear and This month | `GlassSoftButton` |
| the shake | `useInputShake` |
| the form | a hidden input for the value, an unseen date input for the browser's checks; `useReset`, `tellForm`, `useFieldControl` |

Left open and decided: the field is pressed, not typed in: UI SDK's Date Input knows no date without a day. One month only; from one to another is two pickers, the first the `min` of the second (a demo). No presets, no single months turned off. The value is a native month field's string. ArrowDown and ArrowUp open it, as a select. Glass: the field and what opens. Phone: the same, 40 px high cells of 90 px. Reduced motion: it fades. No WebGL2: plain and frosted.
## page
```ts
{
    slug: 'month-picker',
    group: 'components',
    title: 'Month Picker',
    name: 'GlassMonthPicker',
    description: 'A month of a year in a form. Press the field and the twelve months swell out of it; one press chooses. The year above them opens twelve years.',
    verb: 'Settle',
    signature: 'Press a field and a year of months swells out of it, for a value that is a month and not a day.',
    hero: 'glass-month-picker-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A value that is a whole month: a billing month, a statement, the start of a contract.',
          'From one month to another, with two of them: a report from March to October.',
        ],
        avoid: [
          'A day: use Date Picker, or Date Range Picker for two.',
          'A month and a year that are typed from a card: use an Input.',
          'A choice of the same few periods (this month, this quarter, this year): use Tabs or Select.',
        ],
      },
      { type: 'install', item: 'month-picker' },
      {
        type: 'note',
        text: 'The behaviour of what opens (the focus, Escape, a press outside, and the ARIA) comes from UI SDK\'s Popover, so Month Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'

<GlassField name="month">
  <GlassFieldLabel>Billing month</GlassFieldLabel>
  <GlassMonthPicker required min="2025-03" />
  <GlassFieldError match="valueMissing">Choose a month.</GlassFieldError>
</GlassField>`,
      },
      {
        type: 'p',
        text: 'The value is a plain string, `"2026-10"`, as a native month field has it, with no time zone. The form gets it under `name`. Without a Field around it, give it an `aria-label`.',
      },
      {
        type: 'p',
        text: 'In Next.js with Cache Components, put it in a `<Suspense>`: today is only known when the page is asked for.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-month-picker-range', title: 'From one month to another' },
      {
        type: 'p',
        text: 'Two of them, the first month the `min` of the second. A month that fails its check shakes the field, and a `GlassFieldError` says why: `valueMissing`, `rangeUnderflow` (before `min`) and `rangeOverflow` (after `max`).',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: 'string | null', description: 'The month, `"2026-10"`. `null` is none.' },
          { name: 'defaultValue', type: 'string | null', default: 'null', description: 'What it starts with when it keeps its own value, and goes back to when its form resets.' },
          { name: 'onValueChange', type: '(value: string | null) => void', description: 'Called with the new month, or `null` when it is taken away.' },
          { name: 'min / max', type: 'string', description: 'The earliest and the latest month that can be chosen.' },
          { name: 'size', type: '\'sm\' | \'md\' | \'lg\'', default: '\'md\'', description: 'Input\'s sizes: 32, 40 or 48 px tall.' },
          { name: 'placeholder', type: 'string', description: 'What the field says while there is no month. By default the `chooseLabel`.' },
          { name: 'name', type: 'string', description: 'The form gets the value under this name. By default the name of the Field around it.' },
          { name: 'required / disabled / readOnly / form', type: 'boolean / string', description: 'As on a native input. With `required` there is no Clear.' },
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean', description: 'Whether the months are open.' },
          { name: 'locale', type: 'string', description: 'The language of the names. By default the page\'s.' },
          { name: 'today', type: 'string', description: 'Today, `"2026-10-16"`. By default by the visitor\'s own clock.' },
          { name: 'chooseLabel', type: 'string', default: '\'Choose a month\'', description: 'The accessible name of what opens, where the field has no `aria-label`.' },
          { name: 'currentLabel / clearLabel', type: 'ReactNode', default: '\'This month\' / \'Clear\'', description: 'The two buttons under the months.' },
          { name: 'previousLabel / nextLabel', type: 'string', default: '\'Previous\' / \'Next\'', description: 'The accessible names of the arrows: a year back or on, or twelve.' },
          { name: 'surface', type: '\'hybrid\' | \'liquid\' | \'frosted\'', default: '\'hybrid\'', description: 'Which glass the field is, as on Input. Without it, the nearest `GlassSurfaceProvider` decides.' },
          { name: 'tempo', type: '\'default\' | \'quick\'', description: '`quick` opens in 250 ms and shuts in 200. By default the page\'s (`setGlassTempo`).' },
          { name: 'className', type: 'string', description: 'Its width (`w-full`; 14rem by default) and its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the element around the field: `title`, `onBlur`, `data-*`… The `id` goes to the button.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The field is one button. Its name is the label and the month, or the label and that there is none yet.',
          'Enter, Space and the up and down arrows open it, with the focus on the chosen month or on this one. The arrows go from month to month and on into the next year, Page Up and Page Down by a year, and letters to the month that begins with them.',
          'Escape goes from the years back to the months and from the months back to the field.',
          'The month it is has a dot and its own colour, and is read out as the current one.',
          'With reduced motion it only fades. Without WebGL2 the field and the pane are plain and frosted.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'month-picker',
    title: 'GlassMonthPicker',
    description: 'Settle: a month of a year in a form, a field whose twelve months swell out of it, with twelve years behind the title, limits, and the browser\'s own checks. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-month-picker.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'month-picker', text: 'Month Picker: a month of a year in a form, chosen from the twelve that swell out of its field.' },
```
## task
Let people choose the month of the invoice on my billing page, from March 2025 to this month.
## also
month|month field|billing month|year and month|period
## skill
| Settle | A whole month as a value: a billing month, a statement, the start of a contract | `GlassMonthPicker` | `month-picker` |
## imports
| `GlassMonthPicker` | `glass-month-picker` | `value` (`"2026-10"`) / `defaultValue` / `onValueChange`, `min`, `max`, `required`, `name` |
## agents
- `glass-month-picker.tsx` (settle): Date Picker's pane on Input's field, with Calendar's own pages of months and years (`CalendarChoices`, `CalendarPage`): change those there. The field is one button, since UI SDK's Date Input knows no date without a day. Two inputs out of sight: a hidden one is what the form gets, a date input on the first of the month is what the browser checks. The form is told only once the field holds the month, so that a parent that answers late is told of truly.
## index
export { GlassMonthPicker, type GlassMonthPickerProps } from './glass-month-picker'
## shared
Done in the commit "Shared: Calendar lends its months and years to other pickers", `glass-calendar.tsx`: `Choices` gets the optional `now`, `find` (a letter goes only to what can be chosen) and an optional `onBack`; it, `monthAt`, `numberOf`, `pageWith` and `Twelve` are exported (as `CalendarChoices` …). Calendar passes none of the new ones. Date Picker's page, `avoid`, could say: 'A whole month: use Month Picker.'
## edges
- The value: refused, 300 ms late, `undefined` and another from outside, no month (`2026-13`), a whole day, year 1 and 9999, max before min, today outside.
- Data: only months. Names in Arabic, Japanese, German; another language while it is open.
- In a form: name, required, reset, Field, fieldset, too early, sent once, the form's `onChange` once and only when the field holds it. Autofill does not apply.
- Pointer and finger: a press, a tap at 320 px, twice, the same month again. Nothing is dragged.
- Keyboard: every key, letters, Escape in two steps, right to left, focus back on the field, one tab stop.
- Open and close: twice, `open` by the parent, `defaultOpen`, gone while open, in a Dialog.
- Where it stands: by machine in nine places; `w-full`, `w-40` with a long word, 320 px.
- Glass and theme: light, dark, no WebGL2, forced colours, on a coloured card.
- Motion: the popup's own; reduced by machine.
- React and the server: by machine; this month by the visitor's clock in another zone.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos, light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS. Two cases failed on earlier versions and were repaired: a form's own `onChange` was not run, and the unseen date input kept the old month for the browser's checks.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: read-only, the field is a button that says it is not available (`aria-disabled`), since a button cannot be read-only.
