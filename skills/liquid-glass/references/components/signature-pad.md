<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSignaturePad

> A name written by hand, on a sheet of frosted glass with a line to sign on. The ink is thick where the hand is slow and thin where it is quick.

```tsx
'use client'

import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Sign on the line: slow, the ink is thick, and quick, it is thin. Undo runs the last stroke backwards, and
// Clear all of them. Or press “Type instead” and write your name.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own
// top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSignaturePad aria-label="Your signature" />
    </div>
  )
}
```

**Use it for**

- A signature that goes with something: a contract, a delivery, a consent.
- Showing one that was given before, at any size (`readOnly`).

**Not for**

- Agreeing, where no signature is needed: use Checkbox, or Slide to Confirm.
- A name for its own sake: use Input.
- A picture of a paper that is signed already: use File Upload.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/signature-pad.json
```

> The Field around it (its label, its errors, whether it is off) is UI SDK's, so Signature Pad needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. The ink is its own: no drawing library is used.

## Usage

```tsx
import { GlassSignaturePad, signatureToPng, type GlassSignature } from '@/components/liquid-glass/glass-signature-pad'

// In a form: a PNG in a data URL, under this name.
<GlassSignaturePad name="signature" required />

// Or yours to keep, and to make into a picture when you need one.
const [signature, setSignature] = useState<GlassSignature | null>(null)

<GlassSignaturePad value={signature} onValueChange={setSignature} className="h-52 w-full" />
<button onClick={() => send(signatureToPng(signature))}>Send</button>
```

Sign with a finger, a pen or a mouse. The width of the line follows the speed of the hand, and the pressure of a pen that knows it; between its points it is drawn as curves, so it has no corners. ⌘ or Ctrl with Z does what Undo does. “Type instead” is for whoever cannot draw or has only a keyboard: the name is written in a script the system has, and what was drawn is there again on the way back.

## Examples

### In a form

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'

// A receipt for a parcel. Send it unsigned: the field shakes and says what is missing. Sign, and send it again:
// what the form gets under `signature` is the picture you see then, black, cut to the ink and twice its size.
export default function Demo() {
  const [picture, setPicture] = useState<string | null>(null)
  return (
    <form
      className="flex min-h-[24rem] w-96 max-w-full flex-col gap-4 text-neutral-900 dark:text-white"
      onReset={() => setPicture(null)}
      onSubmit={(event) => {
        event.preventDefault()
        setPicture(String(new FormData(event.currentTarget).get('signature')))
      }}
    >
      <GlassField name="signature">
        <GlassFieldLabel>Received by</GlassFieldLabel>
        <GlassSignaturePad required className="w-full" />
        <GlassInputError match="valueMissing">Sign on the line first.</GlassInputError>
      </GlassField>
      <div className="mt-6 flex h-12 items-center justify-between gap-4">
        {picture ? <img src={picture} alt="The signature that was sent" className="h-12 min-w-0 object-contain dark:invert" /> : <span className="text-sm text-neutral-600 dark:text-neutral-400">Parcel 4134, one box</span>}
        <div className="flex gap-2">
          {picture && <GlassButton type="reset">Again</GlassButton>}
          <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
            Send
          </GlassButton>
        </div>
      </div>
    </form>
  )
}
```

This example also uses Button and Field:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json https://liquidglass.onemorethink.dev/r/field.json
```

In a Field it has a label and errors, as every field has, and the form gets it under the Field's name. The picture is cut to the ink, on nothing, and twice the size it had on the screen. The ink on a dark page is white; in the picture it is always black.

### Kept, and shown again

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSignaturePad, signatureToPng, signatureToSvg, type GlassSignature } from '@/components/liquid-glass/glass-signature-pad'

/** Hands the browser a file to save. */
const save = (name: string, address: string) => Object.assign(document.createElement('a'), { download: name, href: address }).click()

// What you get is data, not a picture: sign on the large pad and the small one shows the same signature, on its
// own line. Undo there follows too. PNG and SVG are made from it when you ask, black, and cut to the ink.
export default function Demo() {
  const [signature, setSignature] = useState<GlassSignature | null>({ text: 'Lucía Ortega' })
  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <GlassSignaturePad aria-label="Signature of the tenant" value={signature} onValueChange={setSignature} className="h-52 w-[28rem] max-w-full" />
      <div className="flex max-w-full flex-wrap items-center justify-center gap-4">
        <GlassSignaturePad readOnly aria-label="The same, on the contract" value={signature} className="h-32 w-56" />
        <div className="flex gap-2">
          <GlassButton disabled={!signature} onClick={() => save('signature.png', signatureToPng(signature, { scale: 3 }))}>
            PNG
          </GlassButton>
          <GlassButton disabled={!signature} onClick={() => save('signature.svg', `data:image/svg+xml,${encodeURIComponent(signatureToSvg(signature))}`)}>
            SVG
          </GlassButton>
        </div>
      </div>
    </div>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json
```

The value is plain data: the strokes and the size of the pad they were drawn on, or the typed name. A pad of another size shows it on its own line, smaller where it has to be, and so does this one when the window changes. `signatureToSvg` gives one path that stays sharp at any size; a typed name is a text in it, so for its very letters take `signatureToPng`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `GlassSignature \| null` | `null` | The signature: `{ width, height, strokes }`, or `{ text }` for a typed name. You are told after each stroke, letter, Undo and Clear. |
| `name` | `string` | — | The form gets it under this name, as a PNG in a data URL. By default the name of the Field around it. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `required` | `boolean` | `false` | The form is not sent without it. |
| `disabled` | `boolean` | `false` | Nothing can be done with it, and it is not sent. |
| `readOnly` | `boolean` | `false` | It is shown and not changed: no buttons, and no × on the line. |
| `typing` | `boolean` | `true` | Whether a name can be typed in place of drawing. Without it, whoever cannot draw needs another way to sign. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the sheet is. |
| `labels` | `Partial<GlassSignaturePadLabels>` | — | Its own words in your language: `pad`, `hint`, `signed`, `unsigned`, `undo`, `clear`, `type`, `draw`, `name`. |
| `className` | `string` | — | On the sheet: its width (24rem by default), its height (`h-*`, 12rem), its corners (`rounded-*`). |
| `signatureToPng` | `(signature, { scale, color, background }?) => string` | `2, #000000, —` | A PNG in a data URL, cut to the ink; an empty text without one. In the browser only. |
| `signatureToSvg` | `(signature, { color }?) => string` | `#000000` | The same as an SVG. In the browser only. |

## Accessibility

- Nobody has to draw: “Type instead” comes first with Tab and leads to a text field, and either way the form gets a picture.
- The pad is a group with the name of its Field or your `aria-label`, and says whether it is signed.
- Undo and Clear are there only while there is something to take away; when they go, the focus stays on the pad.
- A finger on the sheet draws and does not scroll the page: leave room beside it on a phone.
- With reduced motion, and without WebGL2, strokes are gone at once; without WebGL2 the sheet is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/signature-pad
