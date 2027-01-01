'use client'
import { useEffect, useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetAction, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const RUN = <I d="M13 4h.01M6 21l4-6-2-5 5-2 3 4h4M10 15l4 2v5" />, CUP = <I d="M8 3h8v6a4 4 0 0 1-8 0zM12 13v5M8 21h8" />, PEN = <I d="M4 20l1-5L16 4l4 4L9 19z" />, HEART = <I d="M12 20S4 14 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5-8 11-8 11" />
type Run = { id: string; name: string; km: number; day: string; who: string[]; ms: number; color: string }
/** A running club: Sunday's runs, one's own times, the club's shirts. */
const RUNS: Run[] = [
  { id: 'turtle', name: 'Round Turtle Lake', km: 6.4, day: '2027-01-03', who: ['Keti', 'Dato'], ms: 2340000, color: '#0369a1' },
  { id: 'hills', name: 'Three hills', km: 14, day: '2027-01-04', who: [], ms: 5400000, color: '#15803d' },
  { id: 'old', name: 'Old town at night', km: 8.2, day: '2027-01-05', who: ['Ana', 'Zura', 'Keti', 'Dato', 'Irakli'], ms: 3000000, color: '#6d28d9' },
]
const hour = 3600000
let sent = 0
export const App = () => {
  const [runs, setRuns] = useState(RUNS)
  const [view, setView] = useState('next')
  const [at, setAt] = useState<string | null>(null)
  const [feed, setFeed] = useState<GlassActivityEntry[] | null>(null)
  const [time, setTime] = useState(false)
  const [cart, setCart] = useState<GlassShoppingCartItem[]>([{ id: 'shirt', title: 'Shirt', description: 'M, blue', price: 29.9, originalPrice: 35, quantity: 1, max: 3 }, { id: 'cap', title: 'Cap', description: 'One size', price: 12, quantity: 2, soldOut: true }, { id: 'socks', title: 'Socks', price: 7.5, quantity: 12 }])
  const [paid, setPaid] = useState(false)
  const [off, setOff] = useState<Run | null>(null)
  const [seen, setSeen] = useState<string[]>([])
  useEffect(() => { const t = setTimeout(() => setFeed([{ id: 'a', people: [{ name: 'Keti Gelashvili', href: '#keti' }], action: 'ran Three hills in 1:28:10', time: Date.now() - 2 * hour, icon: RUN, tone: 'green', body: <GlassSoftButton size="sm" onClick={() => tell('cheered Keti')}>Cheer</GlassSoftButton> }, { id: 'b', people: [{ name: 'Dato' }], action: 'joined the club', time: Date.now() - 26 * hour }]), 900); return () => clearTimeout(t) }, [])
  const tell = (action: string) => setFeed((f) => [{ id: 'n' + Math.random(), people: [{ name: 'You' }], action, time: Date.now() }, ...(f ?? [])])
  const r = runs.find((x) => x.id === at)
  const join = (x: Run) => { const on = x.who.includes('You'); setRuns((all) => all.map((y) => (y.id === x.id ? { ...y, who: on ? y.who.filter((w) => w !== 'You') : [...y.who, 'You'] } : y))); if (!on) { tell('joins ' + x.name); toast.success('See you there') } else toast('You stay at home', { action: { label: 'Undo', onAction: () => setRuns((all) => all.map((y) => (y.id === x.id ? { ...y, who: [...y.who, 'You'] } : y))) } }) }
  const left = runs.filter((x) => !seen.includes(x.id))
  const card = (x: Run, tall = 'h-full') => <GlassFlipCard variant="bare" key={x.id} aria-label={x.name} className={`${tall} w-full`} front={<div className="flex h-full flex-col justify-end rounded-[28px] p-5 text-white" style={{ background: x.color }}><b className="text-2xl">{x.name}</b><span>{x.km} km</span></div>} back={<div className="flex h-full flex-col gap-3 rounded-[28px] bg-white p-5 text-black"><b>Who comes</b><span>{x.who.join(', ') || 'Nobody yet'}</span><div className="mt-auto flex gap-2"><GlassButton size="sm" onClick={() => join(x)}>{x.who.includes('You') ? 'Stay at home' : 'I come'}</GlassButton><GlassButton size="sm" onClick={() => { setAt(x.id); scrollTo(0, 0) }}>More</GlassButton></div></div>} />
  if (paid) return <main className="p-4"><GlassResultPage autoFocus title="Your things are at the club" kind="warning" icon={CUP} actions={<><GlassResultPageAction onClick={() => { setPaid(false); setView('next') }}>To the runs</GlassResultPageAction><GlassResultPageAction variant="quiet" asChild><a href="#map">The way there</a></GlassResultPageAction></>}>The cap is sold out, so it is not in the parcel.</GlassResultPage><GlassToaster /></main>
  return <main className="mx-auto min-h-dvh max-w-xl p-4 pb-32">
    {r ? <><GlassPageHeader title={r.name} description={`${r.km} km on ${r.day}`} back={<GlassPageHeaderBack asChild><button onClick={() => setAt(null)}>Runs</button></GlassPageHeaderBack>} actions={<><GlassShareSheet><GlassShareSheetTrigger asChild><GlassSoftButton size="lg">Ask along</GlassSoftButton></GlassShareSheetTrigger><GlassShareSheetContent title={r.name} text={`${r.km} km`} url={`/runs/${r.id}`}><GlassShareSheetRow label="Members">{['Ana', 'Zura', 'Irakli'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" badge={r.who.includes(n) ? HEART : undefined} disabled={r.who.includes(n)} onSelect={async () => { await wait(700); if (sent++ === 0) throw new Error('offline'); setRuns((all) => all.map((y) => (y.id === r.id ? { ...y, who: [...y.who, n] } : y))) }} />)}<GlassShareSheetMore /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => log('copied ' + t)} /><GlassShareSheetAction label="Note my time" onSelect={() => setTime(true)} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg">More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setTime(true)}>Note my time</GlassMenuItem><GlassMenuItem onSelect={() => setOff(r)}>Call it off</GlassMenuItem></GlassMenuContent></GlassMenu></>} />
      <div className="space-y-6"><GlassWeatherCard place="At the start" temperature={-3} condition="snow" high={1} low={-5} unit="celsius" className="w-full max-w-none" hours={['08:00', '09:00', '10:00'].map((h, i) => ({ time: `${r.day}T${h}`, temperature: i - 4, condition: 'snow' as const }))} />
        {card(r, 'h-64')}{Array.from({ length: 8 }, (_, i) => <p key={i}>Kilometre {i + 1}: keep to the right of the path, mind the dogs, and wait at the fountain until the last one is there.</p>)}</div>
      <GlassRadialMenu label="Do something" className="fixed start-4 bottom-6 z-10" items={[{ label: 'Note my time', icon: PEN, onSelect: () => setTime(true) }, { label: r.who.includes('You') ? 'Stay at home' : 'I come', icon: HEART, onSelect: () => join(r) }, { label: 'Best times', icon: CUP, onSelect: () => toast('Nobody has one') }]} /></>
      : <><GlassPageHeader title="Sunday runners" sticky={false} actions={<GlassAppSwitcher variant="plain" align="end" defaultValue="run" onValueChange={(v) => log('app ' + v)} columns={2} apps={[{ value: 'run', label: 'Running' }, { value: 'swim', label: 'Swimming' }, { value: 'ski', label: 'Skiing' }]} />}><GlassTabs aria-label="Show" value={view} onValueChange={setView} options={[{ value: 'next', label: 'Next' }, { value: 'club', label: 'Club' }, { value: 'shop', label: 'Shirts' }]} /></GlassPageHeader>
        {view === 'next' && <GlassCardStack variant="bare" aria-label="Next runs" className="h-72" onValueChange={(v) => log('top ' + v)} empty={<GlassButton onClick={() => setSeen([])}>Show them again</GlassButton>}>{left.map((x) => card(x))}</GlassCardStack>}
        {view === 'next' && <div className="mt-6 flex flex-wrap gap-3">{left.length > 0 && <GlassButton onClick={() => setSeen((s) => [...s, left[0].id])}>Not for me</GlassButton>}<GlassButton onClick={() => setTime(true)}>Note my time</GlassButton></div>}
        {view === 'club' && (feed ? <GlassActivityFeed hold={!String(feed[0].id).startsWith('n')} aria-label="Club" size="lg" items={feed} /> : <p>Fetching</p>)}
        {view === 'shop' && <GlassShoppingCart title="From the club" items={cart} currency="EUR" onQuantityChange={(id, q) => { log(id + ' ' + q); setCart((c) => c.map((x) => (x.id === id ? { ...x, quantity: q } : x))) }} onRemove={(id) => setCart((c) => c.filter((x) => x.id !== id))} adjustments={[{ label: 'Member', amount: -5 }]} onCheckout={async () => { await wait(500); setPaid(true) }} />}</>}
    <GlassSheet open={time} onOpenChange={setTime}><GlassSheetContent><GlassSheetTitle>My time</GlassSheetTitle><GlassSheetBody><GlassForm className="space-y-5" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(300); setTime(false); tell(`ran ${RUNS.find((x) => x.id === v.run)?.name} in ${Math.round(Number(v.time) / 1000)} s`); toast.success('Noted') }}>
      <GlassField name="run"><GlassFieldLabel>Which run</GlassFieldLabel><GlassSelect label="Run" defaultValue={at ?? undefined} placeholder="Choose" required options={runs.map((x) => ({ value: x.id, label: x.name }))} /><GlassFieldError match="valueMissing">Which one was it?</GlassFieldError></GlassField>
      <GlassField name="time"><GlassFieldLabel>Time</GlassFieldLabel><GlassDurationPicker units={['hours', 'minutes', 'seconds']} max={6 * hour} defaultValue={r?.ms ?? null} required onValueChange={(v) => log('t ' + v)} /><GlassFieldHint>From the gate to the gate.</GlassFieldHint><GlassFieldError match="valueMissing">Turn the wheels.</GlassFieldError></GlassField>
      <GlassField name="who"><GlassFieldLabel>With whom</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
      <div className="flex items-center justify-end gap-3"><GlassFormMessage /><GlassFormReset>Begin again</GlassFormReset><GlassFormSubmit>Note it</GlassFormSubmit></div></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!off} onOpenChange={(o) => !o && setOff(null)}><GlassDialogContent><GlassDialogTitle>Call off {off?.name}?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setRuns((x) => x.filter((y) => y.id !== off!.id)); setAt(null); toast('It is off') }}>Call it off</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </main>
}
