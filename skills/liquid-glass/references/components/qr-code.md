<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassQrCode

> A link for a phone's camera. Its squares run together like drops of ink, a mark of yours can stand in the middle, and whatever colours you give it, a camera reads it.

```tsx
'use client'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Point a phone's camera at it. The squares run together like drops, and come in from the middle outwards
// when the code is first seen. It is dark on light on a dark page too, and the link stands under it for
// whoever reads this on the phone itself.
// Behind the card, the Press demo's fine grid on the page's own colour: plain DOM, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCard className="flex w-64 flex-col items-center rounded-[56px] p-4 pb-6 text-center">
        <GlassQrCode value="https://tide.app/i/7QK2" label="QR code for tide.app/i/7QK2" className="w-full" />
        <p className="mt-4 text-[17px] leading-6 font-semibold">Night train to Batumi</p>
        <p className="text-[13px] leading-5 opacity-70">tide.app/i/7QK2</p>
      </GlassCard>
    </div>
  )
}
```

**Use it for**

- Going on with a phone from another screen: an invitation, a ticket, a download.
- A code to print: a menu, a poster, a door (`saveQrCode` gives an SVG).
- A Wi-Fi network or a contact: a code can say any text.

**Not for**

- The only way to a link: whoever has the page open on their phone cannot scan it. Write the link beside it, with Copy Button.
- A long text: the squares get too small. Make a short link first.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/qr-code.json
```

The code on this page also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

## Usage

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassQrCode, saveQrCode } from '@/components/liquid-glass/glass-qr-code'

<GlassQrCode value="https://tide.app/i/7QK2" label="QR code for the invitation" />
<GlassQrCode value={link} mark={<Logo />} color="#1e6ef4" className="w-full" />

// With a button that saves it, or from one of your own:
<GlassQrCode value={link} download="tide.png" />

const code = useRef<HTMLDivElement>(null)
<GlassQrCode ref={code} value={link} />
<GlassButton onClick={() => saveQrCode(code.current, 'tide.svg')}>For print</GlassButton>
```

It is always dark on light, on a dark page too, with the four squares of quiet around it that the standard asks for. A `color` that is too pale for a camera is drawn darker, a `background` that is too dark lighter, both only as far as it takes: 4.5:1 for any pair. The code is made by the kit's own encoder, `encodeQr` in `glass-qr-encoder.ts`, which has no React in it and runs on a server too. The button needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`); the install command adds them.

## Examples

### A mark and a colour

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Bicycle01Icon, Coffee01Icon, SailboatIcon } from '@hugeicons/core-free-icons'

import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'

const places = [
  { name: 'Morning Room', link: 'https://tide.app/morning-room', icon: Coffee01Icon, color: '#7c2d12', background: '#ffedd5' },
  { name: 'Two Wheels', link: 'https://tide.app/two-wheels', icon: Bicycle01Icon, color: '#166534' },
  // Too pale for a camera: it is drawn darker, as far as it takes.
  { name: 'Harbour Boats', link: 'https://tide.app/harbour-boats', icon: SailboatIcon, color: '#60a5fa' },
]

// Each has a mark in the middle and a colour of its own, and a camera still reads all three. The third was
// given a pale blue, and has drawn it darker. Cover a corner of one with your thumb: it is read all the same.
export default function Demo() {
  return (
    <ul className="flex flex-wrap items-start justify-center gap-6 text-center text-neutral-900 dark:text-white">
      {places.map(({ name, link, icon, color, background }) => (
        <li key={name}>
          <GlassQrCode value={link} color={color} background={background} mark={<HugeiconsIcon icon={icon} strokeWidth={2} />} label={`QR code for ${name}`} className="w-40" />
          <p className="mt-3 text-sm font-medium">{name}</p>
        </li>
      ))}
    </ul>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

With a `mark` the code takes its highest level, where three tenths of it may be missing. The mark stands in a hole that uses up two thirds of that at the most, counted for the very bytes it covers, so some is left for a thumb or a scratch. Give it an icon or a small picture: it takes the colour of the code, and what is larger than the hole is cut.

### Written and saved

```tsx
'use client'

import { useRef, useState } from 'react'

import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassQrCode, saveQrCode } from '@/components/liquid-glass/glass-qr-code'

// Write a link: the code follows each letter, and the longer it gets, the smaller its squares. Save it as a
// picture, or as an SVG, which a printer can make as large as a wall.
export default function Demo() {
  const [link, setLink] = useState('https://tide.app/menu')
  const code = useRef<HTMLDivElement>(null)
  return (
    <div className="flex w-full max-w-72 flex-col items-center gap-4">
      <GlassQrCode ref={code} value={link} />
      <GlassInput aria-label="Link" value={link} onValueChange={setLink} className="w-full" />
      <GlassButtonGroup aria-label="Save the code">
        <GlassButtonGroupItem disabled={!link} onClick={() => saveQrCode(code.current, 'menu.png')}>
          Save PNG
        </GlassButtonGroupItem>
        <GlassButtonGroupItem disabled={!link} onClick={() => saveQrCode(code.current, 'menu.svg')}>
          Save SVG
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </div>
  )
}
```

This example also uses Button Group and Input:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button-group.json https://liquidglasskit.vercel.app/r/input.json
```

The code follows each letter. The longer the text, the more squares there are, and the closer a phone has to come. `saveQrCode` saves what the visitor sees, with its colours and its mark: a PNG at least 1024 px wide, or an SVG that stays sharp at any size. It returns a promise, so a GlassButton is busy until the file is there.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | What the code says: a link, or any other text, up to 2953 bytes at `L`. Without one its place is kept. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 128, 192 or 256 px wide. A `w-*` of yours replaces it. |
| `level` | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` | How much of it may be lost and it is still read: about 7, 15, 25 or 30%. It has more where that costs no squares. |
| `mark` | `ReactNode` | — | Something in the middle: an icon or a small picture. The level is then always `H`. A picture from another site is only in the saved file if that site allows it (CORS). |
| `color` | `string` | `black` | The colour of the code, in any CSS colour. Too pale, it is drawn darker. |
| `background` | `string` | `white` | What it lies on. Too dark, it is drawn lighter. |
| `label` | `string` | `'QR code'` | Its accessible name. Say what it leads to, in the page's language. |
| `download` | `string` | — | The name of a file: gives it a button that saves it, as a picture, or for print where the name ends in `.svg`. |
| `downloadLabel` | `string` | `'Download'` | What that button says. |
| `errorLabel` | `string` | `'Too long for a QR code'` | What stands in its place when no code holds the text. |
| `className` | `string` | — | Its width and its corners. By default the corners run alongside the eyes'. |
| `saveQrCode` | `(element, file?) => Promise<void>` | `—, 'qr-code.png'` | Saves the code drawn in this element. In the browser only. |

## Accessibility

- To a screen reader it is an image with the name you give it (`label`). It does not read the link out: write that beside it, as a link.
- It keeps its own colours in a dark theme, with forced colours and on paper: changed, a camera could not read it.
- With reduced motion it fades in, and nothing in it moves. Without WebGL2 only the button changes: it is a plain frosted one.

Source: https://liquidglasskit.vercel.app/docs/qr-code
