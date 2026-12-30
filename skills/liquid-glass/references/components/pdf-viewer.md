<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPdfViewer

> A PDF to read on your page: its sheets go by under a bar of glass that turns pages, zooms and finds. Its words can be selected and its links work.

```tsx
'use client'

import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'

// pdf.js is only fetched once there is a document to open, and its worker is a file of your own site.
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}

// Scroll: the sheets go by under the glass. Write a number in the bar to go there, press the glass to find a word,
// and zoom with two fingers or with Ctrl or Cmd and the wheel. The words can be selected, and the links work.
export default function Demo() {
  return <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="Five days in Harbour Town" className="max-w-lg" />
}
```

**Use it for**

- A document that is there as a PDF and is to be read here: a guide, a contract, an invoice.
- Reading beside something else: a form, a list of chapters, a conversation.

**Not for**

- Words you have as words: show them as a page. That is easier to read on a phone and for a screen reader.
- A file to take away only: a link with File Card is enough.
- Pictures to look at closely: use Lightbox.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/pdf-viewer.json
```

The code on this page also uses pdfjs-dist:

```bash
npm install pdfjs-dist
```

> It does not read PDFs by itself: your app installs pdf.js for that, with `pnpm add pdfjs-dist@6.5.438`, the version it is tested with, and hands it over in `load`. pdf.js is about 136 kB, and its worker 378 kB, both compressed. They are only fetched when a document is opened. The bars are UI SDK's Toolbar, so it needs `@ui-sdk/core` and `@ui-sdk/react` too, which the install command adds.

## Usage

```tsx
import type { GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'

export async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
```

```tsx
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { openPdf } from './open-pdf'

<GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="The guide" className="h-[36rem]" />
```

The worker is a file of your own site: the line with `workerSrc` puts it there, in Vite, Next.js and most others, and nothing is fetched from another server.

It has the width of its place, and a height of 32rem until you give it one. In a flex column that scrolls, a height of yours needs `shrink-0` beside it. Only the sheets in sight and the next ones are drawn, so a long document costs no more than a short one.

## Examples

### With a download

```tsx
'use client'

import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

// pdf.js is only fetched once there is a document to open, and its worker is a file of your own site.
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}

// More tools in its bar, and a whole sheet at a time. What has no room in the bar goes into its menu.
export default function Demo() {
  return (
    <GlassPdfViewer
      src="/guide.pdf"
      load={openPdf}
      defaultZoom="page"
      aria-label="Five days in Harbour Town"
      actions={
        <GlassToolbarButton asChild label="Download" icon={<DownloadIcon />}>
          <a href="/guide.pdf" download="five-days-in-harbour-town.pdf" />
        </GlassToolbarButton>
      }
      className="max-w-xl"
    />
  )
}

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14" />
  </svg>
)
```

`actions` are more of Toolbar's parts, after its own. What has no room in the bar is in the menu of its dots.

### Beside its chapters

```tsx
'use client'

import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'

// pdf.js is only fetched once there is a document to open, and its worker is a file of your own site.
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}

const chapters = ['Cover', 'What is in it', 'The harbour', 'The old streets', 'Boats and prices', 'Where to eat']

// One number between the two: a chapter that is chosen is gone to, and the list follows what is read.
export default function Demo() {
  const [page, setPage] = useState(1)
  return (
    <div className="flex w-full max-w-3xl flex-col gap-4 sm:flex-row">
      <GlassListbox
        aria-label="Chapters"
        options={chapters.map((label, i) => ({ value: String(i + 1), label, trailing: String(i + 1) }))}
        value={String(page)}
        onValueChange={(value) => setPage(Number(value))}
        className="w-full sm:w-56"
      />
      <GlassPdfViewer src="/guide.pdf" load={openPdf} page={page} onPageChange={setPage} aria-label="Five days in Harbour Town" className="h-96 sm:flex-1" />
    </div>
  )
}
```

This example also uses Listbox:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/listbox.json
```

One number for both. `onPageChange` runs as another sheet comes to be read, by scrolling too, and a new `page` is gone to.

## Passwords, and files from elsewhere

A document with a password asks for it, and `load` runs again with what was written. `src` is whatever your `load` takes: an address, or a file that was just chosen. Another `src` is another document, and `null` is none yet. `load` is also given a `signal`, which is aborted when nobody waits for the document any more.

```tsx
<GlassPdfViewer
  src={file}
  load={async ({ src, password }) => {
    const pdf = await import('pdfjs-dist')
    pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
    return pdf.getDocument({ data: await src.arrayBuffer(), password }).promise
  }}
/>
```

> A PDF from another address is fetched by the reader's browser, so that server has to allow your site (CORS). For fonts that are not in the file, and for Chinese, Japanese and Korean, give pdf.js its `standardFontDataUrl` and `cMapUrl`, copied from the package to your own site.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `S \| null` | — | The document: its address, or whatever your `load` takes. |
| `load` | `(request) => Promise<GlassPdfDocument>` | — | Opens it with pdf.js. Gets `src`, the `password` that was written, and a `signal`. |
| `page` | `number` | — | The sheet that is read, from 1. `defaultPage` to begin with, `onPageChange` to know: a `page` of yours has to follow it. |
| `zoom` | `'width' \| 'page' \| number` | `'width'` | As wide as there is room, a whole sheet, or a number: 1 is its size on paper. The first two go by the sheet that is read when they are chosen. `defaultZoom` to begin with, `onZoomChange` to know. |
| `minZoom, maxZoom` | `number` | `0.25, 5` | How far out and how near it goes. |
| `controls` | `boolean` | `true` | The bar over the sheets. |
| `actions` | `ReactNode` | — | More of Toolbar's parts in that bar. |
| `onLoad` | `(document) => void` | — | Runs once it is open, with pdf.js's document: its number of pages, its title, its outline. |
| `onError` | `(error) => void` | — | Runs when it cannot be opened. The reader says so and offers another try. |
| `labels` | `GlassPdfViewerLabels` | — | Its words, all of them. |
| `locale` | `string` | `<html lang>` | The language of numbers. |
| `aria-label` | `string` | `'Document'` | What it is, for a screen reader. |
| `className` | `string` | — | On the whole: its width, its height (`h-[32rem]` by default) and its corners. |

## Accessibility

- The words of a sheet are there as words, over its picture: a screen reader reads them, and they can be selected and copied. A scan is only a picture: it has none.
- The reader is one stop for Tab, and the browser's own keys scroll it. In it `+` and `-` zoom, `0` fits the width.
- Ctrl F or Cmd F in the reader opens its own search, for the browser's finds only sheets that are drawn. Enter goes to the next match, Shift Enter to the one before, Escape closes it. Capitals and accents make no difference.
- Links in the document are links: one inside it goes to its sheet, one that leads away opens a new tab.
- With reduced motion it is at its new place at once. Without WebGL2 the bars are plain frosted ones.

Source: https://liquidglasskit.vercel.app/docs/pdf-viewer
