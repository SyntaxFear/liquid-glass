import { useState } from 'react'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
let asked: string[] = []
async function openPdf({ src, password, signal }: GlassPdfRequest) {
  asked.push(`${src}/${password ?? ''}`); signal.addEventListener('abort', () => asked.push(`${src} aborted`))
  if (src === 'lock' && password !== 'sea') throw Object.assign(new Error('No password given'), { name: 'PasswordException', code: password ? 2 : 1 })
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src === 'lock' ? './guide.pdf' : src }).promise
}
export function Two() {
  const [page, setPage] = useState(2); const [src, setSrc] = useState<string | null>('./guide.pdf'); const [n, setN] = useState(0)
  return <div className="grid gap-4 p-4 md:grid-cols-2"><div><GlassPdfViewer src={src} load={openPdf} aria-label="Left" page={page} onPageChange={setPage} /></div><div><GlassPdfViewer src="./guide.pdf" load={openPdf} aria-label="Right" defaultZoom="page" /></div>
    <p className="col-span-full flex flex-wrap gap-2">{[null, './guide.pdf', 'lock', './nothing.pdf'].map((s) => <button key={String(s)} onClick={() => setSrc(s)}>to {String(s)}</button>)}<button onClick={() => setPage(1)}>first</button><button onClick={() => setPage(3)}>third</button><button onClick={() => setN(n + 1)}>log</button><output data-out>{page} {asked.join(' ')}</output></p></div>
}
