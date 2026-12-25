<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCombobox

> A field you type in to find one value in a long list. The list swells out of the field's glass, narrows as you write, and the letters that match stand out.

```tsx
'use client'

import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const airports = [
  { value: 'AMS', label: 'Amsterdam', description: 'AMS, Schiphol' },
  { value: 'ATH', label: 'Athens', description: 'ATH, Eleftherios Venizelos' },
  { value: 'BCN', label: 'Barcelona', description: 'BCN, El Prat' },
  { value: 'CPH', label: 'Copenhagen', description: 'CPH, Kastrup' },
  { value: 'DUB', label: 'Dublin', description: 'DUB, Collinstown' },
  { value: 'HEL', label: 'Helsinki', description: 'HEL, Vantaa' },
  { value: 'LIS', label: 'Lisbon', description: 'LIS, Humberto Delgado' },
  { value: 'OSL', label: 'Oslo', description: 'OSL, Gardermoen' },
  { value: 'TBS', label: 'Tbilisi', description: 'TBS, Shota Rustaveli' },
  { value: 'VIE', label: 'Vienna', description: 'VIE, Schwechat' },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and the whole list swells out of it. Type "lis": the letters that match stand
// out, in a name or in the line under it, and Enter takes the first. The cross that has pinched off
// the field's end empties it.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="to" className="w-72">
        <GlassFieldLabel>Flying to</GlassFieldLabel>
        <GlassCombobox size="lg" options={airports} placeholder="City or airport" empty="No airport found" clearLabel="Clear airport" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- One value out of many that people know by name: a city, a person, a product.
- Options that live on a server and are fetched as you type: `loadOptions`.
- A list that is nearly complete, where a word of one's own must be possible: `allowCustom`.

**Not for**

- A dozen options or fewer: use Select, which needs no keyboard.
- Several values at once: use Multi Select.
- Finding a thing to open rather than a value to keep: use Search.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/combobox.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the arrow keys, the filter, the form, positioning, ARIA) comes from UI SDK's Combobox, so Combobox needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const [airport, setAirport] = useState<string | null>(null)

<GlassField name="to">
  <GlassFieldLabel>Flying to</GlassFieldLabel>
  <GlassCombobox
    options={[
      { value: 'LIS', label: 'Lisbon', description: 'LIS, Humberto Delgado' },
      { value: 'OSL', label: 'Oslo', description: 'OSL, Gardermoen' },
    ]}
    value={airport}
    onValueChange={setAirport}
    placeholder="City or airport"
    className="w-full"
  />
</GlassField>
```

The glass, the text and the sizes are Input's, and so is the clear button, a droplet that pinches off the field's end while there is text. The list is Select's: it swells out of the whole field on a neck that stretches and snaps. Opened by typing it is simply there, since a key is pressed many times a day. An option is found by its name, its second line, its group and its `keywords`; case and accents are compared by the rules of the browser's language. An option whose whole name is written is chosen as the field is left, and so is one the browser fills in by its name or its value. Any other text goes back to the last choice.

## Examples

### Fetched as you type

