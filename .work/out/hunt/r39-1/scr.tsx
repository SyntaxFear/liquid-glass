import { useEffect, useState } from 'react'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'

const w = window as any
const from = (): any => { try { return JSON.parse(decodeURIComponent(location.hash.slice(1))) } catch { return {} } }
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const PHOTO = { backgroundImage: `linear-gradient(#0000 60%, #0b3d2e88), radial-gradient(circle at 80% 15%, #ffd36e 0 9%, #0000 9.5%), linear-gradient(160deg, #0a5fd6, #7fb8f0 45%, #ff9f5a 70%, #be3a5c)` }

/* 1: a checkout over a photo */
const periods = [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]
const plans = [
  { value: 'solo', title: 'Solo', description: 'For one person and their notes.', price: 0, unit: 'for good', features: ['1 seat', '3 notebooks', { label: 'Shared pages', included: false }] },
  { value: 'team', title: 'Team', description: 'For people who write together.', price: { month: 15, year: 12 }, originalPrice: { year: 15 }, highlighted: true, badge: 'Most taken', features: ['10 seats', 'As many notebooks as you like', 'Shared pages'] },
  { value: 'studio', title: 'Studio', description: 'For a whole company.', price: { month: 45, year: 36 }, originalPrice: { year: 45 }, features: ['50 seats', 'Everything in Team', 'Your own address'] },
]
export const Checkout = () => {
  const f = from()
  const [step, setStep] = useState<string>(f.step ?? 'plans')
  const [plan, setPlan] = useState<string>(f.plan ?? '')
  const [period, setPeriod] = useState<string>(f.period ?? 'month')
  const [ready, setReady] = useState(!!f.ready)
  const [card, setCard] = useState<any>(f.card ?? { number: '', expiry: '', cvc: '' })
  const [done, setDone] = useState(!!f.done)
  const [bad, setBad] = useState(false)
  const [extra, setExtra] = useState<number>(f.extra ?? 0)
  useEffect(() => { const t = setTimeout(() => setReady(true), 600); return () => clearTimeout(t) }, [])
  w.state = { step, plan, period, ready: true, card, done, extra }
  const p = plans.find((x) => x.value === plan)
  const price = p ? (typeof p.price === 'number' ? p.price : (p.price as any)[period]) : 0
  return (
    <div className="min-h-screen px-4 pb-10 sm:px-8" style={PHOTO}>
      <div className="mx-auto max-w-4xl">
        <GlassPageHeader title={step === 'plans' ? 'Choose a plan' : step === 'pay' ? 'Pay' : 'Thank you'} description="You can change it at any time."
          back={step !== 'plans' ? <GlassPageHeaderBack asChild><button type="button" onClick={() => { setStep(step === 'pay' ? 'plans' : 'pay') }}>{step === 'pay' ? 'Plans' : 'Pay'}</button></GlassPageHeaderBack> : undefined}
          actions={<GlassSoftButton size="lg" onClick={() => { setStep('plans'); setPlan(''); setCard({ number: '', expiry: '', cvc: '' }); setDone(false); setExtra(0) }}>Start over</GlassSoftButton>}>
          {plan ? <GlassChip>{`${plan} by the ${period}`}</GlassChip> : null}
        </GlassPageHeader>
        {step === 'plans' ? <GlassPricingTable variant="glass" plans={ready ? plans : []} periods={periods} period={period} onPeriodChange={setPeriod} currentPlan={done ? plan : undefined} currentPeriod={done ? period : undefined}
          compare={[{ label: 'Seats', values: { solo: 1, team: 10, studio: 50 } }, { label: 'Shared', values: { solo: false, team: true, studio: true } }]}
          onChoose={async (x) => { await wait(500); setPlan(x); setTimeout(() => setStep('pay'), 300) }} /> : null}
        {step === 'pay' ? <GlassCard className="mx-auto flex max-w-lg flex-col gap-4 p-5">
          <p data-sum="">{`${p?.title}, $${price + extra * 5}`}</p>
          <div className="flex gap-2"><GlassSoftButton onClick={() => setExtra(extra + 1)}>Add a seat</GlassSoftButton><GlassSoftButton disabled={!extra} onClick={() => setExtra(extra - 1)}>Take one away</GlassSoftButton></div>
          <GlassField invalid={bad}><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput className="w-full" value={card} onValueChange={(v, d) => { setCard(v); w.det = d; setBad(false) }} />{bad ? <GlassFieldError>Look at the card once more</GlassFieldError> : null}</GlassField>
          <GlassHoldButton variant="soft" size="lg" tone="green" pendingLabel="Paying" successLabel="Paid" errorLabel="Card is not complete" onConfirm={async () => { await wait(500); if (!w.det?.complete && !f.card) { setBad(true); throw new Error('no') } setDone(true); setTimeout(() => setStep('end'), 400) }}>Hold to pay</GlassHoldButton>
        </GlassCard> : null}
        {step === 'end' ? <div className="flex flex-wrap items-start justify-center gap-6"><GlassReceipt title="Notebooks" details={[{ label: 'Order', value: 'NB-204', copy: true }]} items={[{ id: 'p', title: `${p?.title} plan`, price }, ...(extra ? [{ id: 'x', title: 'More seats', price: 5, quantity: extra }] : [])]} payments={[{ label: `Card ending ${card.number.slice(-4)}`, amount: price + extra * 5 }]} code="https://n.example/204">Thank you.</GlassReceipt>
          <GlassButton onClick={() => setStep('plans')}>See the plans</GlassButton></div> : null}
      </div>
    </div>
  )
}

