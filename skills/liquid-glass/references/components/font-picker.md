<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFontPicker

> A field that takes one font. Every name is written in its own font, in the list and in the field, and a font is fetched when somebody looks at it, not before.

```tsx
'use client'

import { useState } from 'react'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field: each font is written in itself, and so is the field once one is chosen. These are the
// fonts that most computers have; "mono" finds all of that kind.
export default function Demo() {
  const [font, setFont] = useState<string | null>('Georgia')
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
      <div className="flex w-72 flex-col gap-6">
        <p className="h-16 truncate text-center text-4xl leading-16" style={{ fontFamily: font ? `${font}, var(--font-sans)` : undefined }}>
          Hello, glass
        </p>
        <GlassField name="font">
          <GlassFieldLabel>Font</GlassFieldLabel>
          <GlassFontPicker size="lg" value={font} onValueChange={setFont} clearLabel="Clear font" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- The font of a text, a document, a theme.
- Hundreds of fonts, of which somebody looks at a few: `loadFont`.
- The fonts that a document has already, before all others: `suggested`.

**Not for**

- Two or three fonts: use Choice Card with a sample of each.
- Bold, italic, a size: use a Toolbar with Toggles and a Number Input.
- Any other long list: use Combobox.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/font-picker.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the arrow keys, the filter, the form, positioning, ARIA) comes from UI SDK's Combobox, so Font Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'

const [font, setFont] = useState<string | null>('Georgia')

<GlassFontPicker aria-label="Font" value={font} onValueChange={setFont} />

<p style={{ fontFamily: font ?? undefined }}>The text it is for</p>
```

The value is the font's family, and that is what the form sends. Without `fonts` the list has those that most computers come with (`SYSTEM_FONTS`); a phone has fewer. A name whose font is not there, or not yet, is written in `--font-sans`.

A font is found by its name and by its `category`: “mono” finds every monospaced one. A `category` is the heading the font stands under, and the categories come in the order in which `fonts` first has them.

## Examples

### Fetched as you look

```tsx
'use client'

import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'

const fonts = [
  ...['Inter', 'Karla', 'Manrope', 'Nunito', 'Outfit', 'Rubik', 'Sora', 'Work Sans'].map((family) => ({ family, category: 'Sans serif' })),
  ...['Bitter', 'EB Garamond', 'Lora', 'Merriweather', 'Playfair Display', 'Spectral'].map((family) => ({ family, category: 'Serif' })),
  ...['Caveat', 'Dancing Script', 'Pacifico', 'Shadows Into Light'].map((family) => ({ family, category: 'Handwriting' })),
  ...['Fira Code', 'JetBrains Mono', 'Space Mono'].map((family) => ({ family, category: 'Monospace' })),
]

/** Adds a font's stylesheet to the page. Your own server's works the same way. */
const loadFont = (family: string) =>
  new Promise((done, failed) => {
    const sheet = document.createElement('link')
    Object.assign(sheet, { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}&display=swap`, onload: done, onerror: failed })
    document.head.append(sheet)
  })

// Open the list and scroll: a font is fetched when its name comes near, and only then.
export default function Demo() {
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassField name="heading" className="w-72">
        <GlassFieldLabel>Headings</GlassFieldLabel>
        <GlassFontPicker fonts={fonts} loadFont={loadFont} suggested={['Inter', 'Lora']} suggestedLabel="In this document" className="w-full" />
        <GlassFieldHint>Twenty-one fonts, fetched from Google as you look</GlassFieldHint>
      </GlassField>
    </div>
  )
}
```

`loadFont(family)` is called once for each font, when its name comes in sight or near it, and for the one that is chosen. Add its stylesheet there, or load a `FontFace`. Return a promise, and a font that could not be fetched is asked for again when it is next seen. This example fetches from Google Fonts, which then hears of your visitors: fonts on your own server work the same way.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fonts` | `(string \| { family; label?; category?; css?; symbols? })[]` | `SYSTEM_FONTS` | The fonts, in your order. `css` is what goes into `font-family` where it is not the family, such as `var(--font-inter)`; `symbols`: its letters are pictures, so its name is written in the page's font. |
| `loadFont` | `(family: string) => void \| Promise<unknown>` | — | Called once for each font whose name comes in sight, and for the one that is chosen. |
| `value` | `string \| null` | — | The family of the font (controlled). `null`: none. |
| `defaultValue` | `string \| null` | — | The font at first, when the field keeps it itself. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the family of the font that is chosen, `null` when it is cleared. |
| `suggested` | `string[]` | — | The ones that stand first, by their families, in your order. |
| `suggestedLabel` | `string` | `'Suggested'` | The heading over them. |
| `allLabel` | `string` | `'All fonts'` | The heading over those without a `category`, where some are suggested. |
| `placeholder` | `string` | `'Font'` | Shown while none is chosen. |
| `empty` | `ReactNode` | `'No font found'` | Shown when nothing matches. |
| `start` | `ReactNode` | — | The icon before the text. Default `Aa`. |
| `clearable` | `boolean` | `true` | A clear button that pinches off the field's end while there is text. |
| `clearLabel` | `string` | `'Clear'` | The clear button's accessible name. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes, in your language; UI SDK's own option. Default its English words (`3 results`). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `disabled / readOnly / required` | `boolean` | `false` | Dimmed and not interactive; keeps its value and does not open; the form is not sent without a font. |
| `name / form` | `string` | — | Submits the family under this name; a GlassField's `name` does it too. `form` is the id of a form elsewhere on the page. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input; the list is always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `autoComplete`, `autoFocus`, `onBlur`… |

## Accessibility

- The WAI-ARIA combobox pattern: an input with `role="combobox"` that opens a `listbox` named as the field is. Name it with a GlassField's label or an `aria-label`.
- ↓ and ↑ open the list and move through it while the caret stays in the field; Enter takes the highlighted font, Escape shuts the list and puts the last choice back, Tab moves on.
- What is typed is in the page's own font, so it can be read whatever is chosen. For a font of symbols, `symbols` keeps its name readable as well.
- With reduced motion the list is there and gone at once and the droplet does not travel; without WebGL2 it is a plain frosted field and list.

Source: https://liquidglasskit.vercel.app/docs/font-picker
