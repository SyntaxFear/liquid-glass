import { useState } from 'react'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
const W = window as any
export const Tree = () => <GlassTreemap aria-label="t" height={200} data={[{ label: 'Rent', value: 5, tone: 'green' }, { label: 'Food', value: 3, color: 'rgb(18, 52, 86)' }, { label: 'Fun', value: 2 }]} />
const H = Array.from({ length: 30 }, (_, i) => ({ time: new Date(Date.UTC(2026, 9, 1, i)).toISOString(), open: 10 + i, close: 11 + i, high: 13 + i, low: 9 + i, v: i }))
export const Iso = () => <div className="flex flex-col gap-6"><GlassCandlestickChart aria-label="c" data={H} x="time" /><GlassChart aria-label="l" data={H} x="time" series={[{ key: 'v', label: 'Visits' }]} /></div>
const TASKS: GlassGanttTask[] = [{ value: 'a', label: 'Research', start: '2026-10-05', end: '2026-10-09' }, { value: 'b', label: 'Design', start: '2026-10-12', end: '2026-10-20', after: 'a', progress: 40 }, { value: 'c', label: 'Launch', start: '2026-10-23', milestone: true, after: 'b' }]
export const Gantt = () => { const [tasks, set] = useState(TASKS); W.tasks = tasks; W.calls ??= 0; return <GlassGanttChart aria-label="g" now="2026-10-10" tasks={tasks} onTasksChange={(t: any) => { W.calls++; set(t) }} /> }
export const Org = () => { const [e, set] = useState(['ceo']); const [v, val] = useState<string | null>(null); W.org = [e, v]; return <GlassOrgChart aria-label="o" expanded={e} onExpandedChange={set} value={v} onValueChange={val} items={[{ value: 'ceo', label: 'Ana', children: [{ value: 'x', label: 'Bo', children: [{ value: 'x1', label: 'Cy' }] }, { value: 'y', label: 'Di', disabled: true, children: [{ value: 'y1', label: 'Ed' }] }] }]} /> }
export const Odd = () => <div className="flex flex-col gap-6">
  <GlassHeatmap aria-label="Heat" rows={['a', 'b']} columns={['x', 'y']} data={[[0, 0], [0, 0]]} />
  <GlassHeatmap aria-label="Heat2" rows={['a', 'b']} columns={['x', 'y']} data={[[5, 5], [5, null]]} />
  <GlassSankeyChart aria-label="Loop" height={160} data={[{ from: 'A', to: 'B', value: 4 }, { from: 'B', to: 'A', value: 2 }, { from: 'B', to: 'C', value: null as any }, { from: 'B', to: 'D', value: 2 }]} />
  <GlassFlowDiagram aria-label="Lone" orientation="horizontal" nodes={[{ id: 'Only' }]} data={[]} />
  <GlassFlowDiagram aria-label="Self" data={[{ from: 'A', to: 'A', label: 'again' }, { from: 'A', to: 'B' }, { from: 'A', to: 'B', label: 'twice' }]} />
  <GlassRadarChart aria-label="Two" x="m" series={[{ key: 'v', label: 'V' }]} data={[{ m: 'a', v: 1 }, { m: 'b', v: 2 }]} />
  <GlassFunnelChart aria-label="Fz" data={[{ label: 'a', value: 0 }, { label: 'b', value: 0 }]} />
  <GlassFunnelChart aria-label="Up" data={[{ label: 'a', value: 10 }, { label: 'b', value: 30 }]} />
  <GlassScatterPlot aria-label="Dot" x="a" y="b" data={[{ a: 1, b: 1 }]} />
</div>
export const Words = () => { const [d, set] = useState([{ label: 'one', value: 9 }, { label: 'two', value: 5 }, { label: 'three', value: 3 }]); W.words = set; return <GlassWordCloud aria-label="w" data={d} height={220} /> }
export const Dots = () => <GlassScatterPlot aria-label="s" x="a" y="b" size="n" group="g" label="name" data={Array.from({ length: 12 }, (_, i) => ({ a: i * 3, b: (i * 7) % 11, n: i + 1, g: i % 2 ? 'Lake' : 'Hill', name: `House ${i}` }))} />
