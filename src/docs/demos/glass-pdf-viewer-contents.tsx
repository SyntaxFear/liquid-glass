import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'

import guide from './glass-pdf-viewer-guide.pdf?url'

// pdf.js is only fetched once there is a document to open. (Its worker is a file of this site, and no other's.)
async function openPdf({ src, password }: GlassPdfRequest) {
  const [pdf, worker] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')])
  pdf.GlobalWorkerOptions.workerSrc = worker.default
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
      <GlassPdfViewer src={guide} load={openPdf} page={page} onPageChange={setPage} aria-label="Five days in Harbour Town" className="h-96 sm:flex-1" />
    </div>
  )
}
