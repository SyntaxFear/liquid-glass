<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassAddressInput

> A postal address, in the fields and the order its country has. The street finds whole addresses as it is typed, and one that is chosen fills in the rest.

```tsx
'use client'

import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'

// [country, street, postal code, city, region]
const KNOWN = [
  ['US', '548 Market Street', '94104', 'San Francisco', 'CA'],
  ['US', '1200 Market Street', '94102', 'San Francisco', 'CA'],
  ['US', '233 Marcy Avenue', '11211', 'Brooklyn', 'NY'],
  ['US', '18 Marlborough Street', '02116', 'Boston', 'MA'],
  ['US', '77 Harbour Lane', '98101', 'Seattle', 'WA'],
  ['FR', '14 rue du Marché', '69001', 'Lyon', ''],
  ['FR', '3 quai de la Marine', '13002', 'Marseille', ''],
  ['DE', 'Marktstraße 21', '80331', 'München', ''],
  ['DE', 'Hafenstraße 9', '20359', 'Hamburg', ''],
  ['GB', '12 Market Place', 'BS1 5TR', 'Bristol', ''],
  ['GB', '40 Marine Parade', 'BN2 1TL', 'Brighton', ''],
  ['JP', 'Marunouchi 1-9', '100-0005', 'Chiyoda', 'Tokyo'],
]

/** Your service: here it takes a third of a second, and knows a few streets. */
const find = async (query: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => {
  await new Promise((done) => setTimeout(done, 350))
  signal.throwIfAborted()
  const words = query.toLowerCase().split(/\s+/)
  return KNOWN.filter(([code, ...rest]) => (!country || code === country) && words.every((word) => rest.join(' ').toLowerCase().includes(word))).map(([code, line1, postalCode, city, region]) => {
    const address: Partial<GlassAddress> = { country: code, line1, city, region, postalCode }
    return { value: `${line1}, ${city}`, label: line1, description: [city, region, postalCode].filter(Boolean).join(', '), address }
  })
}

const COLS = 13
const ROWS = 15

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write `mar` as the street and choose one: the city, the state and the ZIP code are filled in, and each can still
// be changed. Then choose France or Japan as the country: the fields are the ones an address has there, in that
// order, under the names they have there. Behind them, only the Press demo's fine grid on the page's own colour:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[36rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassAddressInput aria-label="Shipping address" autoComplete="off" loadOptions={find} defaultValue={{ country: 'US' }} suggested={['US', 'GB', 'FR', 'DE', 'JP']} className="max-w-120" />
    </div>
  )
}
```

**Use it for**

- A place where something is sent: a delivery, a bill, a gift.
- Customers in more than one country.
- You have an address service, or a list of your own, and want its answers under the street.

**Not for**

- Only the country: use Country Picker.
- Only a city or a place by its name: use Combobox.
- A point on a map.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/address-input.json
```

> The behaviour of the lists (the arrow keys, the form, positioning, ARIA) comes from UI SDK's Autocomplete and Combobox, so Address Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'

const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })

<GlassAddressInput
  legend="Shipping address"
  value={address}
  onValueChange={setAddress}
  loadOptions={async (query, signal, country) => {
    const found = await fetch(`/api/addresses?q=${encodeURIComponent(query)}&country=${country ?? ''}`, { signal })
    return found.json() // [{ value, label, description, address: { line1, city, region, postalCode } }]
  }}
/>
```

The value is one object: `country` (an ISO code, or `null`), `line1`, `line2`, `city`, `region` and `postalCode`. `onValueChange` always gets the whole of it; what you give may leave parts out.

It asks no service itself. `loadOptions` is called once typing rests, from three letters on (`minLength`), with the country that is chosen. An option's `address` is what choosing it fills in. Where your service gives that only in a second step, `address` is a function: it is called when the option is chosen, and the field shows that it waits. An apartment written meanwhile stays, and the rest still comes. If another part is written, that stays and the answer is dropped.

Any text is right as a street: one that is not found is kept as it was typed. When another country is chosen the state is emptied, since it was one of the old country's, and so are the parts the new one does not have.

## Examples

### In a form

```tsx
'use client'

import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'

const COLS = 13
const ROWS = 17

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Save with the fields empty: the caret goes to the first that a letter needs. The one that may be left empty
// says so. With `Atlantis` as the city the answer comes back under that field. Behind the form, only the Press
// demo's fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards
// the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[40rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassForm
        className="max-w-120"
        onSubmit={async (sent: Record<string, string>) => {
          await new Promise((done) => setTimeout(done, 900))
          if (sent['billing.city' satisfies `billing.${keyof GlassAddress}`].trim().toLowerCase() === 'atlantis') return { 'billing.city': 'No letter gets there any more.' }
        }}
      >
        <GlassAddressInput legend="Billing address" name="billing" autoComplete="billing" required defaultValue={{ country: 'GB' }} />
        <div className="flex items-center gap-4">
          <GlassFormMessage sent="Saved." className="ps-4" />
          <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">
            Save
          </GlassFormSubmit>
        </div>
      </GlassForm>
    </div>
  )
}
```

This example also uses Form:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json
```

With `name="billing"` the parts are sent as `billing.country`, `billing.line1` and so on, and a message that your server returns for `billing.city` stands under the city. `required` asks for the parts a letter there needs; the others say Optional. `autoComplete="billing"` lets the browser fill in the address it keeps for bills.

### One country, regions from a list

```tsx
'use client'

import { useState } from 'react'

import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'

const names = 'AB Alberta,BC British Columbia,MB Manitoba,NB New Brunswick,NL Newfoundland and Labrador,NS Nova Scotia,NT Northwest Territories,NU Nunavut,ON Ontario,PE Prince Edward Island,QC Quebec,SK Saskatchewan,YT Yukon'
const PROVINCES = names.split(',').map((one) => ({ value: one.slice(0, 2), label: one.slice(3) }))

