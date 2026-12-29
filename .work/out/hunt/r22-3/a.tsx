import { useEffect, useState, type ReactNode } from 'react'
import { GlassHeatmap, GlassHeatmapDays, type GlassHeatmapCell } from '@/components/liquid-glass/glass-heatmap'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const marks = [
  { of: 'Quiet', lisbon: 8.4, porto: 6.9 },
  { of: 'Kitchen', lisbon: 7.1, porto: 8.8 },
  { of: 'Beds', lisbon: 9.2, porto: 7.5 },
  { of: 'Garden', lisbon: 6.3, porto: null },
]
const days = [
  { day: '2026-10-01', open: 212, high: 218, low: 209, close: 216 },
  { day: '2026-10-02', open: 216, high: 217, low: 204, close: 206 },
  { day: '2026-10-05', open: 206, high: 213, low: 205, close: 211 },
]
const houses = [
  { km: 2.4, price: 140, name: 'Mill House', place: 'In town' },
  { km: 0.9, price: 210, name: 'Pier House', place: 'By the water' },
  { km: 7.8, price: 65, name: 'Summit House', place: 'In the hills' },
]
const spent = [
  { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] },
  { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] },
]
// every one in the Usage code of its page, written inline as there
export const use: Record<string, () => ReactNode> = {
  Heatmap: () => <GlassHeatmap aria-label="Guests by the hour" rows={['Mon', 'Tue', 'Wed']} columns={['9:00', '10:00', '11:00']} data={[[4, 12, 30], [0, 9, 22], [null, null, 18]]} />,
  Days: () => <GlassHeatmapDays aria-label="Runs" data={[{ date: '2026-10-12', value: 5 }]} missing={0} />,
  Radar: () => <GlassRadarChart aria-label="What guests say, out of ten" data={marks} x="of" series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]} max={10} />,
  Funnel: () => <GlassFunnelChart aria-label="From a visit to a booking" data={[{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: 5180 }, { label: 'Booked', value: 1240 }]} />,
  Candle: () => <GlassCandlestickChart aria-label="Coffee, price by day" data={days} x="day" format={{ style: 'currency', currency: 'USD' }} />,
  Scatter: () => <GlassScatterPlot aria-label="Houses" data={houses} x="km" xLabel="Distance" y="price" yLabel="A night" label="name" group="place" />,
  Treemap: () => <GlassTreemap aria-label="Spent in October" data={spent} valueLabel="Spent" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />,
  Sankey: () => <GlassSankeyChart aria-label="A month's money" data={[{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Budget', to: 'Rent', value: 1400 }, { from: 'Budget', to: 'Food', value: 620 }]} />,
  Flow: () => <GlassFlowDiagram aria-label="An order" data={[{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }]} />,
  Org: () => <GlassOrgChart aria-label="The house" items={[{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen' }, { value: 'lena', label: 'Lena Vogt', description: 'Garden' }] }]} />,
  Gantt: () => <Plan />,
  Words: () => <GlassWordCloud aria-label="What guests wrote" data={[{ label: 'quiet', value: 64 }, { label: 'breakfast', value: 41, tone: 'orange' }, { label: 'garden', value: 27, tone: 'green' }]} />,
  Leader: () => <GlassLeaderboard aria-label="This week" podium max={5} items={[{ id: 'ana', name: 'Ana Beridze', score: 980, change: 2 }, { id: 'mina', name: 'Mina Sato', score: 402, me: true }]} />,
  Poll: () => <GlassPoll question="Where shall we meet?" options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }]} onValueChange={(v) => ((window as any).voted ??= []).push(v)} />,
}
function Plan() {
  const [tasks, setTasks] = useState([
    { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
    { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' },
  ])
  return <GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={setTasks} />
}
export function One() {
  const n = new URLSearchParams(location.search).get('n')!
  const [beat, set] = useState(0)
  useEffect(() => { (window as any).beat = (on: boolean) => { clearInterval((window as any).t); if (on) (window as any).t = setInterval(() => set((b) => b + 1), 30) } }, [])
  return <div data-beat={beat} className="flex w-full flex-col gap-4"><h2>{n}</h2>{use[n]()}<p>under</p></div>
}
// Two charts side by side in a flex row, no width given, beside a fixed thing
export function Row() {
  const n = new URLSearchParams(location.search).get('n')!
  return <div className="flex w-full items-start gap-4"><div className="w-24 shrink-0">side</div>{use[n]()}{use[n]()}</div>
}
export function All() {
  return <div className="flex w-full flex-col gap-10">{Object.entries(use).map(([n, f]) => <section key={n} data-n={n}>{f()}</section>)}</div>
}
// Behind a switch of views, loaded later
export function Later() {
  const n = new URLSearchParams(location.search).get('n')!
  const [on, set] = useState(false)
  useEffect(() => { (window as any).on = set }, [])
  return <div hidden={!on}>{use[n]()}</div>
}
