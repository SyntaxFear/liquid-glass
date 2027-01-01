<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassVirtualKeyboard

> A keyboard on the screen for a till, a wall or a television. It writes where the caret is, in any field, and to the field it is a real one: it can refuse a key, count its characters and undo.

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

// Press the keys: they write where the caret is. Shift once is one capital, twice all of them, and held as
// long as it is held. With `listen` they also go down while a real keyboard writes in the field.
export default function Demo() {
  return (
    <div className="grid w-full max-w-160 gap-4">
      <GlassField>
        <GlassFieldLabel>Message for the kitchen</GlassFieldLabel>
        <GlassTextarea inputMode="none" rows={2} defaultValue="No onions, " className="w-full" />
      </GlassField>
      <GlassVirtualKeyboard listen className="w-full" />
    </div>
  )
}
```

**Use it for**

- A screen without a keyboard: a till, a check-in, a sign in a museum, a television.
- An alphabet that the machine's own keyboard does not have.

**Not for**

- A page for phones and tablets: their own keyboard knows the language, corrects and swipes.
- Digits alone: use Number Keypad.
- Showing somebody a shortcut: use Kbd.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/virtual-keyboard.json
```

The code on this page also uses Field and Textarea:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json https://liquidglasskit.vercel.app/r/textarea.json
```

## Usage

```tsx
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

<GlassInput aria-label="Name" inputMode="none" />
<GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" />
```

There is nothing to connect. It writes in the field that has the focus, or had it last: an input, a text of several lines, an editor. A list that has opened under the field, or a popover it stands in, stays open while the keys are pressed. A list opens downwards, over what is there: leave it room above the keyboard, or put the keyboard beside the fields. For a field in a dialog, put the keyboard into the dialog too: what lies under it cannot be pressed. `target` names one field instead. `inputMode="none"` on the field keeps the machine's own keyboard away on a touch screen.

## Examples

### An address

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

// Two keys of its own beside the space bar. The last one sends the form, as it does on a real keyboard: with
// half an address the field says so, with a whole one the receipt is on its way.
export default function Demo() {
  return (
    <GlassForm className="max-w-120" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="email">
        <GlassFieldLabel>Send the receipt to</GlassFieldLabel>
        <GlassInput type="email" inputMode="none" required defaultValue="mina" className="w-full" />
        <GlassFieldError match="valueMissing">Enter an address.</GlassFieldError>
        <GlassFieldError match="typeMismatch">That is not an address yet.</GlassFieldError>
      </GlassField>
      <GlassFormMessage sent="The receipt is on its way." className="ps-4" />
      <GlassVirtualKeyboard size="sm" extra={['@', '.com']} labels={{ enter: 'send' }} className="w-full" />
    </GlassForm>
  )
}
```

This example also uses Form:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json
```

`extra` puts keys of yours beside the space bar, each with the text it writes. In a form the last key sends, as Return does; say so on it with `labels`. With more than one field give the form a button that submits, as for a real Return: without one a browser sends only where there is a single field. Five keys have room; more are not shown.

### Other alphabets

```tsx
'use client'

import { useState } from 'react'

import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassVirtualKeyboard, type GlassVirtualKeyboardProps } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const LAYOUTS: Record<string, GlassVirtualKeyboardProps['layout']> = {
  Greek: { rows: ['άέήίόύώ', 'ςερτυθιοπ', 'ασδφγηξκλ', 'ζχψωβνμ'] },
  // Georgian has no capitals: Shift has the letters that share a key.
  Georgian: { rows: ['ქწერტყუიოპ', 'ასდფგჰჯკლ', 'ზხცვბნმ'], shifted: ['ქჭეღთყუიოპ', 'აშდფგჰჟკლ', 'ძხჩვბნმ'] },
  French: 'azerty',
}

// Another alphabet is three rows of letters, or four with their accents. The keys share the width, however many there are.
export default function Demo() {
  const [name, setName] = useState('Greek')
  return (
    <div className="grid w-full max-w-160 justify-items-center gap-4">
      <GlassToggleGroup aria-label="Alphabet" value={name} onValueChange={(next) => next && setName(next)}>
        {Object.keys(LAYOUTS).map((one) => (
          <GlassToggleGroupItem key={one} value={one}>
            {one}
          </GlassToggleGroupItem>
        ))}
      </GlassToggleGroup>
      <GlassInput aria-label="Name" inputMode="none" className="w-full" />
      <GlassVirtualKeyboard layout={LAYOUTS[name]} className="w-full" />
    </div>
  )
}
```

This example also uses Toggle Group:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle-group.json
```

`qwerty`, `azerty` (with a row of accents) and `qwertz` (with ä, ö, ü and ß) are known by name. Any other is `rows` of letters, one text for each row, three or more; Shift has their capitals in the page's language, or what `shifted` says.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `target` | `RefObject<HTMLElement>` | — | The field it writes in. Without it, the one that has the focus or had it last. |
| `layout` | `'qwerty' \| 'azerty' \| 'qwertz' \| { rows, shifted }` | `'qwerty'` | Its letters, by name or as rows of your own. |
| `extra` | `string[]` | — | Keys beside the space bar, each with the text it writes: `['@', '.com']`. Five have room, of four letters each at the most. |
| `listen` | `boolean` | `false` | A key goes down as its real one does, while somebody types in a field. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Keys of 40, 48 or 64 px. With a height of yours (`h-80`) they share it. |
| `locale` | `string` | — | Whose capitals the letters have. Without it, the page's language. |
| `disabled` | `boolean` | `false` | No key can be pressed. |
| `labels` | `{ keyboard, shift, capsLock, delete, space, enter, more }` | — | Its own words. `space` and `enter` are seen, the others are for a screen reader. |
| `className` | `string` | — | On the pane: its width (40rem by default, never more than its place or the window), its height, its place. |
| `…` | `div props` | — | Every other native prop goes to the pane. |

## Accessibility

- A press never takes the focus out of the field, so a screen reader reads the text as it is written.
- It is a group with one tab stop. The arrow keys go from key to key, Enter and Space press one, and the focus stays on it.
- Shift says whether it is pressed, and is Caps lock by name once it is locked.
- Down to a width of 292 px (320 with `qwertz`) every key is 24 px wide or more, and 48 px tall in `md`. A narrower place is too small for ten keys in a row.

Source: https://liquidglasskit.vercel.app/docs/virtual-keyboard
