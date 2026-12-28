<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCountryPicker

> A field that takes one country. All of them are in it, with their flags and their names in the page's language, and one is found by its name, its code or what people call it.

```tsx
'use client'

import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field: the three that are suggested stand first, then all the others. Type "uk", "holl" or
// "jp" and press Enter: a country is found by its code and by what people call it, too.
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
      <GlassField name="country" className="w-72">
        <GlassFieldLabel>Country</GlassFieldLabel>
        <GlassCountryPicker size="lg" suggested={['GE', 'TR', 'AM']} placeholder="Where you live" clearLabel="Clear country" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- The country of an address, a passport, a company.
- A few countries that you serve, out of all: `countries`.
- Several countries: `useCountryOptions` gives the same list to Multi Select.

**Not for**

- A telephone number: use Phone Input, which has the countries in it.
- The language of a page, which is no country.
- Three or four countries: use Select or Radio Group, where they are seen without typing.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/country-picker.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the arrow keys, the filter, the form, positioning, ARIA) comes from UI SDK's Combobox, so Country Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const [country, setCountry] = useState<string | null>(null)

<GlassField name="country">
  <GlassFieldLabel>Country</GlassFieldLabel>
  <GlassCountryPicker value={country} onValueChange={setCountry} suggested={['GE', 'TR']} className="w-full" />
</GlassField>
```

The value is the country's ISO code of two letters, `FR`, and that is what the form sends. The names are the browser's own, in the language of the page (`<html lang>`) and in that language's order; the flags are its emoji, so on Windows most browsers show the two letters instead.

A country is found by its name, by its English name on a page in another language, by its code, and by what else it is called: UK, Holland, Ivory Coast. Marks, points and an `&` need not be typed: “cote d'ivoire” and “trinidad and tobago” are found. A code or such a name written whole comes first, then the names that begin with what is typed, then the others; and written whole it is taken as the field is left, as a name is.

## Examples

### A few countries, in a form

```tsx
'use client'

import { useState } from 'react'

import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'

const days: Record<string, number> = { AT: 2, BE: 3, CH: 4, DE: 2, FR: 3, IT: 4, LU: 3, NL: 3 }

// Press Order with nothing chosen: the field says what is missing. Only the eight countries that the shop
// sends to can be found, and your code gets the one that is chosen as its two letters.
export default function Demo() {
  const [country, setCountry] = useState<string | null>(null)
  return (
    <GlassForm className="min-h-[24rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="country">
        <GlassFieldLabel>Send it to</GlassFieldLabel>
        <GlassCountryPicker required autoComplete="country" countries={Object.keys(days)} value={country} onValueChange={setCountry} className="w-full" />
        <GlassFieldHint>{country ? `Arrives in ${days[country]} days` : 'Eight countries in Europe'}</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a country.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Your order is on its way." className="ps-4" />
        <GlassFormSubmit pendingLabel="Ordering" successLabel="Ordered" className="ms-auto">
          Order
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

This example also uses Form:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json
```

`countries` are the only ones there, in any order. A country that is held and no longer among them keeps its name and can't be chosen again. With `autoComplete="country"` or `"country-name"` the browser may fill it in: both the code and the name are understood.

### Several countries

```tsx
'use client'

import { useState } from 'react'

import { useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

// The same countries in a Multi Select: each one that is chosen stands in the field as a chip with its flag.
export default function Demo() {
  const [been, setBeen] = useState(['GE', 'JP'])
  const countries = useCountryOptions({ chosen: been, suggested: ['GE', 'TR', 'AM', 'AZ'], suggestedLabel: 'Nearby' })
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassField name="visited" className="w-80">
        <GlassFieldLabel>Countries you have been to</GlassFieldLabel>
        <GlassMultiSelect {...countries} value={been} onValueChange={setBeen} empty="No country found" className="w-full" />
      </GlassField>
    </div>
  )
}
```

This example also uses Multi Select:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/multi-select.json
```

`useCountryOptions` takes `countries`, `suggested`, `suggestedLabel`, `allLabel` and `locale`, and `chosen`, the codes that are chosen now, so that the server writes their names. It returns the `options` and the `filter` that Multi Select and Combobox take.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | The ISO code of the country (controlled), in capitals or not. `null`: none. |
| `defaultValue` | `string \| null` | — | The country at first, when the field keeps it itself. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the code of the country that is chosen, `null` when it is cleared. |
| `countries` | `string[]` | — | Only these, by their codes; one that is no country's is passed over. Default all, which `COUNTRIES` lists: those of ISO 3166-1, and Kosovo. |
| `suggested` | `string[]` | — | The ones that stand first, in your order. |
| `suggestedLabel` | `string` | `'Suggested'` | The heading over them. |
| `allLabel` | `string` | `'All countries'` | The heading over the rest, where some are suggested. |
| `locale` | `string` | — | The language of the names. Default the page's (`<html lang>`). |
| `placeholder` | `string` | `'Country'` | Shown while none is chosen. |
| `empty` | `ReactNode` | `'No country found'` | Shown when nothing matches. |
| `start` | `ReactNode` | — | The icon while none is chosen. Default a globe; the flag takes its place. |
| `clearable` | `boolean` | `true` | A clear button that pinches off the field's end while there is text. |
| `clearLabel` | `string` | `'Clear'` | The clear button's accessible name. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes, in your language; UI SDK's own option. Default its English words (`3 results`). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `disabled / readOnly / required` | `boolean` | `false` | Dimmed and not interactive; keeps its value and does not open; the form is not sent without a country. |
| `name / form` | `string` | — | Submits the code under this name; a GlassField's `name` does it too. `form` is the id of a form elsewhere on the page. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input; the list is always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `autoComplete`, `autoFocus`, `onBlur`… |

## Accessibility

- The WAI-ARIA combobox pattern: an input with `role="combobox"` that opens a `listbox` named as the field is. Name it with a GlassField's label or an `aria-label`.
- ↓ and ↑ open the list and move through it while the caret stays in the field; Enter takes the highlighted country, Escape shuts the list and puts the last choice back, Tab moves on.
- The flags are hidden from screen readers: the name beside each says the same.
- With reduced motion the list is there and gone at once and the droplet does not travel; without WebGL2 it is a plain frosted field and list.

Source: https://liquidglasskit.vercel.app/docs/country-picker