/* 2: a cinema: a light page, a dark section with the plan, a footer of glass over a photo */
const films = [{ id: 'tide', title: 'The Tide', text: 'Two brothers and a boat.', c: '#0a5fd6' }, { id: 'snow', title: 'Late Snow', text: 'A village waits for a bus.', c: '#7e22ce' }]
const rows = ['A', 'B', 'C', 'D', 'E'].map((label, i) => ({ label, gap: i === 3, seats: [1, 2, null, 3, 4, 5, 6, null, 7, 8].map((n) => (n ? { id: `${label}${n}`, tier: i > 2 ? 'high' : 'low' } : null)) }))
const tiers = [{ id: 'low', label: 'Stalls', price: '$12' }, { id: 'high', label: 'Balcony', price: '$20', tone: 'orange' as const }]
const cost = (id: string) => (id > 'D' ? 20 : 12)
export const Cinema = () => {
  const f = from()
  const [film, setFilm] = useState<string>(f.film ?? 'tide')
  const [seats, setSeats] = useState<string[]>(f.seats ?? [])
  const [taken, setTaken] = useState<string[]>(f.taken ?? [])
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState<string>(f.lang ?? 'en')
  const [mine, setMine] = useState<string[] | null>(null)
  const [round, setRound] = useState(0)
  useEffect(() => { if (f.taken) return; setTaken([]); const t = setTimeout(() => setTaken(film === 'tide' ? ['A4', 'A5', 'B1', 'C5'] : ['C3', 'C4', 'D1']), 600); return () => clearTimeout(t) }, [film])
  w.state = { film, seats, taken, lang }; w.take = (x: string) => setTaken((t) => [...t, x])
  const sum = seats.reduce((s, x) => s + cost(x), 0)
  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <div className="mx-auto max-w-3xl px-4">
        <GlassPageHeader title="Tonight" description="Pick a film and your seats." back={<GlassPageHeaderBack href="#x">Cinema</GlassPageHeaderBack>} actions={<GlassLanguageSwitcher languages={['en', 'de', 'ka', 'ja', 'ar']} value={lang} onValueChange={setLang} display="code" />} />
        <GlassSpotlightGroup className="grid gap-3 sm:grid-cols-2">
          {films.map(({ id, title, text, c }) => <GlassSpotlightCard key={id} className="p-5"><span className="block size-8 rounded-full" style={{ background: c }} /><h3 className="mt-6 text-[17px] font-semibold">{title}</h3><p className="text-sm opacity-70">{text}</p><GlassSoftButton className="mt-3" variant={film === id ? 'solid' : undefined} aria-pressed={film === id} onClick={() => { setFilm(id); setSeats([]) }}>{film === id ? 'Chosen' : 'Choose'}</GlassSoftButton></GlassSpotlightCard>)}
        </GlassSpotlightGroup>
      </div>
      <section className="dark mt-8 bg-[#101114] py-8 text-white">
        <GlassCard className="mx-auto flex w-[calc(100%-2rem)] max-w-lg flex-col gap-5 rounded-[32px] p-5">
          <GlassSeatPicker aria-label="Seats" stage="Screen" rows={rows} tiers={tiers} taken={taken} max={4} value={seats} onValueChange={setSeats} />
          <p data-sum="" aria-live="polite">{seats.length ? `${seats.join(', ')}: $${sum}` : 'No seat yet'}</p>
          <div className="flex flex-wrap gap-3"><GlassSoftButton size="lg" disabled={!seats.length} onClick={() => setSeats([])}>Clear</GlassSoftButton>
          <GlassHoldButton key={round} tone="blue" variant="soft" size="lg" disabled={!seats.length} pendingLabel="Booking" successLabel="Booked" resetAfter={1500} onConfirm={async () => { await wait(500); setMine(seats); setOpen(true) }}>Hold to book</GlassHoldButton></div>
        </GlassCard>
      </section>
      <GlassDialog open={open} onOpenChange={(o) => { setOpen(o); if (!o && mine) { setTaken((t) => [...t, ...mine]); setSeats([]); setMine(null) } }}><GlassDialogContent><GlassDialogTitle>Your seats</GlassDialogTitle><GlassReceipt variant="bare" className="w-full" title={films.find((x) => x.id === film)!.title} items={(mine ?? []).map((id) => ({ id, title: `Seat ${id}`, price: cost(id) }))} code="https://c.example/1" /></GlassDialogContent></GlassDialog>
      <div className="px-3 pt-24 pb-3" style={PHOTO}>
        <Foot glass lang={lang} setLang={setLang} />
      </div>
    </div>
  )
}
const Foot = ({ glass, lang, setLang }: any) => (
  <GlassFooter variant={glass ? 'glass' : 'plain'} className="mx-auto max-w-3xl">
    <GlassFooterBrand href="#x" description="A small house by the harbour.">Harbour</GlassFooterBrand>
    <GlassFooterLinks>{[['Visit', ['Tonight', 'This week', 'Prices']], ['House', ['About us', 'Hire a room']]].map(([t, l]: any) => <GlassFooterGroup key={t} title={t}>{l.map((x: string) => <GlassFooterLink key={x} href="#x" current={x === 'Tonight'}>{x}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks>
    <GlassFooterEnd>© 2026 Harbour<GlassFooterLink href="#x">Terms</GlassFooterLink><GlassFooterActions><GlassLanguageSwitcher variant="plain" size="sm" languages={['en', 'de', 'ka', 'ja', 'ar']} value={lang} onValueChange={setLang} /></GlassFooterActions></GlassFooterEnd>
  </GlassFooter>
)

/* 3: a dashboard */
const APPS = [{ value: 'write', label: 'Write', color: '#1e6ef4' }, { value: 'count', label: 'Count', color: '#168529' }, { value: 'plan', label: 'Plan', color: '#7c3aed' }, { value: 'draw', label: 'Draw', color: '#b45309' }]
const PEOPLE = [{ value: 'ana', name: 'Ana Beridze', email: 'ana@example.com' }, { value: 'work', name: 'Harbour Ltd', email: 'office@example.com' }]
const FLOWS: Record<string, any[]> = {
  ana: [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Garden flat', to: 'Budget', value: 900 }, { from: 'Budget', to: 'Home', value: 1750 }, { from: 'Budget', to: 'Food', value: 780 }, { from: 'Budget', to: 'Savings', value: 1570 }],
  work: [{ from: 'Tickets', to: 'House', value: 9000 }, { from: 'Bar', to: 'House', value: 4000 }, { from: 'House', to: 'Films', value: 7000 }, { from: 'House', to: 'Wages', value: 6000 }],
}
export const Desk = () => {
  const f = from()
  const [who, setWho] = useState<string>(f.who ?? 'ana')
  const [app, setApp] = useState<string>(f.app ?? 'count')
  const [lang, setLang] = useState<string>(f.lang ?? 'en')
  const [flows, setFlows] = useState<any[]>(f.flows ?? [])
  const [text, setText] = useState<string>(f.text ?? '')
  const [out, setOut] = useState(false)
  const [active, setActive] = useState<any>(f.active ?? null)
  useEffect(() => { if (f.flows && who === (f.who ?? 'ana')) return; setFlows([]); const t = setTimeout(() => { setFlows(FLOWS[who]); setText(JSON.stringify(FLOWS[who], null, 2)) }, 600); return () => clearTimeout(t) }, [who])
  let bad: any[] = []
  try { if (text) JSON.parse(text) } catch (e: any) { const at = +(/position (\d+)/.exec(e.message)?.[1] ?? 0); bad = [{ line: text.slice(0, at).split('\n').length, message: 'This is not JSON' }] }
  w.state = { who, app, lang, flows, text, active }
  const change = (next: any[]) => { setFlows(next); setText(JSON.stringify(next, null, 2)) }
  const me = PEOPLE.find((p) => p.value === who)!
  return (
    <div className="min-h-screen px-4 pt-4 pb-6" style={f.plain ? {} : { backgroundImage: 'linear-gradient(120deg,#cfe3ff,#ffe3cf)' }}>
      <GlassNavbar><GlassNavbarBrand href="#">Studio</GlassNavbarBrand><GlassNavbarActions>
        <GlassLanguageSwitcher variant="plain" display="icon" languages={['en', 'de', 'ka', 'ja', 'ar']} value={lang} onValueChange={setLang} />
        <GlassAppSwitcher variant="plain" align="end" apps={APPS} value={app} onValueChange={setApp} columns={2} />
        <GlassUserMenu variant="plain" user={out ? null : me}><GlassUserMenuAccounts accounts={PEOPLE} value={who} onValueChange={setWho} /><GlassMenuSeparator /><GlassMenuItem onClick={() => setOut(!out)}>{out ? 'Sign in' : 'Sign out'}</GlassMenuItem></GlassUserMenu>
      </GlassNavbarActions></GlassNavbar>
      <main className="mx-auto max-w-4xl text-neutral-900">
        <GlassPageHeader className="top-20" title={`${me.name}: ${APPS.find((a) => a.value === app)!.label}`} description="Where the money goes" actions={<><GlassSoftButton size="lg" onClick={() => change([...flows, { from: flows[0]?.to ?? 'Budget', to: `Extra ${flows.length}`, value: 400 }])}>Add</GlassSoftButton><GlassSoftButton size="lg" disabled={!flows.length} onClick={() => change(flows.slice(0, -1))}>Remove</GlassSoftButton></>} />
        <div className="grid items-start gap-5 md:grid-cols-2">
          <GlassCard className="p-5"><GlassSankeyChart aria-label="Flows" data={flows} active={active} onActiveChange={setActive} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /></GlassCard>
          <GlassCodeEditor title="flows.json" lang="json" value={text} onValueChange={setText} problems={bad} maxRows={12} />
          <GlassJsonViewer title="Answer" data={{ who: me, lang, flows }} defaultExpanded={2} search="Find" className="md:col-span-2" />
          <div className="flex flex-wrap gap-3"><GlassButton disabled={!!bad.length} onClick={() => setFlows(JSON.parse(text || '[]'))}>Apply</GlassButton><GlassHoldButton resetAfter={800} onConfirm={async () => { await wait(300); change([]) }}>Hold to empty</GlassHoldButton></div>
        </div>
      </main>
      <div className="mt-10"><Foot lang={lang} setLang={setLang} /></div>
    </div>
  )
}
