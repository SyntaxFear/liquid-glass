'use client'
import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, MusicNote03Icon, Note01Icon, Camera01Icon, FingerPrintIcon, Building03Icon, Call02Icon } from '@hugeicons/core-free-icons'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLeaderboard, type GlassLeaderboardEntry } from '@/components/liquid-glass/glass-leaderboard'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMap, type GlassMapPlace } from '@/components/liquid-glass/glass-map'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const MIN = 60000
const log = (...a: unknown[]) => ((window as any).log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const HALLS: GlassMapPlace[] = [
  { id: 'harbour', label: 'Harbour Hall', lat: 38.1832, lng: -33.0034, detail: '18 metres, lead and top rope' },
  { id: 'mill', label: 'The Mill', lat: 38.2088, lng: -33.0172, detail: 'Bouldering only' },
  { id: 'station', label: 'Old Station', lat: 38.2027, lng: -32.982, detail: 'Open until 23:00' },
]
const SKY: any = { harbour: [16, 'rain'], mill: [9, 'snow'], station: [21, 'clear'] }
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const PEOPLE: GlassLeaderboardEntry[] = ['Yuki Ono', 'Ana Beridze', 'Kwame Mensah', 'Priya Raman', 'Jonas Weber', 'Amara Osei', 'Lena Fischer', 'Mina Sato'].map((name, i) => ({ id: name, name, score: 900 - i * 40, me: name === 'Mina Sato' }))
const icon = (i: any) => <HugeiconsIcon icon={i} />

function Halls() {
  const [halls, setHalls] = useState<GlassMapPlace[]>()
  const [failed, setFailed] = useState(false)
  const [at, setAt] = useState<string | null>(null)
  const [sky, setSky] = useState<any>()
  const tries = useRef(0)
  const load = async () => { setFailed(false); await wait(700); if (!tries.current++) setFailed(true); else setHalls(HALLS) }
  useEffect(() => void load(), [])
  useEffect(() => { let on = true; if (!at) return; void wait(500).then(() => on && setSky({ at, t: SKY[at][0], c: SKY[at][1] })); return () => void (on = false) }, [at])
  if (failed) return <GlassAlert tone="red" title="The halls did not load">
    <GlassSoftButton onClick={load}>Try again</GlassSoftButton></GlassAlert>
  return (
    <div className="grid gap-4 md:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-4">
        {halls ? <GlassListbox aria-label="Halls" options={halls.map((h) => ({ value: h.id!, label: h.label }))} value={at ?? ''} onValueChange={(v: string) => setAt(v)} className="w-full" /> : <GlassSkeleton lines={3} />}
        {at && <GlassWeatherCard place={HALLS.find((h) => h.id === at)!.label} temperature={sky?.t ?? null} condition={sky?.c ?? 'clear'} high={sky ? sky.t + 3 : null} low={sky ? sky.t - 4 : null}
          hours={sky ? [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ time: i ? `2026-10-16T${15 + i}:00` : 'Now', temperature: sky.t - i, condition: sky.c, rain: sky.c === 'rain' ? 0.1 * i : undefined })) : []}
          days={sky ? [{ date: 'Today', condition: sky.c, low: sky.t - 4, high: sky.t + 3 }, { date: '2026-10-17', condition: 'wind', low: 8, high: 14 }] : []} note="Looked up just now" className="w-full max-w-none" />}
      </div>
      <GlassMap aria-label="Halls" places={halls} selected={at} onSelectedChange={(id) => { log('map', id); setAt(id) }} defaultValue={{ lat: 38.2, lng: -33, zoom: 12 }} className="h-96" />
    </div>
  )
}
function League() {
  const [span, setSpan] = useState<'week' | 'year'>('week')
  const [people, setPeople] = useState<GlassLeaderboardEntry[]>()
  const [who, setWho] = useState<string | null>(null)
  useEffect(() => { let on = true; setPeople(undefined); void wait(800).then(() => on && setPeople(span === 'week' ? PEOPLE : [])); return () => void (on = false) }, [span])
  ;(window as any).score = (id: string, n: number) => setPeople((all) => all?.map((p) => (p.id === id ? { ...p, score: (p.score ?? 0) + n, change: 1 } : p)))
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-4">
      <GlassTabs aria-label="Span" value={span} onValueChange={setSpan} options={[{ value: 'week', label: 'This week' }, { value: 'year', label: 'This year' }]} />
      {people ? <GlassLeaderboard aria-label="League" podium max={5} items={people.map((p) => ({ ...p, onSelect: () => (log('who', p.id), setWho(p.id)) }))} /> : <GlassSkeleton lines={6} />}
      <GlassDialog open={!!who} onOpenChange={(o) => !o && setWho(null)}><GlassDialogContent><GlassDialogTitle>{who}</GlassDialogTitle><GlassDialogDescription>Climbs on Tuesdays.</GlassDialogDescription>
        <GlassSoftButton onClick={() => (window as any).score(who!, 200)}>Give 200 points</GlassSoftButton></GlassDialogContent></GlassDialog>
    </div>
  )
}
function Plans() {
  const [mine, setMine] = useState('day')
  const [asks, setAsks] = useState<{ plan: string; period?: string } | null>(null)
  const [won, setWon] = useState(false)
  const [card, setCard] = useState<GlassCardValue | null>(null)
  const answer = useRef<{ yes: () => void; no: (e: unknown) => void }>(null)
  const paid = useRef(0)
  return (
    <div className="flex flex-col items-center gap-4">
      <GlassPricingTable currentPlan={mine} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]}
        plans={[{ value: 'day', title: 'Day pass', price: 0, unit: 'pay at the door', features: ['Shoes to borrow'] }, { value: 'member', title: 'Member', price: { month: 49, year: 39 }, originalPrice: { year: 49 }, highlighted: true, badge: 'Most taken', features: ['A locker', 'Two friends a month'] }, { value: 'family', title: 'Family', price: { month: 89, year: 71 }, features: ['Four people'] }]}
        onChoose={(plan, period) => { log('choose', plan, period); return new Promise<void>((yes, no) => { answer.current = { yes, no }; setAsks({ plan, period }) }) }} />
      <GlassConfetti active={won} onEnd={() => log('confetti end')} className="self-center"><p role="status" className="text-lg font-semibold">{won ? 'Welcome, member' : `You have: ${mine}`}</p></GlassConfetti>
      <GlassDialog open={!!asks} onOpenChange={(o) => { if (!o) { setAsks(null); answer.current?.no(new DOMException('', 'AbortError')) } }}>
        <GlassDialogContent className="w-[min(26rem,calc(100vw-2rem))]"><GlassDialogTitle>Pay for {asks?.plan}</GlassDialogTitle>
          <GlassForm onSubmit={async (v: any) => { log('pay', v, card); await wait(700); if (!paid.current++) throw new Error('Declined'); answer.current?.yes(); setAsks(null); setMine(asks!.plan); setWon(true) }}>
            <GlassField name="member"><GlassFieldLabel>Member number</GlassFieldLabel><GlassMaskedInput mask="CR-####-@@" uppercase required className="w-full" /><GlassFieldHint>On the back of your day pass</GlassFieldHint><GlassFieldError match="valueMissing">Enter the number.</GlassFieldError><GlassFieldError match="customError">It looks like CR-1234-AB.</GlassFieldError></GlassField>
            <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" value={card} onValueChange={(c, d) => { log('card', d); setCard(c) }} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
            <GlassFormMessage failed="Your bank said no. Try again." /><GlassFormSubmit pendingLabel="Paying" successLabel="Paid" className="w-full">Pay</GlassFormSubmit>
          </GlassForm></GlassDialogContent></GlassDialog>
    </div>
  )
}
function Settings() {
  const [v, setV] = useState<any>(null)
  useEffect(() => void wait(900).then(() => setV({ zone: 'Asia/Calcutta', font: 'Georgia', rest: 3 * MIN })), [])
  const [fonts, setFonts] = useState<string[]>([])
  useEffect(() => void wait(1800).then(() => setFonts(['Inter', 'Georgia', 'Arial', 'Verdana'])), [])
  if (!v) return <GlassSkeleton lines={5} />
  return (
    <GlassForm className="mx-auto max-w-md" onSubmit={async (x: any) => { log('save', x); await wait(600) }}>
      <GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker defaultValue={v.zone} required className="w-full" /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
      <GlassField name="font"><GlassFieldLabel>Font of your diary</GlassFieldLabel><GlassFontPicker fonts={fonts} defaultValue={v.font} className="w-full" /></GlassField>
      <GlassField name="rest"><GlassFieldLabel>Rest between climbs</GlassFieldLabel><GlassDurationPicker units={['minutes', 'seconds']} step={15} min={MIN / 2} max={10 * MIN} defaultValue={v.rest} className="w-full" /></GlassField>
      <GlassField name="nick"><GlassFieldLabel>Nickname</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
      <div className="flex justify-end gap-3"><GlassFormMessage sent="Saved." /><GlassFormReset /><GlassFormSubmit>Save</GlassFormSubmit></div>
    </GlassForm>
  )
}
export function App() {
  const [user, setUser] = useState<string | null>(sessionStorage.page ? 'x' : null)
  const [page, setPage] = useState(sessionStorage.page || 'halls')
  const [ends, setEnds] = useState<number | null>(null)
  const [left, setLeft] = useState(0)
  const [sheet, setSheet] = useState(false)
  const [length, setLength] = useState<number | null>(null)
  const [news, setNews] = useState(3)
  useEffect(() => { if (ends === null) return; const t = setInterval(() => setLeft((s) => { if (s <= 1) setEnds(null); return Math.max(0, s - 1) }), 1000); return () => clearInterval(t) }, [ends])
  const go = (p: string) => async () => { await wait(300); setPage(p) }
  const acts: GlassActivity[] = [
    ...(ends !== null ? [{ id: 'rest', label: 'Rest', leading: icon(Calendar03Icon), trailing: clock(left), content: <div className="flex items-center gap-3"><p className="flex-1 text-2xl font-semibold tabular-nums">{clock(left)}</p><GlassSoftButton onClick={() => setLeft((s) => s + 60)}>+1 min</GlassSoftButton><GlassSoftButton variant="destructive" onClick={() => setEnds(null)}>Stop</GlassSoftButton></div> }] : []),
    ...(user ? [{ id: 'song', label: 'Hall music', leading: icon(MusicNote03Icon), trailing: 'Side B', content: <GlassSoftButton>Skip</GlassSoftButton> }] : []),
  ]
  return (
    <div className="min-h-[1800px] p-4 pt-20 text-neutral-900 dark:text-white">
      <GlassDynamicIsland className="fixed inset-x-0 top-4 z-40" activities={acts} />
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-semibold">Crag</h1><GlassButton onClick={() => setSheet(true)}>Rest timer</GlassButton></header>
      {page === 'halls' ? <Halls /> : page === 'league' ? <League /> : page === 'plans' ? <Plans /> : page === 'settings' ? <Settings /> : <GlassEmptyState title="Nothing here" />}
      <GlassDock aria-label="Rooms" className="fixed inset-x-0 bottom-4 z-30 mx-auto max-w-[calc(100%-2rem)]">
        <GlassDockItem label="Halls" icon={icon(Building03Icon)} running={page === 'halls'} onSelect={go('halls')} />
        <GlassDockItem label="League" icon={icon(Camera01Icon)} running={page === 'league'} badge={news} onSelect={() => { setNews(0); return go('league')() }} />
        <GlassDockItem label="Plans" icon={icon(Note01Icon)} running={page === 'plans'} onSelect={go('plans')} />
        <GlassDockSeparator />
        <GlassDockItem label="Settings" icon={icon(Mail01Icon)} running={page === 'settings'} onSelect={go('settings')} />
      </GlassDock>
      <GlassBackToTop className="bottom-24" showProgress />
      <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Rest</GlassSheetTitle><GlassSheetBody className="flex flex-col items-center gap-4">
        <GlassDurationPicker aria-label="Rest for" units={['minutes', 'seconds']} min={MIN / 2} max={10 * MIN} value={length} onValueChange={(n) => { log('len', n); setLength(n) }} />
        <GlassButton disabled={length === null} onClick={() => { setLeft(length! / 1000); setEnds(1); setSheet(false) }}>Start</GlassButton></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={!user}><GlassDialogContent><GlassDialogTitle>Welcome back</GlassDialogTitle>
        <GlassSignInButtons last="email" onSignIn={async (w) => { log('sign', w); await wait(700); if (w === 'passkey') throw new Error('no'); setUser(w) }}>
          <GlassSignInButton value="email" icon={icon(Mail01Icon)}>Continue with email</GlassSignInButton><GlassSignInButton value="passkey" icon={icon(FingerPrintIcon)}>Continue with a passkey</GlassSignInButton><GlassSignInButton value="phone" icon={icon(Call02Icon)} asChild><a href="#phone">Continue with a phone</a></GlassSignInButton></GlassSignInButtons></GlassDialogContent></GlassDialog>
    </div>
  )
}
