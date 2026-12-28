<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassBarcodeScanner

> Reads a QR code or a barcode with the camera. The frame goes to the code it has found, and where there is no camera the code is typed.

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { drawQr, encodeQr } from '@/components/liquid-glass/glass-qr-encoder'

const TICKET = 'FERRY-0412-SEAT-18'
const [W, H] = [960, 720]

/** This page opens no camera: a ticket that is held into a drawn picture stands in for it, and what reads it knows where it is. */
function useStandIn(on: boolean) {
  const [stream, setStream] = useState<MediaStream>()
  const canvas = useRef<HTMLCanvasElement>(null)
  const place = useRef({ x: 0, y: 0, there: false })
  useEffect(() => {
    canvas.current = Object.assign(document.createElement('canvas'), { width: W, height: H })
    canvas.current.getContext('2d')
    setStream(canvas.current.captureStream())
  }, [])
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx || !on) return
    const qr = encodeQr(TICKET, 'M')!
    const code = new Path2D(drawQr(qr).join(''))
    const began = performance.now()
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = () => {
      const time = (performance.now() - began) / 1000
      // It comes in from below, and is never quite still in the hand.
      const come = still ? 1 : 1 - (1 - Math.min(1, Math.max(0, (time - 0.8) / 1.2))) ** 3
      const sway = still ? 0 : Math.sin(time * 1.7) * 10
      const [x, y] = [330 + sway, 760 - come * 590]
      place.current = { x: x + 70, y: y + 90, there: come > 0.97 }
      const table = ctx.createLinearGradient(0, 0, W, H)
      table.addColorStop(0, '#8a7461')
      table.addColorStop(1, '#4f4238')
      ctx.fillStyle = table
      ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = '#fbfaf7'
      ctx.shadowColor = 'rgb(0 0 0 / 0.4)'
      ctx.shadowBlur = 40
      ctx.beginPath()
      ctx.roundRect(x, y, 340, 500, 28)
      ctx.fill()
      ctx.shadowBlur = 0
      ctx.fillStyle = '#1b1b1f'
      ctx.font = '600 32px system-ui, sans-serif'
      ctx.fillText('Pier 4 · 18:20', x + 60, y + 62)
      ctx.save()
      // (The code has four squares of light around it, which are not a part of it.)
      const square = 200 / qr.size
      ctx.translate(x + 70 - 4 * square, y + 90 - 4 * square)
      ctx.scale(square, square)
      ctx.fill(code, 'evenodd')
      ctx.restore()
    }
    draw()
    const timer = setInterval(draw, 33)
    return () => clearInterval(timer)
  }, [on])
  const detector: GlassBarcodeDetector = {
    detect: async () => (place.current.there ? [{ rawValue: TICKET, format: 'qr_code', boundingBox: { ...place.current, width: 200, height: 200 } }] : []),
  }
  return { stream, detector }
}

// Press Start: a ticket comes into the picture, the frame goes to its code, and the camera is off again. Or type a
// code under it. The picture is drawn for this page; your camera stays off.
export default function Demo() {
  const [on, setOn] = useState(false)
  const { stream, detector } = useStandIn(on)
  const [code, setCode] = useState('')
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <GlassBarcodeScanner active={on} onActiveChange={setOn} stream={stream} detector={detector} onScan={({ value }) => setCode(value)} />
      <p className="px-4 text-center text-[13px] text-neutral-600 dark:text-neutral-400">{code ? `Read: ${code}` : 'The picture here is drawn. Your camera stays off.'}</p>
    </div>
  )
}
```

**Use it for**

- A number that is printed on something: a ticket, a parcel, a device, a product.
- Many things one after the other: stock, a till, guests at a door (`continuous`).
- A long code that nobody wants to type.

**Not for**

- Showing a code for somebody else to scan: use QR Code.
- A number people know by heart: use Input or Masked Input.
- Taking a photograph to keep: it reads and keeps nothing.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/barcode-scanner.json
```

The code on this page also uses QR Code and barcode-detector:

```bash
npm install barcode-detector
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/qr-code.json
```

> The field and its button are UI SDK's, so Barcode Scanner needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. The camera needs a page with https, or `localhost`.

