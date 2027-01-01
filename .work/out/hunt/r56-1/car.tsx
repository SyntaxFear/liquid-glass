import { useEffect, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const pic = (i: number, c: string) => { const a = (i / 24) * 2 * Math.PI, x = 200 + Math.sin(a) * 120; return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#eef0f3"/><rect x="${90 + Math.abs(Math.sin(a)) * -40}" y="130" width="${220 + Math.abs(Math.sin(a)) * 80}" height="70" rx="20" fill="${c}"/><circle cx="${x}" cy="150" r="14" fill="${Math.cos(a) > 0 ? '#ffe27a' : '#d33'}"/><text x="200" y="250" text-anchor="middle" font-size="24">${i * 15}</text></svg>`)}` }
const CARS = [{ id: 'volvo', name: 'Volvo V70, 2009', c: '#2f6f9f', km: 218000, price: 3900 }, { id: 'fiat', name: 'Fiat Panda, 2014', c: '#c8553d', km: 96000, price: 5200 }]
const PAPERS = [{ from: 'Look at it', to: 'Is it yours?' }, { from: 'Is it yours?', to: 'Deposit', label: 'Yes' }, { from: 'Is it yours?', to: 'Another car', label: 'No' }, { from: 'Another car', to: 'Look at it' }, { from: 'Deposit', to: 'Sign the papers' }, { from: 'Sign the papers', to: 'New plates' }, { from: 'New plates', to: 'Keys' }]
let signFails = 1, payFails = 1
export function Car() {
  const [car, setCar] = useState('volvo'), [tab, setTab] = useState('look'), [who, setWho] = useState<string | null>(null), [asks, setAsks] = useState(false), [pay, setPay] = useState(false), [angle, setAngle] = useState(0), [read, setRead] = useState<Record<string, number | null>>({}), [step, setStep] = useState<string | null>(null), [visit, setVisit] = useState<null | 'valid' | 'cancelled' | 'used'>(null), [paid, setPaid] = useState(false)
  const c = CARS.find((x) => x.id === car)!, [log_, setLog] = useState<any[] | null>(null)
  useEffect(() => { const t = setTimeout(() => setLog([{ id: 'a', people: [{ name: 'Otar Lomidze' }], action: 'changed the brakes', time: '2026-11-02T10:00' }, { id: 'b', people: [{ name: 'Test station 4' }], action: 'passed it', time: '2026-10-28T15:20', body: '2 remarks: wipers, tyre at the back left' }]), 900); return () => clearTimeout(t) }, [])
  useEffect(() => { setRead({}); const t = setTimeout(() => setRead(car === 'volvo' ? { battery: 12.4, tyres: 3.1, oil: null } : { battery: 11.2, tyres: 6.8, oil: 80 }), 800); return () => clearTimeout(t) }, [car])
  const add = (people: string, action: string) => setLog((l) => [{ id: String(Math.random()), people: [{ name: people }], action, time: new Date().toISOString(), unread: true }, ...(l ?? [])])
  const book = () => (who ? (setVisit('valid'), add(who, 'booked a look at it'), toast.success('Booked', { action: { label: 'Undo', onAction: () => setVisit(null) } })) : setAsks(true))
  return <div className="min-h-screen bg-[#f2f4f7] pb-24 text-neutral-900 dark:bg-[#15171a] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#">Second Wind</GlassNavbarBrand><GlassNavbarLinks>{['Cars', 'Papers'].map((n) => <GlassNavbarLink key={n} href={'#' + n} current={n === 'Cars'}>{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid" onClick={() => (who ? setWho(null) : setAsks(true))}>{who ? 'Sign out' : 'Sign in'}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 p-4 pt-24 md:grid-cols-2">
      <div className="grid content-start gap-4"><GlassSelect label="Car" value={car} onValueChange={(v) => v && setCar(v)} options={CARS.map((x) => ({ value: x.id, label: x.name }))} /><GlassPanel className="p-4"><GlassViewer360 alt={c.name} ratio="4/3" images={Array.from({ length: 24 }, (_, i) => pic(i, c.c))} value={angle} onValueChange={setAngle} onValueCommit={(v) => log('at', v)} autoPlay /></GlassPanel>
        <div className="flex flex-wrap gap-2">{([['Front', 0], ['Right', 90], ['Back', 180], ['Left', 270]] as const).map(([n, a]) => <GlassSoftButton key={n} size="sm" onClick={() => setAngle(a)}>{n}</GlassSoftButton>)}</div></div>
      <div className="grid content-start gap-4"><h1 className="text-2xl font-semibold">{c.name}</h1><p>{c.km.toLocaleString()} km, €{c.price}</p>
        <GlassTabs aria-label="About it" value={tab} onValueChange={setTab} options={[{ value: 'look', label: 'State' }, { value: 'papers', label: 'Papers' }, { value: 'past', label: 'Its past' }]} />
        {tab === 'look' && <GlassPanel className="flex flex-wrap justify-around gap-4 p-4"><GlassGauge label="Battery" value={read.battery} min={10} max={14} format={(v) => `${v} V`} zones={[{ from: 10, label: 'Weak', tone: 'red' }, { from: 12, label: 'Good', tone: 'green' }]} /><GlassGauge label="Tyres" value={read.tyres} min={0} max={8} target={1.6} targetLabel="Law" format={{ style: 'unit', unit: 'millimeter' }} zones={[{ from: 0, label: 'Worn', tone: 'red' }, { from: 1.6, label: 'Soon', tone: 'orange' }, { from: 4, label: 'Good', tone: 'green' }]} /><GlassGauge label="Oil" value={read.oil} showRange /></GlassPanel>}
        {tab === 'papers' && <GlassFlowDiagram aria-label="From a look to the keys" data={PAPERS} active={step} onActiveChange={(s) => { log('step', s); setStep(s) }} nodes={paid ? [{ id: 'Deposit', tone: 'green', description: 'Paid' }] : [{ id: 'Deposit', description: '€200, back within 14 days' }]} />}
        {tab === 'past' && <GlassPanel className="p-4">{log_ ? <GlassActivityFeed aria-label="Its past" items={log_} /> : 'Loading'}</GlassPanel>}
        <GlassSpotlightGroup className="grid grid-cols-2 gap-3"><GlassSpotlightCard className="p-4"><b>Come and see</b><p className="my-2 text-sm">Free, 40 minutes.</p><GlassSoftButton onClick={book}>Book a look</GlassSoftButton></GlassSpotlightCard><GlassSpotlightCard className="p-4"><b>Keep it</b><p className="my-2 text-sm">€200 holds it for 14 days.</p><GlassSoftButton variant="solid" disabled={paid} onClick={() => setPay(true)}>{paid ? 'It is yours' : 'Put down €200'}</GlassSoftButton></GlassSpotlightCard></GlassSpotlightGroup>
        {visit && <GlassTicket title={`A look at the ${c.name}`} description="Yard 3, Harbour road" details={[{ label: 'Day', value: 'Sat, 9 Jan' }, { label: 'Time', value: '10:20' }, { label: 'With', value: 'Otar Lomidze' }]} code="https://secondwind.example/v/8812" number="V-8812" status={visit}><GlassSoftButton size="sm" onClick={() => { setVisit(visit === 'valid' ? 'cancelled' : 'valid') }}>{visit === 'valid' ? 'Call it off' : 'Take it back'}</GlassSoftButton></GlassTicket>}
      </div>
    </main>
    <GlassDialog open={asks} onOpenChange={setAsks}><GlassDialogContent><GlassDialogTitle>Who are you?</GlassDialogTitle><GlassDialogDescription>To book, we need a name.</GlassDialogDescription><GlassSignInButtons last="email" onSignIn={async (way) => { log('way', way); await wait(700); if (signFails-- > 0) throw new Error('no'); setWho('Ana Beridze'); setAsks(false); toast('Hello, Ana') }}><GlassSignInButton value="email" icon={<Glyph name="search" />}>Continue with email</GlassSignInButton><GlassSignInButton value="passkey" icon={<Glyph name="check" />}>Continue with a passkey</GlassSignInButton></GlassSignInButtons></GlassDialogContent></GlassDialog>
    <GlassSheet open={pay} onOpenChange={setPay} side="right"><GlassSheetContent><GlassSheetTitle>Put down €200</GlassSheetTitle><GlassSheetBody><GlassForm id="pay" className="grid gap-4" onSubmit={async (v: any) => { log('pay', Object.keys(v)); await wait(800); if (payFails-- > 0) return { card: 'Your bank said no. Try another card.' }; setPaid(true); setPay(false); add(v.holder, 'put down €200'); toast.success('It is held for you') }}>
      <GlassField name="holder"><GlassFieldLabel>Name on the card</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Whose card is it?</GlassFieldError></GlassField>
      <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" name="card" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
      <GlassFormMessage /><GlassFormSubmit pendingLabel="Asking the bank">Pay €200</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
