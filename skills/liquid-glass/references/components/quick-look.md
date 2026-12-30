<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassQuickLook

> A look at a file without opening it: pictures, video, sound, PDF, text and code on a pane over the page, and the next one a press away.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'

/** A flat picture where you would have a photo. */
const picture = (width: number, height: number, shapes: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width * 10}" height="${height * 10}" viewBox="0 0 ${width} ${height}">${shapes}</svg>`)}`

const bay = picture(200, 110, '<path fill="#f6b38b" d="M0 0h200v110H0z"/><path fill="#f9cba0" d="M0 32h200v38H0z"/><circle cx="146" cy="38" r="13" fill="#fff1c9"/><path fill="#b0607a" d="m0 62 32-24 22 16 26-23 38 32 28-14 54 21v20H0z"/><path fill="#2f6f8f" d="M0 70h200v40H0z"/><path fill="#3f86a6" d="M0 78h200v4H0zm0 14h200v4H0z"/><path fill="#fdf6ea" d="M72 48v34h22c-2-15-10-28-22-34zm-3 8v26H54c1-11 7-21 15-26z"/><path fill="#c8402f" d="M50 85h50c-3 7-8 9-13 9H61c-6 0-10-4-11-9z"/>')

const notes = `Batumi, four days

Friday   The night train, second carriage. Coffee at the station.
Saturday The botanical garden before noon, it is hot after that.
Sunday   The boat at five. Nino has the tickets.
Monday   Home. The bread is from the shop on Gorgiladze Street.
`
const code = `/** The days of a trip, from its notes. */
export function daysOf(notes: string) {
  const day = /^[A-Z][a-z]+day/
  return notes.split('\\n').filter((line) => day.test(line))
}
`

/** Where you would have a recording: a bell that rings three times, written into a WAV file. */
function bell() {
  const rate = 11025
  const size = rate * 4
  const wav = new DataView(new ArrayBuffer(44 + size))
  const head = [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size]
  head.forEach((word, i) => wav.setUint32(i * 4, word, word < 0x50000000))
  for (let i = 0; i < size; i++) wav.setUint8(44 + i, 128 + 60 * Math.sin((2 * Math.PI * 660 * i) / rate) * Math.exp((-3 * (i % rate)) / rate))
  return new Blob([wav], { type: 'audio/wav' })
}

const files: GlassQuickLookFile[] = [
  { name: 'The bay, in the evening.svg', size: 2_480_000, src: bay, thumbnail: bay },
  { name: 'Four days.txt', size: 312, src: `data:text/plain,${encodeURIComponent(notes)}` },
  { name: 'Harbour bell.wav', size: 44_144 },
  { name: 'days.ts', size: 178, src: `data:text/plain,${encodeURIComponent(code)}` },
  { name: 'Old photos.zip', size: 48_200_000, src: 'data:application/zip;base64,UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA==' },
]

// Press a file, or the space bar on it: it is looked at without being opened. The arrow keys go to the
// next one, and the space bar or Escape puts it back.
export default function Demo() {
  const [sound, setSound] = useState<Blob>()
  useEffect(() => setSound(bell()), [])
  return (
    <GlassQuickLook files={files.map((file) => (file.name.endsWith('.wav') ? { ...file, src: sound } : file))}>
      <div className="flex max-w-lg flex-wrap justify-center gap-2">
        {files.map((file, i) => (
          <GlassQuickLookItem key={file.name} index={i} />
        ))}
      </div>
    </GlassQuickLook>
  )
}
```

**Use it for**

- A list or a grid of files of many kinds.
- Files somebody has just chosen, before they are sent.
- Going through what came with a message.

**Not for**

- Pictures alone: use Lightbox, which zooms.
- A document that is read or changed for long: give it a page.
- A single video or sound on a page: use Video Player or Audio Player.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/quick-look.json
```

> It stands on Dialog, whose behaviour (the top layer, the inert page, the focus, Escape and the ARIA) is UI SDK's, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'

const files = [
  { src: '/files/harbour.jpg', name: 'Harbour.jpg', size: 2_480_000, thumbnail: '/files/harbour-128.jpg' },
  { src: '/files/contract.pdf', name: 'Contract.pdf', size: 312_000 },
  { src: '/files/costs.csv', name: 'Costs.csv', size: 1_240 },
]

<GlassQuickLook files={files}>
  {files.map((file, i) => (
    <GlassQuickLookItem key={file.name} index={i} />
  ))}
</GlassQuickLook>
```

A file is `{ name, size, src }`, or a `File` from an input as it is. What is shown goes by the ending of its name. Pictures, video, sound, PDF, plain text, CSV, Markdown and code have a view; for the rest it says so and offers the download. Nothing is fetched before it is looked at, of a text only the first 100 kB are read, and a page of HTML is shown as its text and never run.

## Examples

### In a list, with a view of your own

```tsx
'use client'

import { useState } from 'react'

