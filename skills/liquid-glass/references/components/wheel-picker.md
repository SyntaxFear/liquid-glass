<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassWheelPicker

> A list of anything on a wheel that turns through a band: sizes, minutes, countries. Flick it and it glides on and lands on an entry; drag it past its end and it stretches and comes back. One wheel, or several under one band.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const hours = Array.from({ length: 24 }, (_, i) => i)
const minutes = Array.from({ length: 12 }, (_, i) => i * 5)
const presets = [
  { name: 'Eggs', hour: 0, minute: 10 },
  { name: 'Bread', hour: 0, minute: 45 },
  { name: 'Roast', hour: 2, minute: 30 },
]

// Two wheels under one band. Flick one: it glides on and lands on an entry. The minutes go round, the
// hours end. The buttons set both, and the wheels turn there one after the other; they are clear glass
// on the page, and the band is a flat fill, not glass.
export default function Demo() {
  const [hour, setHour] = useState(0)
  const [minute, setMinute] = useState(45)
  return (
    <div className="flex h-[24rem] w-full max-w-xl flex-col items-center justify-center gap-5">
      <GlassWheelPicker aria-label="Cook for">
        <GlassWheel aria-label="Hours" unit="h" options={hours} value={hour} onValueChange={setHour} />
        <GlassWheel aria-label="Minutes" unit="min" loop options={minutes} value={minute} onValueChange={setMinute} />
      </GlassWheelPicker>
      <div className="flex flex-wrap justify-center gap-2">
        {presets.map(({ name, ...to }) => (
          <GlassButton
            key={name}
            size="sm"
            surface="liquid"
            onClick={() => {
              setHour(to.hour)
              setMinute(to.minute)
            }}
          >
            {name}
          </GlassButton>
        ))}
      </div>
    </div>
  )
}
```

**Use it for**

- One of a list whose order people know: sizes, minutes, amounts, years.
- Two or three parts of one thing side by side: hours and minutes, feet and inches.
- A touch screen, where turning a wheel is quicker than opening a list.

**Not for**

- A date or a time of day: use Date Reel, which knows the calendar and the clock.
- Entries in no order that people know, or that have to be compared: use Listbox or Select, where they are seen together.
- Hundreds of names: use Combobox, where one types.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/wheel-picker.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> The letters that go to an entry and the Field it stands in are UI SDK's, so Wheel Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

<GlassWheelPicker aria-label="Size" options={['Small', 'Medium', 'Large']} defaultValue="Medium" onValueChange={setSize} />

// Several wheels under one band:
<GlassWheelPicker aria-label="Cook for">
  <GlassWheel aria-label="Hours" unit="hours" options={hours} value={hour} onValueChange={setHour} />
  <GlassWheel aria-label="Minutes" unit="min" loop options={minutes} value={minute} onValueChange={setMinute} />
</GlassWheelPicker>
```

An option is a word, a number, or `{ value, label, disabled }`. Like a native select, a wheel always holds something: with no value it begins at its first entry. `null` is nothing chosen yet: the entry in the band is quiet, a form gets nothing, and a turn, a tap on it or Enter takes it.

`onValueChange` runs once a new entry stands in the band, not while the wheel turns by, and at once for a key. A value you set turns the wheel to it, and one your code refuses turns it back.

## Examples

### Words that go round

```tsx
'use client'

import { useState } from 'react'

import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const flavours = [
  { value: 'vanilla', label: 'Vanilla' },
  { value: 'chocolate', label: 'Chocolate' },
  { value: 'strawberry', label: 'Strawberry', disabled: true },
  { value: 'pistachio', label: 'Pistachio' },
  { value: 'lemon', label: 'Lemon' },
  { value: 'hazelnut', label: 'Hazelnut', disabled: true },
  { value: 'mango', label: 'Mango' },
  { value: 'coconut', label: 'Coconut' },
]

// One wheel of words that goes round. Strawberry and Hazelnut have run out: they are fainter, and the
// wheel comes to rest beside them. With the wheel focused, "m" goes to Mango.
export default function Demo() {
  const [flavour, setFlavour] = useState('pistachio')
  return (
    <div className="flex flex-col items-center gap-4">
      <GlassWheelPicker aria-label="Flavour" loop options={flavours} value={flavour} onValueChange={setFlavour} className="w-56" />
      <p aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
        One scoop of {flavours.find((one) => one.value === flavour)?.label.toLowerCase()}
      </p>
    </div>
  )
}
```

With `loop`, the first entry comes after the last. An entry that can't be chosen is fainter, and the wheel comes to rest beside it.

### In a form

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const sizes = ['Extra small', 'Small', 'Medium', 'Large', 'Extra large']

// It begins with nothing chosen (`defaultValue={null}`): the entry in the band is quiet, and the form
// asks for one. Turn the wheel, or tap what stands in the band. The panel is glass; the wheel lies on
// it and brings none of its own.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="w-full max-w-72"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(String(new FormData(event.currentTarget).get('size')))
      }}
      onReset={() => setSent('')}
    >
      <GlassPanel className="flex flex-col gap-4 p-5">
        <GlassField name="size">
          <GlassFieldLabel>Shirt size</GlassFieldLabel>
          <GlassWheelPicker options={sizes} defaultValue={null} required className="w-full" />
          <GlassFieldError match="valueMissing">Choose a size.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" className="w-full">
          {sent ? `Saved: ${sent}` : 'Save'}
        </GlassButton>
      </GlassPanel>
    </form>
  )
}
```

This example also uses Card and Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/field.json
```

With `defaultValue={null}` and `required` the form asks for a choice before it is sent. In a Field, the label names the wheel and its name is what is sent.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `GlassWheel, …` | — | Several wheels under one band. For one wheel leave it out and give the picker all that a GlassWheel takes. |
| `intro` | `boolean` | `true` | The wheels turn in one after another the first time the picker is seen. |
| `disabled / readOnly` | `boolean` | `false` | For every wheel in it. |
| `aria-label / aria-labelledby` | `string` | — | What is chosen here, unless a Field names it. |
| `className` | `string` | — | On the picker: its width. By default it is as wide as its wheels; wider, they share the room. |
| `GlassWheel options` | `(string \| number \| { value, label?, disabled? })[]` | — | The entries, in order. |
| `GlassWheel value / defaultValue / onValueChange` | `string \| number \| null` | — | The value chosen, `null` for none. Left out, the wheel begins at its first entry. A `value` of yours that is no longer among the `options` (the 31st, in February) chooses nothing, and a form gets nothing: give another. |
| `GlassWheel loop` | `boolean` | `false` | The wheel goes round: after the last entry comes the first. |
| `GlassWheel unit` | `string` | — | A word that stands in the band after the entry, and is read out with it. Where there is too little room it goes and the entry stays; it is still read out. |
| `GlassWheel name / form / required` | `string / string / boolean` | — | Submits the value under `name`; with `required`, the form asks for a choice while there is none. |
| `GlassWheel disabled / readOnly` | `boolean` | `false` | Can't be turned; read-only, it can still be focused and read. |
| `GlassWheel aria-label` | `string` | — | What this wheel is, for a screen reader. |

## Accessibility

- Each wheel is a listbox with one tab stop. The arrow keys go from entry to entry, Page Up and Page Down by five, Home and End to the first and the last, and letters to the entry that begins with them.
- Left and Right go to the wheel beside it, turned round in right to left.
- Of a long list only the entries near the band are in the page; each says which of how many it is.
- With reduced motion the wheel goes to its entry at once and only fades in.

Source: https://liquidglasskit.vercel.app/docs/wheel-picker