/** As it stands on an envelope. */
const lines = ({ line1, line2, city, region, postalCode }: GlassAddress) => [[line2, line1].filter(Boolean).join(', '), [city, region, postalCode].filter(Boolean).join(' ')].filter(Boolean)

const COLS = 13
const ROWS = 15

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// One country is served, so none is asked for, and its provinces are chosen from a list: write `q` or `QC`. What
// is under the fields is the value. Behind them, only the Press demo's fine grid on the page's own colour: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [address, setAddress] = useState<GlassAddress>({ country: 'CA', line1: '85 Harbour Street', line2: 'Unit 4', city: 'Halifax', region: 'NS', postalCode: 'B3J 1S9' })
  return (
    <div className="relative isolate flex min-h-[32rem] w-full max-w-xl flex-col items-center gap-6 pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassAddressInput aria-label="Where to deliver" autoComplete="off" countries={['CA']} regions={{ CA: PROVINCES }} value={address} onValueChange={setAddress} className="max-w-120" />
      <address className="w-full max-w-120 px-4 text-[15px] leading-6 text-neutral-900 not-italic dark:text-white">
        {lines(address).map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </address>
    </div>
  )
}
```

With one country in `countries` none is asked for; it is still in the value and in the form. `regions` are the options of a country's state or province, as Combobox takes them. A suggestion or the browser may give the code or the name: both choose it.

## Languages

```tsx
<GlassAddressInput
  labels={{
    country: 'Land', street: 'Straße und Hausnummer', apartment: 'Zusatz', city: 'Ort', town: 'Ort',
    postalCode: 'Postleitzahl', postcode: 'Postleitzahl', zip: 'ZIP Code', state: 'Bundesstaat',
  }}
  optionalLabel="freiwillig"
/>
```

The names of the countries come in the page's language by themselves. The labels are `labels`: `country`, `street` and `apartment`; `city`, `town` and `district` for the city; `region`, `state`, `province`, `county`, `prefecture`, `emirate`, `department` and `governorate` for the region; `postalCode`, `zip`, `postcode`, `pin` and `eircode` for the code. Those you leave out stay English.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Partial<GlassAddress> \| null` | — | The address (controlled). Parts may be left out; `null` is an empty one. |
| `defaultValue` | `Partial<GlassAddress> \| null` | — | The address at first, when the fields keep it themselves: `{ country: 'US' }`. |
| `onValueChange` | `(address: GlassAddress, { option? }) => void` | — | Called with the whole address on every change, and with the suggestion it came from. |
| `loadOptions` | `(query, signal, country) => Promise<GlassAddressOption[]>` | — | Finds addresses as the street is typed; `signal` is aborted when the answer is not needed any more. An option is one of Combobox's (`value`, `label`, `description`…) with an `address`, or a function that fetches it. Left out, the street is a plain field. |
| `minLength` | `number` | `3` | From how many letters on it is asked. |
| `regions` | `Record<string, GlassFieldOption[]>` | — | The regions of a country, by its code, where they are to be chosen and not typed. |
| `countries / suggested` | `string[]` | — | Only these countries, and the ones that stand first, by their ISO codes, as on Country Picker. |
| `suggestedLabel / allLabel` | `string` | `'Suggested', 'All countries'` | The headings in the list of countries. |
| `locale` | `string` | — | The language of the countries' names. Default the page's (`<html lang>`). |
| `legend` | `ReactNode` | — | The name of the group, over it. Without one, give an `aria-label`. |
| `required` | `boolean` | `false` | The form is not sent without the parts a letter to that country needs. |
| `readOnly / disabled` | `boolean` | `false` | Nothing can be changed; dimmed and not interactive as well. |
| `name` | `string` | — | What the form's names begin with: `shipping` gives `shipping.city`. |
| `autoComplete` | `string` | — | Which of the browser's addresses may fill it in: `shipping`, `billing`. `off`: none. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall fields. |
| `labels` | `Partial<GlassAddressLabels>` | — | The words over the fields. |
| `optionalLabel` | `string` | `'Optional'` | Beside a part that may be left empty while others may not. |
| `placeholder` | `string` | — | What the empty street says. Default `Start typing the address` with `loadOptions`, else nothing. |
| `empty` | `ReactNode` | `'No address found'` | What the list says when nothing is found. |
| `loadingLabel / errorLabel / retryLabel` | `string` | `'Loading', 'Could not load', 'Retry'` | The words while addresses are fetched, and when that failed. |
| `fillErrorLabel` | `string` | `'Could not fill in the rest'` | Under the street, when the chosen address could not be fetched. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as one of its lists changes, in your language; UI SDK's own option. Default its English words (`3 results`). |
| `className` | `string` | — | On the group: its width, by default that of what it stands in. From 480 px on short parts stand beside each other. |
| `…` | `fieldset props` | — | Every other native prop goes to the `<fieldset>`: `aria-label`, `id`… |

## Accessibility

- A `<fieldset>` named by its `legend` or `aria-label`; every part has a label of its own.
- The street is an input with `role="combobox"` that opens a `listbox`. ↓ and ↑ move through it while the caret stays in the text, Enter takes the highlighted address, Escape shuts the list and leaves the text. With nothing highlighted Enter sends the form, as in any field.
- That the rest is on its way, or could not be fetched, is announced.
- The parts stand in the page in the order they are seen, so Tab goes through them as they are read.
- With reduced motion the lists are there and gone at once; without WebGL2 all of it is plain frosted fields.

Source: https://liquidglasskit.vercel.app/docs/address-input
