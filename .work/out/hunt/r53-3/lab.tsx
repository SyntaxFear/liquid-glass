// A science lab's wall: the room's controls in a sheet from below, the protocols one leafs through, a clock, a talk to follow in a sheet.
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = (ms: number) => new Promise((r) => setTimeout(r, ms))
async function openPdf({ src, password, signal }: GlassPdfRequest<string>) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  signal?.addEventListener('abort', () => log('dropped', src))
  await later(src.includes('slow') ? 1500 : 100)
  if (src.includes('lost')) throw new Error('lost')
  return pdf.getDocument({ url: '/guide.pdf', password }).promise
}
const TALK = Array.from({ length: 30 }, (_, i) => ({ time: i * 3, text: `Sentence ${i + 1} of the talk on salt` }))
export function Lab() {
  const [sheet, setSheet] = useState<null | 'room' | 'talk'>(null)
  const [heat, setHeat] = useState(21), [fan, setFan] = useState(false), [at, setAt] = useState(0)
  const [doc, setDoc] = useState<string | null>(null), [tab, setTab] = useState('read'), [page, setPage] = useState(1)
  return <div className="flex min-h-dvh flex-col gap-4 p-4">
    <div className="flex flex-wrap items-center gap-4"><GlassFlipClock seconds size="sm" /><GlassButton onClick={() => setSheet('room')}>Room {heat}°</GlassButton><GlassButton onClick={() => setSheet('talk')}>The talk</GlassButton><span data-testid="s">{fan ? 'fan' : 'still'} {at}</span></div>
    <GlassTabs aria-label="Desk" value={tab} onValueChange={setTab} options={[{ value: 'read', label: 'Read' }, { value: 'list', label: 'List' }]} />
    <div style={{ display: tab === 'read' ? undefined : 'none' }}><GlassPdfViewer src={doc} load={openPdf} page={page} onPageChange={(p) => { log('page', p); setPage(p) }} onLoad={() => log('open', doc)} onError={() => log('error', doc)} aria-label="Protocol" className="h-96" /></div>
    <GlassPanel className="p-1.5"><GlassItemGroup>{['salt', 'slow', 'lost'].map((d) => <GlassItem key={d} title={`Protocol ${d}`} onClick={() => { setDoc(d); setPage(1) }} />)}</GlassItemGroup></GlassPanel>
    <GlassSheet side="bottom" open={!!sheet} onOpenChange={(o) => { log('sheet', o); if (!o) setSheet(null) }}><GlassSheetContent><GlassSheetTitle>{sheet === 'talk' ? 'The talk' : 'The room'}</GlassSheetTitle><GlassSheetBody>
      {sheet === 'talk' ? <GlassLyrics lines={TALK} value={at} onValueChange={setAt} variant="bare" className="h-80" /> : <GlassControlCenter variant="bare" aria-label="Room" className="w-full"><GlassControlSlider label="Heat" icon={<b>H</b>} min={15} max={28} value={heat} format={(v) => `${v} degrees`} onValueChange={setHeat} onValueCommit={(v) => log('heat', v)} /><GlassControlToggle columns={3} rows={2} label="Fan" description={fan ? 'Turns' : 'Still'} icon={<b>F</b>} pressed={fan} onPressedChange={async (v) => { log('fan', v); setFan(v) }} /></GlassControlCenter>}
    </GlassSheetBody></GlassSheetContent></GlassSheet>
  </div>
}
