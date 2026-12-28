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
