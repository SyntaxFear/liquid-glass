<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPhoneInput

> A telephone number from anywhere, in one field of glass. The country is a button at its start, the number is grouped as it is written there, and what you get is one text: `+995555123456`.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the flag and look for a country by its name or its code: the list swells out of the whole
// field. Write a number and it is grouped as it is written there; paste one that begins with + and
// the flag goes along.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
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
      <GlassField name="phone" className="w-80">
        <GlassFieldLabel>Phone</GlassFieldLabel>
        <GlassPhoneInput size="lg" defaultCountry="TR" defaultValue="+905321234567" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- A number you will call or send a message to, where it may be of any country.
- Numbers of a few countries only, with `countries`.

**Not for**

- Making sure that a number is real: send it a code, and take that with OTP Input.
- Choosing a country and nothing else: use Country Picker.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/phone-input.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour of the list (the keys, the search, the focus, positioning, ARIA) comes from UI SDK's Select, so Phone Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

> It checks how long a number is, not whether there is such a number. It knows the dial code and the length of the numbers of 245 countries and territories, from a small table in `glass-phone-data.ts`; there is no libphonenumber in it. A number of the right length may belong to nobody.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

<GlassField name="phone">
  <GlassFieldLabel>Phone</GlassFieldLabel>
  <GlassPhoneInput defaultCountry="GE" required className="w-full" />
  <GlassFieldError match="valueMissing">Enter your phone number.</GlassFieldError>
  <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
</GlassField>
```

Spaces, brackets and dashes may be written or not. The 0 that is dialled at home may stay while you write; it goes when the field is left. A number that begins with + or 00 says its country itself: once its code is whole, the code goes into the button. Where countries share a code (+1, +7, +44, +39…) the first digits tell them apart, unless the country was chosen by hand. `onValueChange` gives the number as far as it is written, with its `country` and whether it is `complete`.

## Examples

### A few countries, in a form

```tsx
'use client'

import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

// Leave out a digit and press Save: the form waits, and the field says why. The line under it is what
// your code gets, whatever way the number was written. Only the four countries of the tour can be chosen.
export default function Demo() {
  const [phone, setPhone] = useState('+99555512345')
  return (
    <GlassForm className="min-h-[20rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="guide">
        <GlassFieldLabel>Phone of the guide</GlassFieldLabel>
        <GlassPhoneInput required value={phone} onValueChange={setPhone} defaultCountry="GE" countries={['AM', 'AZ', 'GE', 'TR']} className="w-full" />
        <GlassFieldHint className="tabular-nums">{phone || 'No number yet'}</GlassFieldHint>
        <GlassFieldError match="valueMissing">Enter a phone number.</GlassFieldError>
        <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="The guide will be called." className="ps-4" />
        <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">
          Save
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

A number that is too short or too long holds the form back, and `<GlassFieldError match="customError">` says so. With `countries` the others are not in the list, and a number with another dial code can be written but counts as not complete, so the form is not sent with it. The flags are the system's emoji: Windows has none and shows the two letters of the country.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The number as E.164 has it (`+995555123456`), when it is yours to keep; an empty text for none. |
| `defaultValue` | `string` | `''` | The number at first, when the field keeps it itself. |
| `onValueChange` | `(value: string, details: { country: string; complete: boolean }) => void` | — | Called with the number as far as it is written, its country and whether it is as long as that country's numbers are. |
| `defaultCountry` | `string` | `'US'` | The country it begins with, by its ISO code. Give the visitor's, if you know it; it may come late. Without one it is the first of `countries` where the US is not among them. |
| `onCountryChange` | `(country: string) => void` | — | Called with the ISO code when the country changes: chosen, or read off the number. |
| `countries` | `string[]` | — | Only these countries, by their ISO codes. Default all. |
| `locale` | `string` | — | The language of the countries' names, which are the browser's own. Default: the page's. |
| `countryLabel` | `string` | `'Country'` | What a screen reader says before the country on its button. Write it in the page's language. |
| `searchLabel` | `string` | `'Search countries'` | The placeholder and the name of the search over the list. |
| `incompleteLabel` | `string` | `'Enter a complete phone number.'` | What the browser says of a number that is too short or too long, where no GlassFieldError does. |
| `empty` | `ReactNode` | `'No results'` | Shown when no country matches. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list is searched, in your language; UI SDK's own option. |
| `placeholder` | `string` | — | Default: the shape of a number of the country, in noughts. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. |
| `name / form` | `string` | — | The number is sent with the form under this name, with its plus and code; a GlassField's `name` does it too. |
| `shake` | `boolean` | `true` | Shake from side to side when the number fails its check, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `autoFocus`, `onBlur`… |

## Accessibility

- A native `tel` field with the telephone keyboard and `autocomplete="tel"`, named by a GlassField's label or an `aria-label`. The button before it says the country and its code.
- Enter, Space, ↓ or ↑ on the button opens the list at the country there is, with the caret in the search. A country is found by its name in the page's language or in English, by its code or by its two letters. Once it is chosen the caret is in the number; Escape goes back to the button.
- The caret stays beside the digit it was at while the spaces move, and Backspace at a space takes the digit before it.
- A number reads from the left in every language, also where the page reads from the right. With reduced motion the list only fades; without WebGL2 field and list are plain frosted ones.

Source: https://liquidglasskit.vercel.app/docs/phone-input