```tsx
'use client'

import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const people = [
  { id: 'ana', name: 'Ana Beridze', role: 'Guide, Kakheti' },
  { id: 'diego', name: 'Diego Morales', role: 'Driver' },
  { id: 'lena', name: 'Lena Fischer', role: 'Bookings' },
  { id: 'mei', name: 'Mei Chen', role: 'Guide, Svaneti' },
  { id: 'omar', name: 'Omar Haddad', role: 'Accounts' },
  { id: 'priya', name: 'Priya Nair', role: 'Bookings' },
  { id: 'tariq', name: 'Tariq Aziz', role: 'Driver' },
]

/** Stands in for your server: it takes a moment, and can be out of reach. */
function findPeople(query: string, signal: AbortSignal, online: boolean) {
  return new Promise<typeof people>((resolve, reject) => {
    const timer = setTimeout(() => (online ? resolve(people.filter((p) => `${p.name} ${p.role}`.toLowerCase().includes(query.toLowerCase()))) : reject(new Error('offline'))), 700)
    signal.addEventListener('abort', () => clearTimeout(timer))
  })
}

// The people are asked for as you type. Turn the connection off and type again: the list says that
// it failed and offers to try again, with a press on Retry or with Enter.
export default function Demo() {
  const [online, setOnline] = useState(true)
  return (
    <div className="flex h-[30rem] w-72 max-w-full flex-col gap-6">
      <Switch label="Connection" checked={online} onChange={setOnline} />
      <GlassField name="contact">
        <GlassFieldLabel>Who to ask</GlassFieldLabel>
        <GlassCombobox
          placeholder="Search the team"
          loadOptions={async (query, signal) => {
            const found = await findPeople(query, signal, online)
            return found.map((p) => ({ value: p.id, label: p.name, description: p.role, icon: <GlassAvatar size="sm" name={p.name} aria-hidden /> }))
          }}
          empty="Nobody by that name"
          errorLabel="No connection"
          className="w-full"
        />
      </GlassField>
    </div>
  )
}
```

This example also uses Avatar and Switch:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/switch.json
```

`loadOptions(query, signal)` is asked once typing pauses, and `signal` is aborted when the text changes: hand it to `fetch`. Until the answer is here, the last one goes on showing what still matches, so Enter never takes an option that does not. A failure says so in the list; Retry or Enter asks again. Give `options` as well and they are what the list begins with.

### A word of your own

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Airplane01Icon, BedIcon, Bus01Icon, Coffee01Icon, FuelStationIcon, PencilEdit02Icon, Restaurant01Icon, Ticket01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'

const known = [
  { value: 'flights', label: 'Flights', icon: <HugeiconsIcon icon={Airplane01Icon} />, group: 'On the way' },
  { value: 'fuel', label: 'Fuel', icon: <HugeiconsIcon icon={FuelStationIcon} />, group: 'On the way' },
  { value: 'transfer', label: 'Transfer', icon: <HugeiconsIcon icon={Bus01Icon} />, group: 'On the way' },
  { value: 'coffee', label: 'Coffee', icon: <HugeiconsIcon icon={Coffee01Icon} />, group: 'There' },
  { value: 'dinner', label: 'Dinner', icon: <HugeiconsIcon icon={Restaurant01Icon} />, group: 'There' },
  { value: 'hotel', label: 'Hotel', icon: <HugeiconsIcon icon={BedIcon} />, group: 'There' },
  { value: 'tickets', label: 'Tickets', icon: <HugeiconsIcon icon={Ticket01Icon} />, group: 'There', disabled: true },
]

// Type a word that is not in the list, "Parking": the row at its end takes it as it is. Put it
// among the options, and it is there the next time.
export default function Demo() {
  const [value, setValue] = useState<string | null>('hotel')
  const [own, setOwn] = useState<string[]>([])
  const options = [...known, ...own.map((word) => ({ value: word, label: word, icon: <HugeiconsIcon icon={PencilEdit02Icon} />, group: 'Yours' }))]
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassCombobox
        aria-label="Kind of expense"
        options={options}
        value={value}
        onValueChange={(next) => {
          setValue(next)
          if (next && !options.some((o) => o.value === next)) setOwn([...own, next])
        }}
        allowCustom
        placeholder="Kind of expense"
      />
    </div>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

With `allowCustom`, a row at the end of the list takes the text as it is written when no option has that name. The value is then the text: add it to your options to find it there the next time. What the browser fills in is taken the same way. The icon of what is chosen stands in the field.

## Your own field with a list

What opens the list out of a field ships with it: `GlassFieldList` goes around a `GlassInputGroup`, inside UI SDK's Combobox, and `useFieldOptions` turns options, or a function that fetches them, into what the two take.

```tsx
import { Combobox, ComboboxInput } from '@ui-sdk/react/combobox'
import { GlassFieldList, useFieldOptions } from '@/components/liquid-glass/glass-field-list'
import { GlassInputGroup, GlassInputGroupText, INPUT_TEXT } from '@/components/liquid-glass/glass-input-group'

