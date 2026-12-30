import { useState } from 'react'
import { GlassLineChart, GlassBarChart, GlassDonutChart, GlassAreaChart } from '@/components/liquid-glass/glass-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const months = Array.from({ length: 12 }, (_, i) => ({ month: `2026-${String(i + 1).padStart(2, '0')}-01`, a: 200 + ((i * 97) % 300), b: 100 + ((i * 53) % 200), open: 200 + i, high: 230 + i, low: 190, close: 210 + i }))
const S = [{ key: 'a' as const, label: 'Nights' }], B = [{ key: 'b' as const, label: 'Guests' }]
const log = (n: string) => (v: any) => ((window as any).log ??= []).push([n, v])
export const Slid = () => { const [at, set] = useState<number | null>(3); const go = (v: any) => { log('a')(v); set(v) }
  return <main className="w-[600px] p-4"><GlassLineChart aria-label="Nights" data={months} x="month" series={S} active={at} onActiveChange={go} /><div data-r><RangeSlider ariaLabel="Month" min={0} max={11} step={1} value={at ?? 0} onChange={go} /></div><output>{String(at)}</output><button>Other</button></main> }
export const Native = () => { const [at, set] = useState<number | null>(3); const go = (v: any) => { log('a')(v); set(v) }
  return <main className="w-[600px] p-4"><GlassLineChart aria-label="Nights" data={months} x="month" series={S} active={at} onActiveChange={go} /><input type="range" min={0} max={11} value={at ?? 0} onChange={(e) => go(+e.target.value)} className="w-full" /><output>{String(at)}</output></main> }
export const Pair = () => { const [at, set] = useState<number | null>(null); const go = (v: any) => { log('a')(v); set(v) }
  return <main className="w-[600px] p-4"><GlassLineChart aria-label="Nights" data={months} x="month" series={S} active={at} onActiveChange={go} height={180} /><GlassBarChart aria-label="Guests" data={months} x="month" series={B} active={at} onActiveChange={go} height={180} /><output>{String(at)}</output><button>Other</button></main> }
export const Three = () => { const [at, set] = useState<number | null>(null); const [t, tab] = useState('x'); const go = (v: any) => { log('a')(v); set(v) }; const d = months.slice(0, 5)
  return <main className="w-[600px] p-4"><GlassTabs aria-label="Range" value={t} onValueChange={tab} options={[{ value: 'x', label: 'One' }, { value: 'y', label: 'Two' }]} /><GlassDonutChart aria-label="Ring" data={d.map((m) => ({ label: m.month, value: t === 'x' ? m.a : m.b }))} active={at} onActiveChange={go} /><GlassFunnelChart aria-label="Fun" data={d.map((m, i) => ({ label: m.month, value: 1000 - i * 150 }))} active={at} onActiveChange={go} /><output>{String(at)}</output></main> }
export const Solo = () => { const [n, s] = useState(0); return <main className="w-[600px] p-4"><GlassAreaChart aria-label="Nights" data={months} x="month" series={S} onActiveChange={log('a')} defaultActive={2} /><div data-r><RangeSlider ariaLabel="Zoom" value={n} onChange={s} /></div><button>Other</button></main> }
export const Candle = () => { const [at, set] = useState<number | null>(null); return <main className="w-[600px] p-4"><GlassCandlestickChart aria-label="Coffee" data={months.map((m) => ({ ...m, day: m.month }))} x="day" active={at} onActiveChange={set} height={200} /><GlassRadarChart aria-label="Radar" data={months.slice(0, 6).map((m) => ({ label: m.month, a: m.a }))} {...({ x: 'label', series: S } as any)} active={at} onActiveChange={set} /><output>{String(at)}</output></main> }
import { GlassToggleGroup } from '@/components/liquid-glass/glass-toggle-group'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
export const Drive = () => { const [at, set] = useState<number | null>(3); const go = (v: any) => { log('a')(v); set(v) }; const o = [1, 4, 7].map((i) => ({ value: String(i), label: 'M' + i }))
  return <main className="w-[600px] p-4"><GlassLineChart aria-label="Nights" data={months} x="month" series={S} active={at} onActiveChange={go} /><div className="mt-4 flex flex-col gap-4"><GlassTabs aria-label="Tabs" value={String(at)} onValueChange={(v) => go(+v)} options={o} /><GlassToggleGroup aria-label="Tog" value={String(at)} onValueChange={(v: any) => go(+v)} options={o as any} /><div>{o.map((x) => <button key={x.value} onClick={() => go(+x.value)}>B{x.value}</button>)}</div></div><output>{String(at)}</output></main> }