import { formatFileSize, GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const text = (words: string) => `data:text/plain,${encodeURIComponent(words)}`

const all: GlassQuickLookFile[] = [
  { name: 'Costs, June.csv', size: 1_240, src: text('What,When,Lari\nNight train,5 June,72\nBoat,7 June,60\nBread and cheese,7 June,18\nMuseum,8 June,20\n') },
  {
    name: 'Rooms.floor',
    size: 88_000,
    description: 'A plan of ours, drawn by the page',
    content: (
      <svg viewBox="0 0 320 200" role="img" aria-label="A plan of three rooms" className="m-auto w-4/5 max-w-md" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        <path d="M10 10h300v180H10zM130 10v70m0 40v70M130 100h80m40 0h60" />
      </svg>
    ),
  },
  { name: 'Letter to the harbour office.md', size: 640, src: text('# To the harbour office\n\nWe would like to keep the small boat at the third pier until the end of September.\nThe papers are with Nino.\n\nThank you,\nAna Beridze\n') },
]

// Rows of a list. A view of your own stands in for a file that only your page can read, and what you put
// in `actions` is beside the arrows.
export default function Demo() {
  const [files, setFiles] = useState(all)
  return (
    <GlassQuickLook
      files={files}
      actions={(file) => (
        <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${file.name}`} onClick={() => setFiles(files.length > 1 ? files.filter((one) => one !== file) : all)}>
          <Glyph name="trash" />
        </GlassSoftButton>
      )}
    >
      <GlassItemGroup className="max-w-sm">
        {files.map((file, i) => (
          <GlassItem key={file.name} asChild title={file.name} meta={formatFileSize(file.size ?? 0, 'en')} media={<GlassFileThumb file={file} />}>
            <GlassQuickLookItem index={i} />
          </GlassItem>
        ))}
      </GlassItemGroup>
    </GlassQuickLook>
  )
}
```

This example also uses Item:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json
```

In a GlassItem with `asChild` the item is the row. `content` on a file stands in for its view, and `actions` is given the file that is looked at. A file that is taken out of `files` meanwhile leaves its place to the next one, and with the last one it closes.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `files` | `(File \| GlassQuickLookFile)[]` | — | The files, in the order they are looked through. |
| `index / defaultIndex / onIndexChange` | `number / number / (index: number) => void` | — | Which one is shown, from 0: yours to keep, where it begins, and what runs as another is gone to. |
| `onOpenChange / defaultOpen / open` | `(open: boolean, details) => void / boolean / boolean` | — | As on Dialog. |
| `controller` | `DialogController` | — | From `createDialogController()`, in the same file: opens it from anywhere. |
| `actions` | `ReactNode \| (file, index) => ReactNode` | — | Beside the arrows: GlassSoftButtons of size `lg`, `bare`. |
| `labels` | `Partial<GlassQuickLookLabels>` | — | Its words: `close`, `previous`, `next`, `count`, `loading`, `unknown`, `error`, `download`, `cut`. |
| `locale` | `string` | — | The language the sizes and the times are written in. Without it, the page's. |
| `dim / tint / blur` | `number / number / number` | `0.3 / 0.85 / 10.25` | The page behind it and the pane's glass, as on Dialog. |
| `className` | `string` | — | On the pane: its width and its height, 52rem by 44rem of itself. It is never larger than the window. |
| `GlassQuickLookFile name` | `string` | — | With its ending: what it is goes by that. |
| `GlassQuickLookFile src` | `string \| Blob` | — | Where it is: an address, or the File itself. Leave it out only while it is still to come: it waits for it. Where there will be none, give `src: ''`, or a `content` of yours. |
| `GlassQuickLookFile size / type` | `number / string` | — | Its bytes, and its type where the name has no ending. |
| `GlassQuickLookFile thumbnail` | `string` | — | A small picture of it for the page, and the still of a video. |
| `GlassQuickLookFile description` | `ReactNode` | — | The line under its name. Without it, its kind and its size. |
| `GlassQuickLookFile content` | `ReactNode` | — | A view of your own, in place of the one it would have. |
| `GlassQuickLookItem index` | `number` | — | Which of the files it is, from 0. |
| `GlassQuickLookItem children / asChild` | `ReactNode / boolean` | — | What stands there in place of its mark and its name, or a button of your own that opens it. |

## Accessibility

- A `dialog` named by the file: the page behind is inert, and the focus goes to the file that was looked at last.
- The space bar or Enter opens a file; the space bar and Escape close it. The left and right arrows go through the files, turned round where the page runs from right to left; in a field, a player or a long line of code they do what they do there.
- Which file is gone to is said aloud, with its place among them.
- A PDF is the browser's own viewer in a frame: once the focus is in it the keys are the viewer's, and Tab leads out again. Where a browser has none, the download is offered.
- With reduced motion it fades. Without WebGL2 it is a plain frosted pane.

Source: https://liquidglasskit.vercel.app/docs/quick-look
