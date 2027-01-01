// A mountain hut's guests: the weather at three huts, the way up read on a phone with its map under a lens, a member's card that leans and has a menu, half board by the night, a word with the keeper.
import { useEffect, useState } from 'react'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).heard ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type W = Parameters<typeof GlassWeatherCard>[0]
const sky = ['clear', 'partly-cloudy', 'cloudy', 'fog', 'drizzle', 'rain', 'snow', 'storm', 'wind'] as const
const make = (place: string, t: number, k: number): W => ({ place, temperature: t, condition: sky[k], high: t + 6, low: t - 9, hours: Array.from({ length: 18 }, (_, i) => ({ time: `2027-01-0${i + 7 > 23 ? 2 : 1}T${String((i + 7) % 24).padStart(2, '0')}:00`, temperature: t + (i % 5) - 2, condition: sky[(k + i) % 9], rain: i % 3 ? undefined : 0.3, night: i > 10 })), days: Array.from({ length: 5 }, (_, i) => ({ date: `2027-01-0${i + 1}`, condition: sky[(k + i) % 9], high: t + i, low: t - 4 - i, rain: i / 10 })) })
const HUTS = [{ value: 'eagle', name: 'Eagle Saddle', detail: '2,610 m' }, { value: 'lake', name: 'Lower Lake', detail: '1,480 m' }, { value: 'north', name: 'North Ridge', detail: 'No signal' }]
const SKY: Record<string, W> = { eagle: make('Eagle Saddle', -7, 6), lake: make('Lower Lake', 3, 2) }
const Plan = () => <svg viewBox="0 0 300 200" role="img" aria-label="The way up" className="block size-full"><path fill="#e9efe2" d="M0 0h300v200H0z" /><path d="M10 190q60-20 80-70t90-40 100-70" stroke="#b3422b" fill="none" strokeWidth="2" strokeDasharray="5 3" />{['Car park', 'Bridge', 'Spring', 'Cross', 'Hut'].map((n, i) => <text key={n} x={14 + i * 58} y={186 - i * 42} fontSize="6">{n} {900 + i * 430} m</text>)}</svg>
export function App() {
  const [tab, setTab] = useState<'sky' | 'way' | 'stay'>('sky'), [hut, setHut] = useState('eagle'), [w, setW] = useState<W | null>(null), [err, setErr] = useState(false), [unit, setUnit] = useState('celsius')
  const [nights, setNights] = useState('1'), [have, setHave] = useState<string | undefined>(), [name, setName] = useState('Ana Beridze'), [edit, setEdit] = useState(false), [plans, setPlans] = useState<any[]>([])
  useEffect(() => { setErr(false); const t = setTimeout(() => SKY[hut] ? setW(SKY[hut]) : (setErr(true), setW({ place: 'North Ridge', temperature: null, condition: 'wind', high: null, low: null })), 800); return () => clearTimeout(t) }, [hut])
  useEffect(() => { if (tab !== 'stay') return; const t = setTimeout(() => setPlans([{ value: 'bunk', title: 'Bunk', price: 28, features: ['A bed of 60 cm', 'Tea'] }, { value: 'half', title: 'Half board', price: 61.5, highlighted: true, features: ['A bed of 60 cm', 'Soup, stew, cake', 'Breakfast from six'] }]), 700); return () => clearTimeout(t) }, [tab])
  const f = (n: number | null | undefined) => n == null ? null : unit === 'celsius' ? n : Math.round(n * 1.8 + 32)
  const card = w && <GlassWeatherCard {...w} unit={unit as any} temperature={f(w.temperature)!} high={f(w.high)} low={f(w.low)} hours={w.hours?.map((h) => ({ ...h, temperature: f(h.temperature)! }))} days={w.days?.map((d) => ({ ...d, high: f(d.high)!, low: f(d.low)! }))} note={err ? 'North Ridge does not answer.' : 'From the keeper, 6:40'} />
  return (
    <div className="min-h-dvh pb-32 text-neutral-900 dark:text-white"><main className="mx-auto max-w-3xl px-4 pt-5">
      <header className="mb-5 flex items-center gap-3"><GlassWorkspaceSwitcher label="Hut" heading="Huts" workspaces={HUTS} value={hut} onValueChange={(v) => { say('hut ' + v); setHut(v) }} /><GlassTabs size="sm" aria-label="Degrees" className="ms-auto" value={unit} onValueChange={setUnit} options={[{ value: 'celsius', label: '°C' }, { value: 'fahrenheit', label: '°F' }]} /></header>
      {tab === 'sky' && <div className="grid items-start gap-5 sm:grid-cols-2">{card ?? <p role="status">Asking the keeper…</p>}
        <GlassTiltCard className="w-full p-5" aria-label="Your card"><div className="flex items-start justify-between"><GlassTiltLayer depth={30}><p className="text-sm opacity-70">Friends of the huts</p><h2 className="text-xl font-semibold">{name}</h2></GlassTiltLayer><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton variant="bare" iconOnly aria-label="Your card, more"><Glyph name="more" /></GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => setEdit(true)}>Change the name</GlassMenuItem><GlassMenuItem onSelect={() => toast('Sent to your phone')}>Send to my phone</GlassMenuItem></GlassMenuContent></GlassMenu></div><p className="mt-10">{have ? 'Tonight: ' + have : 'No bed yet'}</p>
          <GlassDialog><GlassDialogTrigger>Show the code</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Your code</GlassDialogTitle><GlassDialogDescription>Hold it to the keeper.</GlassDialogDescription><div className="h-40 rounded-2xl bg-white" /><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog></GlassTiltCard></div>}
      {tab === 'way' && <article className="flex flex-col gap-4 text-[17px] leading-7"><GlassScrollProgress className="top-0" /><h1 className="text-2xl font-semibold">The way up</h1><div className="flex gap-3"><GlassDialog><GlassDialogTrigger>The map</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>The map</GlassDialogTitle><GlassMagnifier className="aspect-[3/2]" size="sm" zoom={3}><Plan /></GlassMagnifier><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
        <GlassSheet><GlassSheetTrigger>Map below</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>The map</GlassSheetTitle><GlassMagnifier className="aspect-[3/2] shrink-0" size="sm"><Plan /></GlassMagnifier></GlassSheetContent></GlassSheet></div>{Array.from({ length: 16 }, (_, i) => <p key={i}>{i + 1}. Cross the bridge and keep the water on your left until the path leaves the trees. In {name.split(' ')[0]}’s year a stone fell here; the keeper has painted a mark around the place.</p>)}</article>}
      {tab === 'stay' && <div className="flex flex-col gap-4"><h1 className="text-2xl font-semibold">Stay</h1><GlassTabs aria-label="Nights" value={nights} onValueChange={setNights} options={['1', '2', '5'].map((n) => ({ value: n, label: n + (n === '1' ? ' night' : ' nights') }))} /><GlassPricingTable currency="EUR" locale="de" labels={{ empty: 'Asking the keeper for beds' }} currentPlan={have} plans={plans.map((p) => ({ ...p, price: p.price * +nights, unit: nights + ' × ' + p.price }))} onChoose={async (p) => { say('bed ' + p + ' ' + nights); await wait(900); if (hut === 'north') throw new Error('x'); setHave(p) }} />{have && <GlassSoftButton onClick={() => { setHave(undefined); toast('The bed is free again') }}>Give the bed back</GlassSoftButton>}</div>}
    </main>
      <GlassDialog open={edit} onOpenChange={setEdit}><GlassDialogContent><GlassDialogTitle>Your name</GlassDialogTitle><GlassForm onSubmit={async (v: any) => { await wait(300); setName(v.name); setEdit(false) }}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={name} /><GlassFieldError match="valueMissing">Write one.</GlassFieldError></GlassField><div className="flex"><GlassFormMessage /><GlassFormSubmit className="ms-auto">Save</GlassFormSubmit></div></GlassForm></GlassDialogContent></GlassDialog>
      <GlassBackToTop className="bottom-28" /><GlassTabBar aria-label="Hut" value={tab} onValueChange={(t: any) => { setTab(t); scrollTo(0, 0) }} items={[['sky', 'Sky'], ['way', 'Way'], ['stay', 'Stay']].map(([value, label]) => ({ value, label, icon: <svg viewBox="0 0 24 24" width="22" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg> }))} className="fixed bottom-6 left-1/2 -translate-x-1/2" /><GlassToaster /></div>)
}
