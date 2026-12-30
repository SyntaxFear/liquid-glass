import { useState } from 'react'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const B = (p: any) => <button type="button" {...p} />
export function Meter() {
  const [k, set] = useState(0)
  const all = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((l, i) => ({ label: l, value: 8 - i, ...(l === 'h' ? { tone: 'red' as const } : {}) }))
  const data = k === 0 ? all : k === 1 ? [...all].reverse() : k === 2 ? all.filter((x) => x.label !== 'b') : all
  return <main className="p-4"><B onClick={() => set(k + 1)}>next</B>
    <div data-t="a"><GlassStorageMeter aria-label="Seats" max={40} data={data} format={(n) => `${n} seats`} tube={false} restLabel="The rest" freeLabel="Open" valueLabel={(u, m) => `${u} / ${m}`} /></div>
    <div data-t="b"><GlassStorageMeter label="Zero" max={0} data={data} emptyLabel="Nothing plugged in" /></div>
    <div data-t="c"><GlassStorageMeter label="Full" max={10} data={[{ label: 'x', value: 9 }, { label: 'y', value: 9 }]} format={(n) => `${n}`} freeLabel={null} tube={false} /></div>
    <div data-t="d"><GlassStorageMeter aria-label="Bare" max={10} data={[{ label: 'x', value: 0.0001 }]} showValue={false} legend={false} tube={false} size="lg" /></div></main>
}
export function Charts() {
  const [k, set] = useState(0)
  const pts = [{ n: 'A', a: 1, b: 2, g: 'one' }, { n: 'B', a: 1, b: 2, g: 'two' }, { n: 'C', a: 5, b: 9, g: 'one' }, { n: 'D', a: null, b: 3, g: 'one' }]
  return <main className="max-w-xl p-4"><B onClick={() => set(k + 1)}>next</B>
    <GlassRadarChart aria-label="R" data={['x', 'y', 'z', 'w'].map((m, i) => ({ m, v: k ? 9 - i : i - 2, u: i === 1 ? null : 3 }))} x={(r) => `of ${r.m}`} series={[{ key: 'v' }, { key: 'u', label: 'U' }]} min={-5} format={{ maximumFractionDigits: 1 }} xLabel="Mark for" />
    <GlassFunnelChart aria-label="F" data={k > 1 ? [] : [{ label: 'one', value: k ? 5 : 100 }, { label: 'two', value: null }, { label: 'three', value: 200, tone: 'orange' }, { label: 'four', value: 20 }]} ofFirstLabel="Vom ersten" ofPreviousLabel="Vom vorigen" valueLabel="Gäste" xLabel="Schritt" empty="Noch nichts" />
    <GlassScatterPlot aria-label="S" data={k ? [pts[2], pts[0], pts[1]] : pts} x={(r) => r.a as number} y="b" label="n" group="g" xLabel="Along" yLabel="Up" min={-5} xMax={20} defaultActive={0}>{({ x, y, left, right }) => <line data-mine="" x1={left} x2={right} y1={y(3)} y2={y(3)} stroke="red" data-x={x(2)} />}</GlassScatterPlot></main>
}
export function Spots() {
  const [n, set] = useState(2)
  return <main className="p-4"><B onClick={() => set(n + 1)}>add</B><GlassSpotlightGroup reach={100} className="grid grid-cols-2 gap-3">
    {Array.from({ length: n }, (_, i) => <GlassSpotlightCard key={i} className="p-5" data-n={i} variant={i % 2 ? 'glass' : 'plain'}><h3>Card {i}</h3><GlassButton onClick={() => ((window as any).hit = i)}>Buy {i}</GlassButton></GlassSpotlightCard>)}</GlassSpotlightGroup></main>
}
