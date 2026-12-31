import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon, LibraryIcon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const YEAR = (seed: number) => Array.from({ length: 365 }, (_, i) => { const d = new Date(Date.UTC(2026, 0, 1 + i)), a = 180 + seed * 40 + Math.round(Math.sin(i / 20 + seed) * 25), b = a + ((i * (31 + seed)) % 15) - 7; return { day: d.toISOString().slice(0, 10), open: a, close: b, high: Math.max(a, b) + 3, low: Math.min(a, b) - 4 } })
const GOODS = [{ value: 'wheat', label: 'Wheat' }, { value: 'maize', label: 'Maize' }, { value: 'oats', label: 'Oats' }]
const LAW = 'Grain is weighed twice and paid once. What is wet is dried at the cost of who brought it. '
/** The desk of a grain exchange: a price that goes on moving, a span of months, a lot that is sold by holding, news, the rules to be read. */
export function App() {
  const [news, setNews] = useToastNotifications({ from: (t) => ({ group: /sold|sell/i.test(String(t.title)) ? 'Yours' : 'Prices' }) })
  const [tab, setTab] = useState<'price' | 'news' | 'rules'>('price'); const [good, setGood] = useState('wheat'); const [data, setData] = useState<ReturnType<typeof YEAR> | null>(null)
  const [from, setFrom] = useState<string | null>('2026-10'); const [to, setTo] = useState<string | null>('2026-12'); const [at, setAt] = useState<number | null>(null); const [zone, setZone] = useState<string | null>('UTC')
  const [lots, setLots] = useState(3); const [ask, setAsk] = useState(false); const [end, setEnd] = useState<null | 'pending' | 'done' | 'warning'>(null); const [now, setNow] = useState(() => Date.UTC(2026, 11, 31, 20, 0)); const tries = useRef(0)
  useEffect(() => { let on = true; setData(null); setAt(null); void wait(500).then(() => on && setData(YEAR(GOODS.findIndex((g) => g.value === good)))); return () => { on = false } }, [good])
  useEffect(() => { const t = setInterval(() => { setNow((n) => n + 3e4); setData((d) => d && [...d.slice(0, -1), ((r) => { const close = r.close + (Math.random() > 0.5 ? 1 : -1); return { ...r, close, high: Math.max(r.high, close), low: Math.min(r.low, close) } })(d[d.length - 1])]) }, 400); return () => clearInterval(t) }, [])
  useEffect(() => { const t = setTimeout(() => toast('Oats fell by 4 %', { type: 'warning' } as any), 1500); return () => clearTimeout(t) }, [])
  const rows = useMemo(() => (data ?? []).filter((r) => (!from || r.day.slice(0, 7) >= from) && (!to || r.day.slice(0, 7) <= to)), [data, from, to]); const last = data?.[data.length - 1]
  const clock = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', timeZone: zone ?? 'UTC' }).format(now)
  return <div className="min-h-dvh pb-40"><GlassToaster side="top" />
    <header className="flex items-center gap-3 p-4"><h1 className="flex-1 text-xl font-semibold">Grain</h1><GlassButton size="sm" onClick={() => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark' }}>Night</GlassButton><GlassNotificationBell items={news} onItemsChange={setNews} /></header>
    <GlassTabBar className="fixed inset-x-0 bottom-4 z-10 mx-auto w-fit" aria-label="Rooms" value={tab} onValueChange={(v) => setTab(v as any)} items={[{ value: 'price', label: 'Prices', icon: <HugeiconsIcon icon={Compass01Icon} /> }, { value: 'news', label: 'News', icon: <HugeiconsIcon icon={UserIcon} /> }, { value: 'rules', label: 'Rules', icon: <HugeiconsIcon icon={LibraryIcon} /> }]}>
      <GlassTabBarPanel value="price"><div className="mx-auto flex max-w-5xl flex-col gap-4 px-4">
        <div className="flex flex-wrap items-end gap-3"><GlassSelect label="Grain" value={good} onValueChange={(v) => v && setGood(v)} options={GOODS} /><GlassField className="w-40"><GlassFieldLabel>From</GlassFieldLabel><GlassMonthPicker className="w-full" min="2026-01" max={to ?? '2026-12'} value={from} onValueChange={setFrom} /></GlassField><GlassField className="w-40"><GlassFieldLabel>To</GlassFieldLabel><GlassMonthPicker className="w-full" min={from ?? '2026-01'} max="2026-12" value={to} onValueChange={setTo} /></GlassField><GlassTimeZonePicker aria-label="Clock" suggested={['UTC', 'Europe/London', 'America/Chicago']} value={zone} onValueChange={setZone} className="w-56" /><span data-clock="" className="tabular-nums">{clock}</span></div>
        <GlassPanel className="p-4">{data ? <GlassCandlestickChart aria-label={`${good} by day`} className="w-full" height={300} data={rows} x="day" format={{ style: 'currency', currency: 'EUR' }} active={at} onActiveChange={(i) => { log('at', i); setAt(i) }} empty="No prices in these months">{(plot) => last && rows.length ? <line x1={plot.left} x2={plot.right} y1={plot.y(last.close)} y2={plot.y(last.close)} stroke="#0088ff" strokeDasharray="4 4" /> : null}</GlassCandlestickChart> : <p role="status">Asking the exchange</p>}</GlassPanel>
        <p data-at="">{at !== null && rows[at] ? `${rows[at].day} ended at ${rows[at].close}` : last ? `Now ${last.close}` : ''}</p>
        <GlassSpotlightGroup className="grid gap-3 md:grid-cols-3"><GlassSpotlightCard className="flex flex-col gap-3 p-5"><b>Your lots: {lots}</b><GlassHoldButton variant="soft" tone="blue" disabled={!lots || !last} resetAfter={900} pendingLabel="Selling" successLabel="Sold" errorLabel="Not sold" onConfirm={async () => { await wait(400); if (tries.current++ === 0) throw new Error('late'); setLots((n) => n - 1); toast.success(`One lot sold at ${last!.close}`) }}>Hold to sell one</GlassHoldButton></GlassSpotlightCard><GlassSpotlightCard className="flex flex-col items-start gap-3 p-5"><b>All of it</b><GlassButton size="sm" disabled={!lots} onClick={() => { setEnd(null); setAsk(true) }}>Sell all</GlassButton></GlassSpotlightCard><GlassSpotlightCard className="flex flex-col items-start gap-3 p-5"><b>{rows.length} days</b><GlassDownloadButton variant="soft" label="As a table" filename={`${good}.csv`} disabled={!rows.length} onDownload={async ({ signal, progress }) => { for (let i = 1; i <= 6; i++) { await wait(200); if (signal.aborted) throw signal.reason; progress(i / 6) } log('csv', good, rows.length); return new Blob(['x']) }} /></GlassSpotlightCard></GlassSpotlightGroup></div></GlassTabBarPanel>
      <GlassTabBarPanel value="news"><div className="mx-auto max-w-5xl px-4"><GlassMasonryGrid columnWidth={300}><GlassNotificationCenter className="w-full" items={news} onItemsChange={setNews} />{GOODS.map((g, i) => <GlassPanel key={g.value} className="p-5"><b>{g.label}</b><p>{LAW.repeat(i + 1)}</p></GlassPanel>)}</GlassMasonryGrid></div></GlassTabBarPanel>
      <GlassTabBarPanel value="rules">{tab === 'rules' && <GlassScrollProgress from="#rules" />}<article id="rules" className="mx-auto max-w-2xl px-4">{Array.from({ length: 30 }, (_, i) => <p key={i} className="mt-3">{i + 1}. {LAW.repeat(2)}</p>)}</article></GlassTabBarPanel>
    </GlassTabBar>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent>{end ? <><GlassDialogTitle className="sr-only">Your sale</GlassDialogTitle><GlassResultPage size="md" autoFocus kind={end} title={{ pending: 'Selling', done: 'All sold', warning: 'Only one was sold' }[end]} actions={end !== 'pending' && <GlassResultPageAction onClick={() => setAsk(false)}>Close</GlassResultPageAction>} /></> : <><GlassDialogTitle>Sell {lots} lots?</GlassDialogTitle><GlassDialogDescription>At {last?.close} or near it.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep them</GlassDialogClose><GlassHoldButton variant="soft" size="lg" tone="green" duration={800} onConfirm={async () => { setEnd('pending'); await wait(900); setEnd(lots > 1 ? 'warning' : 'done'); setLots((n) => n - 1); toast('Your lots were sold') }}>Hold to sell</GlassHoldButton></GlassDialogFooter></>}</GlassDialogContent></GlassDialog>
    <p data-s="" className="px-4 text-xs break-all">{JSON.stringify({ tab, good, from, to, days: rows.length, at, zone, lots, ask, end, news: news.map((n) => (n.read ? '' : '*') + n.title).join() })}</p>
  </div>
}
