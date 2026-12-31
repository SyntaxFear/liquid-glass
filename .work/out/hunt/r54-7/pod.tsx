'use client'
import { useEffect, useMemo, useState } from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWordCloud, type GlassWord } from '@/components/liquid-glass/glass-word-cloud'
import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
/** A podcast's back office: episodes with their transcript, the words said, when to call a guest, the plan. */
const TALK: Record<string, string[]> = {
  bees: ['Welcome back to the hive', 'Today the bees are late', 'Bees like rain less than we do', '', 'And honey likes neither', 'So how old is this honey', 'The bees would know', 'Bees, honey, and a very long winter', 'We went out with a lamp and counted every single one of them until the morning', 'Then the hive went quiet', 'And that was winter', 'Thank you for the honey', 'Good night from the hive'],
  boats: ['This is the harbour', 'Boats come in at four', 'A boat has no brakes', 'You hear the harbour first', 'Then the boats', 'Good night, harbour'],
}
const EPISODES = [{ value: 'bees', label: 'Bees in winter' }, { value: 'boats', label: 'Boats at four' }, { value: 'new', label: 'Not yet written down' }]
const count = (lines: string[]): GlassWord[] => { const m = new Map<string, number>(); for (const w of lines.join(' ').toLowerCase().match(/[a-z]{4,}/g) ?? []) m.set(w, (m.get(w) ?? 0) + 1); return [...m].map(([label, value]) => ({ label, value, tone: /bee|hive|honey/.test(label) ? 'orange' : /boat|harb/.test(label) ? 'blue' : undefined }) as GlassWord) }
const DAY = Date.UTC(2026, 9, 24)
const ZONES = [['Europe/Lisbon', 'Lisbon'], ['America/New_York', 'New York'], ['Asia/Kolkata', 'Mumbai'], ['Pacific/Auckland', 'Auckland']].map(([value, label]) => ({ value, label }))
const PLANS = [
  { value: 'free', title: 'Free', price: 0, unit: 'for good', features: ['1 show', { label: 'Transcripts', included: false }] },
  { value: 'studio', title: 'Studio', description: 'For a weekly show.', price: { month: 18, year: 15 }, originalPrice: { year: 18 }, highlighted: true, badge: 'Most taken', features: ['3 shows', 'Transcripts'] },
  { value: 'network', title: 'Network', price: { month: 80, year: 64 }, features: ['No limit', 'Transcripts', 'Your own address'] },
]
let pays = 0
export const App = () => {
  const [page, setPage] = useState('home')
  const [open, setOpen] = useState(['home'])
  const [ep, setEp] = useState('bees')
  const [talk, setTalk] = useState<string[] | null>(null)
  const [time, setTime] = useState(0)
  const [plays, setPlays] = useState(false)
  const [word, setWord] = useState<number | null>(null)
  const [plan, setPlan] = useState('free')
  const [per, setPer] = useState<string | undefined>()
  const [ask, setAsk] = useState<null | { plan: string; period?: string; ok: () => void; no: (e: unknown) => void }>(null)
  const [card, setCard] = useState<GlassCardValue | null>(null)
  const [cities, setCities] = useState<GlassWorldClockCity[]>([{ timeZone: 'Europe/Lisbon' }, { timeZone: 'America/New_York' }])
  const [min, setMin] = useState(9 * 60)
  const [home, setHome] = useState('Europe/Lisbon')
  const [done, setDone] = useState<string[]>([])
  const [hint, setHint] = useState(true)
  const [view, setView] = useState('read')
  const [wide, setWide] = useState(true)
  const fin = (s: string) => setDone((d) => (d.includes(s) ? d : [...d, s]))
  useEffect(() => { setTalk(null); setTime(0); setPlays(false); const t = setTimeout(() => setTalk(TALK[ep] ?? []), 600); return () => clearTimeout(t) }, [ep])
  useEffect(() => { if (!plays) return; const t = setInterval(() => setTime((s) => s + 0.25), 250); return () => clearInterval(t) }, [plays])
  const words = useMemo(() => count(talk ?? []), [talk])
  const go = async (id: string) => { log('go ' + id); if (!open.includes(id)) { await wait(500); setOpen((o) => [...o, id]) } setPage(id) }
  const at = DAY + min * 60000
  return <div className="min-h-dvh bg-[#e8edf2] pb-28 text-neutral-900 dark:bg-[#15191e] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#main">Hive FM</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={() => go('plan')}>{plan === 'free' ? 'Upgrade' : PLANS.find((p) => p.value === plan)!.title}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-4xl space-y-5 px-4 py-6">
      <div className="flex flex-wrap items-end justify-between gap-3"><h1 className="text-2xl font-semibold">{{ home: 'Today', talk: 'Transcript', call: 'Call a guest', plan: 'Your plan' }[page]}</h1>{(page === 'talk' || page === 'home') && <GlassSelect label="Episode" options={EPISODES} value={ep} onValueChange={(v) => v && setEp(v)} className="w-60" />}</div>
      {page === 'home' && <GlassBentoGrid columns={4}>
        <GlassBentoTile across={wide ? 2 : 4} down={2} title={<h2>What is said</h2>} description={word === null ? `${words.length} words` : `${words[word]?.label}, ${words[word]?.value} times`}><GlassWordCloud aria-label="What is said" data={words} height={240} active={word} onActiveChange={(i) => { log('word ' + i); setWord(i) }} empty={talk ? 'Nothing written down' : 'Listening'} /></GlassBentoTile>
        <GlassBentoTile across={2} title={<h2>Now</h2>} description={EPISODES.find((e) => e.value === ep)!.label}><div className="flex gap-2"><GlassButton onClick={() => { setPlays((p) => !p); fin('hear') }}>{plays ? 'Pause' : 'Play'}</GlassButton><GlassButton onClick={() => setWide((w) => !w)}>{wide ? 'Wider' : 'Narrower'}</GlassButton></div></GlassBentoTile>
        {plan !== 'free' && <GlassBentoTile title={<h2>Plan</h2>}>{plan}, {per}</GlassBentoTile>}
        <GlassBentoTile across={2} title={<h2>Next guest</h2>}><GlassWorldClock variant="bare" size="sm" aria-label="Next guest" cities={cities} at={at} home={home} /></GlassBentoTile>
      </GlassBentoGrid>}
      {page === 'talk' && <><div className="flex items-center gap-3"><GlassButton onClick={() => { setPlays((p) => !p); fin('hear') }}>{plays ? 'Pause' : 'Play'}</GlassButton><span className="tabular-nums">{time.toFixed(1)}</span></div>
        <GlassTabs aria-label="View" options={[{ value: 'read', label: 'Lines' }, { value: 'words', label: 'Words' }]} value={view} onValueChange={setView} />{view === 'read' ? <GlassLyrics label="Transcript" value={time} onValueChange={(t) => { log('line ' + t); setTime(t) }} lines={(talk ?? []).map((text, i) => ({ time: i * 2, text }))} className="h-96" /> : <GlassWordCloud aria-label="Words" data={words} />}</>}
      {page === 'call' && <div className="space-y-4"><RangeSlider label="Call on October 24" value={min} onChange={setMin} min={0} max={1440} step={30} format={(v) => `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')} UTC`} startIcon="none" endIcon="none" />
        <GlassCombobox aria-label="Add a place" placeholder="Add a place" options={ZONES.filter((z) => !cities.some((c) => c.timeZone === z.value))} value={null} onValueChange={(v) => { if (v) { setCities((c) => [...c, { timeZone: v, name: ZONES.find((z) => z.value === v)!.label }]); fin('guest') } }} />
        <GlassSelect label="You are in" options={ZONES} value={home} onValueChange={(v) => v && setHome(v)} />
        <GlassWorldClock aria-label="The call" cities={cities} at={at} home={home} onRemove={(c) => { const was = cities; setCities((all) => all.filter((x) => x.timeZone !== c.timeZone)); toast('Place taken off', { action: { label: 'Undo', onAction: () => setCities(was) } }) }} /></div>}
      {page === 'plan' && <GlassPricingTable plans={PLANS} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]} currentPlan={plan} currentPeriod={per} onChoose={(plan, period) => { log(`choose ${plan} ${period}`); if (plan === 'free') { setPlan('free'); setPer(undefined); return } return new Promise<void>((ok, no) => setAsk({ plan, period, ok, no })) }} compare={[{ label: 'Shows', values: { free: 1, studio: 3, network: 'No limit' } }, { label: 'Transcripts', values: { free: false, studio: true, network: true } }]} />}
      {hint && <GlassOnboardingChecklist variant="glass" title="Your first week" doneTitle="On the air" value={done} onValueChange={setDone} readOnly onDismiss={() => setHint(false)} className="max-w-md" steps={[{ value: 'hear', label: 'Hear yourself', action: <GlassSoftButton onClick={() => go('talk')}>To the transcript</GlassSoftButton> }, { value: 'guest', label: 'Add a guest’s place', action: <GlassSoftButton onClick={() => go('call')}>To the call</GlassSoftButton> }, { value: 'plan', label: 'Take a plan', action: <GlassSoftButton onClick={() => go('plan')}>See plans</GlassSoftButton> }]} />}
    </main>
    <GlassDialog open={!!ask} onOpenChange={(o) => { if (!o) { ask?.no(new DOMException('', 'AbortError')); setAsk(null); setCard(null) } }}><GlassDialogContent><GlassDialogTitle>Pay for {ask?.plan}</GlassDialogTitle><GlassDialogDescription>By the {ask?.period}.</GlassDialogDescription>
      <GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { log('pay ' + JSON.stringify(v) + JSON.stringify(card)); await wait(600); if (pays++ === 0) return { card: 'The bank said no. Try another card.' }; const a = ask!; setPlan(a.plan); setPer(a.period); a.ok(); setAsk(null); setCard(null); fin('plan'); toast.success('Paid') }}>
        <GlassField name="holder"><GlassFieldLabel>Name on the card</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Whose card is it?</GlassFieldError></GlassField>
        <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required value={card} onValueChange={setCard} className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <GlassFormMessage /><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose><GlassFormSubmit>Pay</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassDock aria-label="Rooms" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">{[['home', 'Today', 'T', '#1e6ef4'], ['talk', 'Transcript', 'A', '#b45309'], ['call', 'Call a guest', 'C', '#be185d'], ['plan', 'Plan', 'P', '#52525b']].map(([id, l, i, c]) => <GlassDockItem key={id} label={l} color={c} icon={<span className="font-bold">{i}</span>} badge={id === 'plan' && plan === 'free' ? 'New' : id === 'call' ? cities.length : null} running={open.includes(id)} onSelect={() => go(id)} />)}<GlassDockSeparator /><GlassDockItem label="Checklist" icon={<span>?</span>} onSelect={() => setHint((h) => !h)} /></GlassDock>
    <GlassToaster />
  </div>
}
