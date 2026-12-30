import { useState } from 'react'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
const openPdf = async ({ src }: any) => { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src }).promise as any }
const rows = ['A', 'B', 'C', 'D'].map((label) => ({ label, seats: Array.from({ length: 16 }, (_, i) => `${label}${i + 1}`) }))
const people = [{ value: 'a', label: 'Ana', children: ['b', 'c', 'd', 'e'].map((v) => ({ value: v, label: `P ${v}`, children: [{ value: v + 1, label: `Q ${v}` }] })) }]
const long = Object.fromEntries(Array.from({ length: 60 }, (_, i) => [`key${i}`, { n: i, words: 'some words '.repeat(i % 7) }]))
const make = (side: 'right' | 'bottom' | 'left') => function S() {
  const [open, setOpen] = useState(true), [out, setOut] = useState('')
  const say = (s: string) => setOut((o) => `${o} ${s}`)
  return <div><GlassButton onClick={() => setOpen(true)}>Open</GlassButton><p data-out="">{out}</p>
    <GlassSheet side={side} open={open} onOpenChange={(o) => { setOpen(o); say(o ? 'opened' : 'shut') }}><GlassSheetContent className={side === 'bottom' ? 'max-h-[80dvh]' : ''}><GlassSheetTitle>All</GlassSheetTitle><GlassSheetBody><GlassScrollProgress className="sticky top-0" /><div className="flex flex-col gap-6">
      <div data-n="seat"><GlassSeatPicker aria-label="Seats" rows={rows} onValueChange={(v) => say(`seats:${v.length}`)} /></div>
      <div data-n="stack"><GlassCardStack aria-label="Cards" className="min-h-48" onValueChange={(v) => say(`card:${v}`)}>{[1, 2, 3].map((k) => <div key={k}>Card {k}<GlassInput aria-label={`Note ${k}`} /></div>)}</GlassCardStack></div>
      <div data-n="sankey"><GlassSankeyChart aria-label="Flow" data={[{ from: 'A', to: 'B', value: 4 }, { from: 'A', to: 'C', value: 6 }]} onActiveChange={(a) => say(`flow:${a}`)} /></div>
      <div data-n="org"><GlassOrgChart aria-label="Org" items={people} onValueChange={(v) => say(`org:${v}`)} /></div>
      <div data-n="json"><GlassJsonViewer title="json" data={long} /></div>
      <div data-n="calc"><GlassCalculator onResult={(r) => say(`=${r}`)} /></div>
      <div data-n="watch"><GlassStopwatch aria-label="W" /></div>
      <div data-n="list"><GlassTransferList aria-label="L" options={Array.from({ length: 20 }, (_, i) => ({ value: String(i), label: `Thing ${i}` }))} onValueChange={(v) => say(`list:${v}`)} /></div>
      <div data-n="pdf"><GlassPdfViewer src="./guide.pdf" load={openPdf} className="h-96" /></div>
      <GlassQuickLook files={[{ name: 'a.txt', src: 'data:text/plain,hello' }, { name: 'b.txt', src: 'data:text/plain,world' }]}><GlassQuickLookItem index={0} /></GlassQuickLook>
    </div></GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet></div>
}
export const Right = make('right'), Bottom = make('bottom'), Left = make('left')