## Usage

```tsx
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'

<GlassBarcodeScanner onScan={({ value, format }) => find(value)} />

// One after the other, and only the codes of products.
<GlassBarcodeScanner continuous formats={['ean_13', 'ean_8']} onScan={({ value }) => add(value)} />
```

The browser asks for the camera when Start is pressed, and never before. With the first code the camera goes off and the picture stays, with the frame on what was read. The picture stays on the device: it is not kept and not sent.

## A reader for every browser

Some browsers can read codes by themselves, Chrome on Android and on a Mac among them; Safari, Firefox and Chrome on Windows cannot. For these, give it a `detector`. The package `barcode-detector` (MIT, tried with 3.2.6) has the same interface. It is not a part of the kit: add it to your app. Written as a function, it is loaded only when somebody presses Start.

```tsx
async function reader() {
  const { BarcodeDetector, prepareZXingModule } = await import('barcode-detector/ponyfill')
  // Its reader is a file of about 1 MB. Without this line it comes from a public server:
  // copy zxing_reader.wasm out of the package zxing-wasm and serve it yourself.
  prepareZXingModule({ overrides: { locateFile: (file: string) => '/' + file } })
  return new BarcodeDetector({ formats: ['qr_code', 'ean_13'] })
}

<GlassBarcodeScanner detector={reader} onScan={({ value }) => find(value)} />
```

Without any reader it asks for no camera. It says that this browser cannot read codes, and the field under it takes the code from the keyboard.

## Examples

### One after the other

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const GOODS = [
  { code: '4006381333931', name: 'Black tea', color: '#c8553d' },
  { code: '5901234123457', name: 'Olive oil', color: '#6a8d3b' },
  { code: '9780201379624', name: 'Sea salt', color: '#3d7ea6' },
]
const [W, H] = [960, 720]
/** From one box to the next on the belt (px), how fast it goes (px a second), and how large a code is. */
const BELT = { step: 760, speed: 330, wide: 285, tall: 120 }

const LEFT = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011']
const SIDES = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL']
const turned = (bits: string) => bits.replace(/./g, (bit) => (bit === '1' ? '0' : '1'))
/** The 95 bars of an EAN-13. */
function bars(code: string) {
  const [first, ...rest] = [...code].map(Number)
  const left = rest.slice(0, 6).map((digit, i) => (SIDES[first][i] === 'L' ? LEFT[digit] : [...turned(LEFT[digit])].reverse().join('')))
  return ['101', ...left, '01010', ...rest.slice(6).map((digit) => turned(LEFT[digit])), '101'].join('')
}

/** This page opens no camera: boxes go by in a drawn picture, and what reads them knows where they are. */
function useBelt(on: boolean) {
  const [stream, setStream] = useState<MediaStream>()
  const canvas = useRef<HTMLCanvasElement>(null)
  const seen = useRef<{ code: string; x: number }[]>([])
  useEffect(() => {
    canvas.current = Object.assign(document.createElement('canvas'), { width: W, height: H })
    canvas.current.getContext('2d')
    setStream(canvas.current.captureStream())
  }, [])
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx || !on) return
    const began = performance.now()
    // (Under reduced motion they do not go by: one stands there after the other.)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = () => {
      const time = (performance.now() - began) / 1000
      const gone = still ? Math.floor(time / 2.5) * BELT.step + W / 2 + 200 : time * BELT.speed
      ctx.fillStyle = '#5a6068'
      ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = '#3b4047'
      ctx.fillRect(0, 90, W, 480)
      seen.current = []
      const first = Math.max(0, Math.floor((gone - W - 400) / BELT.step))
      for (let i = first; i < first + 4; i++) {
        const { code, name, color } = GOODS[i % GOODS.length]
        const x = W + 40 + i * BELT.step - gone
        if (x > W || x < -400) continue
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.roundRect(x, 130, 400, 400, 24)
        ctx.fill()
        ctx.fillStyle = '#ffffff'
        ctx.font = '600 44px system-ui, sans-serif'
        ctx.fillText(name, x + 36, 205)
        ctx.fillRect(x + 36, 330, BELT.wide + 43, BELT.tall + 40)
        ctx.fillStyle = '#111111'
        ;[...bars(code)].forEach((bar, k) => bar === '1' && ctx.fillRect(x + 57 + k * 3, 350, 3, BELT.tall))
        seen.current.push({ code, x: x + 57 })
      }
    }
    draw()
    const timer = setInterval(draw, 33)
    return () => clearInterval(timer)
  }, [on])
  const detector: GlassBarcodeDetector = {
    detect: async () => seen.current.filter(({ x }) => x > 0 && x + BELT.wide < W).map(({ code, x }) => ({ rawValue: code, format: 'ean_13', boundingBox: { x, y: 350, width: BELT.wide, height: BELT.tall } })),
  }
  return { stream, detector }
}

