import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'

import guide from './glass-pdf-viewer-guide.pdf?url'

// pdf.js is only fetched once there is a document to open. (Its worker is a file of this site, and no other's.)
async function openPdf({ src, password }: GlassPdfRequest) {
  const [pdf, worker] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')])
  pdf.GlobalWorkerOptions.workerSrc = worker.default
  return pdf.getDocument({ url: src, password }).promise
}

// Scroll: the sheets go by under the glass. Write a number in the bar to go there, press the glass to find a word,
// and zoom with two fingers or with Ctrl or Cmd and the wheel. The words can be selected, and the links work.
export default function Demo() {
  return <GlassPdfViewer src={guide} load={openPdf} aria-label="Five days in Harbour Town" className="max-w-lg" />
}
