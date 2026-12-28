<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMultiSelect

> A field that collects several values out of a list. Each one becomes a chip before the caret, and when a line is full the glass grows down by another.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const teams = ['Bookings', 'Design', 'Drivers', 'Finance', 'Guides', 'Kitchen', 'Legal', 'Support'].map((label) => ({ value: label.toLowerCase(), label }))

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and choose a few: each one becomes a chip, and when a line is full the glass grows
// by another. Then press Backspace: the last chip turns blue, and a second press takes it away.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="share" className="w-80">
        <GlassFieldLabel>Share with</GlassFieldLabel>
        <GlassMultiSelect options={teams} defaultValue={['bookings', 'guides']} placeholder="Add teams" selectAll className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- Several values out of a known list: teams, languages, stops of a trip.
- A filter in a narrow row, with `summary`: a count in place of the chips.

**Not for**

- One value: use Combobox, or Select for a short list.
- Words that are in no list: use Tags Input.
- A few choices that fit on the page: use Checkbox or a row of Chips.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/multi-select.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the values, the keys of the list and of the chips, the form, positioning, ARIA) comes from UI SDK's Combobox, so Multi Select needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const [teams, setTeams] = useState<string[]>(['guides'])

<GlassField name="teams">
  <GlassFieldLabel>Share with</GlassFieldLabel>
  <GlassMultiSelect
    options={[
      { value: 'bookings', label: 'Bookings' },
      { value: 'guides', label: 'Guides' },
      { value: 'support', label: 'Support' },
    ]}
    value={teams}
    onValueChange={setTeams}
    placeholder="Add teams"
    selectAll
    className="w-full"
  />
</GlassField>
```

It is Combobox for many: the same field, the same list, and the same `options` and `loadOptions`. A press takes a row or gives it back, and a check says which are taken. An option whose whole name is written is taken as the field is left. In the empty field Backspace takes back the last one in two presses: the first turns its chip blue, the second removes it, so nothing goes by a slip. `selectAll` puts a row over the options that takes them all, or those that match what is typed. In a form each value is sent under `name`.

## Examples

### A limit, and a count

```tsx
'use client'

import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const stops = [
  { value: 'kazbegi', label: 'Kazbegi', description: 'Mountains, 3 h' },
  { value: 'kutaisi', label: 'Kutaisi', description: 'Old town, 3 h' },
  { value: 'mestia', label: 'Mestia', description: 'Towers, 8 h' },
  { value: 'sighnaghi', label: 'Sighnaghi', description: 'Vineyards, 2 h' },
  { value: 'batumi', label: 'Batumi', description: 'Sea, 6 h' },
]
const languages = ['Arabic', 'English', 'French', 'Georgian', 'German', 'Hindi', 'Italian', 'Japanese', 'Spanish'].map((label) => ({ value: label, label }))

// Three stops are the most: choose a third, and the others dim while the list says why. The second
// field never grows: in place of the chips it says how many are chosen.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-80 max-w-full flex-col gap-6">
      <GlassField name="stops">
        <GlassFieldLabel>Stops</GlassFieldLabel>
        <GlassMultiSelect options={stops} defaultValue={['kazbegi', 'sighnaghi']} max={3} maxLabel={(max) => `A week has room for ${max}`} placeholder="Add a stop" className="w-full" />
      </GlassField>
      <GlassField name="languages">
        <GlassFieldLabel>Languages of the guide</GlassFieldLabel>
        <GlassMultiSelect options={languages} defaultValue={['English', 'Georgian', 'Italian']} summary={(count) => `${count} ${count === 1 ? 'language' : 'languages'}`} placeholder="Any" className="w-full" />
        <GlassFieldHint>One of them is enough.</GlassFieldHint>
      </GlassField>
    </div>
  )
}
```

`max` stops at a number: the other rows dim and the list says why, in the words of `maxLabel`. `summary` keeps the field one line tall for good, with a count in place of the chips: use it where a field that grows would push the page about.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value; label; description?; icon?; group?; keywords?; names?; trailing?; disabled? }[]` | — | The choices, in order, as on Combobox. An option's icon stands in its chip too. |
| `loadOptions` | `(query: string, signal: AbortSignal) => Promise<Option[]>` | — | Fetches the choices for what is typed, as on Combobox. |
| `filter` | `(item: { label?; keywords? }, query: string) => boolean \| number` | — | Finds the options in place of the letters they contain. A number ranks: the highest stands first, 0 is left out. |
| `value` | `string[]` | — | The chosen values (controlled), in the order they were chosen. |
| `defaultValue` | `string[]` | — | The values chosen at first, when the field keeps them itself. |
| `onValueChange` | `(value: string[]) => void` | — | Called with the new values. |
| `selectAll` | `boolean` | `false` | A row over the options that takes them all, or those that match, and gives them back. |
| `selectAllLabel` | `string` | `'Select all'` | The words of that row. |
| `max` | `number` | — | How many can be chosen at most. |
| `maxLabel` | `(max: number) => string` | `'No more than …'` | What the list says once they are. |
| `summary` | `boolean \| ((count: number) => string)` | `false` | One line of text in place of the chips. `true` says `3 selected`; a function says it in your words. |
| `removeLabel` | `string` | `'Remove'` | What a screen reader says for a chip's button, before the chip's own words. |
| `empty` | `ReactNode` | `'No results'` | Shown when nothing matches. |
| `loadingLabel` | `string` | `'Loading'` | Beside the spinner while options are fetched. |
| `errorLabel` | `string` | `'Could not load'` | What the list says when fetching them failed. |
| `retryLabel` | `string` | `'Retry'` | The button that asks again. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes and a chip goes, in your language; UI SDK's own option. Default its English words. |
| `placeholder` | `string` | — | Shown while nothing is chosen. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | One line is 32, 40 or 48 px tall, as Input; the chips follow. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It keeps its values and does not open. |
| `required` | `boolean` | `false` | The form is not sent without a value. |
| `name` | `string` | — | Submits each value under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `autoFocus`, `onBlur`… |

## Accessibility

- A combobox whose `listbox` takes several, named by a GlassField's label or an `aria-label`; each row says whether it is taken.
- ↓ and ↑ move through the list, Enter takes the highlighted row or gives it back, Escape shuts the list. ← from the start of the field goes to the chips, where Delete removes the one it is on; in right-to-left text it is →.
- The field is one tab stop however many chips it holds. The chip that Backspace marks is announced before it goes.
- With reduced motion the glass has its new line at once and chips come and go where they stand; without WebGL2 it is a plain frosted field and list.

Source: https://liquidglasskit.vercel.app/docs/multi-select
