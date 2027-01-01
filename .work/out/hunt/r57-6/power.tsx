'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton, type GlassDownload } from '@/components/liquid-glass/glass-download-button'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const PLANS = [
  { value: 'day', title: 'Day and night', description: 'One price, whenever you cook.', price: { month: 12, year: 10 }, originalPrice: { year: 12 }, features: ['Fixed for a year', { label: 'Cheap at night', included: false }] },
  { value: 'night', title: 'Night owl', description: 'For a car that sleeps at home.', price: { month: 16, year: 14 }, originalPrice: { year: 16 }, highlighted: true, badge: 'Half price at night', features: ['Fixed for a year', 'Half price from 11 to 6'] },
  { value: 'sun', title: 'Own sun', description: 'You have panels.', price: null, priceLabel: 'Ask us', features: ['We buy what is left'], href: '#ask', actionLabel: 'Write to us' },
]
const use = (m: string) => { const k = Number(m.slice(5)); const sun = [20, 35, 60, 90, 120, 140, 150, 130, 90, 50, 25, 15][k - 1], grid = 320 - sun; return [
  { from: 'Grid', to: 'House', value: grid }, { from: 'Roof', to: 'House', value: Math.round(sun * 0.6) }, { from: 'Roof', to: 'Sold', value: sun - Math.round(sun * 0.6) },
  { from: 'House', to: 'Car', value: 110 }, { from: 'House', to: 'Heating', value: k > 4 && k < 10 ? null : 90 }, { from: 'House', to: 'Kitchen', value: 60 }, { from: 'House', to: 'Rest', value: grid + Math.round(sun * 0.6) - 170 - (k > 4 && k < 10 ? 0 : 90) }] }
