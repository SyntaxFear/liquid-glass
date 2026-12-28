import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

import guide from './glass-pdf-viewer-guide.pdf?url'

// pdf.js is only fetched once there is a document to open. (Its worker is a file of this site, and no other's.)
async function openPdf({ src, password }: GlassPdfRequest) {
  const [pdf, worker] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')])
  pdf.GlobalWorkerOptions.workerSrc = worker.default
  return pdf.getDocument({ url: src, password }).promise
}

// More tools in its bar, and a whole sheet at a time. What has no room in the bar goes into its menu.
export default function Demo() {
  return (
    <GlassPdfViewer
      src={guide}
      load={openPdf}
      defaultZoom="page"
      aria-label="Five days in Harbour Town"
      actions={
        <GlassToolbarButton asChild label="Download" icon={<DownloadIcon />}>
          <a href={guide} download="five-days-in-harbour-town.pdf" />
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
