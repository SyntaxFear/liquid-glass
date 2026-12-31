'use client'
import { useEffect, useState } from 'react'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const HOUR = 3_600_000
const flat = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><path fill="${c}" d="M0 0h720v1280H0z"/><circle cx="360" cy="500" r="200" fill="#fff8"/></svg>`)}`
const Share = ({ what, bare }: { what: string; bare?: boolean }) => <GlassShareSheet onOpenChange={(o) => log(`share ${what} ${o}`)}><GlassShareSheetTrigger asChild><GlassSoftButton size="lg" variant={bare ? 'bare' : 'quiet' as any}>Share</GlassSoftButton></GlassShareSheetTrigger><GlassShareSheetContent title={what} url="/x"><GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ana" shape="circle" onSelect={async () => { await wait(700); toast('Sent') }} /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Print" onSelect={() => window.print()} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
export const App = () => {
  const [lang, setLang] = useState('en'); const [code, setCode] = useState(''); const [stay, setStay] = useState<number | null>(2 * HOUR); const [vol, setVol] = useState(40); const [got, setGot] = useState<string | null>(null)
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  const ticket = <GlassTicket title="Night of the Tides" description="Harbour Hall" details={[{ label: 'Doors', value: '19:30' }, { label: 'Stay', value: stay ? `${stay / HOUR} h` : 'open' }]} code="https://h.example/t/1" number="NT-1"><Share what="Ticket" /></GlassTicket>
  const files: GlassQuickLookFile[] = [{ name: 'Ticket.pass', content: <div className="m-auto w-full max-w-md p-3">{ticket}</div> }, { name: 'Programme.book', content: <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="Programme" className="h-full" /> }, { name: 'Money.chart', content: <div className="p-4"><GlassSankeyChart aria-label="Money" data={[{ from: 'Tickets', to: 'Hall', value: 40 }, { from: 'Tickets', to: 'Band', value: 60 }]} /><GlassRadarChart aria-label="Marks" x="a" data={[{ a: 'Sound', v: 8 }, { a: 'Light', v: 6 }, { a: 'Bar', v: 9 }]} series={[{ key: 'v', label: 'Marks' }]} /></div> }]
  if (got) return <main className="px-4"><GlassResultPage autoFocus title={`Code ${got} counts`} details={ticket} actions={<GlassResultPageAction onClick={() => setGot(null)}>Back</GlassResultPageAction>}>It is taken off at the door.</GlassResultPage><GlassToaster /></main>
  return <main className="px-4 pb-24">
    <GlassPageHeader title="Tides" description={`Volume ${vol}, stay ${stay == null ? 'open' : stay / HOUR + ' h'}`} back={<GlassPageHeaderBack href="#x">All nights</GlassPageHeaderBack>} actions={<>
      <GlassPopover onOpenChange={(o) => log('pop ' + o)}><GlassPopoverTrigger aria-label="Controls"><Glyph name="search" /></GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Hall</GlassPopoverTitle><GlassControlCenter variant="bare" aria-label="Hall"><GlassControlSlider label="Volume" icon={<Glyph name="search" />} value={vol} onValueChange={setVol} onValueCommit={(v) => log('vol ' + v)} /><GlassControlToggle columns={2} rows={2} label="Lights" description="Stage" icon={<Glyph name="search" />} defaultPressed /></GlassControlCenter></GlassPopoverContent></GlassPopover>
      <GlassPopover onOpenChange={(o) => log('stay ' + o)}><GlassPopoverTrigger>Stay</GlassPopoverTrigger><GlassPopoverContent className="w-72"><GlassPopoverTitle>How long</GlassPopoverTitle><GlassDurationPicker aria-label="How long" step={30} max={6 * HOUR} value={stay} onValueChange={(v) => { log('stay ' + v); setStay(v) }} className="w-full" /></GlassPopoverContent></GlassPopover>
      <GlassLanguageSwitcher variant="plain" size="lg" display="icon" align="end" languages={['en', 'de', 'ar']} value={lang} onValueChange={setLang} /></>} />
    <GlassStoryViewer className="mt-4" people={[{ id: 'hall', name: 'Hall', stories: [{ id: '1', src: flat('#264653'), alt: 'The hall', caption: 'Tonight' }, { id: '2', src: flat('#e76f51'), alt: 'The band' }] }]} onOpenChange={(o, d) => log(`story ${o} ${d?.reason}`)}
      actions={(_, s) => s.id === '1' ? <Share what="Story" /> : <form className="flex w-full gap-2" onSubmit={(e) => { e.preventDefault(); setGot(code) }}><GlassMaskedInput aria-label="Code" mask="@@-###" uppercase required value={code} onValueChange={setCode} size="lg" className="w-full" /><GlassSoftButton size="lg" type="submit">Use</GlassSoftButton></form>} />
    <GlassQuickLook files={files} onOpenChange={(o) => log('look ' + o)}><div className="mt-4 flex flex-wrap gap-2">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>
    <div className="mt-6 max-w-lg">{ticket}</div><div className="h-[700px]" /><GlassToaster />
  </main>
}
