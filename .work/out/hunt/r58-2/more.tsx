// A bus company: a timetable PDF one chose from one's own files, beside notes; a lost-and-found board sorted by likes; the page right to left with a glass footer on a picture.
import { useMemo, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().heard ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const load = async ({ src, password }: any) => { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ data: await src.arrayBuffer(), password }).promise as any }
export function Table() {
  const [file, setFile] = useState<File | null>(null), [n, setN] = useState(0), [page, setPage] = useState(1), [wide, setWide] = useState(false), [zoom, setZoom] = useState<any>('width')
  const pick = async () => { const b = await (await fetch('./guide.pdf')).blob(); setFile(new File([b], 'table.pdf')); setPage(1) }
  return <div className="flex flex-col gap-4"><div className="flex flex-wrap gap-2"><GlassButton onClick={pick}>Choose a file</GlassButton><GlassButton onClick={() => setFile(new File(['no pdf at all'], 'x.txt'))}>A wrong file</GlassButton><GlassButton onClick={() => setFile(null)}>Put away</GlassButton><GlassButton onClick={() => setWide((x) => !x)}>Beside</GlassButton><GlassButton onClick={() => setPage(5)}>To prices</GlassButton><GlassButton onClick={() => setZoom(zoom === 'page' ? 2 : 'page')}>Zoom</GlassButton><span>{n} sheets, at {page}</span></div>
    <div className={wide ? 'grid grid-cols-2 gap-4' : ''}><GlassPdfViewer src={file} load={load} page={page} onPageChange={(x) => { log('page', x); setPage(x) }} zoom={zoom} onZoomChange={(z) => { log('zoom', z); setZoom(z) }} onLoad={(d) => setN(d.numPages)} onError={(e) => { log('err'); setN(0) }} actions={<GlassToolbarButton label="Print" onSelect={() => log('print')} />} aria-label="Timetable" className="h-[28rem]" />{wide && <GlassPanel className="p-4">The bus at nine is the good one.</GlassPanel>}</div></div>
}
const LOST = Array.from({ length: 200 }, (_, i) => ({ id: `l${i}`, what: `${['Umbrella', 'Glove', 'Book', 'Hat'][i % 4]} ${i + 1}`, likes: (i * 7) % 50, liked: false }))
export function Lost() {
  const [all, setAll] = useState(LOST), [by, setBy] = useState('new'), [land, setLand] = useState<string[]>([])
  const { options, filter } = useCountryOptions({ countries: ['GE', 'TR', 'AM', 'AZ'], chosen: land })
  const rows = useMemo(() => (by === 'liked' ? [...all].sort((a, b) => b.likes - a.likes) : all), [all, by])
  return <div className="flex max-w-md flex-col gap-4"><GlassTabs aria-label="Order" value={by} onValueChange={setBy} options={[{ value: 'new', label: 'New' }, { value: 'liked', label: 'Seen by most' }]} /><GlassMultiSelect aria-label="Lines to" options={options} filter={filter} value={land} onValueChange={setLand} /><output>{land.join()}</output>
    <GlassPanel className="p-2"><GlassVirtualList aria-label="Lost things" items={rows} itemKey={(r: any) => r.id} className="h-80">{(r: any) => <div className="flex items-center justify-between p-2"><span>{r.what}</span><GlassLikeButton variant="soft" size="sm" label={`I saw ${r.what}`} tone="blue" count={r.likes} pressed={r.liked} onPressedChange={(on) => { log(r.id, on); setAll((a) => a.map((x) => (x.id === r.id ? { ...x, liked: on, likes: x.likes + (on ? 1 : -1) } : x))) }} /></div>}</GlassVirtualList></GlassPanel></div>
}
export function Foot() {
  const [lang, setLang] = useState<string | null>('GE'), [cs, setCs] = useState<any[]>([{ id: 'a', author: 'نينو', body: 'متى يصل الباص الأول؟', time: '2026-12-31T08:00Z', likes: 1200 }, { id: 'b', parentId: 'a', author: 'Bus', body: 'At 6:10, platform 4.', time: '2026-12-31T09:00Z', mine: true }])
  return <div className="min-h-[170vh]" style={{ background: 'linear-gradient(#0a4a5a,#f2b36b)' }}><GlassScrollProgress color="#ffd60a" /><div className="max-w-md rounded-3xl bg-white p-4 text-black dark:bg-black dark:text-white"><GlassCommentThread aria-label="Talk" comments={toCommentTree(cs)} onLike={() => 0} onRemove={(c) => setCs((a) => a.filter((x) => x.id !== c.id))} onEdit={async (c, body) => { await new Promise((r) => setTimeout(r, 300)); throw new Error('x') }} onSend={(body, to) => setCs((a) => [...a, { id: String(a.length), parentId: to?.id, author: 'You', body, time: new Date().toISOString(), mine: true }])} /></div><div className="h-[120vh]" />
    <div className="p-4"><GlassFooter variant="glass" className="rounded-[28px]"><GlassFooterBrand description="Every hour, on the hour.">Line Nine</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Ride" defaultOpen><GlassFooterLink href="#a" current>Times</GlassFooterLink><GlassFooterLink href="#b">Tickets</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Help"><GlassFooterLink href="#c">Lost things</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2027 Line Nine<GlassFooterLink href="#t">Terms</GlassFooterLink><GlassFooterActions><GlassCountryPicker size="sm" aria-label="Country" value={lang} onValueChange={setLang} className="w-44" /></GlassFooterActions></GlassFooterEnd></GlassFooter></div></div>
}
