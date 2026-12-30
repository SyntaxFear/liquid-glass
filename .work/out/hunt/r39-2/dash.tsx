import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassFlowDiagram, type GlassFlowNode, type GlassFlowWay } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
const Q = JSON.parse(new URLSearchParams(location.search).get('s') ?? '{}')
const FUN: Record<string, number[]> = { week: [12400, 5180, 2960, 1240], month: [48000, 26100, 9000, 7100], none: [] }
const NAMES = ['Mill', 'Orchard', 'Harbour', 'Attic', 'Garden', 'Tower', 'Barn', 'Bridge', 'Willow', 'Corner', 'Chapel', 'Meadow']
const houses = (k: number) => NAMES.map((n, i) => ({ name: `${n} House`, km: Math.round((0.3 + 9 * ((i * 0.618 * k) % 1)) * 10) / 10, place: ['By the water', 'In town', 'In the hills'][i % 3]!, price: 90 + ((i * 37 * k) % 110) }))
const STEPS: GlassFlowNode[] = [{ id: 'ask', label: 'A guest asks', description: 'By letter or on the site.' }, { id: 'free', label: 'Room free?', description: 'The calendar knows.' }, { id: 'offer', label: 'Send an offer', description: 'Good for two days.' }, { id: 'other', label: 'Offer other nights', description: 'The three nearest.' }, { id: 'booked', label: 'Booked', tone: 'green' }]
const WAYS: GlassFlowWay[] = [{ from: 'ask', to: 'free' }, { from: 'free', to: 'offer', label: 'Yes' }, { from: 'free', to: 'other', label: 'No' }, { from: 'other', to: 'free', label: 'Try these' }, { from: 'offer', to: 'booked' }]
const team = (extra: string[], hired: boolean): GlassOrgItem[] => [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki Tanaka', description: 'Bread' }, ...(hired ? [] : [{ value: 'omar', label: 'Omar Haddad', description: 'Wine' }])] }, { value: 'lena', label: 'Lena Vogt', description: 'Rooms', children: extra.map((e) => ({ value: e, label: e, description: 'New here' })) }] }]
const Box = ({ title, dark, children }: any) => <GlassPanel className={`p-5 ${dark ? 'dark' : ''}`}><h2 className="mb-3 font-semibold">{title}</h2>{children}</GlassPanel>
export const Dash = () => {
  const [ready, setReady] = useState(false)
  const [range, setRange] = useState<string>(Q.range ?? 'week')
  const [k, setK] = useState<number>(Q.k ?? 1)
  const [extra, setExtra] = useState<string[]>(Q.extra ?? [])
  const [left, setLeft] = useState<boolean>(Q.left ?? false)
  const [who, setWho] = useState<string | null>(Q.who ?? null)
  const [step, setStep] = useState<string | null>(null)
  const [waits, setWaits] = useState<boolean>(Q.waits ?? false)
  const [note, setNote] = useState<boolean>(Q.note ?? false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 600); return () => clearTimeout(t) }, [])
  const f = ready ? FUN[range]! : []
  return (
    <main className="min-h-screen bg-white p-4 text-neutral-900 sm:p-6 dark:bg-neutral-950 dark:text-white">
      {note && <p data-note className="mb-4 rounded-xl bg-amber-200 p-4 text-black">Two guests wait for an answer.</p>}
      <header className="mb-4 flex flex-wrap gap-3">
        <GlassTabs aria-label="Range" size="sm" value={range} onValueChange={setRange} options={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'none', label: 'Never' }]} />
        <GlassButton size="sm" onClick={() => setK(k === 1 ? 2.3 : 1)}>Season</GlassButton>
        <GlassButton size="sm" onClick={() => setExtra([...extra, `New ${extra.length + 1}`])}>Hire</GlassButton>
        <GlassButton size="sm" onClick={() => setLeft(!left)}>Omar</GlassButton>
        <GlassButton size="sm" onClick={() => setWaits(!waits)}>Queue</GlassButton>
        <GlassButton size="sm" onClick={() => setNote(!note)}>Note</GlassButton>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        <Box title="Funnel"><GlassFunnelChart aria-label="Funnel" data={['Opened the page', 'Picked dates', 'Chose a room', 'Paid'].slice(0, f.length).map((label, i) => ({ label, value: f[i]! }))} xLabel="Step" valueLabel="Guests" /></Box>
        <Box title="Prices"><GlassScatterPlot aria-label="Prices" data={ready ? houses(k) : []} x="km" xLabel="Distance" y="price" yLabel="A night" label="name" group="place" groupLabel="Where" height={260} /></Box>
        <Box title="Booking"><GlassFlowDiagram aria-label="Booking" active={step} onActiveChange={setStep} nodes={ready ? [...STEPS, ...(waits ? [{ id: 'wait', label: 'Waiting list', tone: 'orange' as const }] : [])] : []} data={ready ? [...WAYS, ...(waits ? [{ from: 'other', to: 'wait', label: 'None' }] : [])] : []} /><p data-at>{step ?? 'no step'}</p></Box>
        <Box title="Team"><GlassOrgChart aria-label="Team" items={ready ? team(extra, left) : []} value={who} onValueChange={setWho} /><p data-who>{who ?? 'nobody'}</p></Box>
      </div>
    </main>
  )
}
