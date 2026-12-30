import { useState } from 'react'
import { GlassBarChart, GlassLineChart, GlassDonutChart } from '@/components/liquid-glass/glass-chart'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
const D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], V: any = { a: [4, 9, 6, 12, 8, 15], b: [14, 3, 11, 2, 13, 5], c: [7, 7, 1] }
const day = (n: number) => new Date(Date.UTC(2026, 11, 7 + n)).toISOString().slice(0, 10)
const C: any = {
  Bars: (v: number[], x: any) => <GlassBarChart aria-label="x" data={v.map((n, i) => ({ d: D[i], n }))} x="d" series={[{ key: 'n', label: 'Sold' }]} {...x} />,
  Line: (v: number[], x: any) => <GlassLineChart aria-label="x" data={v.map((n, i) => ({ d: D[i], n }))} x="d" series={[{ key: 'n', label: 'Sold' }]} {...x} />,
  Donut: (v: number[], x: any) => <GlassDonutChart aria-label="x" data={v.map((n, i) => ({ label: D[i], value: n }))} {...x} />,
  Gantt: (v: number[], x: any) => <GlassGanttChart aria-label="x" now="2026-12-10" tasks={v.map((n, i) => ({ value: D[i], label: D[i], start: day(n), end: day(n + 4) }))} />,
  Radar: (v: number[], x: any) => <GlassRadarChart aria-label="x" data={v.map((n, i) => ({ d: D[i], n }))} x="d" series={[{ key: 'n', label: 'Sold' }]} max={16} {...x} />,
  Sankey: (v: number[], x: any) => <GlassSankeyChart aria-label="x" data={v.map((n, i) => ({ from: i % 2 ? 'Salary' : 'Rent', to: D[i], value: n }))} />,
  Tree: (v: number[], x: any) => <GlassTreemap aria-label="x" data={v.map((n, i) => ({ label: D[i], value: n }))} {...x} />,
  Org: (v: number[], x: any) => <GlassOrgChart aria-label="x" items={v.length ? [{ value: 'top', label: 'Ana', children: v.map((n, i) => ({ value: D[i], label: D[i] + n })).slice(0, 3 + (v[0] % 3)) }] : []} />,
  Cloud: (v: number[], x: any) => <GlassWordCloud aria-label="x" data={v.map((n, i) => ({ label: D[i] + 'day', value: n }))} />,
  Funnel: (v: number[], x: any) => <GlassFunnelChart aria-label="x" data={v.map((n, i) => ({ label: D[i], value: n * 100 }))} {...x} />,
  Scatter: (v: number[], x: any) => <GlassScatterPlot aria-label="x" data={v.map((n, i) => ({ name: D[i], a: i + n / 9, b: n }))} x="a" xLabel="A" y="b" yLabel="B" label="name" {...x} />,
  Candle: (v: number[], x: any) => <GlassCandlestickChart aria-label="x" data={v.map((n, i) => ({ day: day(i), open: n, close: n + 2 - i, high: n + 4, low: Math.max(0, n - 6) }))} x="day" {...x} />,
}
export function Any() {
  const [s, set] = useState<any>({ k: 'Bars', v: 'a', on: 1, x: {} })
  ;(window as any).put = (n: any) => set((o: any) => ({ ...o, ...n }))
  return <div className="max-w-2xl p-6" key={s.on}>{s.on ? C[s.k](V[s.v] ?? [], s.x) : null}</div>
}
