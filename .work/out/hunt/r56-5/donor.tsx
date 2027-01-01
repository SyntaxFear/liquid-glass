import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Clock01Icon, DropletIcon, Mail01Icon } from '@hugeicons/core-free-icons'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { throwConfetti, GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const TODAY = '2026-10-16'
const TIMES: Record<string, any[]> = {
  '2026-10': ['2026-10-19T08:30', { value: '2026-10-19T09:00', disabled: true }, '2026-10-19T13:30', '2026-10-21T08:30', '2026-10-21T17:30', '2026-10-28T09:00'],
  '2026-11': ['2026-11-03T08:30', '2026-11-03T12:00', { value: '2026-11-17T17:30', label: '5:30 PM · last chair' }],
  '2026-12': [],
  '2027-01': ['2027-01-12T08:30', '2027-01-12T09:00'],
}
const next = (m: string, by: number) => { const [y, n] = m.split('-').map(Number); const d = new Date(Date.UTC(y, n - 1 + by, 1)); return d.toISOString().slice(0, 7) }
const LETTERS = [
  { id: 1, who: 'Marta', text: 'Forty minutes, two biscuits, and a letter in spring that said whom it went to: a boy of nine.', n: 212 },
  { id: 2, who: 'Jonas', text: 'I faint at needles. They put my feet up and told me about their dog.', n: 999 },
  { id: 3, who: 'Salome', text: 'My father had eleven bags in one night in 2019. I have given eight so far. Three to go, and then I shall go on, because somebody else has a father too, and because the coffee is really not bad at all.', n: 1499 },
  { id: 4, who: 'Ravi', text: 'Bring a book.', n: 0 },
  { id: 5, who: 'Ulla', text: 'The chair by the window. Ask for it.', n: 61 },
]
type Visit = { at: string; number: string; last: string | null }
const day = (at: string) => new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(new Date(at + ':00Z'))
/** Give blood: letters of others, a visit to book, and the visit once it is booked. */
export function App() {
  const [at, setAt] = useState<'home' | 'book' | 'visit'>('home')
  const [visit, setVisit] = useState<Visit | null>(null); const [asks, setAsks] = useState(false); const [gone, setGone] = useState<string[]>([])
  const [slots, setSlots] = useState<any[]>([]); const [loading, setLoading] = useState(false); const [slot, setSlot] = useState<string | null>(null)
  const [last, setLast] = useState<string | null>(null); const [number, setNumber] = useState(''); const [mail, setMail] = useState<'no' | 'going' | 'there'>('no'); const [left, setLeft] = useState(3600 * 62); const [given, setGiven] = useState(9); const [more, setMore] = useState(false)
  const got = useRef(new Set<string>()); const tries = useRef(0); const { choice, ask } = useCookieConsent()
  const load = async (m: string) => { if (got.current.has(m)) return; got.current.add(m); setLoading(true); await wait(700); setSlots((s) => [...s, ...(TIMES[m] ?? [])]); setLoading(false) }
  useEffect(() => { if (at === 'book') void load('2026-10') }, [at])
  useEffect(() => { if (!visit) return; const t = setInterval(() => setLeft((n) => n - 1), 1000); return () => clearInterval(t) }, [visit])
  // three months from the last time
  const from = last ? `${next(last, 3)}-01` : TODAY
  const free = useMemo(() => slots.filter((s) => { const v = typeof s === 'string' ? s : s.value; return v >= from && !gone.includes(v) }), [slots, from, gone])
  const go = (to: typeof at) => { setAt(to); scrollTo(0, 0) }
  const clock = `${Math.floor(left / 3600)} h ${String(Math.floor((left % 3600) / 60)).padStart(2, '0')}`
  const link = (to: typeof at, words: string) => <GlassNavbarLink href={`#${to}`} current={at === to} onClick={(e: any) => { e.preventDefault(); go(to) }}>{words}</GlassNavbarLink>
  return <div className="min-h-dvh bg-[#f3efe9] text-neutral-900 dark:bg-[#17181b] dark:text-white"><GlassToaster />
    <GlassDynamicIsland className="pointer-events-none fixed inset-x-0 bottom-5 z-40" activities={[
      ...(mail === 'going' ? [{ id: 'mail', label: 'Your letter is being written', leading: <HugeiconsIcon icon={Mail01Icon} />, trailing: 'Letter', content: <p>We write to you with the way there. It takes a moment.</p> }] : []),
      ...(visit ? [{ id: 'visit', label: `Your visit, ${day(visit.at)}`, leading: <HugeiconsIcon icon={DropletIcon} />, trailing: clock, content: <div className="flex flex-col gap-3"><p className="font-semibold">{day(visit.at)}</p><p className="text-sm opacity-70">Eat something before, and drink a lot of water.</p><div className="flex gap-2"><GlassSoftButton variant="solid" onClick={() => go('visit')}>See it</GlassSoftButton><GlassSoftButton onClick={() => setAsks(true)}>Cancel it</GlassSoftButton></div></div> }] : [])]} />
    <GlassNavbar><GlassNavbarBrand href="#home"><HugeiconsIcon icon={DropletIcon} strokeWidth={2} /> Ninth Street</GlassNavbarBrand><GlassNavbarLinks aria-label="Ninth Street">{link('home', 'Letters')}{link('book', 'Give blood')}{link('visit', 'My visit')}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid" onClick={() => go('book')}>Book</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto max-w-5xl px-4 pb-40">
      {at === 'home' && <><GlassPageHeader className="top-20" title="Somebody you never meet" description="Letters from those who gave, and from those who got." actions={<GlassSoftButton size="lg" onClick={() => setMore(!more)}>{more ? 'Fewer' : 'More letters'}</GlassSoftButton>} />
        <GlassMasonryGrid className="gap-4">{LETTERS.slice(0, more ? 5 : 3).concat(more ? LETTERS.map((l) => ({ ...l, id: l.id + 10, who: l.who + ' again' })) : []).map((l) => <GlassPanel key={l.id} className="flex flex-col items-start gap-3 p-5"><p>{l.text}</p><div className="flex w-full items-center justify-between"><span className="text-sm opacity-70">{l.who}</span><GlassLikeButton variant="soft" size="sm" count={l.n} label={`Thank ${l.who}`} countLabel={(n) => `${n} thanks`} onPressedChange={async (on: boolean) => { log('like', l.who, on); await wait(300); if (l.who === 'Jonas' && on && tries.current++ === 0) throw new Error('offline') }} /></div></GlassPanel>)}
          <GlassPanel key="film" className="grid min-h-40 place-items-center p-4">{choice?.films ? <p role="img" aria-label="The film">A film of the house</p> : <GlassEmptyState size="sm" title="The film needs your yes" actions={<GlassEmptyStateAction onClick={ask}>Choose</GlassEmptyStateAction>}>It comes from another site.</GlassEmptyState>}</GlassPanel></GlassMasonryGrid>
        <footer className="mt-10"><GlassSoftButton variant="bare" onClick={ask}>Cookies</GlassSoftButton></footer></>}
      {at === 'book' && <><GlassPageHeader className="top-20" title="Give blood" back={<GlassPageHeaderBack asChild><button type="button" onClick={() => go('home')}>Letters</button></GlassPageHeaderBack>} description="It takes forty minutes. Bring your card, if you have one." />
        <GlassForm summary="Before we keep a chair for you" className="max-w-2xl" onSubmit={async (v: any) => { log('form', JSON.stringify(v)); await wait(600); if (v.visit === '2026-10-19T08:30') { setGone((g) => [...g, v.visit]); return { visit: 'Somebody was quicker. Choose another.' } } setVisit({ at: v.visit, number: v.card, last: v.last }); setMail('going'); setTimeout(() => setMail('there'), 5000); go('visit') }}>
          <GlassField name="card"><GlassFieldLabel>Number on your card</GlassFieldLabel><GlassMaskedInput required mask="@@-####-#" uppercase value={number} onValueChange={(v, d) => { log('mask', v, d.complete); setNumber(v) }} className="w-full max-w-72" /><GlassFieldHint>{number ? `Card ${number}` : 'Two letters and five digits.'}</GlassFieldHint><GlassFieldError match="valueMissing">Write the number of your card.</GlassFieldError><GlassFieldError match="customError">Two letters and five digits, as on the card.</GlassFieldError></GlassField>
          <GlassField name="last"><GlassFieldLabel>When did you last give?</GlassFieldLabel><GlassMonthPicker today={TODAY} max="2026-10" min="2020-01" placeholder="Never yet" value={last} onValueChange={(m) => { log('last', m); setLast(m); setSlot(null) }} /><GlassFieldHint>{last ? `Free again from ${from}.` : 'There have to be three months between two visits.'}</GlassFieldHint></GlassField>
          <GlassField name="visit"><GlassFieldLabel>Your visit</GlassFieldLabel><GlassBookingSlots required className="w-full" today={TODAY} slots={free} min={from} loading={loading} onMonthChange={(m) => { log('month', m); void load(m) }} value={slot} onValueChange={(v) => { log('slot', v); setSlot(v) }}>Ninth Street 4, second floor.</GlassBookingSlots><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
          <div className="flex items-center gap-4"><GlassFormMessage className="ps-4" /><GlassFormSubmit pendingLabel="Asking" successLabel="Kept" className="ms-auto">Keep a chair</GlassFormSubmit></div>
        </GlassForm></>}
      {at === 'visit' && (visit ? <><GlassResultPage autoFocus kind={mail === 'there' ? 'done' : 'pending'} title={mail === 'there' ? 'We wait for you' : 'Writing to you'} details={<GlassDescriptionList><GlassDescriptionItem label="Card" copy>{visit.number}</GlassDescriptionItem><GlassDescriptionItem label="When">{day(visit.at)}</GlassDescriptionItem><GlassDescriptionItem label="Last time">{visit.last}</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction onClick={() => { setGiven(10); log('ten') }}>I was there</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setAsks(true)}>Cancel it</GlassResultPageAction></>}>{mail === 'there' ? 'The letter with the way there has gone out.' : 'One moment.'}</GlassResultPage>
        <div className="grid place-items-center"><GlassConfetti active={given === 10} onEnd={() => log('confetti end')}><GlassProgressCircle size="lg" value={given * 10} label={<span role="status">{given === 10 ? 'Ten times!' : `${given} times`}</span>} /></GlassConfetti></div></>
        : <GlassResultPage kind="warning" title="No visit yet" icon={<HugeiconsIcon icon={Calendar03Icon} />} actions={<GlassResultPageAction onClick={() => go('book')}>Choose a time</GlassResultPageAction>}>You have not booked one.</GlassResultPage>)}
      <p data-s="" className="mt-8 text-xs break-all">{JSON.stringify({ at, visit: visit?.at, slot, last, number, gone: gone.length, mail, asks, given, more, choice, slots: slots.length, loading })}</p>
    </main>
    <GlassDialog open={asks} onOpenChange={setAsks}><GlassDialogContent><GlassDialogTitle>Cancel the visit?</GlassDialogTitle><GlassDialogDescription>The chair goes to somebody else.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const was = visit; setVisit(null); setMail('no'); setGiven(9); toast('Cancelled', { action: { label: 'Undo', onAction: () => { setVisit(was); setMail('there') } } }) }}>Cancel the visit</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassCookieConsent policy={<a href="#privacy">Read more</a>} onConsent={(c) => log('consent', JSON.stringify(c))} categories={[{ id: 'necessary', label: 'Necessary', description: 'Your visit.', required: true }, { id: 'films', label: 'Films', description: 'They come from another site.' }]} />
  </div>
}
void Clock01Icon; void GlassButton; void throwConfetti
