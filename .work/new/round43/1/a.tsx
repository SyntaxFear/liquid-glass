import { useRef, useState } from 'react'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassField, GlassFieldLabel, GlassFieldHint, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import S1 from '@/docs/demos/glass-sankey-chart-basic'
import S2 from '@/docs/demos/glass-sankey-chart-colors'
import P1 from '@/docs/demos/glass-seat-picker-basic'
import P2 from '@/docs/demos/glass-seat-picker-tiers'
import P3 from '@/docs/demos/glass-seat-picker-plane'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(JSON.stringify(a))
const data = [
  { from: 'Salary', to: 'Budget', value: 3200 },
  { from: 'Budget', to: 'Rent', value: 1400 },
  { from: 'Budget', to: 'Food', value: 620 },
]
export const Demos = () => <main className="flex flex-col items-start gap-10 p-4"><S1 /><S2 /></main>
export const Demos2 = () => <main className="flex flex-col items-center gap-10 p-4"><P1 /><P2 /><P3 /></main>
export const Sankey = () => {
  const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x })); W.n = (W.n ?? 0) + 1
  return <main className="p-4"><button id="before">before</button><GlassSankeyChart id="k" aria-label="A month's money" data={data} format={(v) => `${v} coins`} onActiveChange={(a) => log('active', a)} {...p} /></main>
}
export const SankeyUse = () => {
  const [a, setA] = useState<string | number | null>('Budget')
  return <main className="grid gap-6 p-4 max-w-3xl">
    <GlassSankeyChart aria-label="usage" data={data} />
    <GlassPanel className="p-5"><GlassSankeyChart aria-label="tones" tone="purple" height={180} data={[{ from: 'Coal and lignite power stations', to: 'Grid', value: 40 }, { from: 'Wind', to: 'Grid', value: 55, tone: 'green' }, { from: 'Sun', to: 'Grid', value: 22, color: '#d4a300' }, { from: 'Grid', to: 'Homes', value: 70 }, { from: 'Grid', to: 'Industry and railways', value: 38 }]} nodes={[{ id: 'Homes', color: 'hotpink' }]} active={a} onActiveChange={setA} inLabel="Comes in" outLabel="Goes out" ofSourceLabel="Of it" /></GlassPanel>
    <GlassSankeyChart aria-label="hundred" height={120} amounts={false} active={1} data={data} />
    <GlassSankeyChart aria-label="none" data={[]} empty={<b>No flows yet</b>} />
  </main>
}
const rows = [{ label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3', 'B4'] }]
export const Seat = () => {
  const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x }))
  const ref = useRef<HTMLDivElement>(null)
  return <main className="grid gap-6 p-4"><form id="f" onSubmit={(e) => { e.preventDefault(); log('sent', new FormData(e.currentTarget).getAll('seats')) }}>
    <GlassField name="seats" {...(p.field ?? {})}><GlassFieldLabel>Your seats</GlassFieldLabel><GlassSeatPicker ref={ref} rows={rows} taken={['A3']} max={2} defaultValue={['B1']} onValueChange={(v) => log('v', v)} {...p.own} /><GlassFieldHint>Two at most</GlassFieldHint><GlassFieldError /></GlassField>
    <button>Send</button><button type="reset">Reset</button></form>
    <GlassSeatPicker aria-label="Ticket" readOnly rows={rows} defaultValue={['A1', 'A2']} legend={false} stage={false} size="sm" name="t" form="f" />
  </main>
}