// Press Start: three things go by and are counted one after the other, and the camera stays on until you stop it.
// Type 4006381333931 and there is one tea more. The picture is drawn for this page.
export default function Demo() {
  const [on, setOn] = useState(false)
  const { stream, detector } = useBelt(on)
  const [count, setCount] = useState<Record<string, number>>({})
  const [other, setOther] = useState('')
  const add = (value: string) => {
    const known = GOODS.some(({ code }) => code === value)
    setOther(known ? '' : value)
    if (known) setCount((all) => ({ ...all, [value]: (all[value] ?? 0) + 1 }))
  }
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassBarcodeScanner continuous active={on} onActiveChange={setOn} stream={stream} detector={detector} formats={['ean_13']} onScan={({ value }) => add(value)} />
      <GlassPanel className="w-full px-4 py-2">
        <ul className="divide-y divide-current/10 text-sm">
          {GOODS.map(({ code, name }) => (
            <li key={code} className="flex min-h-10 items-center justify-between gap-4">
              <span>{name}</span>
              <span className="font-medium tabular-nums">{count[code] ?? 0}</span>
            </li>
          ))}
        </ul>
      </GlassPanel>
      <p role="status" className="min-h-5 px-4 text-center text-[13px] wrap-anywhere text-neutral-600 dark:text-neutral-400">
        {other && `Nothing here has the code ${other}.`}
      </p>
    </div>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

With `continuous` the camera stays on until it is stopped. A code that stays in the picture counts once; taken away for a moment and shown again, it counts again. The pictures on this page are drawn: they come from a `stream` of the page, and your camera stays off.

### From a field

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { drawQr, encodeQr } from '@/components/liquid-glass/glass-qr-encoder'

const SERIAL = 'SN-7F3K-2209'

/** This page opens no camera: the label on the back of a device is drawn, and what reads it knows where it is. */
function useLabel(on: boolean) {
  const [stream, setStream] = useState<MediaStream>()
  const began = useRef(0)
  useEffect(() => {
    if (!on) return
    const canvas = Object.assign(document.createElement('canvas'), { width: 960, height: 720 })
    const ctx = canvas.getContext('2d')!
    const qr = encodeQr(SERIAL, 'M')!
    const code = new Path2D(drawQr(qr).join(''))
    const draw = () => {
      ctx.fillStyle = '#3a3d44'
      ctx.fillRect(0, 0, 960, 720)
      ctx.fillStyle = '#e9eaee'
      ctx.beginPath()
      ctx.roundRect(300, 100, 360, 400, 24)
      ctx.fill()
      ctx.fillStyle = '#16171a'
      ctx.font = '600 30px ui-monospace, monospace'
      ctx.fillText(SERIAL, 372, 462)
      ctx.save()
      ctx.translate(380 - (4 * 200) / qr.size, 190 - (4 * 200) / qr.size)
      ctx.scale(200 / qr.size, 200 / qr.size)
      ctx.fill(code, 'evenodd')
      ctx.restore()
    }
    const media = canvas.captureStream()
    draw()
    began.current = performance.now()
    setStream(media)
    const timer = setInterval(draw, 100)
    return () => {
      clearInterval(timer)
      media.getTracks().forEach((track) => track.stop())
      setStream(undefined)
    }
  }, [on])
  const detector: GlassBarcodeDetector = {
    detect: async () => (performance.now() - began.current > 1500 ? [{ rawValue: SERIAL, format: 'qr_code', boundingBox: { x: 380, y: 190, width: 200, height: 200 } }] : []),
  }
  return { stream, detector }
}

// Press Scan: the camera is on as the dialog opens, and the code it finds is in the field. In your app the scanner
// needs neither `stream` nor this `detector`.
export default function Demo() {
  const [open, setOpen] = useState(false)
  const [serial, setSerial] = useState('')
  const { stream, detector } = useLabel(open)
  return (
    <>
      <GlassField className="w-full max-w-sm">
        <GlassFieldLabel>Serial number</GlassFieldLabel>
        <GlassInputGroup className="w-full">
          <GlassInputGroupInput value={serial} onValueChange={setSerial} placeholder="SN-0000-0000" autoComplete="off" spellCheck={false} />
          <GlassInputGroupButton onClick={() => setOpen(true)}>Scan</GlassInputGroupButton>
        </GlassInputGroup>
        <GlassFieldHint>It is on the back, beside a square code.</GlassFieldHint>
      </GlassField>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogContent>
          <GlassDialogTitle>Scan the label</GlassDialogTitle>
          <GlassDialogDescription>Hold the square code in the frame.</GlassDialogDescription>
          {stream && (
            <GlassBarcodeScanner
              defaultActive
              manual={false}
              stream={stream}
              detector={detector}
              className="mt-4"
              onScan={({ value }) => {
                setSerial(value)
                setTimeout(() => setOpen(false), 700)
              }}
            />
          )}
        </GlassDialogContent>
      </GlassDialog>
    </>
  )
}
```

This example also uses Dialog and Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dialog.json https://liquidglasskit.vercel.app/r/field.json
```

In a dialog it can be on from the start, with `defaultActive`: the press that opened the dialog was the question. Closed, or taken off the page, it lets go of the camera. `manual={false}` leaves its own field out where there is one already.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onScan` | `({ value, format, typed }) => void` | — | Runs with each code. `format` is the web's name of its kind, as `qr_code` or `ean_13`; a typed one is `unknown` and has `typed`. |
| `active / defaultActive / onActiveChange` | `boolean` | `false` | Whether the camera is on. On from the start, the browser asks as the page opens. |
| `continuous` | `boolean` | `false` | It goes on after a code. The same one counts again once it has been away for a second and a half. |
| `formats` | `string[]` | `all it knows` | The kinds the browser's own reader looks for. Fewer are quicker. A `detector` of yours has its own. |
| `detector` | `{ detect } \| () => Promise<{ detect }>` | `the browser's` | What reads the codes: anything with the `detect` of the web's `BarcodeDetector`, or a function that gets it once it is needed. |
| `facing` | `'environment' \| 'user'` | `'environment'` | Which camera first: at the back or at the front. With more than one there is a button to change. |
| `constraints` | `MediaTrackConstraints` | — | What else to ask of the camera. |
| `stream` | `MediaStream` | — | A picture of yours in place of the camera. It is not stopped for you. |
| `manual` | `boolean` | `true` | A field under the picture to type the code. |
| `onProblem` | `(problem: 'denied' \| 'missing' \| 'unsupported') => void` | — | Runs when it cannot scan: no access, no camera, no reader. It says so itself, too. |
| `disabled` | `boolean` | `false` | The camera is off and nothing can be pressed. |
| `labels` | `Partial<GlassBarcodeScannerLabels>` | — | Its own words in your language: `scanner`, `title`, `about`, `start`, `starting`, `hint`, `read`, `again`, `stop`, `light`, `other`, `type`, `use`, `retry`, `instead`, `denied`, `missing`, `unsupported`. |
| `className` | `string` | — | On all of it: its width (as wide as its place) and its height (`h-*`; the picture is 4 to 3 without one). |

## Accessibility

- What was read is said, and so is every problem. The frame is not the only sign: the code stands in words under it.
- Who cannot aim a camera types the code: the field is always there, and Enter uses it without sending the form around it.
- The focus stays: the button that starts hands it to the one that stops, and that one becomes Scan again.
- With reduced motion the frame is on the code at once.

Source: https://liquidglasskit.vercel.app/docs/barcode-scanner
