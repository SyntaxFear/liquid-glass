import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassReceipt, type GlassReceiptItem } from '@/components/liquid-glass/glass-receipt'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

// ── The store and the server ──
type Member = { id: string; name: string; country: string; team: string; size?: string; height?: number }
type Sale = { id: string; at: string; items: GlassReceiptItem[]; tip: number; cash: number }
type Run = { who: string; ms: number; laps: number[] }
type State = { user: boolean; members: Member[]; sales: Sale[]; runs: Run[]; goal: { m: number; s: number }; spent: number; laps: number[] }
const F = ['Ana', 'Kwame', 'Yuki', 'Mateo', 'Lucía', 'Noah', 'Amara', 'Ivo', 'Leila', 'Tom', 'Priya'], L = ['Beridze', 'Mensah', 'Tanaka', 'Silva', 'Serrano', 'Berg', 'Okafor', 'Novak', 'Haddad', 'Reed', 'Nair', 'Larsen', 'Costa'], C = ['GB', 'GE', 'JP', 'PT', 'NO', 'NG', 'CZ'], T = ['Juniors', 'Eights', 'Masters', 'Coastal']
const people: Member[] = Array.from({ length: 3200 }, (_, i) => ({ id: `m${i + 1}`, name: `${F[i % 11]} ${L[i % 13]}`, country: C[i % 7], team: T[i % 4] }))
const START: State = { user: false, members: people, sales: [], runs: [], goal: { m: 7, s: 30 }, spent: 0, laps: [] }
const W = window as any
W.sent = []
W.slow = 350
const KEY = 'harbour'
let state: State = (() => { try { const kept = JSON.parse(localStorage.getItem(KEY) ?? 'null'); return kept ? { ...START, ...kept, members: [...(kept.added ?? []), ...people] } : START } catch { return START } })()
const hear = new Set<() => void>()
const put = (next: Partial<State>) => { state = { ...state, ...next }; W.state = state; const { members, ...rest } = state; localStorage.setItem(KEY, JSON.stringify({ ...rest, added: members.filter((m) => m.id.startsWith('n')) })); hear.forEach((f) => f()) }
W.state = state; W.put = put
const useStore = () => useSyncExternalStore((f) => (hear.add(f), () => void hear.delete(f)), () => state)
const server = <T,>(what: string, body: T) => new Promise<T>((done, no) => setTimeout(() => { if (W.fail) { W.fail--; return no(new Error('503')) } W.sent.push([what, JSON.parse(JSON.stringify(body))]); done(body) }, W.slow))
const useHash = () => useSyncExternalStore((f) => (addEventListener('hashchange', f), () => removeEventListener('hashchange', f)), () => location.hash.slice(2) || 'members')
const go = (to: string) => { location.hash = `/${to}` }
const H = ({ children, more }: { children: ReactNode; more?: ReactNode }) => <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h1 className="text-[28px] leading-9 font-semibold">{children}</h1>{more}</div>

// ── Sign in ──
function SignIn() {
  const [pin, setPin] = useState(''), [wrong, setWrong] = useState(false), [busy, setBusy] = useState(false)
  const unlock = async (code: string) => {
    setBusy(true)
    try { await server('pin', code); if (code === '2580') { put({ user: true }); go('members') } else { setWrong(true); setPin('') } } catch { toast('The club does not answer', { description: 'Try again.' }); setPin('') }
    setBusy(false)
  }
  return (
    <main id="main" className="grid min-h-[80dvh] place-content-center justify-items-center gap-6 p-4">
      <h1 className="text-[28px] leading-9 font-semibold">Good morning</h1>
      <GlassOtpInput aria-label="PIN" length={4} mask autoComplete="off" value={pin} invalid={wrong} onValueChange={(next) => { setPin(next); setWrong(false) }} onComplete={unlock} disabled={busy} />
      <p role="status" className="h-5 text-sm text-neutral-600 dark:text-neutral-400">{busy ? 'One moment' : wrong ? 'Not that one. Try again.' : 'Your four digits'}</p>
      <GlassNumberKeypad value={pin} onValueChange={(next) => { setPin(next); setWrong(false) }} maxLength={4} onComplete={unlock} disabled={busy} corner={<GlassSoftButton variant="bare" size="lg" onClick={() => toast('Ask at the boathouse')}>Forgot</GlassSoftButton>} />
    </main>
  )
}

