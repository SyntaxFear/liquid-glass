'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const DOWN = <Icon d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14" />, CAR = <Icon d="M3 14l2-6h14l2 6v4H3zM7 18v2M17 18v2" />, STAR = <Icon d="m12 4 2.4 5 5.6.7-4 3.8 1 5.5-5-2.7-5 2.7 1-5.500-4-3.800 5.600-.7z" />, PEN = <Icon d="M4 20l4-1L19 8l-3-3L5 16z" />
const pic = (c: string, n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/><path fill="#fff" d="M10 ${90 + n}l10-22h50l10 22v20H10z"/></svg>`)}`
async function openPdf({ src, password }: GlassPdfRequest<string>) {
  log(`load ${src} ${password ?? ''}`)
  await wait(300)
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  if (src === '/report.pdf' && password !== '1984') { const e: any = new Error('No password given'); e.name = 'PasswordException'; e.code = password ? 2 : 1; throw e }
  if (src === '/report.pdf') src = '/guide.pdf'
  return pdf.getDocument({ url: src }).promise
}
type Car = { id: string; name: string; price: number; soh: number | null; owner: string; stories: number }
const CARS: Car[] = [{ id: 'leaf', name: 'Nissan Leaf, 2019', price: 9800, soh: 82, owner: 'Nino Beridze', stories: 3 }, { id: 'zoe', name: 'Renault Zoe, 2016', price: 5400, soh: 61, owner: 'Otar Kiknadze', stories: 1 }, { id: 'niva', name: 'Lada Niva, 1994', price: 2100, soh: null, owner: 'Otar Kiknadze', stories: 2 }]
const PAPERS = [{ value: '/guide.pdf', label: 'Service book' }, { value: '/report.pdf', label: 'Accident report' }, { value: '/gone.pdf', label: 'First sale' }]
const rides = (k: number, year: number) => Array.from({ length: 365 }, (_, i) => ({ date: new Date(Date.UTC(year, 0, 1 + i)).toISOString().slice(0, 10), value: Math.round(Math.abs(Math.sin(i * 12.9 + k)) * 80) })).filter((d) => d.value > 25)
const market = (c: Car) => Array.from({ length: 24 }, (_, i) => { const at = (k: number) => c.price * (1.3 - k * 0.0125 + 0.05 * Math.sin(k * 1.7)); const [open, close] = [Math.round(at(i)), Math.round(at(i + 1))]; return { m: new Date(Date.UTC(2025, i, 1)).toISOString().slice(0, 10), open, close, high: Math.round(Math.max(open, close) * 1.03), low: Math.round(Math.min(open, close) * 0.96) } })
const costs = (c: Car, years: number) => [{ from: 'Buying', to: 'All of it', value: c.price }, { from: 'Driving', to: 'All of it', value: 900 * years }, { from: 'All of it', to: 'Dealer', value: c.price }, { from: 'All of it', to: 'Power', value: 500 * years }, { from: 'All of it', to: 'Garage', value: 250 * years }, { from: 'All of it', to: 'Insurance', value: 150 * years }]
let sends = 0
export const App = () => {
  const [id, setId] = useState('leaf')
  const car = CARS.find((c) => c.id === id)!
  const [tab, setTab] = useState('car')
  const [paper, setPaper] = useState<string | null>(null)
  const [look, setLook] = useState(false)
  const [done, setDone] = useState<string[]>([])
  const [years, setYears] = useState('3')
  const [item, setItem] = useState<any>(null)
  const [month, setMonth] = useState<number | null>(23)
  const [year, setYear] = useState('2026')
  const [hour, setHour] = useState<string | null>(null)
  const [ask, setAsk] = useState(false)
  const [bid, setBid] = useState('')
  const [talk, setTalk] = useState<any[]>([{ id: 'q1', car: 'leaf', author: 'Emre Demir', time: Date.now() - 4e7, body: 'Does it still charge at 50 kW?', likes: 2 }])
  const [more, setMore] = useState(true)
  const [ready, setReady] = useState(false)
  useEffect(() => { setReady(false); const t = setTimeout(() => setReady(true), 600); return () => clearTimeout(t) }, [id])
  const tick = (s: string) => setDone((d) => (d.includes(s) ? d : [...d, s]))
  const pick = (c: string) => { log('car ' + c); setId(c); setDone([]); setHour(null); setItem(null); setMonth(23) }
  const list = talk.filter((t) => t.car === id)
  return <div className="min-h-dvh"><main className="mx-auto max-w-5xl space-y-6 p-4 pb-32">
    <div className="flex flex-wrap items-center gap-4"><h1 className="me-auto text-2xl font-semibold">{car.name}</h1><GlassAvatar name={car.owner} size="sm" /><GlassFollowButton key={car.owner} iconOnly aria-label={`Follow ${car.owner}`} onPressedChange={async (on) => { log(`follow ${car.owner} ${on}`); await wait(300); if (car.owner.startsWith('Otar')) throw new Error() }} onPressError={() => toast.error('Otar does not let himself be followed')} /></div>
    <GlassTabs aria-label="Part" value={tab} onValueChange={setTab} options={[{ value: 'car', label: 'Car' }, { value: 'money', label: 'Money' }, { value: 'talk', label: 'Questions' }]} />
    {tab === 'car' && <>
      <GlassBentoGrid columns={3}>
        <GlassBentoTile across={2} down={2} title={<h2><button type="button" className="text-start after:absolute after:inset-0" onClick={() => setLook(true)}>Look round it</button></h2>} description={`${car.stories} pictures`} media={<img src={pic('#1d4ed8', 0)} alt="" />} />
        <GlassBentoTile title={<h2>Battery</h2>} description={car.soh === null ? 'It has a tank' : 'Of what it was when new'}><GlassBattery size="lg" value={ready ? car.soh : null} aria-label="Battery, what is left" /></GlassBentoTile>
        <GlassBentoTile title={<h2>See it</h2>} description={hour ? `Tomorrow at ${hour}` : 'Tomorrow'}><div className="flex items-end gap-3">{hour ? <GlassAnalogClock size="sm" variant="bare" at={`2027-01-02T${hour}:00`} /> : null}<GlassSelect label="When" placeholder="When?" className="min-w-0 flex-1" value={hour} onValueChange={(h: any) => { log('hour ' + h); setHour(h); tick('see') }} options={['09:30', '12:15', '17:45'].map((h) => ({ value: h, label: h }))} /></div></GlassBentoTile>
        <GlassBentoTile across={3} title={<h2>Driven, km a day</h2>}><GlassTabs aria-label="Year" size="sm" value={year} onValueChange={setYear} options={[{ value: '2025', label: '2025' }, { value: '2026', label: '2026' }]} /><GlassHeatmapDays key={id} className="mt-4" aria-label={`Driven in ${year}`} data={ready ? rides(id.length, +year) : []} from={`${year}-01-01`} to={`${year}-12-31`} missing={0} tone="teal" format={{ style: 'unit', unit: 'kilometer' }} empty="Reading the meter" /></GlassBentoTile>
      </GlassBentoGrid>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2"><GlassOnboardingChecklist readOnly title="Before you buy" doneTitle="You know it well" value={done} steps={[{ value: 'see', label: 'See it by day', description: 'Choose an hour above.' }, { value: 'papers', label: 'Read its papers', description: 'The report has a password: ask.', action: <GlassSoftButton onClick={() => setPaper('/guide.pdf')}>Open them</GlassSoftButton> }, { value: 'bid', label: 'Say what you pay', action: <GlassSoftButton onClick={() => setAsk(true)}>Offer</GlassSoftButton> }]} />
        <GlassPanel className="p-5"><h2 className="mb-3 font-semibold">Papers</h2><GlassListbox aria-label="Papers" options={PAPERS} value={paper} onValueChange={(v) => setPaper(v)} className="w-full" /></GlassPanel></div></>}
    {tab === 'money' && <><div className="flex flex-wrap items-center gap-3"><h2 className="me-auto text-xl font-semibold">{month === null ? 'What others paid' : `${market(car)[month].m.slice(0, 7)}: ${market(car)[month].close} €`}</h2><GlassSoftButton onClick={() => setMonth((m) => Math.max(0, (m ?? 24) - 1))}>Month before</GlassSoftButton><GlassSoftButton onClick={() => setMonth((m) => Math.min(23, (m ?? 22) + 1))}>Month after</GlassSoftButton></div>
      <GlassCandlestickChart aria-label="What others paid" data={market(car)} x="m" xFormat={(d: any) => new Date(d).toLocaleDateString('en', { month: 'short', year: '2-digit', timeZone: 'UTC' })} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} active={month} onActiveChange={(m) => { log('month ' + m); setMonth(m) }} height={220} />
      <div className="flex flex-wrap items-center gap-3"><h2 className="me-auto text-xl font-semibold">What it costs in {years} years</h2><GlassTabs aria-label="Years" size="sm" value={years} onValueChange={setYears} options={['1', '3', '10'].map((v) => ({ value: v, label: v }))} /></div>
      <div className="flex flex-col gap-4 sm:flex-row"><GlassListbox aria-label="Where it goes" className="w-full sm:w-52" options={['Dealer', 'Power', 'Garage', 'Insurance'].map((v) => ({ value: v, label: v }))} value={typeof item === 'string' ? item : null} onValueChange={setItem} /><GlassSankeyChart className="min-w-0 sm:flex-1" aria-label="What it costs" data={costs(car, +years)} active={item} onActiveChange={(a) => { log('item ' + a); setItem(a) }} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /></div></>}
    {tab === 'talk' && <GlassCommentThread key={id} className="max-w-xl" aria-label="Questions" comments={toCommentTree(list)} maxDepth={1} lines={2} onSend={async (body, to) => { await wait(900); if (sends++ === 0) throw new Error('offline'); setTalk((t) => [{ id: 'm' + t.length, car: id, parentId: to?.id, author: 'Me', mine: true, time: Date.now(), body }, ...t]) }} onEdit={(c, body) => setTalk((t) => t.map((x) => (x.id === c.id ? { ...x, body, edited: true } : x)))} onRemove={(c) => setTalk((t) => t.filter((x) => x.id !== c.id && x.parentId !== c.id))} onLoadMore={more && id === 'leaf' ? async () => { await wait(500); setTalk((t) => [...t, ...Array.from({ length: 4 }, (_, i) => ({ id: 'o' + i, car: 'leaf', author: ['Aiko Mori', 'Tomás Rivera'][i % 2], time: Date.now() - (i + 2) * 9e7, body: 'I have seen it in the yard and it is clean, the tyres are from last winter and there is a second key. Ask for the cable, for he forgets to say that it is not with it. '.repeat(1 + i) }))]); setMore(false) } : undefined} />}
  </main>
    <GlassStoryViewer key={id} row={false} people={[{ id, name: car.owner, stories: Array.from({ length: car.stories }, (_, i) => ({ id: `${id}${i}`, alt: ['From the front', 'From behind', 'Inside'][i], caption: ['From the front', 'From behind', 'Inside'][i], src: pic(['#1d4ed8', '#0f766e', '#9a3412'][i], i * 5) })) }]} open={look} onOpenChange={(o, d: any) => { log(`look ${o} ${d.reason}`); setLook(o) }} actions={(_, s) => <><GlassInput aria-label="Ask about it" placeholder={`Ask about “${s.caption}”`} className="min-w-0 flex-1" /><GlassButton onClick={() => { setLook(false); setPaper('/guide.pdf') }}>Papers</GlassButton></>} />
    <GlassSheet side="right" open={!!paper} onOpenChange={(o) => { if (!o) setPaper(null) }}><GlassSheetContent className="w-[min(40rem,calc(100%-1rem))]"><GlassSheetTitle>{PAPERS.find((p) => p.value === paper)?.label ?? 'Papers'}</GlassSheetTitle><div className="mb-3"><GlassTabs aria-label="Paper" size="sm" value={paper ?? ''} onValueChange={(v) => setPaper(v)} options={PAPERS} /></div><GlassPdfViewer src={paper} load={openPdf} defaultZoom="page" onLoad={() => { log('read'); tick('papers') }} onError={() => log('no paper')} aria-label="Paper" className="h-[70dvh]" actions={<GlassToolbarButton asChild label="Download" icon={DOWN}><a href={paper ?? '#'} download /></GlassToolbarButton>} /></GlassSheetContent></GlassSheet>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>What do you pay?</GlassDialogTitle><form method="dialog" onSubmit={() => { tick('bid'); toast.success(`Offered ${bid} €`) }}><GlassInput required aria-label="Euros" inputMode="numeric" value={bid} onChange={(e: any) => setBid(e.target.value)} className="w-full" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Offer</GlassDialogClose></GlassDialogFooter></form></GlassDialogContent></GlassDialog>
    <GlassDock aria-label="Cars" className="fixed inset-x-0 bottom-4 z-20 mx-auto max-w-[calc(100%-2rem)]">{CARS.map((c, i) => <GlassDockItem key={c.id} label={c.name} color={['#1d4ed8', '#0f766e', '#9a3412'][i]} icon={CAR} running={c.id === id} onSelect={() => pick(c.id)} />)}<GlassDockItem label="Offer" icon={PEN} onSelect={() => setAsk(true)} /></GlassDock>
    <GlassToaster /></div>
}
