<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDrawingCanvas

> A sheet of glass to draw on, with a pen, a marker and a rubber. Put a photograph or a plan under the ink, and one can mark a place on it.

```tsx
'use client'

import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { createPen, type GlassSignatureStroke } from '@/components/liquid-glass/glass-signature-ink'

/** A line along these points, as a hand would have drawn it. */
const drawn = (at: (t: number) => [number, number], width: number, even = false): GlassSignatureStroke => {
  const pen = createPen(...at(0), 0, null)
  for (let i = 1; i <= 60; i++) pen.move(...at(i / 60), i * 12, null)
  return pen.end().map(([x, y, w]) => [x, y, even ? width : (w * width) / 3.4])
}
const turn = Math.PI * 2

// A boat at sea, to go on with.
const boat: GlassDrawing = {
  width: 560,
  height: 288,
  strokes: [
    { color: '#ff8d28', points: drawn((t) => [404 + 26 * Math.cos(t * turn), 72 + 26 * Math.sin(t * turn)], 4) },
    { color: 'currentColor', points: drawn((t) => [196 + 160 * t, 176 + 34 * Math.sin(t * Math.PI)], 4) },
    { color: 'currentColor', points: drawn((t) => [356 - 160 * t, 176 - 2 * Math.sin(t * Math.PI)], 4) },
    { color: 'currentColor', points: drawn((t) => [272, 174 - 112 * t], 4) },
    { color: '#ff383c', points: drawn((t) => (t < 0.5 ? [274 + 128 * t, 66 + 176 * t] : [338 - 128 * (t - 0.5), 154 + 4 * (t - 0.5)]), 4) },
    { color: '#0088ff', marker: true, points: drawn((t) => [70 + 420 * t, 222 + 8 * Math.sin(t * turn * 3)], 16, true) },
  ],
}

// Go on with the boat: a pen, a marker one can see through, and a rubber that cuts what it touches. Undo takes
// one step back, also from Clear. With the keyboard: the arrow keys move the pen, Space puts it down.
export default function Demo() {
  return (
    <div className="w-full max-w-xl">
      <GlassDrawingCanvas aria-label="Sketch" defaultValue={boat} />
    </div>
  )
}
```

**Use it for**

- A sketch that goes with something: a note, an order, a report.
- A mark on a picture: where the scratch is, which door, where it drips.
- Showing a drawing that was made before, at any size (`readOnly`).

**Not for**

