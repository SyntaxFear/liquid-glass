<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassAttachment

> A file or a picture that goes with a message or a question: a tile or a row, with a ring while it is on its way. In a group a picture opens in a Lightbox.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'

/** A flat picture where you would have a photo. */
const picture = (shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90">${shapes}</svg>`)}`

const all = [
  {
    file: { name: 'Harbour in the evening.jpg', size: 2_400_000 },
    alt: 'A harbour in the evening',
    src: picture('<path fill="#f6b38b" d="M0 0h120v90H0z"/><circle cx="84" cy="34" r="10" fill="#fff1c9"/><path fill="#b0607a" d="m0 54 22-20 16 14 20-22 28 28 34-14v20H0z"/><path fill="#2f6f8f" d="M0 58h120v32H0z"/><path fill="#fdf6ea" d="M44 38v26h18c-2-12-9-22-18-26z"/><path fill="#c8402f" d="M30 66h38c-3 6-7 8-11 8H41c-6 0-9-3-11-8z"/>'),
  },
  {
    file: { name: 'The street.png', size: 1_100_000 },
    alt: 'Three houses on a street',
    src: picture('<path fill="#a9d6e5" d="M0 0h120v90H0z"/><path fill="#d9a441" d="M6 36h34v42H6z"/><path fill="#c8553d" d="M40 26h38v52H40z"/><path fill="#588b8b" d="M78 34h36v44H78z"/><path fill="#fdf6ea" d="M13 44h8v10h-8zm14 0h8v10h-8zm20-8h8v10h-8zm15 0h8v10h-8zm22 8h8v10h-8zm15 0h8v10h-8z"/><path fill="#3a2417" d="M18 62h10v16H18zm36-10h11v26H54zm36 12h11v14H90z"/><path fill="#6b7f5a" d="M0 78h120v12H0z"/>'),
  },
  { file: { name: 'Boarding passes, Ana and Mateo, Tbilisi to Lisbon.pdf', size: 312_000 } },
]

// Press a picture: it flies up, and the arrow keys go on to the next one. The cross takes something away,
// and so does Delete: it goes, the rest closes up, and the focus is on what stands there now.
export default function Demo() {
  const [files, setFiles] = useState(all)
  return (
    <div className="flex min-h-36 w-full max-w-md items-center justify-center text-neutral-900 dark:text-white">
      {files.length ? (
        <GlassAttachmentGroup aria-label="Attachments">
          {files.map((one) => (
            <GlassAttachment key={one.file.name} {...one} onRemove={() => setFiles((before) => before.filter((other) => other !== one))} />
          ))}
        </GlassAttachmentGroup>
      ) : (
        <GlassButton size="sm" onClick={() => setFiles(all)}>
          Bring them back
        </GlassButton>
      )}
    </div>
  )
}
```

**Use it for**

- Files that go with what somebody is writing, over the field.
- Pictures and files in a message.

**Not for**

- Choosing and dropping files, with a list of them: use File Upload.
- A gallery: use Lightbox with a layout of your own.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/attachment.json
```

> The ring is GlassProgressCircle and the pictures open in a GlassLightbox, so Attachment needs `@ui-sdk/core` and `@ui-sdk/react`; UI SDK has no such part. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'

<GlassAttachmentGroup aria-label="Attachments">
  {files.map(({ id, file, status, progress }) => (
    <GlassAttachment
      key={id}
      file={file}
      status={status}
      progress={progress}
      onRetry={() => send(id)}
      onRemove={() => remove(id)}
    />
  ))}
</GlassAttachmentGroup>

<GlassAttachment file={{ size: 2400000, name: 'Map.pdf' }} href="/map.pdf" download />
```

`file` is a `File` of the browser's, or what your server knows of one: `{ name, type, size }`, with `src` for its picture. A picture is a tile and everything else a row, both 64 px tall, so they stand in one line. It has no glass: on the page a file lies on a thin white plate, on glass on a soft fill of the text's colour. So it is right on the page, in a card of glass and in a field.

A group with `layout="strip"` is one line that scrolls sideways and fades where there is more, for over a field: what is added comes into sight. With `onRemove` a cross stands on the corner; what is taken away goes softly, the rest closes up, and the focus is on what stands there now.

## Examples

### On its way, and failed

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassAttachment, GlassAttachmentGroup, type GlassAttachmentProps } from '@/components/liquid-glass/glass-attachment'

const tower = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 80 80"><path fill="#cfe3ee" d="M0 0h80v80H0z"/><path fill="#7a9bb0" d="m0 60 24-34 16 18 14-22 26 38v20H0z"/><path fill="#6d5a45" d="M33 26h16v54H33z"/><path fill="#4d3f30" d="M31 22h20v6H31zm7 14h6v8h-6z"/></svg>')}`

type File = Pick<GlassAttachmentProps, 'status' | 'progress'>

// Press the one that failed: the ring fills, and when it is full its veil goes. Until anybody knows how far
// it is, the ring runs round.
export default function Demo() {
  const [picture, setPicture] = useState<File>({ status: 'failed' })
  const [table, setTable] = useState<File>({ status: 'failed' })
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearInterval), [])
  const send = (set: (file: File) => void) => {
    let progress = 0
    set({ status: 'uploading', progress })
    const timer = window.setInterval(() => {
      progress = Math.min(1, progress + 0.07)
      set(progress < 1 ? { status: 'uploading', progress } : {})
      if (progress === 1) clearInterval(timer)
    }, 120)
    timers.current.push(timer)
  }
  return (
    <GlassAttachmentGroup aria-label="On their way" className="w-full max-w-lg justify-center text-neutral-900 dark:text-white">
      <GlassAttachment file={{ name: 'Tower in Mestia.jpg' }} src={tower} status="uploading" progress={0.6} />
      <GlassAttachment file={{ name: 'Tower, from the back.jpg' }} src={tower} status="uploading" />
      <GlassAttachment file={{ name: 'Tower at noon.jpg' }} src={tower} {...picture} onRetry={() => send(setPicture)} />
      <GlassAttachment file={{ name: 'The walk.gpx', size: 48_000 }} variant="tile" />
      <GlassAttachment file={{ name: 'Insurance.pdf', size: 860_000 }} status="uploading" progress={0.35} />
      <GlassAttachment file={{ name: 'Who pays for what.xlsx', size: 48_000 }} errorLabel="No signal" {...table} onRetry={() => send(setTable)} />
    </GlassAttachmentGroup>
  )
}
```

`progress` goes from 0 to 1; without one the ring runs round. When `status` is taken away the ring closes and its veil goes. A failed one has a button where there is an `onRetry`; `errorLabel` can say why, and the tooltip says all of it where a row has to cut it. Pressed, the button goes and the focus stays on its file.

### In a conversation

```tsx
'use client'

