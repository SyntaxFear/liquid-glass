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
