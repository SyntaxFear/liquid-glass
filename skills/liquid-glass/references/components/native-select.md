<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassNativeSelect

> The browser's own select in the kit's glass. Shut it looks as Select does; pressed, a phone brings up its wheel and a desktop its own list.

```tsx
'use client'

import { useState } from 'react'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

const cities = [
  { value: 'Europe/Lisbon', label: 'Lisbon', group: 'Europe' },
  { value: 'Europe/Oslo', label: 'Oslo', group: 'Europe' },
  { value: 'Europe/Istanbul', label: 'Istanbul', group: 'Europe' },
  { value: 'Africa/Accra', label: 'Accra', group: 'Africa' },
  { value: 'Africa/Nairobi', label: 'Nairobi', group: 'Africa' },
  { value: 'Asia/Tbilisi', label: 'Tbilisi', group: 'Asia' },
  { value: 'Asia/Dubai', label: 'Dubai', group: 'Asia' },
  { value: 'Asia/Kolkata', label: 'Mumbai', group: 'Asia' },
  { value: 'Asia/Tokyo', label: 'Tokyo', group: 'Asia' },
  { value: 'America/Mexico_City', label: 'Mexico City', group: 'Americas' },
  { value: 'America/New_York', label: 'New York', group: 'Americas' },
  { value: 'America/Sao_Paulo', label: 'São Paulo', group: 'Americas' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it on a phone and the wheel comes up; on a desktop it is the system's own list, with the cities
// under their continents. Reach it with Tab and type "to": it goes to Tokyo without opening.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [city, setCity] = useState<string | null>(null)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="city" className="w-64">
        <GlassFieldLabel>Where you work</GlassFieldLabel>
        <GlassNativeSelect size="lg" placeholder="Choose a city" options={cities} value={city} onValueChange={setCity} className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- A long list that is mostly opened on a phone: countries, time zones, years.
- A form that must work without script, or before the page has loaded it.
- Many selects on one page, one in every row of a table (`variant="soft"`).

**Not for**

- A list worth looking at, with icons, second lines or a search: use Select or Combobox.
- Two to five short choices: use Tabs or Radio Group, which show them all.
- Several at once: use Multi Select.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/native-select.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/field.json
```

> The browser does all the work here. UI SDK's Field only ties the select to the label, the hint and the message around it, so Native Select needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

<GlassField name="country">
  <GlassFieldLabel>Country</GlassFieldLabel>
  <GlassNativeSelect placeholder="Choose a country" required>
    <option value="ge">Georgia</option>
    <option value="tr">Türkiye</option>
  </GlassNativeSelect>
</GlassField>
```

Write the choices as `<option>` and `<optgroup>` elements, or give `options` as to Select. The system draws the list, so an option is words only. The control is Input's glass at Input's sizes, so the two stand in one form as one material, and like a field it holds still under the pointer.

## Examples

### In a form

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

// Options written as elements, and a form that is sent the same way with no script at all. Press Continue
// at once: the seat is `required`, so its field shakes and says what is missing. Once a seat is chosen
// there is no way back to "Choose a seat"; the meal, which may stay empty, keeps its first line.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="flex w-full max-w-lg flex-col gap-5"
      onChange={() => setSent('')}
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(`Seat ${data.get('seat')}, meal ${data.get('meal') || 'none'}`)
      }}
    >
      <GlassFieldRow>
        <GlassField name="seat">
          <GlassFieldLabel>Seat</GlassFieldLabel>
          <GlassNativeSelect required placeholder="Choose a seat" className="w-full">
            <optgroup label="Window">
              <option value="12A">12A</option>
              <option value="14A">14A</option>
              <option value="14F">14F, extra room</option>
            </optgroup>
            <optgroup label="Aisle">
              <option value="12C">12C</option>
              <option value="15D" disabled>
                15D, taken
              </option>
            </optgroup>
          </GlassNativeSelect>
          <GlassFieldError match="valueMissing">Choose a seat.</GlassFieldError>
        </GlassField>
        <GlassField name="meal">
          <GlassFieldLabel>Meal</GlassFieldLabel>
          <GlassNativeSelect placeholder="No meal" className="w-full">
            <option value="vegetarian">Vegetarian</option>
            <option value="halal">Halal</option>
            <option value="gluten-free">Gluten-free</option>
          </GlassNativeSelect>
          <GlassFieldHint>Ordered a day before.</GlassFieldHint>
        </GlassField>
      </GlassFieldRow>
      <div className="flex min-h-10 items-center justify-between gap-4 ps-4">
        <span aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {sent}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Continue
        </GlassButton>
      </div>
    </form>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json
```

