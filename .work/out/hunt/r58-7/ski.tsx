'use client'
// A ski resort's page: weather of valley and summit, passes, lessons, last night's race, guests' words, cookies.
import { addDays } from '@ui-sdk/react/date'
import { useEffect, useRef, useState } from 'react'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWeatherCard, type GlassWeather } from '@/components/liquid-glass/glass-weather-card'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const HOURS = (base: number, c: GlassWeather) => [{ time: 'Now', temperature: base, condition: c }, ...Array.from({ length: 11 }, (_, i) => ({ time: `2027-01-15T${String(10 + i).padStart(2, '0')}:00`, temperature: base + 3 - Math.abs(i - 4), condition: (i % 4 === 3 ? 'snow' : c) as GlassWeather, rain: i % 4 === 3 ? 0.4 : undefined, night: i > 6 }))]
const REPORT: Record<string, any> = {
  valley: { place: 'Valley, 1,040 m', temperature: -2, condition: 'cloudy', high: 1, low: -6, hours: HOURS(-2, 'cloudy'), days: [{ date: 'Today', condition: 'cloudy', low: -6, high: 1 }, { date: '2027-01-16', condition: 'snow', low: -9, high: -3, rain: 0.9 }, { date: '2027-01-17', condition: 'clear', low: -12, high: -5 }] },
  summit: { place: 'Summit, 2,910 m', temperature: -14, condition: 'wind', high: -11, low: -19, hours: HOURS(-14, 'wind'), days: [{ date: 'Today', condition: 'wind', low: -19, high: -11 }, { date: '2027-01-16', condition: 'snow', low: -22, high: -16, rain: 1 }] },
}
const time = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(2).padStart(5, '0')}`
const RACE = [['Nils Aaltonen', 62.31], ['Marta Kos', 61.88], ['Ivo Zanetti', 63.02], ['Petra Lang', 64.4], ['Dario Hug', 65.15], ['You', null]] as const
const freeFrom = (month: string) => Array.from({ length: 28 }, (_, i) => addDays(`${month}-01`, i)).filter((d) => d > '2027-01-15').flatMap((d, i) => ['09:00', '11:00', '13:30', '15:00', '17:30'].filter((_, t) => (i + t) % 3).map((t, j) => (j === 1 && i % 2 ? { value: `${d}T${t}`, label: `${t} · full`, disabled: true } : `${d}T${t}`)))

let asked = 0, sent = 0, paid = 0
export function App() {
  const [spot, setSpot] = useState('valley'), [report, setReport] = useState<Record<string, any>>({}), [off, setOff] = useState(false)
  const [runs, setRuns] = useState(RACE.map(([name, score], i) => ({ id: String(i), name, score: score as number | null, me: name === 'You' })))
  const [plan, setPlan] = useState<string>(), [period, setPeriod] = useState('day'), [per, setPer] = useState<string>()
  const [lesson, setLesson] = useState<string | null>(null), [booked, setBooked] = useState<string | null>(null), [open, setOpen] = useState(false)
  const [slots, setSlots] = useState<any[]>([]), [loading, setLoading] = useState(true), [ask, setAsk] = useState<null | { plan: string; ok: () => void; no: () => void }>(null)
  const answer = useRef<any>(null)
  const { choice, ask: cookies } = useCookieConsent()
  const load = async (s: string) => { setOff(false); await wait(700); if (s === 'summit' && asked++ === 0) return setOff(true); setReport((r) => ({ ...r, [s]: REPORT[s] })) }
  useEffect(() => void load(spot), [spot])
  const month = async (m: string) => { log('month ' + m); setLoading(true); await wait(600); setSlots((l) => [...l.filter((x) => (x.value ?? x).slice(0, 7) !== m), ...freeFrom(m)]); setLoading(false) }
  useEffect(() => { if (open && !slots.length) void month('2027-01') }, [open])
  const buy = async (p: string, per?: string) => {
    await new Promise<void>((ok, no) => { answer.current = { ok, no: () => no(new DOMException('', 'AbortError')) }; setAsk({ plan: p, ...answer.current }) })
    await wait(700); if (paid++ === 0) { toast.error('The bank said no'); throw new Error('bank') }
    setPlan(p); setPer(per); log(`plan ${p} ${per}`); toast.success('Your pass is ready', { action: { label: 'Undo', onAction: () => { setPlan(undefined); setPer(undefined) } } })
  }
  const race = () => setRuns((l) => l.map((r) => (r.me ? { ...r, score: r.score === null ? 64.9 : r.score - 1.4, change: 2 } : r)))
  return <>
    <GlassNavbar><GlassNavbarBrand href="#">Hochalm</GlassNavbarBrand><GlassNavbarLinks>{['Weather', 'Passes', 'Race', 'Guests'].map((n) => <GlassNavbarLink key={n} href={`#${n}`}>{n}</GlassNavbarLink>)}</GlassNavbarLinks>
      <GlassNavbarActions><GlassThemeSwitcher compact variant="plain" size="sm" onValueChange={(t) => log('theme ' + t)} /><GlassNavbarAction variant="solid" onClick={() => setOpen(true)}>{booked ? 'Lesson booked' : 'Book a lesson'}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto w-full max-w-4xl space-y-14 px-4 py-10 text-neutral-900 dark:text-white">
      <h1 className="text-4xl font-semibold">Snow until May</h1>
      <section id="Weather" className="grid grid-cols-1 items-start gap-6 md:grid-cols-2"><div className="space-y-4"><h2 className="text-2xl font-semibold">Weather</h2><GlassTabs aria-label="Where" value={spot} onValueChange={setSpot} options={[{ value: 'valley', label: 'Valley' }, { value: 'summit', label: 'Summit' }]} />
        {off && <GlassAlert tone="red" title="The summit does not answer" actions={<GlassSoftButton onClick={() => load('summit')}>Try again</GlassSoftButton>}>The mast may be frozen.</GlassAlert>}
        <p>{report[spot] ? `${report[spot].high}° at its warmest` : 'Asking the station'}</p></div>
        {report[spot] ? <GlassWeatherCard {...report[spot]} note={choice?.maps ? 'Radar is on' : 'Without radar'} className="w-full" /> : <GlassWeatherCard place={REPORT[spot].place} temperature={null} condition="cloudy" />}</section>
      <section id="Passes" className="space-y-5"><h2 className="text-2xl font-semibold">Passes</h2><GlassPricingTable currency="EUR" currentPlan={plan} currentPeriod={per} period={period} onPeriodChange={(p) => { log('period ' + p); setPeriod(p) }} onChoose={buy} periods={[{ value: 'day', label: 'A day', unit: 'a day' }, { value: 'week', label: 'Six days', unit: 'a day, paid at once' }]} plans={[
        { value: 'valley', title: 'Valley', description: 'Four lifts for the first turns.', price: { day: 29, week: 24.5 }, features: ['4 lifts', 'Sledge run', { label: 'Glacier', included: false }] },
        { value: 'all', title: 'Whole mountain', description: 'Everything that runs.', price: { day: 64, week: 52 }, originalPrice: { week: 64 }, highlighted: true, badge: 'Most taken', features: ['31 lifts', 'Glacier', 'Night skiing'] },
        { value: 'group', title: 'Groups', price: null, priceLabel: "Let's talk", href: '#group', actionLabel: 'Write to us', features: ['From 12 people'] }]} compare={[{ label: 'Lifts', values: { valley: 4, all: 31, group: 31 } }, { label: 'Night skiing', values: { valley: false, all: true, group: true } }]} /></section>
      <section id="Race" className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_auto]"><div className="space-y-4"><h2 className="text-2xl font-semibold">Night race</h2><GlassLeaderboard aria-label="Night race" podium max={4} goodWhen="down" format={time} items={runs} /></div><GlassButton className="self-start" onClick={race}>Ski it</GlassButton></section>
      <section id="Guests" className="space-y-5"><h2 className="text-2xl font-semibold">Guests</h2><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"><GlassTestimonial name="Ana Beridze" description="Tbilisi" rating={5} lines={3}>We came for two days and stayed for six. The snow was deep, the soup was hot, and the man at the lift knew all our names by the second morning, though there were eleven of us and three are called Nino.</GlassTestimonial><GlassTestimonial name="Mateo Silva" description="Oaxaca" rating={4} trailing="2026">My first snow.</GlassTestimonial><GlassTestimonial name="Hana Mori" description="Kyoto" rating={5} href="#hana">Quiet on Tuesdays.</GlassTestimonial></div></section>
    </main>
    <GlassFooter><GlassFooterBrand href="#" description="Lifts since 1958.">Hochalm</GlassFooterBrand><GlassFooterEnd><GlassSoftButton size="sm" variant="bare" onClick={cookies}>Cookies</GlassSoftButton><GlassThemeSwitcher size="sm" /></GlassFooterEnd></GlassFooter>
    <GlassBackToTop showProgress />
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Book a lesson</GlassDialogTitle><GlassForm className="flex min-h-0 flex-col gap-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(500); if (sent++ === 0) { setSlots((l) => l.filter((s) => (s.value ?? s) !== v.lesson)); return { lesson: 'Somebody was quicker. Choose another.' } as any } setBooked(v.lesson); setOpen(false); toast.success('See you on the slope') }}>
      <div className="-mx-2 min-h-0 space-y-4 overflow-y-auto px-2 pb-1"><GlassField name="lesson"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots variant="plain" required today="2027-01-15" className="w-full" slots={slots} loading={loading} onMonthChange={month} value={lesson} onValueChange={(v) => { log('slot ' + v); setLesson(v) }}>An hour, at the yellow hut.</GlassBookingSlots><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
      <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who is coming?</GlassFieldError></GlassField></div><GlassFormMessage /><GlassFormSubmit>Book</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
    <GlassDialog alert open={!!ask} onOpenChange={(o: boolean) => { if (!o) { ask?.no(); setAsk(null) } }}><GlassDialogContent><GlassDialogTitle>Buy this pass?</GlassDialogTitle><GlassDialogDescription>It starts tomorrow.</GlassDialogDescription><div className="mt-4 flex gap-2"><GlassSoftButton size="lg" onClick={() => { ask?.no(); setAsk(null) }}>Not now</GlassSoftButton><GlassSoftButton size="lg" variant="solid" onClick={() => { ask?.ok(); setAsk(null) }}>Buy</GlassSoftButton></div></GlassDialogContent></GlassDialog>
    <GlassCookieConsent onConsent={(c) => log('consent ' + JSON.stringify(c))} policy={<a href="#privacy">Read more</a>} categories={[{ id: 'necessary', label: 'Necessary', description: 'Your pass.', required: true }, { id: 'maps', label: 'Radar', description: 'Snow clouds from another site.' }, { id: 'statistics', label: 'Statistics' }]} />
    <GlassToaster />
  </>
}
