<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTagsInput

> A field that turns words into chips as they are written. A comma or Enter ends one, a pasted list becomes as many, and a press on a chip lets you write in it where it stands.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write a word and a comma: it becomes a chip, and when a line is full the glass grows by another.
// Write one that is there already and its chip nods. Press a chip to write in it where it stands.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-start justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="tags" className="w-80">
        <GlassFieldLabel>Tags for this picture</GlassFieldLabel>
        <GlassTagsInput defaultValue={['harbour', 'night', 'boats']} placeholder="Add a tag" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- Words in no list of yours: tags of a picture, ingredients, names.
- Several addresses at once, checked with `validate`.

**Not for**

- Values out of a list that is fixed: use Multi Select.
- Chips that are pressed on and off, with nothing to write: use Chip.
- A sentence: use Input or Textarea.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tags-input.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the values, the keys of the chips and of the list, the form, positioning, ARIA) comes from UI SDK's Combobox, so Tags Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const [tags, setTags] = useState(['harbour', 'night'])

<GlassField name="tags">
  <GlassFieldLabel>Tags</GlassFieldLabel>
  <GlassTagsInput value={tags} onValueChange={setTags} placeholder="Add a tag" className="w-full" />
</GlassField>
```

What is still in the field when it is left becomes a chip too, so nothing that was written is lost. Capitals do not make another word: `Night` is there already if `night` is. In the empty field Backspace takes back the last one in two presses, as in Multi Select: the first turns its chip blue, the second removes it. The glass grows by a line when one is full. In a form each word is sent under `name`.

## Examples

### Checked, five at most

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

// Paste a list of addresses, one to a line or with commas: each becomes a chip. One that is no address
// stays in the field, which says why. Five guests are the most.
export default function Demo() {
  return (
    <GlassForm className="min-h-[20rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="guests">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassTagsInput
          inputMode="email"
          required
          max={5}
          validate={(tag) => (/^\S+@\S+\.\S+$/.test(tag) ? undefined : 'That is not an address.')}
          defaultValue={['mina@example.com', 'tomas@example.com']}
          placeholder="Email addresses"
          className="w-full"
        />
        <GlassFieldHint>They get the plan of the trip.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Invite somebody.</GlassFieldError>
        <GlassFieldError match="customError">Enter a whole address, five at most.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="They are invited." className="ps-4" />
        <GlassFormSubmit pendingLabel="Inviting" successLabel="Invited" className="ms-auto">
          Invite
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

`validate` looks at a word before it is taken and returns what is wrong with it, or nothing. A word that is refused stays in the field, which shakes and holds the form back until it is put right or taken out; `<GlassFieldError match="customError">` is the message. An empty `<GlassFieldError />` shows the words `validate` returned, and without either the browser does. At `max` the field takes no more letters and says so in the words of `maxLabel`.

### Suggestions

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const known = ['Bread', 'Cheese', 'Coriander', 'Garlic', 'Mushrooms', 'Pomegranate', 'Tarragon', 'Walnuts']

// Write a few letters: ↓ goes into the list, Enter takes what is written, in it or not. What is taken
// already is no longer offered.
export default function Demo() {
  return (
    <div className="flex h-[26rem] w-80 max-w-full items-start">
      <GlassField name="pantry">
        <GlassFieldLabel>What is in the kitchen</GlassFieldLabel>
        <GlassTagsInput suggestions={known} defaultValue={['Aubergines', 'Walnuts']} placeholder="Add an ingredient" className="w-full" />
      </GlassField>
    </div>
  )
}
```

With `suggestions` a list opens out of the field while something in it matches. Enter takes what is written; ↓ goes into the list first. A word that is written as one of them takes its spelling, and what is taken is no longer offered.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | The words (controlled), in their order. |
| `defaultValue` | `string[]` | — | The words at first, when the field keeps them itself. |
| `onValueChange` | `(value: string[]) => void` | — | Called with the new words. |
| `suggestions` | `string[]` | — | Words to choose from in a list; any other word is taken too. |
| `validate` | `(tag: string) => string \| null \| undefined` | — | Returns what is wrong with a word, or nothing when it is right. |
| `max` | `number` | — | How many there can be at most. |
| `maxLabel` | `(max: number) => string` | `'No more than …'` | What the field says once they are there. |
| `duplicateLabel` | `(tag: string) => string` | `'… is already there'` | What a screen reader says of a word that is there already. |
| `editLabel` | `string` | `'Edit'` | What a screen reader says for a chip, before its word. |
| `removeLabel` | `string` | `'Remove'` | And for its remove button. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes and a chip goes, in your language; UI SDK's own option. Default its English words. |
| `placeholder` | `string` | — | Shown while there is no word. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | One line is 32, 40 or 48 px tall, as Input; the chips follow. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It keeps its words: none is written, changed or removed. |
| `required` | `boolean` | `false` | The form is not sent without a word. |
| `name` | `string` | — | Submits each word under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `shake` | `boolean` | `true` | Shake from side to side when a word is refused, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `inputMode`, `onBlur`… |

## Accessibility

- A text field named by a GlassField's label or an `aria-label`; with `suggestions` it is a combobox. It is one tab stop however many chips it holds.
- ← from the start of the field goes to the chips; in right-to-left text it is →. Enter there writes in one, Delete removes it, Escape goes back to the field.
- In a chip, Enter or a comma keeps what is written, Escape puts back what was there, and one that is emptied goes.
- The chip that Backspace marks, a word that is there already and one that goes are said. With reduced motion chips come and go where they stand, and one that would nod only turns blue; without WebGL2 it is a plain frosted field.

Source: https://liquidglasskit.vercel.app/docs/tags-input
