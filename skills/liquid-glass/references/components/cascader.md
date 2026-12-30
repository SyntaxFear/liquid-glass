<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCascader

> One choice out of lists in lists: a country, then its region, then its city. Each press opens the next list beside the last.

```tsx
'use client'

import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

/** "Portugal: Braga, Lisbon" as an option with two in it. */
const country = (line: string): GlassCascaderOption => {
  const [name, cities] = line.split(': ')
  return { value: name, label: name, children: cities.split(', ').map((city) => ({ value: city, label: city })) }
}

const places: GlassCascaderOption[] = [
  { value: 'africa', label: 'Africa', children: ['Kenya: Kisumu, Mombasa, Nairobi', 'Morocco: Fez, Marrakesh, Rabat, Tangier', 'Senegal: Dakar, Saint-Louis'].map(country) },
  { value: 'americas', label: 'Americas', children: ['Canada: Montreal, Toronto, Vancouver', 'Chile: Santiago, Valparaíso', 'Mexico: Guadalajara, Mexico City, Oaxaca'].map(country) },
  { value: 'asia', label: 'Asia', children: ['India: Chennai, Jaipur, Mumbai', 'Japan: Kyoto, Osaka, Sapporo, Tokyo', 'Vietnam: Da Nang, Hanoi, Hue'].map(country) },
  { value: 'europe', label: 'Europe', children: ['Georgia: Batumi, Kutaisi, Tbilisi', 'Norway: Bergen, Oslo, Tromsø', 'Portugal: Braga, Coimbra, Faro, Lisbon, Porto', 'Spain: Bilbao, Madrid, Seville'].map(country) },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and the lists swell out of it, open at Lisbon. A press on Asia folds the two beside it into
// its own; a press on a city chooses it, and the lists go back into the field. By the keys: up and down in a
// list, right into the next and left back out.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8 sm:justify-start">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="place" className="w-72">
        <GlassFieldLabel>Where from</GlassFieldLabel>
        <GlassCascader size="lg" options={places} defaultValue={['europe', 'Portugal', 'Lisbon']} placeholder="Choose a place" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- Choices that lie in one another, two to four deep: a place, a category, a folder.
- A form that would ask for a country, a region and a city one after the other.

**Not for**

- One list: use Select, or Combobox where it is long.
- Something to look through and work in, always in view: use Tree View.
- Commands: use Dropdown Menu, with its submenus.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/cascader.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> What opens and the lists come from UI SDK, so Cascader needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'

const places = [
  { value: 'europe', label: 'Europe', children: [
    { value: 'portugal', label: 'Portugal', children: [
      { value: 'lisbon', label: 'Lisbon' },
      { value: 'porto', label: 'Porto' },
    ] },
  ] },
]

<GlassCascader aria-label="Place" options={places} value={place} onValueChange={setPlace} />
```

`value` is the way to the choice from the first list on, `['europe', 'portugal', 'lisbon']`, or `null`. `onValueChange` also gets the options on the way, for their names. A form gets one entry for each step: `data.getAll('place')`.

## Examples

### Every step, fetched as it opens

```tsx
'use client'

import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const Folder = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
)
/** What a server would answer. */
const inside: Record<string, string[]> = {
  Clients: ['Alder & Sons', 'Harbour Museum', 'North Bakery'],
  'Harbour Museum': ['Contracts', 'Photos', 'Sketches'],
  Photos: ['Opening night', 'Rooms'],
  Internal: ['Brand', 'Hiring', 'Meetings'],
}
/** (Whether there is more in it is known; what it is, is asked for.) */
const folder = (name: string): GlassCascaderOption => ({ value: name, label: name, icon: <Folder />, children: inside[name] && [] })
const roots = [...['Clients', 'Internal', 'Templates'].map(folder), { ...folder('Archive'), disabled: true }]
const fetchFolders = (name: string) => new Promise<GlassCascaderOption[]>((settle) => setTimeout(settle, 700, inside[name].map(folder)))

// Every folder can be the place, not only the last: with `anyLevel` a press takes it and shows what is in it,
// and the lists stay open. What is in a folder is fetched as it is opened. Type in the field over the lists to
// find one of those that are here by any word of its way.
export default function Demo() {
  return (
    <div className="flex h-[30rem] w-full max-w-xl items-start justify-center pt-8 sm:justify-start">
      <GlassField name="folder" className="w-80 max-w-full">
        <GlassFieldLabel>Move to</GlassFieldLabel>
        <GlassCascader options={roots} loadChildren={({ value }) => fetchFolders(value)} anyLevel search="Search folders" defaultValue={['Clients']} placeholder="Choose a folder" className="w-full" />
      </GlassField>
    </div>
  )
}
```

With `anyLevel` every option can be chosen, not only the last. An option whose `children` are an empty list is asked for with `loadChildren` as it is opened; if that fails the list says so and has a button to try again. For a `value` you kept, the lists on its way are asked for at once, for their names. `search` finds a choice by any words of its way, among the options that are here.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `GlassCascaderOption[]` | — | The first list: `value`, `label`, and if you like `icon`, `disabled` and `children`, the options in it. |
| `value / defaultValue` | `string[] \| null` | — | The way to what is chosen. |
| `onValueChange` | `(value, options) => void` | — | Runs with the new way and the options on it; `null` when it is cleared. |
| `anyLevel` | `boolean` | `false` | Every step can be chosen, and the lists stay open as you go. |
| `loadChildren` | `(option, { signal }) => Promise<GlassCascaderOption[] \| void>` | — | Fetches what is in an option whose `children` are an empty list, once, as it is opened, or at once for the names on the way of a `value`. Left meanwhile, `signal` aborts it. |
| `search` | `string` | — | A field over the lists: this is its placeholder and its name. |
| `placeholder` | `string` | `'Choose'` | What the field says while nothing is chosen. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | A field of 32, 40 or 48 px. |
| `name / form / required` | `string / string / boolean` | — | For a form, as on any field. By default the name of the Field around it. |
| `disabled / readOnly` | `boolean` | `false` | Turned off, or only to be read. |
| `clearable / clearLabel` | `boolean / string` | `true / 'Clear'` | The cross at the field's end, and its accessible name. |
| `empty / noMatchLabel` | `ReactNode` | `'Nothing here' / 'No results'` | In a list with nothing in it, and where the search finds nothing. |
| `loadingLabel / errorLabel / retryLabel` | `string` | `'Loading' / 'Could not load' / 'Retry'` | The words of a list that is fetched. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | Whether the lists are open. |
| `surface / tempo` | `GlassSurface / GlassTempo` | — | The glass of the field, and how fast it opens, as on Select. |
| `className` | `string` | — | Its width (`w-full`; 18rem by default) and its place. |
| `ref` | `Ref<HTMLDivElement>` | — | The whole. |
| `…` | `div props` | — | `id` and the `aria-*` names go to the button in the field, every other native prop to the whole. |

## Accessibility

- The field is a button that says its label and the whole way. What opens is a dialog with a named list for each step.
- In a list the arrow keys, Home, End and a letter move. The arrow to the end or Enter goes into the next list, the other arrow back out; right to left they are turned round.
- It opens with the focus on what is chosen, or in the search. Escape shuts it and leaves the choice as it was.
- While a list is fetched the focus waits on its row, and goes in once it is there.
- With reduced motion the lists are simply there. Without WebGL2 field and pane are frosted.

Source: https://liquidglasskit.vercel.app/docs/cascader