- A name written by hand: use Signature Pad, which has a line to sign on and a way to type.
- Cutting a picture: use Image Cropper.
- Boxes, arrows and text that can be moved afterwards: it has lines only.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/drawing-canvas.json
```

> The bar of tools, its menus and the Field around it are UI SDK's, so Drawing Canvas needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. The ink is Signature Pad's: no drawing library is used.

## Usage

```tsx
import { GlassDrawingCanvas, drawingToPng, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'

// In a form: a PNG in a data URL, under this name.
<GlassDrawingCanvas name="sketch" aria-label="Sketch" />

// Or yours to keep, and to make into a picture when you need one.
const [drawing, setDrawing] = useState<GlassDrawing | null>(null)

<GlassDrawingCanvas value={drawing} onValueChange={setDrawing} />
<button onClick={() => send(drawingToPng(drawing))}>Send</button>
```

Draw with a finger, a pen or a mouse. The line is Signature Pad's: thick where the hand is slow and thin where it is quick, and a pen that knows its pressure adds that. The marker is broad and even, and what lies under it shows through. Undo takes one step back at a time, also from Clear. ⌘ or Ctrl with Z does the same, and with Shift it goes forward again.

## Examples

### Over a plan, in a form

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'

/** Two rooms and a hall, from above. */
const Plan = () => (
  <svg role="img" aria-label="A flat from above: the kitchen, the hall and the bedroom" viewBox="0 0 480 260" className="block w-full bg-[#e4ebf2] text-[#3d5066]">
    <path d="M40 30h400v200H40zM200 30v70M200 150v80M290 230v-90M290 90V30M200 100h20M270 90h20" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M56 46h52v28H56zM56 86h28v60H56zM330 60h84v70h-84zM330 60h84v20h-84zM60 180h60v34H60z" fill="currentColor" fillOpacity="0.18" />
    <g fill="currentColor" fontSize="14" fontWeight="500" textAnchor="middle">
      <text x="150" y="122">Kitchen</text>
      <text x="245" y="188">Hall</text>
      <text x="372" y="182">Bedroom</text>
    </g>
  </svg>
)

// Mark on the plan where it drips, and send it. Send it unmarked: it says what is missing. The ink stays where it
// belongs on the plan, whatever the width of the window.
export default function Demo() {
  const [picture, setPicture] = useState<string | null>(null)
  return (
    <form
      className="flex w-full max-w-md flex-col gap-8 text-neutral-900 dark:text-white"
      onReset={() => setPicture(null)}
      onSubmit={(event) => {
        event.preventDefault()
        setPicture(String(new FormData(event.currentTarget).get('leak')))
      }}
    >
      <GlassField name="leak">
        <GlassFieldLabel>Where does it drip?</GlassFieldLabel>
        <GlassDrawingCanvas required colors={['#ff383c']} defaultBrush={{ thickness: 8 }}>
          <Plan />
        </GlassDrawingCanvas>
        <GlassFieldHint>A circle will do.</GlassFieldHint>
        <GlassInputError match="valueMissing">Mark the place first.</GlassInputError>
      </GlassField>
      <div className="flex h-12 items-center justify-between gap-4">
        <span className="min-w-0 text-sm text-neutral-600 dark:text-neutral-400">{picture ? 'Sent. We will be there tomorrow.' : 'Nothing sent yet'}</span>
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

This example also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

What stands in it lies under the ink and gives the sheet its height: a photograph, a plan, a map. The ink goes with it when the window changes, and has the same colours on a light page and on a dark one, for the picture is the same too. In a Field it has a label and errors, as every field has. The form gets the ink alone, on nothing: lay it over your picture, both have the same shape. With one colour there is no menu for it.

### Kept, and shown again

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'

/** Hands the browser a file to save. */
const save = (name: string, address: string) => Object.assign(document.createElement('a'), { download: name, href: address }).click()

const wave = (y: number, color: string): GlassDrawing['strokes'][number] => ({ color, points: Array.from({ length: 41 }, (_, i) => [60 + i * 8, y + 18 * Math.sin(i / 3.2), 3 + 1.5 * Math.cos(i / 1.6)]) })

// What you get is data, not a picture: draw on the large sheet and the small one shows the same, all of it. PNG and
// SVG are made from it when you ask, as large as the sheet, and what was drawn in the page's ink is black in them.
export default function Demo() {
  const [drawing, setDrawing] = useState<GlassDrawing | null>({ width: 440, height: 240, strokes: [wave(80, 'currentColor'), wave(120, '#0088ff'), wave(160, '#34c759')] })
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <GlassDrawingCanvas aria-label="Drawing" value={drawing} onValueChange={setDrawing} className="h-72" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <GlassDrawingCanvas readOnly aria-label="The same, small" value={drawing} className="h-28 w-48" />
        <div className="flex gap-2">
          <GlassButton disabled={!drawing} onClick={() => save('drawing.png', drawingToPng(drawing, { background: '#ffffff' }))}>
            PNG
          </GlassButton>
          <GlassButton disabled={!drawing} onClick={() => save('drawing.svg', `data:image/svg+xml,${encodeURIComponent(drawingToSvg(drawing))}`)}>
            SVG
          </GlassButton>
        </div>
      </div>
    </div>
  )
}
```

The value is plain data: the size of the sheet it was drawn on, and the strokes with their points and colours. A sheet of another size shows all of it, smaller where it has to be. `drawingToSvg` stays sharp at any size and works on a server too, `drawingToPng` is made in the browser. What was drawn in the page's ink, `currentColor`, is black in both, unless you give another `ink`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `GlassDrawing \| null` | `null` | The drawing: `{ width, height, strokes }`. You are told after each line, each time the rubber is lifted, and after Undo, Redo and Clear. Another drawing from you begins with no steps back. |
| `brush / defaultBrush / onBrushChange` | `{ tool, color, thickness }` | `a pen of 4 px` | What one draws with: `pen`, `marker` or `eraser`, any CSS colour, and how wide the pen is in px. The marker is four times as wide, the rubber five. Give all of it or a part. |
| `colors` | `(string \| { value, label })[]` | `ink, red, orange, green, blue` | The colours there are; over something of yours the default is red, orange, green, blue, black and white. A name makes it something a screen reader can say. `currentColor` is the page's own ink, dark on a light page and light on a dark one, and black over something of yours. |
| `children` | `ReactNode` | — | What lies under the ink. It is not in the pictures, and cannot be pressed. |
| `toolbar` | `boolean` | `true` | Whether the tools stand over the sheet. Without them, choose with `brush`. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The tools' size: 32, 40 or 48 px. |
| `name` | `string` | — | The form gets it under this name, as a PNG in a data URL. By default the name of the Field around it. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `required` | `boolean` | `false` | The form is not sent without a drawing. |
| `disabled` | `boolean` | `false` | Nothing can be done with it, and it is not sent. |
| `readOnly` | `boolean` | `false` | It is shown and not changed: no tools. |
| `locale` | `string` | — | The language of its numbers. Without it, the page's. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the sheet and the tools are. |
| `labels` | `Partial<GlassDrawingCanvasLabels>` | — | Its own words in your language: `canvas`, `sheet`, `keys`, `hint`, `empty`, `lines`, `down`, `up`, `tools`, `pen`, `marker`, `eraser`, `color`, `thickness`, `fine`, `medium`, `broad`, `undo`, `redo`, `clear`, `more`. |
| `className` | `string` | — | On all of it: its width (as wide as its place), its height with the tools (`h-*`; the sheet alone is 18rem). |
| `drawingToPng` | `(drawing, { scale, ink, background }?) => string` | `2, #000000, —` | A PNG in a data URL, as large as the sheet times `scale`; an empty text without a drawing. In the browser only. |
| `drawingToSvg` | `(drawing, { ink, background }?) => string` | `#000000, —` | The same as an SVG. On a server too. |

## Accessibility

- The sheet is one stop for Tab. The arrow keys move the pen by 8 px, with Shift by 40, and a ring shows where it is. Space or Enter puts it down and lifts it, Escape takes the line back.
- A screen reader hears how to do that, whether the pen is down, and how many lines there are.
- The bar of tools is one stop too; its arrow keys go from tool to tool, and the names of the colours and the thicknesses are said.
- What was drawn cannot be read out. Where it matters, ask for a word or two beside it.

Source: https://liquidglasskit.vercel.app/docs/drawing-canvas