// ── Members ──
function Members() {
  const { members } = useStore()
  const [query, setQuery] = useState(''), [team, setTeam] = useState<string>('All'), [many, setMany] = useState(60), [chosen, setChosen] = useState<Member | null>(null)
  const [list] = useState(createVirtualListController)
  const found = useMemo(() => members.filter((m) => (team === 'All' || m.team === team) && m.name.toLowerCase().includes(query.toLowerCase())), [members, query, team])
  const shown = found.slice(0, many)
  useEffect(() => { list.scrollTo(0, { align: 'start' }); setMany(60) }, [query, team])
  return (
    <main id="main" className="mx-auto w-full max-w-3xl p-4 pt-8">
      <H more={<GlassButton onClick={() => go('join')}>Add a member</GlassButton>}>Members</H>
      <div className="mb-4 flex flex-wrap gap-3">
        <GlassInput aria-label="Find a member" type="search" placeholder="Name" value={query} onValueChange={setQuery} className="w-60 max-sm:w-full" />
        <GlassTabs aria-label="Team" size="sm" options={['All', ...T].map((value) => ({ value, label: value }))} value={team} onValueChange={setTeam} />
      </div>
      <p role="status" className="mb-2 text-sm text-neutral-600 dark:text-neutral-400">{found.length} found</p>
      <GlassVirtualList aria-label="Members" items={shown} itemKey={(m) => m.id} estimatedSize={60} controller={list} className="h-[26rem]" empty="No one by that name" loadingLabel="Loading more members" onReachEnd={many < found.length ? () => server('page', many).then(() => setMany((n) => n + 60)) : undefined}>
        {(m) => <GlassItem media={<GlassAvatar name={m.name} size="sm" aria-hidden />} title={m.name} description={m.team} meta={m.country} selected={chosen?.id === m.id} onClick={() => setChosen(m)} />}
      </GlassVirtualList>
      <div className="mt-3 flex gap-2"><GlassSoftButton onClick={() => list.scrollTo(0)}>First</GlassSoftButton><GlassSoftButton onClick={() => list.scrollTo(shown.length - 1)}>Last shown</GlassSoftButton></div>
      <GlassSheet open={!!chosen} onOpenChange={(open) => !open && setChosen(null)}>
        <GlassSheetContent>
          <GlassSheetTitle>{chosen?.name}</GlassSheetTitle>
          {chosen && <Edit key={chosen.id} member={chosen} done={() => setChosen(null)} />}
        </GlassSheetContent>
      </GlassSheet>
    </main>
  )
}
function Edit({ member, done }: { member: Member; done: () => void }) {
  const [country, setCountry] = useState<string | null>(member.country)
  const [height, setHeight] = useState<number | null>(member.height ?? 175)
  return (
    <GlassForm onSubmit={async (values) => { await server('edit', values); put({ members: state.members.map((m) => (m.id === member.id ? { ...m, country: country!, height: height! } : m)) }); done() }}>
      <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required value={country} onValueChange={setCountry} suggested={['GB', 'GE']} className="w-full" /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
      <GlassField name="height"><GlassFieldLabel>Height</GlassFieldLabel><GlassWheelPicker options={Array.from({ length: 81 }, (_, i) => 130 + i)} unit="cm" value={height} onValueChange={setHeight as any} className="w-full" /></GlassField>
      <GlassFormMessage />
      <GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassFormSubmit pendingLabel="Saving" successLabel="Saved">Save</GlassFormSubmit></GlassSheetFooter>
    </GlassForm>
  )
}

