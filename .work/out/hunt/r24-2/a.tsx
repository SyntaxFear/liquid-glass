import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { RangeSlider as GlassSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const spent = [
  { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }, { label: 'Water', value: 38 }] },
  { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] },
]
const flat = spent.flatMap((g) => g.children)
/** A list beside it lights up the tile, and the tile the list. */
export function Tree() {
  const [active, setActive] = useState<number | null>(null)
  const [hidden, setHidden] = useState<string[]>([])
  const data = spent.map((g) => ({ ...g, children: g.children.filter((c) => !hidden.includes(c.label)) }))
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <GlassCard className="p-4"><GlassTreemap aria-label="Spent" data={data} active={active} onActiveChange={setActive} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /></GlassCard>
      <div className="flex flex-wrap gap-2">
        {flat.map((c, i) => <GlassSoftButton key={c.label} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onClick={() => setHidden((h) => h.includes(c.label) ? h.filter((x) => x !== c.label) : [...h, c.label])}>{c.label}</GlassSoftButton>)}
        <output id="at">{String(active)}</output>
      </div>
    </div>
  )
}
/** In a dialog, with a slider that changes the budget. */
export function TreeDialog() {
  const [rent, setRent] = useState(500)
  return (
    <GlassDialog>
      <GlassDialogTrigger asChild><GlassButton>Budget</GlassButton></GlassDialogTrigger>
      <GlassDialogContent>
        <GlassDialogTitle>Budget</GlassDialogTitle>
        <GlassTreemap aria-label="Budget" height={220} data={[{ label: 'Rent', value: rent }, { label: 'Food', value: 400 }, { label: 'Fun', value: 90, tone: 'red' }]} />
        <GlassSlider label="Rent" min={0} max={2000} value={rent} onChange={(v: any) => setRent(Array.isArray(v) ? v[0] : v)} />
      </GlassDialogContent>
    </GlassDialog>
  )
}
const people = Array.from({ length: 3000 }, (_, i) => ({ id: i, name: `Person ${i + 1}`, note: i % 3 ? 'short' : 'A longer note that goes on for more than one line in a narrow list, so that rows are uneven' }))
/** Search over a list. */
export function Find() {
  const [q, setQ] = useState('')
  const [picked, setPicked] = useState<number[]>([])
  const found = people.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <GlassInput aria-label="Find" value={q} onChange={(e: any) => setQ(e.target.value)} />
      <GlassVirtualList aria-label="People" items={found} itemKey={(p) => p.id} className="h-80" empty="Nobody">
        {(p) => <GlassItem title={p.name} description={p.note} selected={picked.includes(p.id)} onClick={() => setPicked((a) => a.includes(p.id) ? a.filter((x) => x !== p.id) : [...a, p.id])} />}
      </GlassVirtualList>
      <output id="n">{found.length} / {picked.join()}</output>
    </div>
  )
}
/** A log to which lines are added; it goes to the newest. */
export function Log() {
  const [list] = useState(createVirtualListController)
  const [lines, setLines] = useState(() => people.slice(0, 40))
  const add = () => setLines((l) => [...l, { ...people[l.length], name: `New ${l.length + 1}` }])
  useEffect(() => { list.scrollTo(lines.length - 1) }, [lines.length, list])
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <GlassVirtualList aria-label="Log" controller={list} items={lines} itemKey={(p) => p.id} className="h-72">{(p) => <GlassItem title={p.name} description={p.note} />}</GlassVirtualList>
      <GlassSoftButton onClick={add}>Add</GlassSoftButton>
      <GlassSoftButton onClick={() => { setLines((l) => [...l, { ...people[l.length], name: 'Direct' }]); list.scrollTo(lines.length) }}>Add direct</GlassSoftButton>
      <GlassSoftButton onClick={() => setLines([])}>Clear</GlassSoftButton>
    </div>
  )
}
/** Pages from a server, with a filter: another filter begins anew. */
export function Pages() {
  const [q, setQ] = useState('all')
  const [state, setState] = useState<{ rows: { id: string; name: string }[]; more: boolean }>({ rows: [], more: true })
  const load = async () => { const from = state.rows.length; await wait(200); setState((s) => ({ rows: [...s.rows, ...Array.from({ length: 15 }, (_, i) => ({ id: `${q}-${from + i}`, name: `${q} ${from + i + 1}` }))], more: from + 15 < 60 })) }
  const go = (next: string) => { setQ(next); setState({ rows: [], more: true }) }
  return (
    <GlassSheet>
      <GlassSheetTrigger asChild><GlassButton>Orders</GlassButton></GlassSheetTrigger>
      <GlassSheetContent>
        <GlassSheetTitle>Orders</GlassSheetTitle>
        <div className="flex gap-2 py-2">{['all', 'open', 'paid'].map((f) => <GlassSoftButton key={f} onClick={() => go(f)}>{f}</GlassSoftButton>)}</div>
        <GlassVirtualList variant="bare" aria-label="Orders" items={state.rows} itemKey={(o) => o.id} onReachEnd={state.more ? load : undefined} className="h-72">{(o) => <GlassItem title={o.name} onClick={() => {}} />}</GlassVirtualList>
        <output id="n">{state.rows.length}</output>
      </GlassSheetContent>
    </GlassSheet>
  )
}
export function Gauges() {
  const [v, setV] = useState(40)
  const [unit, setUnit] = useState<'c' | 'f'>('c')
  const zones = [{ from: 10, label: 'Cool', tone: 'blue' as const }, { from: 19, label: 'Comfortable', tone: 'green' as const }, { from: 26, label: 'Hot', tone: 'red' as const }]
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <GlassCard className="grid place-items-center p-4"><GlassGauge label="Load" value={v} format={{ style: 'percent' }} zones={[{ from: 0, label: 'Fine', tone: 'green' }, { from: 80, label: 'Too much', tone: 'red' }]} target={80} showRange /></GlassCard>
        <GlassCard className="grid place-items-center p-4"><GlassGauge label="Living room" min={unit === 'c' ? 10 : 50} max={unit === 'c' ? 35 : 95} value={unit === 'c' ? 21.5 : 70.7} format={{ style: 'unit', unit: unit === 'c' ? 'celsius' : 'fahrenheit' }} zones={unit === 'c' ? zones : zones.map((z) => ({ ...z, from: z.from * 1.8 + 32 }))} showRange /></GlassCard>
        <GlassCard className="grid place-items-center p-4"><GlassGauge label="Speed" max={240} value={v * 2} size="lg"><span className="text-center"><b>{v * 2}</b><br /><small>km/h</small></span></GlassGauge></GlassCard>
        <GlassCard className="grid place-items-center p-4"><GlassGauge label="Revenue" max={100000} value={v * 1000} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} target={60000} showRange /></GlassCard>
      </div>
      <GlassSlider label="Value" value={v} onChange={(x: any) => setV(Array.isArray(x) ? x[0] : x)} />
      <GlassSoftButton onClick={() => setUnit(unit === 'c' ? 'f' : 'c')}>Unit</GlassSoftButton>
    </div>
  )
}
export function Foot() {
  const [open, setOpen] = useState<string | null>('Company')
  const [at, setAt] = useState('About')
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="p-4">You are at <output id="at">{at}</output></main>
      <GlassFooter className="mt-auto">
        <GlassFooterBrand href="#home" description="Slow travel, since 2014.">Wayfare</GlassFooterBrand>
        <GlassFooterLinks>
          {[['Company', ['About', 'Jobs']], ['Help', ['Contact', 'Returns']], ['Legal', ['Terms', 'Privacy']]].map(([t, l]) => (
            <GlassFooterGroup key={t as string} title={t} open={open === t} onOpenChange={(o: boolean) => setOpen(o ? (t as string) : null)}>
              {(l as string[]).map((x) => <GlassFooterLink key={x} href={`#${x}`} current={at === x} onClick={() => setAt(x)}>{x}</GlassFooterLink>)}
            </GlassFooterGroup>
          ))}
        </GlassFooterLinks>
        <GlassFooterEnd>© 2026 Wayfare<GlassFooterLink href="#t">Terms</GlassFooterLink></GlassFooterEnd>
      </GlassFooter>
    </div>
  )
}
