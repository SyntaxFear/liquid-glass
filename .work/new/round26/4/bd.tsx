import { useEffect, useState, type ReactNode } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'
import { GlassDrawingCanvas, drawingToPng, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
const w = window as any
function useKept<T>(key: string, first: T) { const [v, set] = useState<T>(() => JSON.parse(localStorage.getItem(key) ?? 'null') ?? first); useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v]); return [v, set] as const }
const Shell = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6"><header className="flex justify-between border-b border-current/10 pb-3"><b>Harbour</b><nav className="flex gap-4 text-sm"><a href="#a">Work</a><a href="#b">Account</a></nav></header>{children}<footer className="mt-auto border-t border-current/10 pt-3 text-sm">© Harbour</footer></div>
)
/** Sketches in tabs, kept in the browser. */
export function Sketches() {
  const [tabs, setTabs] = useKept<GlassBrowserTab[]>('tabs', [{ value: 'a', label: 'Boat' }, { value: 'b', label: 'Plan of the flat' }])
  const [tab, setTab] = useKept<string | null>('tab', 'a')
  const [art, setArt] = useKept<Record<string, GlassDrawing | null>>('art', {})
  w.art = art; w.tab = tab; w.tabs = tabs
  return (
    <Shell>
      <h1 className="text-2xl font-semibold">Sketches</h1>
      <GlassBrowserTabs aria-label="Sketches" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={() => { const value = crypto.randomUUID(); setTabs((all) => [...all, { value, label: `Untitled ${all.length + 1}` }]); setTab(value) }}>
        {tabs.map((page) => (
          <GlassBrowserTabsPanel key={page.value} value={page.value} className="pt-2">
            <GlassDrawingCanvas aria-label={page.label} value={art[page.value] ?? null} onValueChange={(d) => { setArt((all) => ({ ...all, [page.value]: d })); setTabs((all) => all.map((one) => one.value === page.value ? { ...one, unsaved: true } : one)) }} />
            <div className="pt-3"><GlassButton disabled={!art[page.value]} onClick={() => { w.png = drawingToPng(art[page.value]!).length; setTabs((all) => all.map((one) => one.value === page.value ? { ...one, unsaved: false } : one)) }}>Save</GlassButton></div>
          </GlassBrowserTabsPanel>
        ))}
        {tabs.length === 0 && <p>Nothing is open.</p>}
      </GlassBrowserTabs>
    </Shell>
  )
}
/** Our offices, with one taken off and one put on. */
export function Offices() {
  const [cities, set] = useKept<GlassWorldClockCity[]>('cities', [{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Tbilisi' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }])
  w.cities = cities
  return <Shell><h1 className="text-2xl font-semibold">Offices</h1><GlassWorldClock aria-label="Our offices" cities={cities} onRemove={(gone) => set((all) => all.filter((c) => c !== gone))} /><GlassButton onClick={() => set((all) => [...all, { timeZone: 'Asia/Tokyo' }])}>Add Tokyo</GlassButton><GlassWorldClock aria-label="The call" at="2026-10-16T09:00Z" home="Europe/London" seconds cities={cities} size="lg" /></Shell>
}
/** Change the plan; use a coupon. */
export function Plans() {
  const [plan, setPlan] = useKept('plan', 'solo'), [per, setPer] = useKept('per', 'month'), [used, setUsed] = useKept('coupon', false)
  w.tries = w.tries ?? 0
  return (
    <Shell>
      <h1 className="text-2xl font-semibold">Your plan</h1>
      <GlassCoupon offer="20% off" title="For the first year" code="HARBOUR20" expires="2027-01-31" applied={used} onAppliedChange={setUsed} onApply={async () => { await new Promise((r) => setTimeout(r, 400)); return ++w.tries > 1 }} />
      <GlassPricingTable periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]} currentPlan={plan} currentPeriod={per}
        plans={[{ value: 'solo', title: 'Solo', description: 'For one', price: { month: 10, year: 8 }, features: ['One boat', { label: 'Crew', included: false }] }, { value: 'crew', title: 'Crew', description: 'For a few of you', price: { month: 25, year: 20 }, originalPrice: { year: 25 }, badge: 'Most taken', highlighted: true, featuresTitle: 'Everything in Solo, and', features: ['Five boats', 'Crew'] }, { value: 'fleet', title: 'Fleet', price: null, priceLabel: 'Let’s talk', actionLabel: 'Write to us', href: '#talk' }]}
        onChoose={async (p, period) => { await new Promise((r) => setTimeout(r, 700)); setPlan(p); setPer(period!) }}
        compare={[{ label: 'Boats', values: { solo: 1, crew: 5, fleet: 'Any' } }, { label: 'Crew', values: { crew: true, fleet: true } }]} />
    </Shell>
  )
}
/** A call and a timer over the page. */
export function Isle() {
  const [left, setLeft] = useState(65), [muted, mute] = useState(false), [call, setCall] = useState(false), [timer, setTimer] = useState(true)
  useEffect(() => { const t = setInterval(() => setLeft((n) => n - 1), 1000); return () => clearInterval(t) }, [])
  const dot = <span className="size-3 rounded-full bg-orange-500" />
  const list: GlassActivity[] = [...(call ? [{ id: 'call', label: 'Call with Nina', leading: <span className="size-3 rounded-full bg-green-500" />, trailing: 'Nina', content: <div className="flex flex-col gap-3 p-2"><b>Nina</b><div className="flex gap-2"><GlassSoftButton aria-pressed={muted} onClick={() => mute(!muted)}>{muted ? 'Unmute' : 'Mute'}</GlassSoftButton><GlassSoftButton variant="destructive" onClick={() => setCall(false)}>Hang up</GlassSoftButton></div></div> }] : []), ...(timer ? [{ id: 'timer', label: 'Timer', leading: dot, trailing: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`, content: <div className="flex items-center justify-between p-2"><b>{left} seconds</b><GlassSoftButton onClick={() => setTimer(false)}>Stop</GlassSoftButton></div> }] : [])]
  return <Shell><GlassDynamicIsland activities={list} className="fixed inset-x-0 top-3 z-40" /><h1 className="mt-10 text-2xl font-semibold">Recipe</h1>{Array.from({ length: 12 }, (_, i) => <p key={i}>Stir for as long as the timer runs. Then let it rest, and lay the table.</p>)}<GlassButton onClick={() => setCall(true)}>Nina calls</GlassButton></Shell>
}
const CATS = [{ id: 'necessary', label: 'Necessary', description: 'Your basket.', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read.' }, { id: 'maps', label: 'Maps', description: 'From another site.' }]
/** A front page: tiles, cookies, the settings again. */
export function Front() {
  const { choice, ask } = useCookieConsent()
  w.choice = choice
  return (
    <Shell>
      <h1 className="text-2xl font-semibold">Harbour</h1>
      <GlassBentoGrid>
        <GlassBentoTile across={2} down={2} title="Tonight" description="The tide is high at nine." media={<div className="absolute inset-0 bg-sky-600" />} />
        <GlassBentoTile title="12 boats" description="in the harbour" /><GlassBentoTile title="18°" description="and clear" />
        <GlassBentoTile across={2} title="Tickets"><GlassButton>Buy</GlassButton></GlassBentoTile>
        {choice?.maps && <GlassBentoTile title="Map" description="with your yes" />}
      </GlassBentoGrid>
      <button className="self-start underline" onClick={ask}>Cookies</button>
      <GlassCookieConsent categories={CATS} policy={<a href="#p">Read more</a>} />
    </Shell>
  )
}
const DATA = { id: 'ord_20417', paid: true, customer: { name: 'Hollis Reed', email: 'hollis@harbour.example', tags: ['member', 'early'] }, items: Array.from({ length: 40 }, (_, i) => ({ sku: `S-${i}`, price: i * 1.5, note: i === 33 ? 'gift for Nina' : null })) }
export function Log() {
  const [open, set] = useKept<string[]>('open', ['/customer'])
  return <Shell><h1 className="text-2xl font-semibold">Order</h1><GlassJsonViewer data={DATA} title="GET /orders/20417" search="Find in the order" expanded={open} onExpandedChange={set} /></Shell>
}