// ── Join ──
const SIZES = ['Extra small', 'Small', 'Medium', 'Large', 'Extra large']
function Join() {
  const [made, setMade] = useState<Member | null>(null), [paid, setPaid] = useState<'pending' | 'done' | 'error'>('pending')
  const pay = () => { setPaid('pending'); server('fee', 48).then(() => setPaid('done'), () => setPaid('error')) }
  if (made)
    return (
      <main id="main" className="mx-auto w-full max-w-3xl p-4">
        <GlassResultPage autoFocus kind={paid} title={paid === 'done' ? `Welcome aboard, ${made.name.split(' ')[0]}` : paid === 'error' ? 'The bank did not answer' : 'Waiting for the bank'}
          details={<GlassDescriptionList><GlassDescriptionItem label="Member" copy>{made.id.toUpperCase()}</GlassDescriptionItem><GlassDescriptionItem label="Shirt">{made.size}</GlassDescriptionItem><GlassDescriptionItem label="Paid">{paid === 'done' ? '£48.00' : null}</GlassDescriptionItem></GlassDescriptionList>}
          actions={paid === 'error' ? <><GlassResultPageAction onClick={pay}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => go('members')}>Later</GlassResultPageAction></> : paid === 'done' ? <><GlassResultPageAction asChild><a href="#/members">To the members</a></GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setMade(null)}>One more</GlassResultPageAction></> : undefined}>
          {paid === 'done' ? 'The first outing is on Saturday at 08:00.' : paid === 'error' ? 'Nothing was paid. Your place is kept for a day.' : 'This takes a few seconds.'}
        </GlassResultPage>
      </main>
    )
  return (
    <main id="main" className="mx-auto w-full max-w-md p-4 pt-8">
      <H>Join the club</H>
      <GlassForm onSubmit={async (v: any) => { await server('join', v); if (v.name === 'Ana Beridze') return { name: 'Ana Beridze is a member already.' }; const m = { id: `n${Date.now() % 100000}`, name: v.name, country: v.country, team: 'Juniors', size: v.size }; put({ members: [m, ...state.members] }); setMade(m); pay() }}>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write your name.</GlassFieldError></GlassField>
        <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required suggested={['GB', 'GE']} autoComplete="country" className="w-full" /><GlassFieldHint>As on your passport</GlassFieldHint><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
        <GlassField name="size"><GlassFieldLabel>Shirt size</GlassFieldLabel><GlassWheelPicker options={SIZES} defaultValue={null} required className="w-full" /><GlassFieldError match="valueMissing">Choose a size.</GlassFieldError></GlassField>
        <GlassField name="pin"><GlassFieldLabel>A PIN for the door</GlassFieldLabel><GlassNumberKeypad size="sm" maxLength={4} required className="w-full" /><GlassFieldError match="valueMissing">Four digits.</GlassFieldError></GlassField>
        <GlassFormMessage />
        <GlassFormSubmit pendingLabel="Sending" successLabel="Joined" className="w-full">Join for £48 a month</GlassFormSubmit>
      </GlassForm>
    </main>
  )
}

