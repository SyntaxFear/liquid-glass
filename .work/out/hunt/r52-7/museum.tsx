'use client'
import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Home01Icon, Ticket01Icon, HelpCircleIcon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, '0')}`
const art = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 180 120"><path fill="#f9cba0" d="M0 0h180v120H0z"/><circle cx="146" cy="30" r="10" fill="#fff4d2"/><path fill="#b0607a" d="m0 74 26-26 18 14 26-30 30 34 20-18 24 20 36-22v32H0z"/><path fill="#2f6f8f" d="M0 74h180v46H0z"/><path fill="#fdf6ea" d="M91 16v62h34C122 52 110 30 91 16z"/><path fill="#7d2f20" d="M52 84h76c-5 12-11 16-18 16H68c-8 0-13-6-16-16z"/></svg>')}`
const spots = [
  { id: 'sail', name: 'Sail', x: 59, y: 42, at: 8, text: 'Painted last, over a second figure.' },
  { id: 'hull', name: 'Hull', x: 43, y: 78, at: 16, text: 'Real rust is mixed into the red.' },
  { id: 'sun', name: 'Sun', x: 81, y: 25, at: 24, text: 'The only pure white of the picture.' },
]
const words = [{ time: 0, text: 'Stand a few steps back.' }, { time: 4, text: 'It was painted in one summer.' }, { time: 8, text: 'Look at the sail.' }, { time: 12, text: '' }, { time: 16, text: 'Now down to the hull.' }, { time: 20, text: 'It is made of rust.' }, { time: 24, text: 'And there, the sun.' }]
const quiz = [{ q: 'What is in the red?', a: ['Rust', 'Wine'] }, { q: 'What was painted last?', a: ['The sail', 'The sun'] }, { q: 'How long did it take?', a: ['One summer', 'Ten years'] }]
const cats = [{ id: 'necessary', label: 'Necessary', description: 'Your ticket.', required: true }, { id: 'maps', label: 'Maps', description: 'The way here comes from another site.' }, { id: 'counting', label: 'Counting', description: 'Which rooms are read.' }]
const sisters0 = [{ timeZone: 'Europe/Amsterdam', name: 'The Old Wharf' }, { timeZone: 'America/New_York', name: 'Harbor House' }, { timeZone: 'Asia/Tokyo' }]
const zones: Record<string, string> = { GE: 'Asia/Tbilisi', NL: 'Europe/Amsterdam', JP: 'Asia/Tokyo', BR: 'America/Sao_Paulo' }
let tries = 0
export const App = () => {
  const [tab, setTab] = useState('room')
  const [open, setOpen] = useState<string | null>(null)
  const [at, setAt] = useState(0)
  const [plays, setPlays] = useState(false)
  const [right, setRight] = useState<string[]>([])
  const [card, setCard] = useState(0)
  const [buying, setBuying] = useState(false)
  const [ticket, setTicket] = useState<{ name: string; country: string } | null>(null)
  const [isle, setIsle] = useState<string | null>(null)
  const [sisters, setSisters] = useState(sisters0)
  const { choice, ask, forget } = useCookieConsent({ storageKey: 'museum' })
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 900); return () => clearTimeout(t) }, [])
  useEffect(() => { if (!plays) return; const t = setInterval(() => setAt((a) => (a >= 28 ? (setPlays(false), 0) : a + 0.25)), 250); return () => clearInterval(t) }, [plays])
  const said = [...spots].reverse().find((s) => at >= s.at && at < s.at + 4)?.id ?? null
  const before = useRef<string | null>(null)
  useEffect(() => { if (plays && said !== before.current) { before.current = said; if (said) setOpen(said) } }, [said, plays])
  const pick = (i: number, a: string) => { const good = a === quiz[i].a[0]; log(`${i} ${a} ${good}`); if (!good) return void toast.error('Look again'); setRight((r) => [...new Set([...r, quiz[i].q])]); if (i < quiz.length - 1) setCard(i + 1) }
  return <>
    <GlassDynamicIsland className="fixed inset-x-0 top-4 z-40" expanded={isle} onExpandedChange={(o) => { log('isle ' + o); setIsle(o) }} activities={[
      ...(plays ? [{ id: 'talk', label: 'The guide speaks', leading: <HugeiconsIcon icon={Clock01Icon} />, trailing: clock(at), content: <><GlassPopoverTitle>The Red Boat</GlassPopoverTitle><GlassSoftButton size="lg" onClick={() => setPlays(false)}>Be quiet</GlassSoftButton></> }] : []),
      ...(ticket ? [{ id: 'ticket', label: 'Your ticket', leading: <HugeiconsIcon icon={Ticket01Icon} />, trailing: ticket.name, content: <><GlassPopoverTitle>{ticket.name}</GlassPopoverTitle><GlassPopoverDescription>From {ticket.country}, until 18:00</GlassPopoverDescription><GlassSoftButton size="lg" onClick={() => { const t = ticket; setTicket(null); toast('Given back', { action: { label: 'Undo', onAction: () => setTicket(t) } }) }}>Give it back</GlassSoftButton></> }] : [])]} />
    <GlassTabBar aria-label="Museum" value={tab} onValueChange={setTab} items={[{ value: 'room', label: 'Room 3', icon: <HugeiconsIcon icon={Home01Icon} /> }, { value: 'quiz', label: 'Quiz', icon: <HugeiconsIcon icon={HelpCircleIcon} /> }, { value: 'visit', label: 'Visit', icon: <HugeiconsIcon icon={Ticket01Icon} /> }]} className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2">
      <GlassTabBarPanel value="room"><main className="mx-auto flex max-w-xl flex-col gap-4 px-4 pt-20 pb-32">
        <h1 className="text-2xl font-semibold">The Red Boat</h1>
        <GlassHotspots aria-label="Parts of the picture"><img src={art} width={1200} height={800} alt="A boat before mountains" className="h-auto w-full rounded-3xl" />
          {loaded && spots.map((s, i) => <GlassHotspot key={s.id} x={s.x} y={s.y} label={s.name} mark={i + 1} open={open === s.id} onOpenChange={(o) => { log(`${s.id} ${o}`); setOpen((n) => (o ? s.id : n === s.id ? null : n)) }}><GlassPopoverTitle>{s.name}</GlassPopoverTitle><GlassPopoverDescription>{s.text}</GlassPopoverDescription><GlassSoftButton onClick={() => { setAt(s.at); setPlays(true) }}>Hear it</GlassSoftButton><GlassPopoverClose>Done</GlassPopoverClose></GlassHotspot>)}
        </GlassHotspots>
        <GlassButton onClick={() => setPlays(!plays)}>{plays ? 'Pause' : 'Listen'}</GlassButton>
        <GlassLyrics label="What the guide says" size="sm" lines={words} value={at} onValueChange={(t) => { setAt(t); setPlays(true) }} className="h-52" />
        <GlassItemGroup>{spots.map((s) => <GlassItem key={s.id} title={s.name} meta={clock(s.at)} onClick={() => setOpen(s.id)} />)}</GlassItemGroup>
      </main></GlassTabBarPanel>
      <GlassTabBarPanel value="quiz"><main className="mx-auto flex max-w-sm flex-col items-center gap-6 px-4 pt-20 pb-32">
        <GlassConfetti active={right.length === quiz.length}><h1 className="text-2xl font-semibold" role="status">{right.length === quiz.length ? 'All three right' : `${right.length} of 3 right`}</h1></GlassConfetti>
        <GlassCardStack aria-label="Questions" value={card} onValueChange={(v) => { log('card ' + v); setCard(v) }} className="max-w-80">{quiz.map(({ q, a }, i) => <article key={q} className="flex h-44 flex-col gap-3"><h2 className="font-semibold">{q}</h2><p className="text-sm opacity-70">{right.includes(q) ? a[0] : 'Look at the picture first'}</p><div className="mt-auto flex gap-2">{(i % 2 ? [...a].reverse() : a).map((t) => <GlassSoftButton key={t} size="lg" className="flex-1" disabled={right.includes(q)} onClick={() => pick(i, t)}>{t}</GlassSoftButton>)}</div></article>)}</GlassCardStack>
        <GlassButton onClick={() => { setRight([]); setCard(0) }}>Start again</GlassButton>
      </main></GlassTabBarPanel>
      <GlassTabBarPanel value="visit"><main className="mx-auto flex max-w-xl flex-col gap-5 px-4 pt-20 pb-32">
        <h1 className="text-2xl font-semibold">Visit</h1>
        <div className="grid h-48 place-items-center overflow-clip rounded-2xl bg-current/5">{choice?.maps ? <p data-map="">The way here</p> : <GlassEmptyState size="sm" title="The map needs your yes" actions={<GlassEmptyStateAction onClick={ask}>Choose</GlassEmptyStateAction>}>It comes from another site.</GlassEmptyState>}</div>
        <GlassButton onClick={() => setBuying(true)}>{ticket ? 'Change the ticket' : 'Buy a ticket'}</GlassButton>
        <h2 className="font-semibold">Our sister houses now</h2>
        <GlassWorldClock aria-label="Sister houses" cities={sisters} onRemove={(gone) => { const was = sisters; setSisters(sisters.filter((c) => c !== gone)); toast(`${gone.name ?? 'Tokyo'} is hidden`, { action: { label: 'Undo', onAction: () => setSisters(was) } }) }} />
        <GlassCountryPicker aria-label="Where are you from" countries={Object.keys(zones)} placeholder="Add your own clock" onValueChange={(c) => { log('zone ' + c); if (c) setSisters((all) => (all.some((x) => x.timeZone === zones[c]) ? all : [...all, { timeZone: zones[c] }])) }} />
        <div className="flex gap-2"><GlassSoftButton onClick={ask}>Cookies</GlassSoftButton><GlassSoftButton onClick={forget}>Forget me</GlassSoftButton></div>
      </main></GlassTabBarPanel>
    </GlassTabBar>
    <GlassSheet open={buying} onOpenChange={setBuying} side="bottom"><GlassSheetContent><GlassSheetTitle>A ticket for today</GlassSheetTitle><GlassSheetBody><Buy was={ticket} done={(t) => { setTicket(t); setBuying(false); void throwConfetti(); toast.success('See you today') }} /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassCookieConsent storageKey="museum" categories={cats} policy={<a href="#privacy">Read more</a>} onConsent={(c) => log('consent ' + JSON.stringify(c))} />
    <GlassToaster />
  </>
}
const Buy = ({ was, done }: { was: { name: string; country: string } | null; done: (t: { name: string; country: string }) => void }) => {
  const [card, setCard] = useState<GlassCardValue | null>(null)
  return <GlassForm onSubmit={async (v: any) => { log('buy ' + JSON.stringify(v)); await wait(600); if (tries++ === 0) { throw new Error('No line to the bank') } done({ name: v.name, country: v.country }) }}>
    <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={was?.name} className="w-full" /><GlassFieldError match="valueMissing">Who comes?</GlassFieldError></GlassField>
    <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required defaultValue={was?.country} className="w-full" /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
    <GlassField name="pay"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required value={card} onValueChange={setCard} brands={['visa', 'mastercard']} className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <div className="flex items-center justify-end gap-3"><GlassFormMessage /><GlassSheetClose>Not now</GlassSheetClose><GlassFormSubmit>Buy</GlassFormSubmit></div></GlassForm>
}