let failed = 0, sends = 0, chooses = 0
const PAGES = [['home', 'Home'], ['use', 'Your use'], ['bills', 'Bills'], ['plans', 'Tariffs'], ['how', 'How it works']]
export const App = () => {
  const [page, setPage] = useState('home')
  const [done, setDone] = useState<string[]>(['account'])
  const [list, setList] = useState(true)
  const [car, setCar] = useState<number | null>(null), [wash, setWash] = useState(false)
  const [month, setMonth] = useState<string | null>('2026-11'), [flows, setFlows] = useState<any[] | null>(null), [bad, setBad] = useState(false), [again, setAgain] = useState(0)
  const [read, setRead] = useState<string | number | null>(null)
  const [plan, setPlan] = useState('day'), [period, setPeriod] = useState('month')
  const [ask, setAsk] = useState<null | { plan: string; yes: () => void; no: () => void }>(null)
  const [meter, setMeter] = useState(false), [load, setLoad] = useState<number | null>(null)
  const [pdf, setPdf] = useState(1)
  const text = useRef<HTMLElement>(null)
  const go = (p: string) => { setPage(p); window.scrollTo(0, 0) }
  const tick = (s: string) => setDone((d) => (d.includes(s) ? d : [...d, s]))
  useEffect(() => { const t = setTimeout(() => setLoad(1.4), 900); return () => clearTimeout(t) }, [])
  useEffect(() => { if (car === null) return; if (car >= 100) { setCar(null); toast.success('The car is full'); return } const t = setTimeout(() => setCar(car + 1), 1000); return () => clearTimeout(t) }, [car])
  useEffect(() => { let on = true; setBad(false); if (!month) { setFlows([]); return } setFlows(null); wait(500).then(() => { if (!on) return; if (month === '2026-09' && !failed++) return setBad(true); setFlows(use(month)) }); return () => { on = false } }, [month, again])
  const activities: GlassActivity[] = []
  if (car !== null) activities.push({ id: 'car', label: 'The car is charging', trailing: `${car}%`, leading: <span>⚡</span>, content: <><GlassPopoverTitle>The car</GlassPopoverTitle><GlassPopoverDescription>{`${car} per cent. Full at six.`}</GlassPopoverDescription><div className="flex justify-center py-2"><GlassGauge label="Battery" value={car} target={80} format={(v) => `${v}%`} showRange zones={[{ from: 0, label: 'Low', tone: 'red' }, { from: 30, label: 'Good', tone: 'green' }]} /></div><GlassSoftButton size="lg" onClick={() => { setCar(null); toast('Stopped', { action: { label: 'Undo', onAction: () => setCar(car) } }) }}>Stop</GlassSoftButton></> })
  if (wash) activities.push({ id: 'wash', label: 'The washing waits for the sun', trailing: '13:10', leading: <span>◍</span>, content: <><GlassPopoverTitle>The washing</GlassPopoverTitle><GlassPopoverDescription>It starts at ten past one.</GlassPopoverDescription><GlassSoftButton size="lg" onClick={() => setWash(false)}>Start now</GlassSoftButton></> })
  return <div className="flex min-h-dvh flex-col" id="top">
    <GlassNavbar><GlassNavbarBrand href="#top">Rivermouth Power</GlassNavbarBrand><GlassNavbarLinks>{PAGES.map(([v, n]) => <GlassNavbarLink key={v} href={`#${v}`} current={page === v} onClick={(e: any) => { e.preventDefault(); go(v) }}>{n}</GlassNavbarLink>)}</GlassNavbarLinks>
      <GlassNavbarActions><GlassNavbarAction onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <GlassDynamicIsland activities={activities} className="fixed inset-x-0 bottom-6 z-40" onExpandedChange={(i) => log('island ' + i)} />
    {page === 'how' && <GlassScrollProgress from={text} className="top-0 z-60" />}
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 p-4 pb-24">
      {page === 'home' && <><h1 className="text-2xl font-semibold">Good evening, Tamar</h1><div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_22rem]"><GlassBentoGrid columns={3}>
        <GlassBentoTile title={<h2>Right now</h2>} description="The whole house" down={2}><div className="flex h-full items-end justify-center"><GlassGauge size="lg" label="Load" value={load} max={6} format={(v) => `${v} kW`} showRange zones={[{ from: 0, label: 'Little', tone: 'green' }, { from: 3, label: 'Much', tone: 'orange' }]} /></div></GlassBentoTile>
        <GlassBentoTile across={2} title={<h2>The car</h2>} description={car === null ? 'It is not charging' : `Charging, ${car}%`}><div className="flex h-full items-end gap-2"><GlassSoftButton onClick={() => { if (car === null) { setCar(28); setLoad(4.8) } else { setCar(null); setLoad(1.4) } }}>{car === null ? 'Charge' : 'Stop charging'}</GlassSoftButton><GlassSoftButton onClick={() => setWash(!wash)}>{wash ? 'Forget the washing' : 'Wash in the sun'}</GlassSoftButton></div></GlassBentoTile>
        <GlassBentoTile title={<h2><a href="#use" className="after:absolute after:inset-0" onClick={(e) => { e.preventDefault(); go('use') }}>Your use</a></h2>} description="Where it goes" />
        <GlassBentoTile title={<h2>Meter</h2>} description="Last read in October"><div className="flex h-full items-end"><GlassSoftButton onClick={() => setMeter(true)}>Read it</GlassSoftButton></div></GlassBentoTile></GlassBentoGrid>
        {list ? <GlassOnboardingChecklist title="Move in" doneTitle="You are at home" value={done} onValueChange={(v) => { log('steps ' + v); setDone(v) }} onDismiss={() => setList(false)} className="w-full" steps={[{ value: 'account', label: 'Make an account', description: 'It is there.' }, { value: 'meter', label: 'Read the meter', description: 'So that you pay for your own light only.', action: <GlassSoftButton onClick={() => setMeter(true)}>Read it now</GlassSoftButton> }, { value: 'plan', label: 'Choose a tariff', description: 'Most begin with Day and night.', action: <GlassSoftButton onClick={() => go('plans')}>See them</GlassSoftButton> }, { value: 'bill', label: 'Look at a bill', action: <GlassSoftButton onClick={() => { tick('bill'); go('bills') }}>Open one</GlassSoftButton> }]} /> : <GlassSoftButton onClick={() => setList(true)}>Show the first steps</GlassSoftButton>}</div>
        <GlassSpotlightGroup className="grid grid-cols-1 gap-3 sm:grid-cols-3">{[['A meter that reads itself', 'We come on a Tuesday.'], ['A plug for the car', 'In two weeks.'], ['Panels on the roof', 'We look at the roof first.']].map(([t, d]) => <GlassSpotlightCard key={t} className="p-5"><h3 className="text-[17px] leading-6 font-semibold">{t}</h3><p className="mt-1 text-sm opacity-70">{d}</p><GlassSoftButton className="mt-4" onClick={() => toast('We will call you', { description: t })}>Ask for it</GlassSoftButton></GlassSpotlightCard>)}</GlassSpotlightGroup></>}
      {page === 'use' && <><div className="flex flex-wrap items-end justify-between gap-3"><h1 className="text-2xl font-semibold">Where it goes</h1><GlassMonthPicker aria-label="Month" today="2026-12-14" min="2026-01" max="2026-12" value={month} onValueChange={(m) => { log('month ' + m); setMonth(m) }} /></div>
        <GlassPanel className="p-5">{bad ? <GlassAlert tone="red" title="The meter does not answer" actions={<GlassAlertAction onClick={() => setAgain(again + 1)}>Try again</GlassAlertAction>}>Nothing came for September.</GlassAlert> : <GlassSankeyChart aria-label="Kilowatt hours" data={flows ?? []} empty={flows ? 'No month is chosen' : 'Fetching'} format={(v) => `${v} kWh`} active={read} onActiveChange={(a) => { log('read ' + a); setRead(a) }} nodes={[{ id: 'Roof', tone: 'gold' }, { id: 'Sold', tone: 'green' }] as any} />}</GlassPanel><p id="said">{read === null ? 'Point at a band' : `You read ${typeof read === 'number' ? 'a flow' : read}`}</p><div className="flex gap-3"><GlassSoftButton onClick={() => setRead('Car')}>Where is the car?</GlassSoftButton><GlassDownloadButton variant="soft" label="As a table" filename="use.csv" onDownload={async () => { await wait(800); return new Blob(['a']) }} /></div></>}
      {page === 'bills' && <><h1 className="text-2xl font-semibold">Bills</h1><div className="flex flex-col gap-4 sm:flex-row"><GlassListbox aria-label="Parts" options={['What you pay', 'The meter', 'Taxes', 'Your rights'].map((l, i) => ({ value: String(i + 1), label: l }))} value={String(pdf)} onValueChange={(v: any) => setPdf(Number(v))} className="w-full sm:w-56" /><GlassPdfViewer src="/guide.pdf" load={openPdf} page={pdf} onPageChange={(n) => { log('page ' + n); setPdf(n) }} aria-label="The bill" className="h-[30rem] sm:flex-1" /></div>
        <GlassPanel className="p-2"><ul>{['November', 'October', 'September'].map((n, i) => <li key={n} className="flex items-center gap-3 p-3"><div className="min-w-0 flex-1 text-sm"><p className="font-semibold">{n}</p><p className="opacity-70">€{84 - i * 3}</p></div><GlassDownloadButton variant="soft" iconOnly label={`Download ${n}`} filename={`${n}.txt`} onDownload={async ({ signal, progress }: GlassDownload) => { log('dl ' + n); for (let k = 0; k <= 10; k++) { signal.throwIfAborted(); progress(k / 10); await wait(120); if (i === 1 && k === 5 && !failed++) throw new Error('no') } return new Blob(['x']) }} /></li>)}</ul></GlassPanel></>}
      {page === 'plans' && <><h1 className="text-2xl font-semibold">Tariffs</h1><GlassPricingTable currency="EUR" plans={PLANS as any} periods={[{ value: 'month', label: 'By the month', unit: 'a month' }, { value: 'year', label: 'By the year', unit: 'a month, paid yearly' }]} period={period} onPeriodChange={setPeriod} currentPlan={plan} currentPeriod="month" onChoose={async (p, per) => { log(`choose ${p} ${per}`); await new Promise<void>((yes, no) => setAsk({ plan: p, yes, no: () => no(new DOMException('', 'AbortError')) })); await wait(700); if (!chooses++) throw new Error('bank'); setPlan(p); tick('plan'); toast.success('It is yours from the first') }} compare={[{ label: 'At night', values: { day: '€0.30', night: '€0.15', sun: '€0.15' } }, { label: 'Without a term', values: { day: true, night: false, sun: true } }]} /></>}
      {page === 'how' && <><article ref={text} className="mx-auto max-w-prose space-y-4 text-[15px] leading-7"><h1 className="text-2xl font-semibold">How a price is made</h1>{Array.from({ length: 14 }, (_, i) => <p key={i}>{i + 1}. The river is high in spring and low in autumn, and the price goes the other way. We buy a year ahead, so that what you pay does not run up and down with the rain. What is left we give back in January, to everybody alike, and we write on the bill how much it was.</p>)}</article><GlassButton onClick={() => go('plans')}>See the tariffs</GlassButton><div className="h-[500px]" /></>}
    </main>
    <GlassFooter className="mt-auto"><GlassFooterBrand href="#top" description="Power from the river, since 1931.">Rivermouth Power</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Your account">{PAGES.slice(1, 4).map(([v, n]) => <GlassFooterLink key={v} href={`#${v}`} current={page === v} onClick={(e: any) => { e.preventDefault(); go(v) }}>{n}</GlassFooterLink>)}</GlassFooterGroup><GlassFooterGroup title="When it is dark"><GlassFooterLink href="#top">Report a fault</GlassFooterLink><GlassFooterLink href="#top">Map of faults</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="The company"><GlassFooterLink href="#top">The dam</GlassFooterLink><GlassFooterLink href="#top">Jobs</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Rivermouth Power<GlassFooterLink href="#top">Terms</GlassFooterLink><GlassFooterActions><GlassSoftButton size="sm" onClick={() => setMeter(true)}>Read the meter</GlassSoftButton></GlassFooterActions></GlassFooterEnd></GlassFooter>
    <GlassDialog alert open={!!ask} onOpenChange={(o) => { if (!o) { ask?.no(); setAsk(null) } }}><GlassDialogContent><GlassDialogTitle>Change your tariff?</GlassDialogTitle><GlassDialogDescription>From the first of next month.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { ask?.yes(); setAsk(null) }}>Change it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet open={meter} onOpenChange={setMeter}><GlassSheetContent><GlassSheetTitle>Read the meter</GlassSheetTitle><GlassSheetBody><GlassForm className="space-y-5" onSubmit={async (v: any) => { log('send ' + JSON.stringify(v)); await wait(600); if (!sends++) return { figure: 'That is less than last month.' }; tick('meter'); setMeter(false); toast.success('Thank you', { description: `${v.figure} in ${v.month}` }) }}>
      <GlassField name="month"><GlassFieldLabel>For which month</GlassFieldLabel><GlassMonthPicker required today="2026-12-14" min="2026-10" max="2026-12" className="w-full" /><GlassFieldError match="valueMissing">Choose the month.</GlassFieldError></GlassField>
      <GlassField name="figure"><GlassFieldLabel>The five black figures</GlassFieldLabel><GlassInput required inputMode="numeric" pattern="[0-9]{5}" className="w-full" /><GlassFieldHint>Without the red one.</GlassFieldHint><GlassFieldError match="valueMissing">Write the figures.</GlassFieldError><GlassFieldError match="patternMismatch">Five figures.</GlassFieldError></GlassField>
      <GlassFormMessage /><div className="flex gap-3"><GlassFormSubmit>Send</GlassFormSubmit><GlassFormReset>Reset</GlassFormReset></div></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
