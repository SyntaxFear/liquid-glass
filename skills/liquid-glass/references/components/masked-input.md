<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMaskedInput

> A field for a text that always has the same shape: a number plate, a serial number, a tax number. The dashes come by themselves, what is still to come stands there faintly, and a correction in the middle loses nothing.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Go on writing: the dashes come by themselves, letters are capitals, and a digit has no place where a
// letter belongs. Then take the B out: nothing else moves, and the next letter takes its place.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="plate" className="w-72">
        <GlassFieldLabel>Number plate</GlassFieldLabel>
        <GlassMaskedInput size="lg" mask="@@-###-@@" uppercase defaultValue="AB12" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- A text with a fixed shape: a plate, a serial number, a tax or customer number, a postcode.
- A text that people copy from paper, with or without its dashes.

**Not for**

- A telephone number: use Phone Input. A payment card: Credit Card Input. A date or a time: Date Picker, Time Picker.
- A code that was just sent to somebody: use OTP Input, a cell for each character.
- A shape that has exceptions. Take any text and check it afterwards; a field that refuses a right answer is worse than none.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/masked-input.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> UI SDK's Input is the field and brings the form and the Field around it; the kit reads the text into its shape and draws the glass.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'

<GlassField name="plate">
  <GlassFieldLabel>Number plate</GlassFieldLabel>
  <GlassMaskedInput mask="@@-###-@@" uppercase required className="w-full" />
  <GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError>
  <GlassFieldError match="customError">A plate looks like AB-123-CD.</GlassFieldError>
</GlassField>
```

In a mask `#` is a digit, `@` a letter and `*` either. Every other character stands there by itself and nobody has to write it. After a backslash one of the three is itself, too. Whoever types what the mask begins with means that: in `20##` the keys `2`, `0` are the mask's own, and two more are to come. For 2020 write all four. What you get is what was written, `AB123CD`; with `literals` it is `AB-123-CD`. To show a kept value somewhere else, `maskText('@@-###-@@', plate)` writes it out the same way. In a component that runs on a server, import it from `@/components/liquid-glass/glass-mask`.

## Examples

### Four shapes

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'

// Four shapes. The ZIP code is whole with five digits and becomes the long form with the sixth. The serial
// number can be pasted with its SN or without. The month has a hint of its own, as long as its mask, and the
// address takes only 0 to 9 and A to F.
export default function Demo() {
  return (
    <div className="grid w-full max-w-lg gap-5 sm:grid-cols-2">
      <GlassField name="zip">
        <GlassFieldLabel>ZIP code</GlassFieldLabel>
        <GlassMaskedInput mask={['#####', '#####-####']} autoComplete="postal-code" defaultValue="94103" className="w-full" />
      </GlassField>
      <GlassField name="serial">
        <GlassFieldLabel>Serial number</GlassFieldLabel>
        <GlassMaskedInput mask="SN-####-####" defaultValue="2026" className="w-full" />
      </GlassField>
      <GlassField name="month">
        <GlassFieldLabel>First month</GlassFieldLabel>
        <GlassMaskedInput mask="##/####" placeholder="MM/YYYY" className="w-full" />
      </GlassField>
      <GlassField name="device">
        <GlassFieldLabel>Address of the device</GlassFieldLabel>
        <GlassMaskedInput mask="hh:hh:hh:hh:hh:hh" tokens={{ h: /[0-9a-f]/i }} uppercase defaultValue="3C22FB" className="w-full" />
      </GlassField>
    </div>
  )
}
```

With several masks the first one that the text fits in is taken, so a short and a long form are one field. Masks that begin differently (`+1 …`, `+44 …`) want `literals`: without it the value does not say which of them was meant. `tokens` adds characters of your own to the mask. A `placeholder` as long as the mask stays behind the text as one writes; without one the open places are shown.

### In a form

```tsx
'use client'

import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'

// Press Save with the number as it is: the form waits, and the field says why. The line under it is what
// your code gets, however the number was written.
export default function Demo() {
  const [tax, setTax] = useState('1234567')
  return (
    <GlassForm className="min-h-[14rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="tax">
        <GlassFieldLabel>Tax number of the company</GlassFieldLabel>
        <GlassMaskedInput required mask="##-#######" value={tax} onValueChange={setTax} className="w-full" />
        <GlassFieldHint className="tabular-nums">{tax || 'Nothing yet'}</GlassFieldHint>
        <GlassFieldError match="valueMissing">Enter the tax number.</GlassFieldError>
        <GlassFieldError match="customError">A tax number has nine digits.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Saved." className="ps-4" />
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

A text that has been begun and is not whole holds the form back. An empty one is right unless the field is `required`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mask` | `string \| string[]` | — | The shape: `#` a digit, `@` a letter, `*` either, everything else as it is. Several, from short to long, where the text may have more than one. |
| `tokens` | `{ [character]: RegExp }` | — | Characters of your own in the mask, each with what may stand in its place: `{ h: /[0-9a-f]/i }`. A `_` cannot be written: it is a place left open. |
| `uppercase` | `boolean` | `false` | Letters are written as capitals. |
| `literals` | `boolean` | `false` | `value`, what you are told and what a form sends have the mask's own characters in them. |
| `value / defaultValue` | `string` | — | The text, when it is yours to keep, or what the field begins with. It is put into the mask, with or without the mask's own characters. |
| `onValueChange` | `(value, { text, complete }) => void` | — | Called with every change, with the text as it is seen and whether every place is filled. A place left open in the middle is a `_`. |
| `placeholder` | `string` | — | What stands in it while it is empty. Default an example of the mask, `AA-000`. |
| `incompleteLabel` | `string` | `'This is not complete.'` | What is said of a text that is not whole, where a GlassFieldError has no words of its own. |
| `start / end` | `ReactNode` | — | Inside the glass, before and after the text: an icon, a word. Not part of the value. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. |
| `name / form` | `string` | — | The value is sent under this name. A GlassField's `name` does it too. |
| `shake` | `boolean` | `true` | Shake from side to side when it fails its check, as Input does. |
| `surface / material` | `as Input Group` | — | Which glass the field is made of. |
| `className / inputClassName` | `string` | — | On the glass: its width (18rem by default) and its corners. On the native input. |
| `…` | `input props` | — | Every other native prop goes to the input: `autoComplete`, `aria-label`, `onBlur`… |

## Accessibility

- One native input. A mask of digits alone brings the keyboard of digits on a phone; set `autoComplete` where the browser may know the text (`postal-code`).
- The caret stays where you write. Backspace after a dash takes the character before it, Delete before one the character after it.
- What is left of the shape is only seen: say the shape in the label or a GlassFieldHint if somebody has to know it before they write.
- It reads from the left in every language, and stands at the field's start. On a page that runs right to left, and where `inputClassName` moves the text to the middle or the end, what is left of the shape is not shown.
- An input method is waited for. A phone's keyboard that puts letters together first, as many on Android do, gets the dashes and the capitals once the word is finished; one for digits gets them at once.

Source: https://liquidglasskit.vercel.app/docs/masked-input
