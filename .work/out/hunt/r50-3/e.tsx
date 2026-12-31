import { useState } from 'react'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const days = [
  { day: '2026-10-01', open: 212, high: 218, low: 209, close: 216 },
  { day: '2026-10-02', open: 216, high: 217, low: 204, close: 206 },
  { day: '2026-10-05', open: 206, high: 213, low: 205, close: 211 },
]
export const Candle = () => <GlassCandlestickChart aria-label="Coffee, price by day" data={days} x="day" format={{ style: 'currency', currency: 'USD' }} />
const many = Array.from({ length: 40 }, (_, i) => { const o = 100 + Math.sin(i / 4) * 20, c = 100 + Math.sin((i + 1) / 4) * 20; return { t: new Date(Date.UTC(2026, 0, 5 + i, 9)).toISOString(), open: i === 7 ? null : o, high: Math.max(o, c) + 3, low: Math.min(o, c) - 3, close: c } })
export const CandleMore = () => { const [rows, set] = useState(many); w().rows = set; return <div className="space-y-6"><GlassCandlestickChart aria-label="M" data={rows} x="t" xLabel="Day" upTone="blue" downTone="orange" openLabel="Auf" changeLabel="Änd" min={50} max={150} height={300} locale="de" defaultActive={3} onActiveChange={(i) => log('active', i)}>{({ y, left, right }) => <line data-mine x1={left} x2={right} y1={y(110)} y2={y(110)} stroke="red" />}</GlassCandlestickChart><GlassCandlestickChart aria-label="Empty" data={[] as typeof many} x="t" empty="No trades yet" /></div> }

const order = { number: 'SV-2041', sum: '€ 240' }
export const Result = () => { const [paid, set] = useState(false); w().paid = set; return <GlassResultPage kind={paid ? 'done' : 'pending'} title={paid ? 'You are going to Svaneti' : 'Waiting for your bank'} details={<GlassDescriptionList><GlassDescriptionItem label="Booking" copy>{order.number}</GlassDescriptionItem><GlassDescriptionItem label="Paid">{order.sum}</GlassDescriptionItem></GlassDescriptionList>} actions={<GlassResultPageAction asChild><a href="#trips">To my trips</a></GlassResultPageAction>}>The tickets are on their way to your mail.</GlassResultPage> }
export const ResultForm = () => { const [k, set] = useState<any>(null); return k ? <GlassResultPage autoFocus kind={k} title={k === 'error' ? 'Nothing was paid' : 'Paid'} level={2} actions={<><GlassResultPageAction onClick={() => set('warning')}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet">Back</GlassResultPageAction></>}>Line</GlassResultPage> : <form onSubmit={(e) => (e.preventDefault(), set('error'))}><GlassInput aria-label="Card" /><GlassButton type="submit">Pay</GlassButton></form> }
export const ResultMd = () => <div className="flex gap-4">{(['done', 'pending', 'warning', 'error'] as const).map((k) => <GlassPanel key={k} className="flex-1"><GlassResultPage size="md" kind={k} title={k} icon={k === 'warning' ? <b>!</b> : undefined} actions={<GlassResultPageAction>Go</GlassResultPageAction>}>More</GlassResultPage></GlassPanel>)}</div>

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const plans: any = [
  { value: 'solo', title: 'Solo', price: 0, unit: 'for good', features: ['1 seat', { label: 'Shared pages', included: false }] },
  { value: 'team', title: 'Team', price: { month: 15, year: 12 }, originalPrice: { month: 15, year: 15 }, highlighted: true, badge: 'Most taken', featuresTitle: 'Everything in Solo, and', features: ['10 seats', 'Shared pages'] },
]
const periods = [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]
export const Price = () => <GlassPricingTable periods={periods} plans={plans} onChoose={(plan, period) => log('go', plan, period)} />
export const PriceAsk = () => <GlassPricingTable periods={periods} onPeriodChange={(p) => log('period', p)} currentPlan="solo" currentPeriod="month" compare={[{ label: 'Work' }, { label: 'Seats', values: { solo: '1', team: 10 } }, { label: 'Shared', values: { team: true } }]} plans={[...plans, { value: 'big', title: 'Company', price: null, priceLabel: "Let's talk", href: '#talk', actionLabel: 'Write to us' }, { value: 'no', title: 'Old', price: 5, disabled: true }]} onChoose={async (plan, period) => { log('go', plan, period); await wait(600); const how = w().how; if (how === 'abort') throw new DOMException('', 'AbortError'); if (how === 'fail') throw new Error('x'); return how !== 'false' }} />
export const PriceGlass = () => <div className="p-6" style={{ background: 'linear-gradient(120deg,#0a84ff,#30d158 60%,#ff9f0a)' }}><GlassPricingTable variant="glass" periods={periods} plans={plans} currency="EUR" onChoose={() => {}} /></div>

export const Down = () => { const [there, set] = useState(true); return <div className="flex flex-col items-start gap-4"><GlassDownloadButton href="files/map.pdf" onDownloaded={() => log('down')} onDownloadError={(e: any) => log('err', e.message)} />
  <GlassDownloadButton filename="Film.mp4" label="Film" onDownload={async ({ signal, progress }) => { for (let i = 1; i <= 10; i++) { await wait(120); if (signal.aborted) { log('aborted'); return } progress(i / 10) } return new Blob(['x']) }} onDownloaded={() => log('film')} resetAfter={600} />
  <GlassPanel className="flex gap-3 p-3"><span>File</span><GlassDownloadButton variant="soft" iconOnly label="Download Report" onDownload={async () => { await wait(500); throw new Error('broke') }} onDownloadError={(e: any) => log('err', e.message)} /></GlassPanel>
  <GlassDownloadButton label="Unknown" pendingLabel="Making it" onDownload={() => wait(1200) as any} />
  <GlassDownloadButton label="None" />
  <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><GlassDownloadButton label="Inside" onDownload={async ({ signal }) => { signal.addEventListener('abort', () => log('stopped in dialog')); await wait(5000) }} /></GlassDialogContent></GlassDialog></div> }