// ── The till ──
const MENU = [{ id: 'flat', title: 'Flat white', price: 3.4 }, { id: 'bun', title: 'Cinnamon bun', price: 2.85 }, { id: 'soup', title: 'Soup of the day with sourdough', price: 6.95 }, { id: 'tea', title: 'Pot of tea', price: 2.1 }]
const total = (s: Pick<Sale, 'items' | 'tip'>) => s.items.reduce((n, i) => n + (i.price ?? 0) * (i.quantity ?? 1), 0) + s.tip
const Slip = ({ sale, bare }: { sale: Sale; bare?: boolean }) => (
  <GlassReceipt variant={bare ? 'bare' : 'paper'} prints={!bare} title="The Boathouse Café" description={'Harbour Rowing\n3 Quay Lane'} currency="GBP" className="w-full max-w-80" details={[{ label: 'Receipt', value: sale.id, copy: true }, { label: 'Date', value: sale.at }]} items={sale.items} adjustments={sale.tip ? [{ label: 'Tip', amount: sale.tip }] : []} payments={[{ label: 'Cash', amount: sale.cash }, { label: 'Change', amount: -(sale.cash - total(sale)) }]} code={`https://harbour.example/r/${sale.id}`}>Thank you. See you on the water.</GlassReceipt>
)
function Till() {
  const { sales } = useStore()
  const [items, setItems] = useState<GlassReceiptItem[]>([]), [cash, setCash] = useState(''), [open, setOpen] = useState(false), [busy, setBusy] = useState(false), [shown, setShown] = useState<Sale | null>(null)
  const due = total({ items, tip: 0 })
  const add = (one: (typeof MENU)[number]) => setItems((all) => (all.some((i) => i.id === one.id) ? all.map((i) => (i.id === one.id ? { ...i, quantity: (i.quantity ?? 1) + 1 } : i)) : [...all, { ...one, quantity: 1 }]))
  const take = async () => {
    setBusy(true)
    const sale: Sale = { id: `B-${1041 + sales.length}`, at: '30 Dec 2026, 09:12', items, tip: 0, cash: Number(cash) }
    try { await server('sale', sale); put({ sales: [sale, ...state.sales] }); setShown(sale); setOpen(true); setItems([]); setCash('') } catch { toast('The till did not answer', { description: 'Nothing was taken. Try again.' }) }
    setBusy(false)
  }
  return (
    <main id="main" className="mx-auto w-full max-w-4xl p-4 pt-8">
      <H>The till</H>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <GlassItemGroup aria-label="Menu">{MENU.map((one) => <GlassItem key={one.id} title={one.title} description={`£${one.price.toFixed(2)}`} meta={items.find((i) => i.id === one.id)?.quantity} onClick={() => add(one)} />)}</GlassItemGroup>
          <h2 className="mt-6 mb-2 font-semibold">Today</h2>
          {sales.length === 0 ? <p className="text-sm">Nothing sold yet</p> : <GlassItemGroup aria-label="Sold today">{sales.map((s) => <GlassItem key={s.id} title={s.id} meta={`£${total(s).toFixed(2)}`} onClick={() => { setShown(s); setOpen(true) }} />)}</GlassItemGroup>}
        </div>
        <div className="grid justify-items-center gap-4">
          <div className="flex w-full max-w-72 justify-between text-sm"><span>To pay</span><output aria-label="To pay" className="tabular-nums">£{due.toFixed(2)}</output></div>
          <output aria-label="Cash" className="text-5xl font-semibold tabular-nums">£{cash || '0'}</output>
          <GlassNumberKeypad type="decimal" maxLength={4} value={cash} onValueChange={setCash} labels={{ pad: 'Cash' }} disabled={busy} />
          <GlassButton size="lg" material="tinted" className="w-full max-w-72 bg-[#0088ff] text-white" disabled={!due || Number(cash) < due} onClick={take}>Take the money</GlassButton>
        </div>
      </div>
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent aria-label="Receipt">{shown && <Slip sale={shown} bare />}<GlassDialogClose variant="solid">Done</GlassDialogClose></GlassDialogContent></GlassDialog>
    </main>
  )
}
function Slips() { const { sales } = useStore(); return <main id="main" className="mx-auto flex w-full max-w-4xl flex-wrap items-start gap-6 p-4 pt-8"><H>My receipts</H><div className="flex w-full flex-wrap items-start gap-6">{sales.map((s) => <Slip key={s.id} sale={s} />)}</div></main> }

// ── On the water ──
const course = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="900" viewBox="0 0 600 300"><path fill="#cfe3bd" d="M0 0h600v300H0z"/><path d="M-10 210C120 120 210 260 330 170S520 60 620 120" fill="none" stroke="#4ba3c7" stroke-width="64"/>${Array.from({ length: 11 }, (_, i) => `<circle cx="${30 + i * 54}" cy="${[182, 163, 172, 194, 201, 186, 152, 117, 95, 91, 104][i]}" r="4" fill="#d9483a"/><text x="${38 + i * 54}" y="${[182, 163, 172, 194, 201, 186, 152, 117, 95, 91, 104][i]}" font-size="7" font-family="sans-serif" fill="#fff">${i * 200} m</text>`).join('')}</svg>`)}`
function Water() {
  const { runs, goal, spent, laps } = useStore()
  const [zoom, setZoom] = useState(2), [n, setN] = useState(0)
  const last = runs[0], goalMs = (goal.m * 60 + goal.s) * 1000
  const save = async () => { const ms = state.spent; try { await server('run', { ms, laps: state.laps }); put({ runs: [{ who: 'Eights', ms, laps: state.laps }, ...state.runs], spent: 0, laps: [] }); setN((x) => x + 1); toast('Run saved') } catch { toast('Not saved', { description: 'The run is still on the watch.' }) } }
  return (
    <main id="main" className="mx-auto w-full max-w-4xl p-4 pt-8">
      <H>On the water</H>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <div className="grid justify-items-center gap-3">
          <GlassStopwatch key={n} aria-label="Two kilometres" defaultValue={spent} defaultLaps={laps} onRunningChange={(on, ms) => on || put({ spent: ms })} onLapsChange={(l) => put({ laps: l })} onReset={() => put({ spent: 0, laps: [] })} />
          <GlassButton disabled={!spent} onClick={save}>Save the run</GlassButton>
        </div>
        <div className="grid gap-5">
          <div className="flex items-center justify-center gap-6">
            <GlassWheelPicker aria-label="Goal"><GlassWheel aria-label="Minutes" unit="min" options={Array.from({ length: 21 }, (_, i) => i)} value={goal.m} onValueChange={(m) => put({ goal: { ...state.goal, m: Number(m) } })} /><GlassWheel aria-label="Seconds" unit="s" loop options={Array.from({ length: 12 }, (_, i) => i * 5)} value={goal.s} onValueChange={(s) => put({ goal: { ...state.goal, s: Number(s) } })} /></GlassWheelPicker>
          </div>
          <div className="flex justify-center"><GlassGauge size="lg" label="Of the goal" value={last ? Math.round((last.ms / goalMs) * 100) : null} max={150} target={100} format={(v) => `${v}%`} showRange zones={[{ from: 0, label: 'Faster', tone: 'green' }, { from: 100, label: 'Close', tone: 'orange' }, { from: 120, label: 'Slower', tone: 'red' }]} /></div>
        </div>
      </div>
      <h2 className="mt-8 mb-3 text-xl font-semibold">The course</h2>
      <GlassMagnifier zoom={zoom} className="aspect-[2/1] w-full"><img src={course} alt="The course from the bridge to the harbour, with a red mark every 200 metres" /></GlassMagnifier>
      <div className="mt-3 flex gap-2">{[2, 3, 4].map((z) => <GlassSoftButton key={z} aria-pressed={z === zoom} onClick={() => setZoom(z)}>{z}×</GlassSoftButton>)}</div>
    </main>
  )
}