`placeholder` is an option of its own, with an empty value. On a `required` select it is hidden from the list, and leaving it there fails the check (`valueMissing`); otherwise it is the way back to nothing. A choice made before the page has hydrated is kept, and `onValueChange` hears of it as soon as it can.

### One in every row

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const roles = [
  { value: 'owner', label: 'Owner' },
  { value: 'editor', label: 'Can edit' },
  { value: 'viewer', label: 'Can view' },
  { value: 'guest', label: 'Guest' },
]

const team = [
  { name: 'Nino Kapanadze', role: 'owner' },
  { name: 'Kwame Mensah', role: 'editor' },
  { name: 'Yuki Tanaka', role: 'editor' },
  { name: 'Lucía Ortega', role: 'viewer' },
  { name: 'Tomasz Nowak', role: 'guest' },
]

// `variant="soft"` in every row: no glass of its own, so a long table costs nothing. Change a role with
// the keyboard: Tab goes from row to row, and ↑ and ↓ (or a letter) choose. The owner's cannot be changed.
export default function Demo() {
  const [chosen, setChosen] = useState<Record<string, string | null>>({})
  return (
    <GlassTable className="max-w-lg" aria-label="People on this board">
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>Name</GlassTableHead>
          <GlassTableHead numeric>Role</GlassTableHead>
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {team.map(({ name, role }) => (
          <GlassTableRow key={name}>
            <GlassTableCell>
              <span className="flex items-center gap-2.5 font-medium">
                <GlassAvatar name={name} size="sm" aria-hidden />
                {name}
              </span>
            </GlassTableCell>
            <GlassTableCell numeric>
              <GlassNativeSelect
                variant="soft"
                size="sm"
                aria-label={`Role of ${name}`}
                options={role === 'owner' ? roles : roles.slice(1)}
                value={chosen[name] ?? role}
                onValueChange={(next) => setChosen({ ...chosen, [name]: next })}
                disabled={role === 'owner'}
              />
            </GlassTableCell>
          </GlassTableRow>
        ))}
      </GlassTableBody>
    </GlassTable>
  )
}
```

This example also uses Avatar and Table:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json https://liquidglass.onemorethink.dev/r/table.json
```

`variant="soft"` is a quiet fill for inside a table, a card or a dialog. It has no glass, so a hundred of them cost what a hundred plain selects do, and it is as wide as its longest option.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value, label?, disabled?, group? }[]` | — | The choices, in order. Those with the same `group`, next to each other, stand under its name. `label` is text; without it the value is shown. |
| `children` | `ReactNode` | — | `<option>` and `<optgroup>` elements, in place of `options`. |
| `value` | `string \| null` | — | What is chosen (controlled). `null`: nothing yet, the placeholder. |
| `defaultValue` | `string \| null` | — | What is chosen at first, and again when the form resets. By default the placeholder, else the first option. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the new value, or `null` for the placeholder; also when its form resets. |
| `placeholder` | `string` | — | Shown while nothing is chosen. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: 32, 40 or 48 px tall. The text is 16 px on a phone, or iOS would zoom in. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | A field on the page, or a quiet fill inside another surface. |
| `shake` | `boolean` | `true` | Shakes when its check fails, as Input does. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the whole of it: its width (18rem by default) and its corners. |
| `…` | `select props` | — | Every other native prop goes to the select: `name`, `required`, `disabled`, `autoComplete`, `form`… |

## Accessibility

- It is a native `<select>`: the keys, typing to an option, the wheel and what a screen reader says are those the visitor knows from the rest of the system.
- Name it with a GlassField's label or an `aria-label`: a placeholder is not a name.
- Without WebGL2, and until the glass draws, it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/native-select
