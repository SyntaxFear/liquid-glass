import { useEffect, useState } from 'react'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = globalThis as any
const say = (n: string) => (x: any) => { ((w.told ??= {})[n] ??= []).push(x) }
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const rnd = (s: number) => { const x = Math.sin(s * 99.7) * 1e4; return x - Math.floor(x) }
const DAY = (n: number) => new Date(Date.UTC(2026, 0, 1 + n)).toISOString().slice(0, 10)
const K = [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Side work', to: 'Budget', value: 300 }, { from: 'Budget', to: 'Rent', value: 1400 }, { from: 'Budget', to: 'Food', value: 620 }, { from: 'Food', to: 'Market', value: 400 }]
const candles = (n: number, s: number) => { let c = 200; return Array.from({ length: n }, (_, i) => { const open = c, close = Math.round((c + (rnd(i + s) - 0.48) * 12) * 100) / 100; c = close; return { day: DAY(i), open, close, high: Math.max(open, close) + rnd(i * 3) * 4, low: Math.min(open, close) - rnd(i * 7) * 4 } }) }
function useData(m: string) { const [d, set] = useState<any>(null); useEffect(() => { let on = true; void wait(200).then(() => on && set(m)); return () => { on = false } }, [m]); return d }
const H = ({ m }: any) => { const d = useData(m); return <GlassHeatmap aria-label="Hours" rows={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} columns={Array.from({ length: 13 }, (_, i) => `${8 + i}:00`)} data={d ? Array.from({ length: 7 }, (_, r) => Array.from({ length: 13 }, (_, c) => (r === 6 && c > 8 ? null : Math.round(rnd(r * 13 + c + d.length) * 40)))) : []} onActiveChange={say('heat')} /> }
const HD = ({ m }: any) => { const d = useData(m); return <GlassHeatmapDays aria-label="Year" missing={0} from="2026-01-01" to="2026-12-31" data={d ? Array.from({ length: 200 }, (_, i) => ({ date: DAY(Math.floor(rnd(i + d.length) * 365)), value: Math.ceil(rnd(i * 2) * 9) })) : []} onActiveChange={say('days')} /> }
const R = ({ m }: any) => { const d = useData(m); return <GlassRadarChart aria-label="Marks" x="of" max={10} data={d ? ['Quiet', 'Kitchen', 'Beds', 'Garden', 'Price', 'Getting there by train'].map((of, i) => ({ of, lisbon: Math.round(rnd(i + d.length) * 100) / 10, porto: i === 3 ? null : Math.round(rnd(i * 5 + d.length) * 100) / 10 })) : []} series={d === 'q2' ? [{ key: 'porto', label: 'Porto', tone: 'orange' }] : [{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto', tone: 'orange' }]} onActiveChange={say('radar')} /> }
const F = ({ m }: any) => { const d = useData(m); return <GlassFunnelChart aria-label="Funnel" data={d ? [{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: d === 'q1' ? 5180 : 8000 }, { label: 'Paid', value: d === 'q1' ? null : 2100 }, { label: 'Booked', value: 1240 }] : []} onActiveChange={say('funnel')} /> }
const C = ({ m, live }: any) => { const d = useData(m); const [t, set] = useState(0); useEffect(() => { if (!live) return; const i = setInterval(() => set((t) => t + 1), 200); return () => clearInterval(i) }, [live]); const list = candles(d === 'q2' ? 90 : 30, d?.length ?? 0); const l = list[list.length - 1]; if (live) { const close = l.close + (t % 9) - 4; list[list.length - 1] = { ...l, close, high: Math.max(l.high, close), low: Math.min(l.low, close) } } return <GlassCandlestickChart aria-label="Price" x="day" data={d ? list : []} format={{ style: 'currency', currency: 'USD' }} onActiveChange={say('candle')} /> }
const S = ({ m }: any) => { const d = useData(m); return <GlassScatterPlot aria-label="Houses" x="km" xLabel="Distance" y="price" yLabel="A night" label="name" group="place" data={d ? Array.from({ length: 40 }, (_, i) => ({ km: Math.round(rnd(i) * 80) / 10, price: Math.round(60 + rnd(i * 3) * 200), name: `House ${i}`, place: ['In town', 'By the water', 'In the hills'][i % 3] })).filter((h) => d === 'q1' || h.price < 160) : []} onActiveChange={say('scatter')} /> }
const Y = ({ m }: any) => { const d = useData(m); return <GlassSankeyChart aria-label="Money" data={d ? K.map((x) => (d === 'q1' ? x : { ...x, value: x.value * 1.2 })) : []} onActiveChange={say('sankey')} /> }
function Board({ live, of }: any) {
  const [m, set] = useState('q1')
  return <div className="flex flex-col gap-4"><GlassTabs aria-label="Quarter" size="sm" value={m} onValueChange={set} options={[{ value: 'q1', label: 'First' }, { value: 'q2', label: 'Second' }]} /><div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-4">{of.map(([n, X]: any) => <GlassCard key={n} id={n} className="min-w-0 p-5"><h3 className="mb-3 text-[17px] font-semibold">{n}</h3><X m={m} live={live} /></GlassCard>)}</div></div>
}
const all = [['heat', H], ['days', HD], ['radar', R], ['funnel', F], ['candle', C], ['scatter', S], ['sankey', Y]]
export const Dash = () => <Board of={all} />
export const Live = () => <Board live of={[all[4]]} />