// ── The season ──
const YEAR: Record<string, { crews: { crew: string; hours: number; time: number; team: string; boats: number }[]; marks: { of: string; club: number; rivals: number | null }[]; words: Record<string, number> }> = {
  '2025': { crews: [], marks: [], words: {} }, '2026': { crews: [], marks: [], words: {} } }
for (const [k, y] of [['2025', 0], ['2026', 1]] as const) {
  YEAR[k].crews = Array.from({ length: 24 }, (_, i) => ({ crew: `Crew ${i + 1}`, hours: 3 + ((i * 7 + y * 3) % 11), time: Math.round(520 - 12 * ((i * 7 + y * 3) % 11) + 25 * Math.sin(i * 2.1 + y)), team: T[i % 4], boats: 1 + (i % 5) }))
  YEAR[k].marks = [['Start', 7.1, 8], ['Rhythm', 8.4, 7.2], ['Steering', 6.2, null], ['Finish', 9.1, 8.3], ['Rough water', 5.4, 6.8], ['Teamwork', 9.5, 7.7]].map(([of, a, b]) => ({ of: of as string, club: (a as number) - (y ? 0 : 0.8), rivals: b as number | null }))
  YEAR[k].words = y ? { rhythm: 48, early: 33, 'cold hands': 25, friends: 22, sunrise: 20, blisters: 14, porridge: 11, medal: 9, wind: 8, 'the bridge': 7, laughing: 6, patience: 5 } : { rain: 44, wind: 31, friends: 20, blisters: 19, early: 15, mud: 12, tea: 9, rhythm: 8, 'the bridge': 6, patience: 4 }
}
function Season() {
  const [year, setYear] = useState('2026'), [team, setTeam] = useState('All')
  const y = YEAR[year]
  const crews = useMemo(() => y.crews.filter((c) => team === 'All' || c.team === team), [y, team])
  const best = crews.length ? Math.min(...crews.map((c) => c.time)) : null
  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`
  return (
    <main id="main" className="mx-auto w-full max-w-4xl p-4 pt-8">
      <H more={<GlassTabs aria-label="Season" size="sm" options={['2025', '2026'].map((value) => ({ value, label: value }))} value={year} onValueChange={setYear} />}>The season</H>
      <div className="mb-6"><GlassTabs aria-label="Team" size="sm" options={['All', 'Juniors', 'Eights', 'Masters', 'Veterans'].map((value) => ({ value, label: value }))} value={team} onValueChange={setTeam} /></div>
      <GlassPanel className="mb-6 flex flex-wrap justify-around gap-6 p-5">
        <GlassGauge label="Best time" value={best} min={360} max={600} format={mmss} color="#34c759" showRange />
        <GlassGauge label="On the water" value={crews.reduce((n, c) => n + c.hours, 0)} max={250} format={{ style: 'unit', unit: 'hour' }} target={200} />
        <GlassGauge label="Boats out" value={crews.length} max={24} />
      </GlassPanel>
      <h2 className="mb-3 text-xl font-semibold">Does training help?</h2>
      <GlassScatterPlot aria-label="Crews by training hours and time" data={crews} x="hours" xLabel="Hours a week" y="time" yLabel="Over 2 km" min={360} format={mmss} label="crew" group="team" groupLabel="Team" groups={T.map((key) => ({ key }))} empty="No crews in this team" />
      <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
        <section><h2 className="mb-3 text-xl font-semibold">What the coach says</h2><GlassRadarChart aria-label="Marks of the coach, out of ten" data={y.marks} x="of" xLabel="Mark for" series={[{ key: 'club', label: 'Harbour' }, { key: 'rivals', label: 'Rivals' }]} max={10} /></section>
        <section><h2 className="mb-3 text-xl font-semibold">What members wrote</h2><GlassWordCloud aria-label="What members wrote" data={Object.entries(y.words).map(([label, value]) => ({ label, value }))} format={(n) => `${n} times`} /></section>
      </div>
    </main>
  )
}
function Settings() {
  return (
    <main id="main" className="mx-auto w-full max-w-lg p-4 pt-8">
      <H>Settings</H>
      <GlassItemGroup aria-label="Settings">
        <GlassItem title="Appearance" description="Of this browser" actions={<GlassThemeSwitcher variant="plain" size="sm" showLabel label="Appearance" className="max-sm:mb-2" />} />
        <GlassItem title="Sign out" description="On this device" onClick={() => { put({ user: false }) }} />
      </GlassItemGroup>
    </main>
  )
}

const PAGES: Record<string, [string, () => ReactNode]> = { members: ['Members', Members], till: ['Till', Till], water: ['Water', Water], season: ['Season', Season], slips: ['Receipts', Slips], settings: ['Settings', Settings] }
export function Club() {
  const { user } = useStore(), at = useHash()
  const Page = at === 'join' ? Join : (PAGES[at] ?? PAGES.members)[1]
  const first = useRef(true)
  useEffect(() => { if (first.current) return void (first.current = false); scrollTo(0, 0) }, [at])
  return (
    <div className="flex min-h-dvh flex-col text-neutral-900 dark:text-white">
      <GlassNavbar>
        <GlassNavbarBrand href="#/members">Harbour</GlassNavbarBrand>
        {user && <GlassNavbarLinks>{Object.entries(PAGES).map(([to, [name]]) => <GlassNavbarLink key={to} href={`#/${to}`} current={at === to}>{name}</GlassNavbarLink>)}</GlassNavbarLinks>}
        <GlassNavbarActions><GlassThemeSwitcher compact size="sm" variant="plain" /></GlassNavbarActions>
      </GlassNavbar>
      {user ? <Page /> : <SignIn />}
      <GlassFooter className="mt-auto">
        <GlassFooterBrand href="#/members" description="Rowing on the Quay since 1911, and the café beside it.">Harbour Rowing</GlassFooterBrand>
        <GlassFooterLinks>
          <GlassFooterGroup title="The club"><GlassFooterLink href="#/members" current={at === 'members'}>Members</GlassFooterLink><GlassFooterLink href="#/join">Join</GlassFooterLink><GlassFooterLink href="#/season">The season</GlassFooterLink></GlassFooterGroup>
          <GlassFooterGroup title="The café"><GlassFooterLink href="#/till">Till</GlassFooterLink><GlassFooterLink href="#/slips">My receipts</GlassFooterLink></GlassFooterGroup>
          <GlassFooterGroup title="Rowing"><GlassFooterLink href="#/water">Time a run</GlassFooterLink></GlassFooterGroup>
        </GlassFooterLinks>
        <GlassFooterEnd>© 2026 Harbour Rowing<GlassFooterLink href="#/settings">Settings</GlassFooterLink><GlassFooterActions><GlassThemeSwitcher size="sm" /></GlassFooterActions></GlassFooterEnd>
      </GlassFooter>
      <GlassToaster />
    </div>
  )
}
