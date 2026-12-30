<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassNumberKeypad

> The ten digits as keys for a thumb: a PIN, an amount, a telephone number. Two thumbs may overlap and no digit is lost, held delete runs back, and a real keyboard writes too.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const RIGHT = '2580'

// The PIN is 2580, the four in the middle. The pad and the cells share one text, so it can be pressed,
// typed or pasted. A wrong one turns red and shakes, and a moment later the cells are free again.
export default function Demo() {
  const [pin, setPin] = useState('')
  const [wrong, setWrong] = useState(false)
  const right = pin === RIGHT
  useEffect(() => {
    if (pin.length < 4 || right) return
    const timer = setTimeout(() => setPin(''), 900)
    return () => clearTimeout(timer)
  }, [pin, right])
  const write = (next: string) => {
    setPin(next)
    setWrong(next.length === 4 && next !== RIGHT)
  }
  return (
    <div className="grid w-full max-w-72 justify-items-center gap-5">
      <GlassOtpInput aria-label="PIN" length={4} mask autoComplete="off" value={pin} onValueChange={write} invalid={wrong} success={right} />
      <p role="status" className="text-sm text-neutral-600 dark:text-neutral-400">
        {right ? 'Unlocked' : wrong ? 'Not that one. Try 2580.' : 'The PIN is 2580'}
      </p>
      <GlassNumberKeypad value={pin} onValueChange={write} maxLength={4} />
    </div>
  )
}
```

**Use it for**

- A PIN, an amount or a number on a phone, a till or a terminal, where the keys are the page.
- A place where the phone's own keyboard should not come up and cover half of it.

**Not for**

- A number in a form among other fields: use Number Input, which brings the phone's own digits.
- A code out of a message: use OTP Input alone, which the phone fills in by itself.
- Sums: use Calculator.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-keypad.json
```

The code on this page also uses OTP Input:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/otp-input.json
```

## Usage

```tsx
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const [pin, setPin] = useState('')

<GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} onComplete={unlock} />
<GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} />
```

The pad writes a text and shows none of it. Share the text with an OTP Input, or write it large in an `<output>`, which a screen reader reads out as it changes.

## Examples

### An amount

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'

// An amount: no zero in front, one point, two places. Hold the last key and it runs back.
export default function Demo() {
  const [amount, setAmount] = useState('24.5')
  return (
    <div className="grid w-full max-w-72 gap-5">
      <output className={`text-center text-5xl font-semibold tracking-tight tabular-nums ${amount ? 'text-neutral-900 dark:text-white' : 'text-neutral-400 dark:text-neutral-600'}`}>${amount || '0'}</output>
      <GlassNumberKeypad type="decimal" maxLength={5} value={amount} onValueChange={setAmount} labels={{ pad: 'Amount' }} />
      <GlassButton material="tinted" size="lg" className="w-full bg-[#0088ff] text-white dark:bg-[#0091ff]" disabled={!Number(amount)} onClick={() => new Promise<void>((done) => setTimeout(done, 900))}>
        Send
      </GlassButton>
    </div>
  )
}
```

`type="decimal"` has a key for the decimal point, written as the page's language writes it, and takes `places` digits after it. `maxLength` is then how many go before it. You are told the text as it stands, so `12.` is possible while somebody writes; `Number(value)` reads it, and a form gets `12`.

### A telephone number

```tsx
'use client'

import { useState } from 'react'

import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'

// The large keys, with the letters of a telephone. The plus only goes in front.
export default function Demo() {
  const [number, setNumber] = useState('+1415')
  return (
    <div className="grid w-full max-w-80 gap-5">
      <output className="h-9 text-center text-3xl leading-9 font-medium tabular-nums text-neutral-900 dark:text-white">{number}</output>
      <GlassNumberKeypad size="lg" type="phone" letters maxLength={13} value={number} onValueChange={setNumber} labels={{ pad: 'Telephone number' }} />
    </div>
  )
}
```

`type="phone"` has a plus, which only goes in front, and `letters` writes the letters of a telephone under the digits. A pad for digits alone has an empty place at the bottom left: `corner` puts something of yours there, a way out or a sign-in without the PIN.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `string` | — | What is written, when it is yours to keep, or at first: 0 to 9, a point, a plus. |
| `onValueChange` | `(value: string) => void` | — | Runs with every key that wrote or deleted something. |
| `type` | `'digits' \| 'decimal' \| 'phone'` | `'digits'` | Digits alone, where a zero in front stays; an amount with a point; a number with a plus in front. |
| `maxLength` | `number` | — | So many digits may be written; in an amount, before the point. The digits are faint once they are. |
| `places` | `number` | `2` | In an amount: so many after the point. With 0 there is no key for it. |
| `onComplete` | `(value: string) => void` | — | Runs as the last of `maxLength` digits is pressed. Not for an amount. |
| `letters` | `boolean` | `false` | The letters of a telephone under the digits. |
| `corner` | `ReactNode` | — | Something of yours at the bottom left of a pad for digits, such as a bare GlassSoftButton. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Keys of 40, 48 or 64 px. With a height of yours (`h-96`) they share it: let each row have 40 px at least, 64 with `letters` at `lg`. |
| `locale` | `string` | — | The language of the digits and the point. Without it, the page's. |
| `name, form, required` | `string, string, boolean` | — | In a form it is a control of its own. A GlassField brings its name, label and errors. |
| `disabled` | `boolean` | `false` | Nothing can be pressed, and nothing is sent. Afterwards the focus is where it was. |
| `labels` | `{ pad, delete, decimal, plus }` | — | The pad's own words, for a screen reader. |
| `className` | `string` | — | On the pane: its width (`w-full`), its height, its corners. |
| `…` | `div props` | — | Every other native prop goes to the pane. |

## Accessibility

- A group of buttons with one tab stop. The arrow keys go from key to key, Enter and Space press one, Home and End go to the first and the last.
- With the focus on it a real keyboard writes: digits, the point or the comma, the plus, Backspace. Whoever is writing in a field beside it stays in that field as they press the keys.
- The pad does not say what is written, which would be wrong for a PIN. An `<output>` with the amount does.
- A key that can do nothing now says so and keeps the focus.

Source: https://liquidglasskit.vercel.app/docs/number-keypad
