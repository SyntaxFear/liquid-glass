import { useState } from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'
const w = globalThis as any; w.log = []
const wait = (ms: number) => new Promise<void>((y) => setTimeout(y, ms))
// A family over three continents: add a place, take one off, take that back, look for an hour to call.
export const Family = () => {
  const [toast] = useState(() => createToaster()), [cities, setCities] = useState<GlassWorldClockCity[]>([{ timeZone: 'America/Toronto', name: 'Home' }, { timeZone: 'Asia/Seoul', name: 'Hana' }, { timeZone: 'Europe/Lisbon', name: 'Mum and Dad' }])
  const [zone, setZone] = useState<string | null>(null), [when, setWhen] = useState<'now' | 'later'>('now'), [min, setMin] = useState(18 * 60)
  return (
    <main className="mx-auto max-w-md p-4">
      <GlassCard className="flex flex-col gap-4 p-5">
        <h1 className="text-[17px] leading-6 font-semibold">Call the family</h1>
        <GlassTabs aria-label="When" value={when} onValueChange={setWhen} options={[{ value: 'now', label: 'Now' }, { value: 'later', label: 'Saturday' }]} />
        {when === 'later' && <RangeSlider label="Time at home" value={min} onChange={setMin} min={0} max={1425} step={15} format={(v) => `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`} startIcon="none" endIcon="none" />}
        <GlassWorldClock variant="bare" aria-label="The family" cities={cities} home="America/Toronto" at={when === 'later' ? Date.UTC(2027, 0, 2, 5) + min * 60000 : undefined} className="-mx-3.5 w-[calc(100%+1.75rem)] p-0"
          onRemove={(c) => { const was = cities; setCities((all) => all.filter((x) => x !== c)); toast(`${c.name ?? c.timeZone} removed`, { action: { label: 'Undo', onAction: () => setCities(was) } }) }} />
        <div className="flex gap-2"><GlassTimeZonePicker aria-label="Add a place" value={zone} onValueChange={(z) => { setZone(null); if (z) setCities((all) => [...all, { timeZone: z }]) }} placeholder="Add a city" className="w-full" /></div>
      </GlassCard>
      <GlassToaster toaster={toast} side="bottom" align="end" />
    </main>
  )
}
const CAMS: Record<string, Record<string, number | null>> = { 'Kestrel 40': { Sharpness: 9.1, 'Low light': 8.7, Battery: 6.2, Weight: 5.4, Video: 8.8, Focus: 9.4 }, 'Finch Mini': { Sharpness: 7.4, 'Low light': 6.1, Battery: 8.9, Weight: 9.6, Video: 7.0, Focus: 7.7 }, 'Heron X': { Sharpness: 8.8, 'Low light': 9.5, Battery: 7.3, Weight: 4.1, Video: null, Focus: 8.2 } }
// A shop of cameras: compare up to three in a dialog, with the marks as a list beside the shape.
export const Cameras = () => {
  const [on, setOn] = useState<string[]>(['Kestrel 40', 'Finch Mini']), [at, setAt] = useState<number | null>(null), [set, setSet] = useState<'all' | 'photo'>('all')
  const marks = Object.keys(CAMS['Heron X']).filter((m) => set === 'all' || !['Video', 'Battery'].includes(m))
  const rows = marks.map((of) => ({ of, ...Object.fromEntries(on.map((c) => [c, CAMS[c][of]])) })) as any[]
  return (
    <main className="p-6"><h1>Cameras</h1>
      <GlassDialog><GlassDialogTrigger>Compare</GlassDialogTrigger><GlassDialogContent className="w-[44rem]!"><GlassDialogTitle>Compare cameras</GlassDialogTitle>
        <div className="flex flex-wrap items-center gap-3"><GlassToggleGroup multiple aria-label="Cameras" value={on} onValueChange={(v) => setOn(Object.keys(CAMS).filter((c) => v.includes(c)))}>{Object.keys(CAMS).map((c) => <GlassToggleGroupItem key={c} value={c}>{c}</GlassToggleGroupItem>)}</GlassToggleGroup><GlassTabs aria-label="Marks" value={set} onValueChange={setSet} options={[{ value: 'all', label: 'All' }, { value: 'photo', label: 'Photos' }]} /></div>
        <div className="flex flex-wrap gap-4"><GlassRadarChart className="min-w-64 flex-1" aria-label="Marks out of ten" data={rows} x="of" series={on.map((c) => ({ key: c, label: c, tone: ({ 'Kestrel 40': 'blue', 'Finch Mini': 'orange', 'Heron X': 'green' } as const)[c as 'Heron X'] }))} max={10} active={at} onActiveChange={(i) => { w.log.push(`at ${i}`); setAt(i) }} />
          <ul className="w-40 text-sm">{marks.map((m, i) => <li key={m} data-mark-row="" onPointerEnter={() => setAt(i)} onPointerLeave={() => setAt(null)} className={`rounded-lg px-2 py-1 ${at === i ? 'bg-current/10' : ''}`}>{m}</li>)}</ul></div>
        <GlassDialogFooter><GlassDialogClose variant="solid">Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </main>
  )
}
const PLANS = [
  { value: 'free', title: 'Free', description: 'For trying it out', price: 0, unit: 'for good', features: ['3 boards', '1 person'] },
  { value: 'pro', title: 'Pro', description: 'For people who live in it', price: { month: 12, year: 9.5 }, originalPrice: { year: 12 }, highlighted: true, badge: 'Popular', features: ['Boards without end', 'Guests', 'History of a year'] },
  { value: 'team', title: 'Team', description: 'For a whole office', price: { month: 24, year: 19 }, features: ['All of Pro', 'Roles', 'One bill', { label: 'Phone help', included: false }] },
  { value: 'big', title: 'Enterprise', price: null, priceLabel: 'Let’s talk', href: '#talk', actionLabel: 'Write to us', features: ['Your own server'] },
]
// The bill of an app for boards: somebody on Pro by the month looks at the year, goes down to Free (asked first), and up again.
export const Billing = () => {
  const [toast] = useState(() => createToaster()), [ask] = useState(() => createConfirm()), [plan, setPlan] = useState('pro'), [per, setPer] = useState('month')
  return (
    <main className="mx-auto max-w-5xl p-4">
      <h1 className="mb-1 text-2xl font-semibold">Billing</h1><p id="now" className="mb-6">You have {plan} by the {per}.</p>
      <GlassPricingTable periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]} defaultPeriod={per} plans={PLANS} currentPlan={plan} currentPeriod={plan === 'free' ? undefined : per}
        compare={[{ label: 'Boards', values: { free: 3, pro: 'No limit', team: 'No limit', big: 'No limit' } }, { label: 'Guests', values: { free: false, pro: true, team: true, big: true } }]}
        onChoose={async (to, period) => { w.log.push(`${to}/${period}`); if (to === 'free' && !(await ask())) return; await wait(500); if (w.bad) throw new Error('card'); setPlan(to); setPer(period ?? 'month'); toast.success(`You have ${to} now`) }} />
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Go down to Free?</GlassDialogTitle><GlassDialogDescription>Boards after the third are locked.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep Pro</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Go down</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster toaster={toast} side="bottom" align="end" />
    </main>
  )
}
// The site of a pottery school: a router of one's own, a letter by mail, cookies, theme and language in the footer.
export const School = () => {
  const [page, go] = useState('/'), [sent, setSent] = useState(false), [cookies, setCookies] = useState(false), [lang, setLang] = useState('en')
  const L = ({ to, children }: { to: string; children: string }) => <GlassFooterLink href={to} current={page === to} onClick={(e) => { e.preventDefault(); go(to); scrollTo(0, 0) }}>{children}</GlassFooterLink>
  return (
    <div className="flex min-h-dvh flex-col"><main className="p-6"><h1 id="page" className="text-2xl">Page {page}</h1>{page === '/' && <div className="h-[900px]" />}</main>
      <GlassFooter className="mt-auto">
        <GlassFooterBrand href="/" description="Clay, wheels and patience, in a barn near Bath.">Kiln Lane</GlassFooterBrand>
        <GlassFooterLinks>
          <GlassFooterGroup title="Learn"><L to="/beginners">Beginners</L><L to="/wheel">Wheel weekends</L><L to="/children">Children</L></GlassFooterGroup>
          <GlassFooterGroup title="Visit"><L to="/find">Find us</L><L to="/hours">Opening hours</L><GlassFooterLink asChild><button type="button" onClick={() => setCookies(true)}>Cookie settings and privacy choices</button></GlassFooterLink></GlassFooterGroup>
        </GlassFooterLinks>
        <form className="flex w-full max-w-sm items-center gap-2" onSubmit={(e) => { e.preventDefault(); setSent(true) }}><GlassInput type="email" name="mail" required aria-label="Your email" placeholder="you@example.com" className="flex-1" /><GlassButton type="submit">Join</GlassButton></form>
        {sent && <p role="status" className="text-sm">Thank you. Look in your mail.</p>}
        <GlassFooterEnd>© 2026 Kiln Lane<L to="/terms">Terms</L><GlassFooterActions><GlassLanguageSwitcher value={lang} onValueChange={(v: any) => setLang(v)} languages={['en', 'fr', 'de'] as any} /><GlassThemeSwitcher size="sm" /></GlassFooterActions></GlassFooterEnd>
      </GlassFooter>
      <GlassDialog open={cookies} onOpenChange={setCookies}><GlassDialogContent><GlassDialogTitle>Cookies</GlassDialogTitle><GlassDialogDescription>We keep none but your theme.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose variant="solid">Good</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </div>
  )
}
