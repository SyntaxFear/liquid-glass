import { useEffect, useState } from 'react'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const w = () => window as any
type Row = { label: string; value: number | null }
const DATA: Record<string, Row[] | null> = {
  week: [{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: 5180 }, { label: 'Chose a room', value: 2960 }, { label: 'Paid', value: 1240 }],
  month: [{ label: 'Opened the page', value: 51200 }, { label: 'Picked dates', value: 19870 }, { label: 'Chose a room', value: 11400 }, { label: 'Added breakfast', value: 6100 }, { label: 'Paid', value: 4980 }],
  today: [{ label: 'Opened the page', value: 310 }, { label: 'Picked dates', value: 92 }, { label: 'Chose a room', value: null }, { label: 'Paid', value: 0 }],
}
export function Hotel() {
  const [range, setRange] = useState('week')
  const [data, setData] = useState<Row[]>([])
  const [at, setAt] = useState<number | null>(null)
  const [load, setLoad] = useState<number | null>(null)
  const [goal, setGoal] = useState(80)
  const [open, setOpen] = useState(false)
  const [live, setLive] = useState(false)
  w().s = { range, at, load, goal, data }
  useEffect(() => { let on = true; setAt(null); const t = setTimeout(() => { if (!on) return; setData(DATA[range]!); setLoad(range === 'week' ? 71 : range === 'month' ? 88 : 34) }, 400); return () => { on = false; clearTimeout(t) } }, [range])
  useEffect(() => { if (!live) return; const t = setInterval(() => { setData((d) => d.map((x) => ({ ...x, value: x.value === null ? null : x.value + 3 }))); setLoad((l) => Math.min(100, (l ?? 0) + 1)) }, 300); return () => clearInterval(t) }, [live])
  const zones = [{ from: 0, label: 'Quiet', tone: 'orange' as const }, { from: 50, label: 'Good', tone: 'green' as const }, { from: 90, label: 'Nearly full', tone: 'red' as const }]
  const pct = (v: number) => `${v}%`
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <GlassPageHeader title="Harbour Hotel" description="How the house is doing" actions={<><GlassSoftButton size="lg" aria-pressed={live} onClick={() => setLive(!live)}>Live</GlassSoftButton><GlassSoftButton size="lg" onClick={() => setOpen(true)}>Goal</GlassSoftButton></>} />
      <div className="flex flex-col gap-5">
        <GlassTabs aria-label="Range" value={range} onValueChange={setRange} options={[{ value: 'today', label: 'Today' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} />
        <GlassPanel className="flex flex-wrap items-start justify-around gap-6 p-6">
          <GlassGauge size="lg" label="Rooms taken" value={load} format={pct} target={goal} zones={zones} showRange />
          <GlassGauge label="Outside" min={-20} max={40} value={load === null ? null : 6.5} format={{ style: 'unit', unit: 'celsius' }} showRange />
          <GlassGauge label="Pool" min={10} max={40} value={load === null ? null : 27.5} target={28} format={(v) => `${v}°`} color="#ff8d28" />
          <GlassGauge size="sm" tube={false} label="Kitchen" value={null} emptyLabel="Closed" zones={zones} />
        </GlassPanel>
        <div className="grid gap-5 lg:grid-cols-[3fr_2fr]">
          <GlassPanel className="min-w-0 p-5"><h2 className="mb-4 text-[17px] leading-6 font-semibold">From a visit to a booking</h2>
            <GlassFunnelChart aria-label="From a visit to a booking" data={data} xLabel="Step" valueLabel="Guests" height={260} active={at} onActiveChange={setAt} empty="Loading" /></GlassPanel>
          <GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>Step</GlassTableHead><GlassTableHead className="text-end">Guests</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{data.map((d, i) => <GlassTableRow key={d.label} className={i === at ? 'bg-current/10' : ''} onMouseEnter={() => setAt(i)} onMouseLeave={() => setAt(null)}><GlassTableCell>{d.label}</GlassTableCell><GlassTableCell className="text-end tabular-nums">{d.value ?? '–'}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
        </div>
        <GlassStatGroup aria-label="Money"><GlassStat label="Nights" value={962} change={0.12} /><GlassStat label="Paid" value={data.at(-1)?.value ?? 0} /></GlassStatGroup>
      </div>
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Goal</GlassDialogTitle><div className="flex flex-col items-center gap-4"><GlassGauge label="Rooms taken" value={load} target={goal} format={pct} zones={zones} /><RangeSlider label="Goal" value={goal} onChange={setGoal} min={0} max={100} /></div></GlassDialogContent></GlassDialog>
    </main>
  )
}