import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassLightbox } from '@/components/liquid-glass/glass-lightbox'
import { GlassMessage } from '@/components/liquid-glass/glass-message'

/** Flat pictures where you would have photos. */
const picture = (shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90">${shapes}</svg>`)}`
const pass = picture('<path fill="#bfe0ea" d="M0 0h120v90H0z"/><circle cx="94" cy="20" r="8" fill="#fff4d2"/><path fill="#8fb3c4" d="m0 58 24-30 16 18 20-32 26 36 14-14 20 24v30H0z"/><path fill="#fff" d="m60 14 9 13-6-1-4 4-5-5-3 3z"/><path fill="#5d8a6b" d="M0 64c30-10 80 8 120-4v30H0z"/>')
const hut = picture('<path fill="#1f2a4d" d="M0 0h120v90H0z"/><path fill="#2c3a66" d="m0 60 30-28 20 16 22-26 48 38v30H0z"/><circle cx="96" cy="18" r="7" fill="#fdf0c8"/><path fill="#16321f" d="M0 68h120v22H0z"/><path fill="#6d4a35" d="M42 50h36v22H42z"/><path fill="#8a3b2c" d="m36 50 24-16 24 16z"/><path fill="#fdf0c8" d="M54 56h12v16H54z"/>')

// The pictures of two messages stand in one Lightbox, put around the whole conversation: press one, and
// the arrow keys go on to the other. The file is a link.
export default function Demo() {
  return (
    <GlassLightbox>
      <div className="w-full max-w-md">
        <GlassMessage
          name="Kwame Mensah"
          avatar={<GlassAvatar name="Kwame Mensah" aria-hidden />}
          time="17:20"
          attachments={
            <GlassAttachmentGroup>
              <GlassAttachment file={{ name: 'IMG_2041.jpg' }} src={pass} alt="The pass, with a little snow" className="h-36 w-48" />
            </GlassAttachmentGroup>
          }
        >
          The pass is behind us.
        </GlassMessage>
        <GlassMessage
          from="me"
          time="17:32"
          status="sent"
          attachments={
            <GlassAttachmentGroup>
              <GlassAttachment file={{ name: 'IMG_0077.jpg' }} src={hut} alt="The hut at night" size="lg" />
              <GlassAttachment file={{ name: 'Beds for three.pdf', size: 86_000 }} href="#beds" />
            </GlassAttachmentGroup>
          }
        >
          And this is where you sleep
        </GlassMessage>
      </div>
    </GlassLightbox>
  )
}
```

This example also uses Avatar and Message:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/message.json
```

A group goes into a message's `attachments`. It brings a Lightbox for its own pictures. Put one `GlassLightbox` around the whole conversation, and the arrow keys go through all of them. A size of yours (`className="h-36 w-48"`) takes the place of the tile's.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `file` | `File \| { name, type?, size? }` | — | The file, or its name, type and size in bytes. |
| `src` | `string` | — | Its picture, where it is not in the `File` itself: one on your server, the first page of a document. |
| `alt` | `string` | — | For a picture: what it shows. Default: the file's name. |
| `caption` | `ReactNode` | — | For a picture: a line under it when it is open. |
| `variant` | `'tile' \| 'row'` | — | A square, or a row with its name, kind and size. Default: a tile for a picture, a row for a file. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tiles of 48, 64 or 128 px, rows of 48, 64 or 64. |
| `status` | `'uploading' \| 'failed'` | — | Where it is. Left out, it is there. |
| `progress` | `number` | — | How much of it is there, from 0 to 1. Without it the ring runs round. |
| `href / download` | `string / boolean \| string` | — | A file that is a link, and whether it is saved. |
| `onClick` | `(event) => void` | — | Without `href` it is a button. A picture in a group then no longer opens by itself. |
| `onRemove` | `() => void` | — | Takes it away: a cross on its corner; Delete and Backspace do the same. |
| `onRetry` | `() => void` | — | Sends one that failed again. |
| `uploadingLabel / errorLabel / retryLabel / removeLabel` | `string` | `'Uploading' / 'Not uploaded' / 'Retry' / 'Remove'` | The words it brings itself. Write them in the page's language. |
| `locale` | `string` | — | The language of its size and its percentage. Default: the page's. |
| `GlassAttachmentGroup layout` | `'wrap' \| 'strip'` | `'wrap'` | As many lines as it takes, or one that scrolls sideways. |
| `GlassAttachmentGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The size of what is in it, where that gives none. |
| `GlassAttachmentGroup lightbox` | `boolean` | `true` | Whether a press on a picture opens it. Only a tile does, not a `row`, and not before it is there. |

## Accessibility

- A group is a list, and one tab stop: the arrow keys, Home and End go from one control in it to the next. Name it with `aria-label`.
- The whole name of a file is read out, also where it is cut. The ring is a `progressbar` with the file's name, and a failure is said once.
- When the last one is taken away, put the focus where it belongs, in the field under them: the group is gone.
- With reduced motion things only fade. There is no glass in it but the tooltip's with a file's name, so it looks the same without WebGL2.

Source: https://liquidglasskit.vercel.app/docs/attachment
