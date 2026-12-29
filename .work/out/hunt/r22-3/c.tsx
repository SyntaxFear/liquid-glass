import { useEffect, useState } from 'react'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassHeatmapDays, GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
const W = () => window as any

// A flat treemap whose parts have a colour each, as the row of `data` in the table allows
export const TreeTones = () => <GlassTreemap aria-label="Disk" data={[{ label: 'Photos', value: 40, tone: 'orange' }, { label: 'Music', value: 20, color: '#123456' }, { label: 'Other', value: 5 }]} />
// A share whose last candle ticks, and a new one now and then; the dates are Date objects
export const Live = () => {
  const [rows, set] = useState(() => Array.from({ length: 20 }, (_, i) => ({ at: new Date(2026, 9, 1 + i), open: 100 + i, high: 104 + i, low: 98 + i, close: 102 + i })))
  useEffect(() => { W().tick = (close: number) => set((r) => [...r.slice(0, -1), { ...r[r.length - 1], close, high: Math.max(close, r[r.length - 1].high) }]); W().next = () => set((r) => [...r.slice(1), { ...r[r.length - 1], at: new Date(+r[r.length - 1].at + 864e5) }]); W().move = () => set((r) => r.map((x) => ({ ...x, at: new Date(+x.at + 30 * 864e5) }))) }, [])
  return <GlassCandlestickChart aria-label="Live" data={rows} x="at" />
}
// Shapes that are turned on and off
export const Shapes = () => {
  const [on, set] = useState(['a', 'b'])
  useEffect(() => void (W().on = set), [])
  const all = [{ key: 'a' as const, label: 'Lisbon', tone: 'blue' as const }, { key: 'b' as const, label: 'Porto', tone: 'orange' as const }]
  return <GlassRadarChart aria-label="Marks" data={['x', 'y', 'z', 'w'].map((of, i) => ({ of, a: i + 2, b: 6 - i }))} x="of" series={all.filter((s) => on.includes(s.key))} />
}
// A year switch
export const Year = () => {
  const [y, set] = useState(2026)
  useEffect(() => void (W().year = set), [])
  return <GlassHeatmapDays aria-label="Runs" from={`${y}-01-01`} to={`${y}-12-31`} missing={0} data={[{ date: '2026-03-01T08:00:00Z', value: 4 }, { date: '2025-03-01', value: 2 }]} />
}
export const Org = () => {
  const [items, set] = useState<GlassOrgItem[]>([{ value: '1', label: 'Ana', children: [{ value: '2', label: 'Bo' }, { value: '3', label: 'Cy', children: [{ value: '4', label: 'Di' }] }] }])
  const [value, choose] = useState<string | null>('4')
  useEffect(() => { W().items = set; W().choose = choose }, [])
  return <GlassOrgChart aria-label="House" items={items} value={value} onValueChange={(v) => { (W().told ??= []).push(v); choose(v) }} />
}
// A plan kept on a server: the answer comes after 700 ms; or is refused
export const Server = () => {
  const [tasks, set] = useState<GlassGanttTask[]>([{ value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16' }, { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' }])
  const say = (task: GlassGanttTask) => { (W().told ??= []).push([task.value, task.start, task.end]); setTimeout(() => !W().no && set((all) => all.map((one) => (one.value === task.value ? task : one))), W().late ?? 700) }
  useEffect(() => void (W().tasks = set), [])
  return <GlassGanttChart aria-label="Plan" tasks={tasks} onTaskChange={say} />
}
export const Scores = () => {
  const [s, set] = useState<Record<string, number | null>>({ ana: 10, bo: 8, cy: 6, di: 4, me: 2 })
  const [picked, pick] = useState('')
  useEffect(() => void (W().scores = set), [])
  return <><GlassLeaderboard podium max={4} aria-label="Week" items={Object.entries(s).map(([id, score]) => ({ id, name: `${id} name`, score, me: id === 'me', onSelect: () => pick(id) }))} /><p id="picked">{picked}</p></>
}
export const Votes = () => {
  const [sent, set] = useState('')
  const [o, more] = useState([{ value: 'a', label: 'A', votes: 3 }, { value: 'b', label: 'B', votes: 1 }])
  useEffect(() => void (W().options = more), [])
  return (
    <GlassForm onSubmit={(d: any) => { set(JSON.stringify(d instanceof FormData ? [...d] : d)) }}>
      <GlassField name="place"><GlassFieldLabel>Place</GlassFieldLabel><GlassPoll question="Where?" options={o} required /><GlassFieldError /></GlassField>
      <GlassPoll question="When?" name="when" multiple voters={10} options={[{ value: 'mon', label: 'Mon', votes: 4 }, { value: 'tue', label: 'Tue', votes: 9 }]} />
      <GlassFormSubmit>Send</GlassFormSubmit>
      <button type="reset">reset</button>
      <p id="sent">{sent}</p>
    </GlassForm>
  )
}
/** Voted on the server: it answers after a second, with the numbers of the others that have grown meanwhile */
export const Late = () => {
  const [v, set] = useState<string | null>(null)
  return <GlassPoll question="Where?" value={v} onValueChange={(x) => setTimeout(() => set(x), 600)} options={[{ value: 'a', label: 'A', votes: 3 }, { value: 'b', label: 'B', votes: 1 }]} />
}
// Several with one that is read in all
export const Synced = () => {
  const [at, set] = useState<number | null>(null)
  const d = Array.from({ length: 8 }, (_, i) => ({ d: `2026-10-0${i + 1}`, open: i, high: i + 3, low: i - 1, close: i + 1, name: `p${i}` }))
  return <div className="flex flex-col gap-4"><GlassCandlestickChart aria-label="one" data={d} x="d" active={at} onActiveChange={set} /><GlassFunnelChart aria-label="two" data={d.map((r) => ({ label: r.name, value: 20 - r.open }))} active={at} onActiveChange={set} /><GlassScatterPlot aria-label="three" data={d} x="open" y="high" label="name" active={at} onActiveChange={set} /></div>
}
export const Rate = () => <GlassHeatmap aria-label="Rate" rows={['a', 'b']} columns={['x', 'y', 'z']} data={[[0.12, 0.5, 0.98], [0.03, 0.7, 1]]} format={{ style: 'percent' }} min={0} max={1} />
