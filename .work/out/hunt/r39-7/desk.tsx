import { useEffect, useState } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
const w = window as any
function useScreen(first: any) { const [s, set] = useState<any>(() => w.S ?? first); const put = (x: any) => set((was: any) => ({ ...was, ...(typeof x === 'function' ? x(was) : x) })); useEffect(() => { w.S = s; w.put = put }, [s]); return [s, put] as const }

async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
type F = { id: string; name: string; size: string; src?: string; children?: F[] }
const text = (t: string) => `data:text/plain,${encodeURIComponent(t)}`
const files: F[] = [
  { id: 'trip', name: 'Trip', size: '', children: [{ id: 'guide', name: 'Guide.pdf', size: '80 KB', src: 'guide.pdf' }, { id: 'again', name: 'Guide, a copy.pdf', size: '80 KB', src: './guide.pdf' }] },
  { id: 'old', name: 'Old', size: '', children: [] },
  { id: 'gone', name: 'Lost.pdf', size: '2 KB', src: 'no-such.pdf' },
]
const columns: GlassTreeTableColumn<F>[] = [{ accessor: 'name', header: 'Name' }, { accessor: 'size', header: 'Size', align: 'end', width: 80 }]
const NOTES = [{ name: 'Notes.txt', size: 90, src: text('Boat at six.\nBread for the jeep.') }, { name: 'Harbour.svg', size: 900, src: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="#f6b38b" d="M0 0h900v600H0z"/><path fill="#2f6f8f" d="M0 350h900v250H0z"/></svg>')}` }]
/** An app of one screen: files at the side, the reader in the middle, a clock with seconds and the charge over a photo. */
export const Desk = () => {
  const [s, put] = useScreen({ file: 'guide', page: 1, zoom: 'width', open: ['trip'], late: false, seconds: false, charge: 0.5 })
  const [index, setIndex] = useState(0)
  const file = files.flatMap((f) => [f, ...(f.children ?? [])]).find((f) => f.id === s.file)
  return <div className="relative isolate bg-[linear-gradient(160deg,#8ec5ff,#ffd6a5_45%,#ff8fab)] p-5 text-neutral-900 dark:bg-[linear-gradient(160deg,#14213d,#3a0ca3_45%,#0b525b)] dark:text-white">
    {s.late && <p className="mb-4 rounded-2xl bg-white/80 p-4 text-neutral-900">You are offline.</p>}
    <div className="flex flex-wrap items-start gap-5">
      <aside className="flex w-80 max-w-full flex-col gap-4">
        <GlassCard className="flex items-center justify-between gap-4 p-4"><GlassFlipClock size="sm" seconds={s.seconds} at={s.seconds ? undefined : '2026-12-29T10:00Z'} timeZone="Asia/Tbilisi" hour12={false} label="Tbilisi" /></GlassCard>
        <GlassTreeTable aria-label="Files" columns={columns} data={files} expanded={s.open} onExpandedChange={(open) => put({ open })} loadChildren={() => new Promise((r) => setTimeout(() => r([{ id: 'n1', name: 'Letter.txt', size: '1 KB' }]), 600))} className="max-h-72" />
        <div className="flex flex-wrap gap-2">{['guide', 'again', 'gone'].map((id) => <GlassButton key={id} size="sm" onClick={() => put({ file: id, page: 1 })}>{id}</GlassButton>)}<GlassButton size="sm" onClick={() => put({ late: !s.late })}>Notice</GlassButton><GlassButton size="sm" onClick={() => put({ seconds: !s.seconds })}>Seconds</GlassButton><GlassButton size="sm" onClick={() => put({ charge: s.charge > 0.2 ? 0.1 : 0.9 })}>Charge</GlassButton></div>
        <GlassQuickLook files={NOTES} index={index} onIndexChange={setIndex}><div className="flex gap-3">{NOTES.map((n, i) => <GlassQuickLookItem key={n.name} index={i} />)}</div></GlassQuickLook>
        <GlassCard className="self-start p-4"><GlassBattery size="lg" value={s.charge} max={1} label="Laptop" /></GlassCard>
      </aside>
      <GlassPdfViewer src={file?.src} load={openPdf} page={s.page} onPageChange={(page) => put({ page })} zoom={s.zoom} onZoomChange={(zoom) => put({ zoom })} aria-label={file?.name} className="h-[36rem] w-full max-w-2xl" />
    </div>
  </div>
}
