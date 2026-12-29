import { useEffect, useState } from 'react'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (k: string, v: unknown) => void (w[k] = [...(w[k] ?? []), v])
const useBusy = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 100); return () => clearInterval(t) }, []); return n }
export function Heat() {
  useBusy()
  return <GlassHeatmap aria-label="H" rows={['Mon', 'Tue', 'Wed']} columns={Array.from({ length: 12 }, (_, i) => `${i}:00`)} data={[0, 1, 2].map((r) => Array.from({ length: 12 }, (_, i) => r * 12 + i))} format={{ style: 'currency', currency: 'EUR' }} onActiveChange={(c) => log('act', c)} />
}
/** Live: a number changes under the lens; a row is added in front. */
export function HeatLive() {
  const [n, set] = useState(0); w.tick = set; w.more = 0
  return <GlassHeatmap aria-label="H" rows={['Mon', 'Tue', 'Wed']} columns={['a', 'b', 'c', 'd']} data={[[1, 2, 3, 4], [5, n, 7, 8], [9, 10, 11, 12]]} />
}
export const HeatOdd = () => (
  <div className="grid w-60 gap-6">
    <GlassHeatmap aria-label="tiny" rows={['Donaudampfschifffahrtsgesellschaftskapitän', 'B']} columns={['Montagnachmittag', 'Dienstag', 'Mittwoch']} data={[[0.000012, 0.00003, 0.00001], [0.00005, null, undefined]]} />
    <GlassHeatmap aria-label="huge" rows={['A', 'B']} columns={['x', 'y']} data={[[1.2e12, 3.5e12], [-4.1e11, 0]]} format={{ style: 'currency', currency: 'USD' }} />
    <GlassHeatmap aria-label="strings" rows={['A']} columns={['x', 'y']} data={[['12', '40'] as never]} />
    <GlassHeatmap aria-label="nan" rows={['A']} columns={['x', 'y']} data={[[NaN, Infinity]]} />
    <GlassHeatmap aria-label="one" rows={['A']} columns={['x']} data={[[-5]]} />
    <GlassHeatmap aria-label="percent" rows={['A', 'B']} columns={['x', 'y']} data={[[0.1, -0.3], [0.2, 0]]} format={{ style: 'percent', maximumFractionDigits: 0 }} />
    <GlassHeatmap aria-label="short" rows={['A', 'B']} columns={['x', 'y']} data={[]} />
    <GlassHeatmap aria-label="cohort" rows={['Jan', 'Feb', 'Mar']} columns={['0', '1', '2']} data={[[100, 80, 60], [100, 70], [100]]} />
  </div>
)
/** From an API: the times are ISO with a clock; first nothing, then there. */
export function Days() {
  const [data, set] = useState<any[]>([]); const [y, sy] = useState<any>({}); w.set = set; w.span = sy
  useBusy()
  return <GlassHeatmapDays aria-label="Runs" data={data.map((d) => ({ ...d }))} missing={0} {...y} onActiveChange={(c) => log('day', c)} />
}
export function DaysBox() {
  const [b, set] = useState(300); w.box = set
  return <div style={{ width: b }}><GlassHeatmapDays aria-label="Runs" from="2026-01-01" to="2026-12-31" missing={0} data={[{ date: '2026-12-31', value: 9 }, { date: '2026-01-01', value: 4 }]} /></div>
}
export function Flow() {
  useBusy()
  const [n, set] = useState(0); w.grow = set
  return <GlassFlowDiagram aria-label="F" onActiveChange={(c) => log('act', c)} nodes={[{ id: 'a', description: 'First' }, { id: 'b', icon: <i>i</i>, description: 'Second' }]} data={[{ from: 'a', to: 'b' }, { from: 'b', to: 'c', label: 'Yes' }, { from: 'b', to: 'd', label: 'No' }, ...(n ? [{ from: 'd', to: 'e' }, { from: 'z', to: 'a' }] : [])]} />
}
export const FlowOdd = () => (
  <div className="grid w-60 gap-6">
    <GlassFlowDiagram aria-label="long" nodes={[{ id: '1', label: 'Rechtsschutzversicherungsgesellschaften', tone: 'red' }, { id: '2', label: 'これは日本語のとても長い名前のステップです' }]} data={[{ from: '1', to: '2', label: 'Wenn genehmigt und unterschrieben' }, { from: '2', to: '1', label: 'zurück' }]} />
    <GlassFlowDiagram aria-label="self" data={[{ from: 'Poll', to: 'Poll', label: 'every 5s' }, { from: 'Poll', to: 'Poll', label: 'again' }]} />
    <GlassFlowDiagram aria-label="alone" data={[]} nodes={[{ id: 'x' }, { id: 'y' }]} />
    <GlassFlowDiagram aria-label="none" data={[]} />
    <GlassFlowDiagram aria-label="ids" nodes={[{ id: 1 as never, label: 'One' }, { id: 2 as never, label: 'Two' }]} data={[{ from: 1 as never, to: 2 as never, label: null as never }]} />
  </div>
)
export function FlowBig() {
  return <GlassFlowDiagram aria-label="big" orientation="horizontal" data={Array.from({ length: 120 }, (_, i) => ({ from: `s${Math.floor(i / 3)}`, to: `s${i + 1}`, label: i % 4 ? undefined : 'x' }))} />
}
const Clock = () => { const [n, set] = useState(0); return <button onClick={() => set(n + 1)}>n{n}</button> }
export function Isle() {
  const n = useBusy()
  const [ids, set] = useState(['timer', 'song']); const [open, so] = useState<string | null>(null); w.ids = set; w.exp = so
  return <><div style={{ height: 60 }} /><GlassDynamicIsland expanded={open} onExpandedChange={(x) => { log('exp_', x); so(x) }} activities={ids.map((id) => ({ id, label: id === 'timer' ? 'Pasta timer' : 'Now playing ' + id, leading: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="currentColor" /></svg>, trailing: `${Math.floor(n / 10)}:${n % 10}`, content: <div><p>{id} {n}</p><input aria-label="in" /><Clock /></div> }))} /></>
}
export const IsleOdd = () => <div style={{ width: 240 }}><GlassDynamicIsland activities={[{ id: '', label: 'Empty id', trailing: 0, content: 'x' }, { id: '2', label: 'Two', trailing: 'Rechtsschutzversicherungsgesellschaftenüberweisung', content: 'y' }]} /><GlassDynamicIsland size="lg" activities={[{ id: '2', label: 'Two', leading: '🚗', trailing: 'Rechtsschutzversicherungsgesellschaftenüberweisung', content: 'y' }, { id: '2', label: 'Two again', trailing: 'b', content: 'y' }]} /></div>