const list = useFieldOptions(options, loadOptions)

<Combobox {...list.root} name="ticker">
  <GlassFieldList query={list.query} onRetry={list.reload}>
    <GlassInputGroup {...list.field}>
      <GlassInputGroupText>NYSE</GlassInputGroupText>
      <ComboboxInput {...list.input} aria-label="Ticker" className={`h-full flex-1 ${INPUT_TEXT}`} />
    </GlassInputGroup>
  </GlassFieldList>
</Combobox>
```

- `first` and `last` are rows of your own among the options (UI SDK's select-all and create parts, with the class `LIST_ROW`); `header` and `footer` stand still over and under them.
- `parts` puts it on another list of UI SDK's: Select, for a button in the field that opens it, or TriggerMenu, for @ and / in a text.
- `side="top"` opens it over the field, for a box at the bottom of the screen.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value; label; description?; icon?; group?; keywords?; names?; nameStyle?; trailing?; disabled? }[]` | — | The choices, in order. Those with the same `group`, next to each other, stand under its name. `trailing` is quiet text at the row's end: a code, a count. `names` are its other whole names: one written out, or filled in by the browser, chooses it. `nameStyle` is how its name is drawn, in the row and in the field once it is chosen. |
| `loadOptions` | `(query: string, signal: AbortSignal) => Promise<Option[]>` | — | Fetches the choices for what is typed. Without `options` it is also asked, with an empty text, when the list opens. A value whose option has not been fetched shows as it is: give that option in `options`. Where the choices depend on another field, give the Combobox a `key`. |
| `filter` | `(item: { label?; keywords? }, query: string) => boolean \| number` | — | Finds the options in place of the letters they contain. A number ranks: the highest stands first, 0 is left out. |
| `value` | `string \| null` | — | The chosen value (controlled). `null`: none. |
| `defaultValue` | `string \| null` | — | The value chosen at first, when the field keeps it itself. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the new value, `null` when it is cleared. |
| `allowCustom` | `boolean` | `false` | A row at the end takes the text as it is, when no option has that name. With `loadOptions` it waits for the answer first: a name that is there is chosen. |
| `customLabel` | `(text: string) => string` | `'Add “…”'` | The words of that row. |
| `start` | `ReactNode` | — | An icon before the text. The chosen option's own takes its place. |
| `clearable` | `boolean` | `true` | A clear button that pinches off the field's end while there is text. |
| `clearLabel` | `string` | `'Clear'` | The clear button's accessible name. |
| `empty` | `ReactNode` | `'No results'` | Shown when nothing matches. |
| `loadingLabel` | `string` | `'Loading'` | Beside the spinner while options are fetched. |
| `errorLabel` | `string` | `'Could not load'` | What the list says when fetching them failed. |
| `retryLabel` | `string` | `'Retry'` | The button that asks again. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes, in your language; UI SDK's own option. Default its English words (`3 results`). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It keeps its value and does not open. |
| `required` | `boolean` | `false` | The form is not sent without a value. |
| `name` | `string` | — | Submits the value under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input; the list is always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `placeholder`, `aria-label`, `autoFocus`, `onBlur`… |

## Accessibility

- The WAI-ARIA combobox pattern: an input with `role="combobox"` that opens a `listbox` named as the field is. Name it with a GlassField's label or an `aria-label`.
- ↓ and ↑ open the list and move through it while the caret stays in the field; Enter takes the highlighted option, Escape shuts the list and puts the last choice back, Tab moves on. Disabled options are skipped.
- How many options are left, that nothing matches, and that fetching failed are announced; after a failure, Enter asks again.
- With reduced motion the list is there and gone at once and the droplet does not travel; without WebGL2 it is a plain frosted field and list.

Source: https://liquidglasskit.vercel.app/docs/combobox
