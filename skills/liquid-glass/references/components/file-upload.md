<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFileUpload

> A well of frosted glass for files. Carry one over it and the glass swells and leans after the pointer; let go, and the files stand under it as rows on a panel of glass, each on its way by itself.

```tsx
'use client'

import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

/** A flat picture where you would have a photo: the sea, a hill and the sun. */
const picture = (sky: string, sea: string, hill: string, sun: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${sky}" d="M0 0h80v80H0z"/><circle cx="56" cy="26" r="9" fill="${sun}"/><path fill="${hill}" d="M0 58 26 30l20 22 10-9 24 21v16H0z"/><path fill="${sea}" d="M0 60h80v20H0z"/></svg>`
const file = (name: string, type: string, size: number, content = '') => new File([content.padEnd(size)], name, { type })

const papers = [
  file('Old harbour from the ferry.jpeg', 'image/svg+xml', 2_400_000, picture('#f6b38b', '#2f6f8f', '#7b4b3a', '#ffe08a')),
  file('Boarding passes, Ana and Mateo, Tbilisi to Lisbon.pdf', 'application/pdf', 312_000),
  file('Budget.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 48_000),
]

/** The server: it takes a few seconds, and loses the budget the first time. */
let lost = false
const send = (file: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<void>((done, fail) => {
    let share = 0
    const timer = setInterval(() => {
      share += 0.01 + Math.random() * 0.03
      if (share < 1 && !(file.name === 'Budget.xlsx' && !lost && share > 0.5)) return onProgress(share)
      clearInterval(timer)
      if (share >= 1) return done()
      lost = true
      fail('The connection was lost')
    }, 110)
    signal.addEventListener('abort', () => clearInterval(timer))
  })

// Carry files over the well: the glass swells and leans after the pointer, and its line runs. Let go,
// and they stand under it, each on its way. A long name is cut in the middle, so its ending is always
// there; × stops a file or takes it away, and Retry sends one that failed again.
// Press the well for the browser's own picker, or paste a picture while the focus is in it.
export default function Demo() {
  return <GlassFileUpload multiple accept="image/*,.pdf,.xlsx,.csv" maxSize={10_000_000} hint="Pictures, PDF and tables, up to 10 MB" upload={send} defaultValue={papers} />
}
```

**Use it for**

- Files that go with something: papers for a booking, receipts, pictures of a flat.
- One picture of a person or a team (`variant="avatar"`).
- A place with no room for a well: a button and its rows (`variant="button"`).

**Not for**

- Choosing the part of a picture that shows: use Image Cropper, after this.
- Files that belong to a message: use Attachment.
- One long task with nothing to choose: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/file-upload.json
```

> The behaviour (the picker, drops and pastes, the checks, the native input a form reads, the keys of the list and what a screen reader is told) comes from UI SDK's File Input, so File Upload needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

const send = (file: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<string>((done, fail) => {
    const request = new XMLHttpRequest()
    request.upload.onprogress = (event) => onProgress(event.loaded / event.total)
    request.onload = () => (request.status < 300 ? done(request.responseText) : fail('The server did not take it'))
    request.onerror = () => fail('The connection was lost')
    signal.addEventListener('abort', () => request.abort())
    request.open('POST', '/files')
    request.send(file)
  })

<GlassFileUpload
  multiple
  accept="image/*,.pdf"
  maxSize={10_000_000}
  hint="Pictures and PDF, up to 10 MB"
  upload={send}
  onUploaded={(id, file) => add({ id, name: file.name })}
/>
```

Three files are sent at a time and the rest wait. × stops one that is on its way (`signal`) or takes one away, and a file that failed has Retry; a string that `upload` rejects with is what its row says. Taking the whole of it off the page stops what is left. A file that does not go in is named under the well with the reason. The glass is Input's, so a well and a field stand in one form as one material.

## Examples

### In a form

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'

// Without `upload` the files go with the form, under the field's name. Press Send with none: the
// field shakes and says so. Three at most, each up to 2 MB: what does not fit is named under the well
// with the reason, and what does goes in all the same. `size="sm"` is the well as one row.
export default function Demo() {
  return (
    <GlassForm
      className="max-w-96"
      onSubmit={async ({ papers }: { papers: File | File[] }) => {
        // Here they are, with every other value of the form: `papers` is a File, or an array of them.
        await new Promise((done) => setTimeout(done, 400 * [papers].flat().length))
      }}
    >
      <GlassField name="papers">
        <GlassFieldLabel>Papers for the guide</GlassFieldLabel>
        <GlassFileUpload size="sm" multiple required accept=".pdf,image/*" maxFiles={3} maxSize={2_000_000} hint="PDF or pictures, up to 2 MB" className="w-full" />
        <GlassFieldHint>Passports, insurance, the booking: three at most.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Add one paper at least.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Sent. Kofi has them now." className="ps-4" />
        <GlassFormSubmit className="ms-auto">Send</GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

This example also uses Form:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json
```

Without `upload` the files go with the form, as a file input's do: under `name`, or the name of the Field around it. `required`, the Field's label and its errors work as with any field. Give it one or the other: with both, each file is sent twice.

### One picture

```tsx
'use client'

import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="#f2c14e" d="M0 0h80v80H0z"/><path fill="#3b2417" d="M22 36c0-16 8-23 18-23s18 7 18 23v24H22z"/><path fill="#f1c9a5" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="#f1c9a5"/><path fill="#3b2417" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="#2f6f8f" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>',
)}`

/** The server: it takes two seconds. */
const send = (_: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<void>((done) => {
    let share = 0
    const timer = setInterval(() => {
      share += 0.05
      if (share < 1) return onProgress(share)
      clearInterval(timer)
      done()
    }, 100)
    signal.addEventListener('abort', () => clearInterval(timer))
  })

// One picture in a round well. Press it, or drop a picture on it: it takes the place of the one there
// is, and the rim of its glass fills while it is sent. × gives the old one back.
// The other has none yet.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-6 gap-y-10">
      <GlassFileUpload variant="avatar" size="lg" src={portrait} hint="Ana Beridze, guide" maxSize={5_000_000} upload={send}>
        Change Ana's picture
      </GlassFileUpload>
      <GlassFileUpload variant="avatar" size="lg" hint="A picture of the boat, up to 5 MB" maxSize={5_000_000} upload={send}>
        Choose a picture of the boat
      </GlassFileUpload>
    </div>
  )
}
```

`src` is the picture there is now. A new one stands in its place at once, and the rim of the glass fills while it is sent. To have the part of it chosen first, open an Image Cropper from `onValueChange`: its page shows how.

### A button alone

```tsx
'use client'

import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

const receipt = new File([''.padEnd(84_000)], 'Fish house, 8 May.pdf', { type: 'application/pdf' })

// Where there is no room for a well: `variant="button"` is a GlassButton and the rows under it. Files
// can be dropped on it and pasted all the same.
export default function Demo() {
  return (
    <section className="w-full max-w-sm">
      <h3 className="text-[17px] leading-6 font-semibold text-neutral-900 dark:text-white">Dinner in Batumi</h3>
      <p className="mt-0.5 mb-4 text-sm leading-5 text-neutral-600 dark:text-neutral-400">Shared by Mateo, Yuki and Ana. 186 GEL</p>
      <GlassFileUpload variant="button" multiple accept="image/*,.pdf" hint="Receipts, up to 5 MB" maxSize={5_000_000} defaultValue={[receipt]} className="w-full" />
    </section>
  )
}
```

`list={false}` leaves the rows out, for a list of your own. Its parts are in `glass-file.tsx`, and they take a File or what your server knows of one:

```tsx
import { GlassFileName, GlassFileThumb, formatFileSize } from '@/components/liquid-glass/glass-file'

<li className="flex items-center gap-3">
  <GlassFileThumb file={{ name: ticket.name }} src={ticket.picture} />
  <div className="min-w-0">
    <GlassFileName name={ticket.name} />
    <span>{formatFileSize(ticket.size)}</span>
  </div>
</li>
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `upload` | `(file: File, { signal, onProgress }) => Promise<Result>` | — | Sends one file. Tell `onProgress` how far it is (0 to 1), stop when `signal` aborts, and settle when the file is there. A string it rejects with is the row's message. |
| `onUploaded` | `(result: Result, file: File) => void` | — | Runs with what `upload` returned, once a file is there. |
| `accept` | `string \| string[]` | — | What goes in, as the native attribute: `image/*`, `.pdf`. An `avatar` takes pictures by default. |
| `multiple` | `boolean` | `false` | More than one file. Without it a new one takes the place of the last. |
| `maxFiles` | `number` | — | How many in all. |
| `minSize / maxSize` | `number` | — | The smallest and the largest file, in bytes. |
| `validate` | `(file: File) => string \| null` | — | A check of your own: what it returns is the reason the file is left out, written after its name. |
| `value / defaultValue / onValueChange` | `File[]` | — | The files, when they are yours to keep, or the first ones; and the change, with what came and what went (`details.added`, `details.removed`). |
| `name` | `string` | — | The form sends the files under this name. |
| `variant` | `'well' \| 'button' \| 'avatar'` | `'well'` | A well, a Button alone, or a round well for one picture. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | A well of 64 px (one row), 160 or 224; a button of 32, 40 or 48; a picture of 64, 96 or 128. |
| `children` | `ReactNode` | `'Drop files here, or choose them'` | What it says. For one file, that is without `multiple`, `Drop a file here, or choose one`; on a button and where there is no mouse to drop with `Choose files` or `Choose a file`. On an `avatar` only a screen reader says it: `Choose a picture`. |
| `hint` | `ReactNode` | — | A quiet line under it: what may go in. |
| `icon` | `ReactNode` | — | An icon of yours in place of the arrow, or of the camera. |
| `src` | `string` | — | `avatar`: the picture there is now. |
| `list` | `boolean` | `true` | Show the files as rows. |
| `dropTarget` | `'element' \| 'document'` | `'element'` | Where drops are taken: on the component, or anywhere on the page. |
| `pasteTarget` | `'document' \| string \| Element` | — | Where else pastes are taken; while the focus is in it they always are. |
| `shake` | `boolean` | `true` | Shake as Input does when a required file is missing or one cannot go in. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `locale` | `string` | — | The language of sizes and percentages. Default: the page's (`<html lang>`). |
| `dropLabel / refuseLabel` | `string` | `'Let go to add' / 'This cannot go here'` | What the well says while files are over it. |
| `rejectLabel` | `(file: File, reason: string) => string` | — | Why a file was left out, in your words. `reason` is `file-type`, `file-too-large`, `file-too-small`, `too-many-files` or what `validate` returned. |
| `rejectedLabel / closeLabel` | `(count: number) => string / string` | `'3 files were left out' / 'Close'` | The heading over several of those, and the button that closes them. |
| `waitingLabel / uploadingLabel / uploadedLabel / errorLabel` | `string` | `'Waiting' / 'Uploading' / 'Uploaded' / 'Not uploaded'` | How a file stands, on its row and for a screen reader. |
| `retryLabel / cancelLabel / removeLabel` | `string` | `'Retry' / 'Cancel' / 'Remove'` | A row's buttons. A screen reader says the file's name after them. |
| `className` | `string` | — | On the whole of it: its width (24rem by default, 12rem as an `avatar`). |
| `wellClassName` | `string` | — | On the glass: its height (`h-64`) and its corners (`rounded-*`). |
| `…` | `UI SDK File Input` | — | `required`, `disabled`, `directory`, `capture`, `form`, `onReject`, `announcement`, `controller`… |
| `GlassFileThumb file / src` | `{ name, type? } / string` | — | The picture that a file is, or the mark of its kind in the kind's colour. `src` is a picture from your server. Its size is a class (`size-16`; 40 px by default). |
| `GlassFileName name` | `string` | — | A name on one line, cut in its middle where there is no room, so its ending always shows. |

## Accessibility

- The whole well is one button: Tab reaches it, Enter and Space open the picker. Dropping is never the only way in.
- The rows are a list with one tab stop: the arrow keys, Home and End move along it, Delete or Backspace takes a file away, and Tab goes on to that row's buttons. When a row goes, the focus is on the next one.
- A screen reader hears how many files came and how many were left out, why, and when each one is there or has failed. Every bar is a `progressbar` named after its file.
- With reduced motion the glass stays where it is and the rows fade in; without WebGL2 it is a plain frosted well.

Source: https://liquidglasskit.vercel.app/docs/file-upload
