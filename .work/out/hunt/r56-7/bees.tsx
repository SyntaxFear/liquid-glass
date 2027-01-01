'use client'
import { useEffect, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer, type GlassStoryPerson } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const pic = (c: string, n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/><path fill="#fff" d="M45 ${60 - n * 5}l16 9v18l-16 9-16-9V${69 - n * 5}z"/></svg>`)}`
type Hive = { id: string; name: string; weight: number | null; battery: number | null; charging?: boolean }
const HIVES: Hive[] = [{ id: 'oak', name: 'Under the oak', weight: 38.4, battery: 71 }, { id: 'wall', name: 'By the wall', weight: 31.2, battery: 14 }, { id: 'road', name: 'At the road', weight: null, battery: null }]
const days = (k: number) => Array.from({ length: 300 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 20 + i)).toISOString().slice(0, 10), value: Math.round((Math.sin((i - 40) / 50 + k) * 8 + Math.sin(i * 1.7) * 3) * 10) / 10 })).filter((_, i) => i % 9 !== k)
const HOURS = ['6', '8', '10', '12', '14', '16', '18', '20'].map((h) => h + ':00')
const flights = (k: number) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((_, d) => HOURS.map((_, h) => (d === 2 + k ? null : Math.max(0, Math.round(900 * Math.exp(-((h - 3.5) ** 2) / 5) * (1 - 0.08 * d * k) + 30 * Math.sin(d * h))))))
const price = (n: number, step: number) => Array.from({ length: n }, (_, i) => { const at = (k: number) => 11 + 2 * Math.sin(k / 4) + 0.5 * Math.sin(k * 2.1); const [o, c] = [at(i), at(i + 1)].map((v) => Math.round(v * 100) / 100); return { day: new Date(Date.UTC(2026, 11, 30 - (n - 1 - i) * step)).toISOString().slice(0, 10), open: o, close: c, high: Math.round((Math.max(o, c) + 0.3) * 100) / 100, low: Math.round((Math.min(o, c) - 0.25) * 100) / 100 } })
const PEOPLE: GlassStoryPerson[] = [
  { id: 'lia', name: 'Lia', stories: [{ id: 'l1', alt: 'A swarm in a pear tree', caption: 'Came down at noon', when: '2h', src: pic('#b45309', 0) }, { id: 'l2', alt: 'The swarm in its box', when: '1h', src: pic('#15803d', 1) }] },
  { id: 'otar', name: 'Otar', stories: [{ id: 'o1', alt: 'A frame full of honey', caption: 'Lime blossom, nothing else', when: '5h', src: pic('#1d4ed8', 2) }] },
  { id: 'eka', name: 'Eka', stories: [{ id: 'e1', alt: 'Snow on ten hives', when: '9h', src: pic('#6d28d9', 3) }, { id: 'e2', alt: 'The same with a cat', when: '8h', src: pic('#be185d', 4) }] },
]
let saves = 0
export const App = () => {
  const [view, setView] = useState<'yard' | 'honey' | 'people'>('yard')
  const [hives, setHives] = useState(HIVES)
  const [id, setId] = useState<string | null>(null)
  const hive = hives.find((h) => h.id === id)
  const [steps, setSteps] = useState(['mouse'])
  const [show, setShow] = useState(true)
  const [weigh, setWeigh] = useState(false)
  const [range, setRange] = useState('days')
  const [prices, setPrices] = useState<any[]>([])
  const [jars, setJars] = useState({ oak: 24, wall: 11, road: 0 } as Record<string, number>)
  const [cell, setCell] = useState<any>(null)
  const [day, setDay] = useState<string | null>(null)
  const [seen, setSeen] = useState<string[]>([])
  const [follows, setFollows] = useState<string[]>(['lia'])
  const [who, setWho] = useState<string>('lia')
  const [reading, setReading] = useState(false)
  const [notes, setNotes] = useState<any[]>([{ id: 'n1', hive: 'oak', author: 'Lia', time: Date.now() - 9e6, body: 'The queen has a blue dot.' }])
  useEffect(() => { if (view !== 'honey') return; setPrices([]); const t = setTimeout(() => setPrices(range === 'days' ? price(30, 1) : price(20, 7)), 700); return () => clearTimeout(t) }, [view, range])
  const tick = (s: string) => setSteps((was) => (was.includes(s) ? was : [...was, s]))
  const total = Object.values(jars).reduce((a, b) => a + b, 0)
  const people = PEOPLE.filter((p) => follows.includes(p.id)).map((p) => ({ ...p, stories: p.stories.map((s) => ({ ...s, seen: seen.includes(s.id!) })) }))
  const list = notes.filter((n) => n.hive === id)
  const link = (v: typeof view, n: string) => <GlassNavbarLink href={'#' + v} current={view === v} onClick={(e: any) => { e.preventDefault(); setView(v) }}>{n}</GlassNavbarLink>
  return <div className="min-h-dvh"><GlassNavbar><GlassNavbarBrand href="#yard">Nine hives</GlassNavbarBrand><GlassNavbarLinks>{link('yard', 'Yard')}{link('honey', 'Honey')}{link('people', 'Neighbours')}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => setWeigh(true)}>Weigh</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-5xl space-y-8 p-4 pt-8 pb-16">
      {view === 'yard' && <>{show ? <GlassOnboardingChecklist title="Before the first frost" doneTitle="They can sleep" value={steps} onValueChange={(v) => { log('steps ' + v); setSteps(v) }} onDismiss={() => { setShow(false); toast('You find it under Weigh', { action: { label: 'Undo', onAction: () => setShow(true) } } as any) }} className="max-w-md" steps={[
        { value: 'weigh', label: 'Weigh the one at the road', description: 'It wants 18 kg for the winter.', action: <GlassSoftButton onClick={() => setWeigh(true)}>Weigh it</GlassSoftButton> },
        { value: 'mouse', label: 'Mouse guards', description: 'A strip over each door.' },
        { value: 'battery', label: 'Change the battery by the wall', description: 'The scale runs on it.', action: <GlassSoftButton onClick={async () => { setHives((h) => h.map((x) => (x.id === 'wall' ? { ...x, charging: true, battery: 15 } : x))); await wait(900); setHives((h) => h.map((x) => (x.id === 'wall' ? { ...x, charging: false, battery: 100 } : x))); tick('battery') }}>Changed</GlassSoftButton> },
        { value: 'lia', label: 'Ask Lia to look in', action: <GlassSoftButton onClick={() => { setView('people'); tick('lia') }}>Go to her</GlassSoftButton> }]} /> : null}
        <GlassBentoGrid>
          {hives.map((h) => <GlassBentoTile key={h.id} title={<h3><button type="button" className="text-start after:absolute after:inset-0" onClick={() => setId(h.id)}>{h.name}</button></h3>} description={h.weight === null ? 'Not weighed' : `${h.weight} kg`}><div className="flex h-full items-end"><GlassBattery size="md" value={h.battery} charging={h.charging} aria-label={`Scale ${h.name}, battery`} /></div></GlassBentoTile>)}
          <GlassBentoTile title={<h3>At the hives</h3>}><GlassAnalogClock size="md" variant="bare" timeZone="Asia/Tbilisi" aria-label="Time at the hives" /></GlassBentoTile>
          <GlassBentoTile across={4} title={<h3>Gained and lost, kg</h3>} description={day ? `On ${day}` : 'All hives together'}><GlassHeatmapDays aria-label="Gained and lost" data={days(0)} from="2026-01-20" to="2026-11-15" format={{ maximumFractionDigits: 1 }} active={day} onActiveChange={(d: any) => { log('day ' + d); setDay(d) }} /></GlassBentoTile>
        </GlassBentoGrid></>}
      {view === 'honey' && <><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold">What a pound fetches</h2><GlassTabs aria-label="Candles" size="sm" value={range} onValueChange={setRange} options={[{ value: 'days', label: 'By day' }, { value: 'weeks', label: 'By week' }]} /></div>
        <GlassCandlestickChart aria-label="Honey, a pound" data={prices} x="day" format={{ style: 'currency', currency: 'EUR' }} empty="Asking the market" onActiveChange={(i) => log('price ' + i)}>{({ y, left, right }: any) => prices.length ? <path d={`M${left} ${y(11)}H${right}`} stroke="currentColor" strokeOpacity={0.5} strokeDasharray="4 4" /> : null}</GlassCandlestickChart>
        <h2 className="text-xl font-semibold">{total} jars</h2>
        <GlassSankeyChart aria-label="Jars" nodes={[{ id: 'oak', label: 'Under the oak', tone: 'orange' }, { id: 'wall', label: 'By the wall', tone: 'green' }, { id: 'road', label: 'At the road', tone: 'teal' }, { id: 'shed', label: 'Shed' }, { id: 'market', label: 'Market' }, { id: 'gifts', label: 'Gifts' }, { id: 'us', label: 'For us' }]} data={[...Object.entries(jars).map(([from, value]) => ({ from, to: 'shed', value })), { from: 'shed', to: 'market', value: Math.round(total * 0.6) }, { from: 'shed', to: 'gifts', value: Math.round(total * 0.1) }, { from: 'shed', to: 'us', value: total - Math.round(total * 0.6) - Math.round(total * 0.1) }]} valueLabel="Jars" onActiveChange={(a) => log('jar ' + a)} /></>}
      {view === 'people' && <><h2 className="text-xl font-semibold">What they show</h2>{people.length ? <GlassStoryViewer people={people} duration={4} onSeen={(s, p) => { log('seen ' + s.id); setSeen((x) => [...x, s.id!]) }} person={who} onPersonChange={(p) => { log('person ' + p); setWho(p) }} open={reading} onOpenChange={(o, d: any) => { log(`stories ${o} ${d.reason}`); setReading(o) }} actions={(p) => <GlassFollowButton pressed={follows.includes(p.id)} aria-label={`Follow ${p.name}`} onPressedChange={async (on) => { log('follow ' + on); await wait(200); setFollows((f) => (on ? [...f, p.id] : f.filter((x) => x !== p.id))) }} />} /> : <p>You follow nobody.</p>}
        <ul className="max-w-md space-y-4">{PEOPLE.map((p) => <li key={p.id} className="flex items-center gap-3"><GlassAvatar name={p.name} size="sm" /><span className="flex-1">{p.name}</span><GlassFollowButton variant="soft" pressed={follows.includes(p.id)} aria-label={`Follow ${p.name}`} className="w-28" onPressedChange={(on) => { log('follow ' + on); setFollows((f) => (on ? [...f, p.id] : f.filter((x) => x !== p.id))) }} /></li>)}</ul></>}
    </main>
    <GlassSheet side="right" open={!!hive} onOpenChange={(o) => { if (!o) { setId(null); setCell(null) } }}><GlassSheetContent><GlassSheetTitle>{hive?.name ?? 'Hive'}</GlassSheetTitle><GlassSheetBody>{hive && <div className="space-y-6"><p>{hive.weight === null ? 'Not weighed yet' : `${hive.weight} kg`}</p>
      <GlassHeatmap aria-label="Flights by the hour" rows={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} columns={HOURS} data={flights(id === 'oak' ? 0 : 1)} tone="orange" emptyLabel="Rain" active={cell} onActiveChange={(c) => { log('cell ' + JSON.stringify(c)); setCell(c) }} />
      <GlassCommentThread aria-label="Notes" comments={toCommentTree(list)} onSend={async (body, to) => { await wait(300); setNotes((n) => [...n, { id: 'x' + n.length, hive: id, parentId: to?.id, author: 'Mari', time: Date.now(), body, mine: true }]) }} onRemove={(c) => { const was = notes; setNotes((n) => n.filter((x) => x.id !== c.id)); toast('Note gone', { action: { label: 'Undo', onAction: () => setNotes(was) } } as any) }} /></div>}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={weigh} onOpenChange={setWeigh}><GlassDialogContent><GlassDialogTitle>Weigh</GlassDialogTitle><GlassForm className="space-y-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(400); if (saves++ === 0) return { kg: 'The scale says 27.' }; setHives((h) => h.map((x) => (x.id === v.hive ? { ...x, weight: Number(v.kg), battery: x.battery ?? 90 } : x))); setJars((j) => ({ ...j, [v.hive]: Math.round(Number(v.kg) / 1.5) })); tick('weigh'); setWeigh(false); toast.success('Written down') }}><GlassFormMessage />
      <GlassField name="hive"><GlassFieldLabel>Hive</GlassFieldLabel><GlassSelect name="hive" className="w-full" defaultValue="road" options={hives.map((h) => ({ value: h.id, label: h.name }))} /></GlassField>
      <GlassField name="kg"><GlassFieldLabel>Kilograms</GlassFieldLabel><GlassInput required inputMode="decimal" className="w-full" /><GlassFieldError /></GlassField><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Write down</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassToaster /></div>
}
