'use client'
// A driving school's app: first steps, theory questions on cards, points, lessons with a length, a talk with the teacher, settings.
import { addDays } from '@ui-sdk/react/date'
import { useEffect, useRef, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const MIN = 60_000
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const PAGES = [['Start', 'M4 11l8-7 8 7v9H4z'], ['Theory', 'M5 4h14v16H5zM9 9h6'], ['Points', 'M5 20V10M12 20V4M19 20v-7'], ['Settings', 'M4 7h16M4 17h16']] as const
const ASK = [
  { id: 'a', q: 'A tram stops in the middle of the road. You', right: 'Wait behind its doors', wrong: 'Pass on the left' },
  { id: 'b', q: 'The light turns amber and you can stop safely. You', right: 'Stop', wrong: 'Go faster' },
  { id: 'c', q: 'Two cars meet on a narrow hill. Who backs up?', right: 'The one going down', wrong: 'The smaller one' },
  { id: 'd', q: 'A ball rolls onto the road. You', right: 'Brake at once', wrong: 'Sound the horn' },
]
const CLASS = [['leo', 'Leo Brandt', 34], ['ines', 'Inès Moreau', 31], ['tariq', 'Tariq Aziz', 30], ['you', 'Mina Sato', 28], ['ola', 'Ola Berg', 22], ['sam', 'Sam Okafor', 19]] as const
const free = (len: number) => Array.from({ length: 18 }, (_, i) => addDays('2027-01-04', i)).filter((_, i) => i % 7 < 5).flatMap((d, i) => ['08:00', '09:00', '10:00', '13:00', '14:00', '15:00', '18:00'].filter((_, t) => (len <= 45 * MIN ? (i + t) % 3 : len <= 90 * MIN ? (i + t) % 3 === 1 : (i + t) % 6 === 1)).map((t) => `${d}T${t}`))
const say = (ms: number) => { const m = ms / MIN; return `${Math.floor(m / 60) ? `${Math.floor(m / 60)} h ` : ''}${m % 60 ? `${m % 60} min` : ''}`.trim() }

let calls = 0, books = 0
export function App() {
  const [page, setPage] = useState<string>('Start'), [done, setDone] = useState<string[]>([]), [hide, setHide] = useState(false)
  const [cards, setCards] = useState(ASK), [points, setPoints] = useState(28), [before, setBefore] = useState(28), [theme, setTheme] = useState<GlassTheme | null>(null)
  const [book, setBook] = useState(false), [len, setLen] = useState<number | null>(null), [slot, setSlot] = useState<string | null>(null), [mine, setMine] = useState<{ slot: string; len: number }[]>([])
  const [talk, setTalk] = useState(false), [began, setBegan] = useState<number | null>(null), [mute, setMute] = useState(false), [level, setLevel] = useState(0), [state, setState] = useState('Is calling…')
  useEffect(() => { const t = setTimeout(() => setTheme('light'), 600); return () => clearTimeout(t) }, [])
  useEffect(() => { if (theme && theme !== 'system') document.documentElement.dataset.theme = theme; if (theme === 'system') document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' }, [theme])
  useEffect(() => { if (!began || mute) return setLevel(0); const t = setInterval(() => setLevel(Math.random()), 200); return () => clearInterval(t) }, [began, mute])
  const finish = (s: string) => setDone((d) => (d.includes(s) ? d : [...d, s]))
  const answer = (c: (typeof ASK)[number], ok: boolean) => {
    log(`${c.id} ${ok}`); setCards((l) => l.filter((x) => x.id !== c.id)); setBefore(points); if (ok) setPoints((p) => p + 2); finish('theory')
    toast(ok ? 'Right, 2 points' : `No: ${c.right.toLowerCase()}`, { action: { label: 'Undo', onAction: () => { setCards((l) => ASK.filter((x) => x.id === c.id || l.includes(x))); if (ok) setPoints((p) => p - 2) } } })
  }
  const people = CLASS.map(([id, name, score]) => ({ id, name, score: id === 'you' ? points : score, me: id === 'you', change: id === 'you' ? CLASS.filter((o) => o[0] !== 'you' && o[2] >= before && o[2] < points).length : 0 }))
  return <GlassSidebarProvider storageKey={null}>
    <GlassSidebar><GlassSidebarContent aria-label="Lane One"><GlassSidebarGroup><GlassSidebarGroupLabel>Lane One</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>{PAGES.map(([n, d]) => <GlassSidebarMenuItem key={n}><GlassSidebarMenuButton current={page === n} onClick={() => setPage(n)}><Icon d={d} />{n}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent><GlassSidebarRail /></GlassSidebar>
    <GlassSidebarInset><div className="mx-auto w-full max-w-3xl space-y-6 p-4 pb-20">
      <div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="me-auto text-xl font-semibold">{page}</h1><GlassButton onClick={() => { setTalk(true); setState('Is calling…') }}>Call Petra</GlassButton></div>
      {page === 'Start' && <>{!hide ? <GlassOnboardingChecklist title="Before your first drive" doneTitle="You can drive" value={done} onValueChange={(d) => { log('done ' + d); setDone(d) }} onDismiss={() => { setHide(true); toast('Put away', { action: { label: 'Undo', onAction: () => setHide(false) } }) }} steps={[
        { value: 'eyes', label: 'Have your eyes tested', description: 'Any optician does it in five minutes.' },
        { value: 'theory', label: 'Answer a question', description: 'There are four today.', action: <GlassSoftButton onClick={() => setPage('Theory')}>Go to theory</GlassSoftButton> },
        { value: 'talk', label: 'Talk to Petra', description: 'She is your teacher.', action: <GlassSoftButton onClick={() => setTalk(true)}>Call her</GlassSoftButton> },
        { value: 'book', label: 'Book a lesson', description: '45 minutes are enough to begin with.', action: <GlassSoftButton onClick={() => setBook(true)}>Choose a time</GlassSoftButton> }]} /> : <GlassSoftButton onClick={() => setHide(false)}>Show the first steps</GlassSoftButton>}
        <GlassPanel className="space-y-2 p-5"><h2 className="text-[17px] font-semibold">Your lessons</h2>{mine.length ? mine.map((m) => <div key={m.slot} className="flex items-center gap-3"><span className="me-auto">{m.slot.replace('T', ' at ')}, {say(m.len)}</span><GlassSoftButton size="sm" onClick={() => setMine((l) => l.filter((x) => x !== m))}>Give back</GlassSoftButton></div>) : <p className="opacity-70">None yet.</p>}<GlassSoftButton onClick={() => setBook(true)}>Book</GlassSoftButton></GlassPanel></>}
      {page === 'Theory' && <div className="flex flex-col items-center gap-6 pt-4"><GlassCardStack aria-label="Questions of today" className="min-h-64 max-w-80" empty="That was all for today" onValueChange={(v) => log('card ' + v)}>{cards.map((c) => <article key={c.id} className="flex h-full flex-col gap-3"><h2 className="text-[17px] leading-6 font-semibold">{c.q}</h2><div className="mt-auto flex flex-col gap-2"><GlassSoftButton size="lg" onClick={() => answer(c, false)}>{c.wrong}</GlassSoftButton><GlassSoftButton size="lg" onClick={() => answer(c, true)}>{c.right}</GlassSoftButton></div></article>)}</GlassCardStack><p>{points} points</p></div>}
      {page === 'Points' && <><GlassLeaderboard aria-label="Your class" podium max={4} items={people} /><GlassButton onClick={() => { setBefore(points); setPoints((p) => p + 3) }}>Answer three more</GlassButton></>}
      {page === 'Settings' && <GlassItemGroup aria-label="Settings"><GlassItem title="Appearance" description={theme ?? 'Asking'} actions={<GlassThemeSwitcher variant="plain" size="sm" showLabel label="Appearance" className="max-sm:mb-2" value={theme} onValueChange={(t) => { log('theme ' + t); setTheme(t) }} />} /><GlassItem title="Teacher" meta="Petra Lang" /></GlassItemGroup>}
    </div></GlassSidebarInset>
    <GlassSheet side="right" open={book} onOpenChange={setBook}><GlassSheetContent><GlassSheetTitle>Book a lesson</GlassSheetTitle><GlassSheetBody><GlassForm className="space-y-5" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(500); if (books++ === 0) throw new Error('The school does not answer. Try again.'); setMine((m) => [...m, { slot: v.when, len: Number(v.length) }]); setBook(false); setSlot(null); setLen(null); finish('book'); toast.success('Booked') }}>
      <GlassField name="length"><GlassFieldLabel>How long</GlassFieldLabel><GlassDurationPicker required min={45 * MIN} max={180 * MIN} step={15} value={len} onValueChange={(v) => { log('len ' + v / MIN); setLen(v) }} className="w-full" /><GlassFieldHint>45 minutes to three hours</GlassFieldHint><GlassFieldError match="valueMissing">Say how long.</GlassFieldError></GlassField>
      <GlassField name="when"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots required variant="plain" className="w-full" today="2027-01-03" slots={free(len ?? 45 * MIN)} value={slot} onValueChange={(s) => { log('slot ' + s); setSlot(s) }}>Petra picks you up.</GlassBookingSlots><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
      <GlassFormMessage /><GlassFormSubmit>Book</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={talk} onOpenChange={(o) => { setTalk(o); if (!o) { setBegan(null); setMute(false) } }}><GlassDialogContent><div className="flex flex-col items-center gap-6 py-4"><GlassAvatar name="Petra Lang" size="2xl" aria-hidden /><GlassDialogTitle>Petra Lang</GlassDialogTitle>
      {began ? <GlassCallControls key="on" showLabels startedAt={began}><GlassCallControl kind="microphone" autoFocus pressed={mute} onPressedChange={(m) => { log('mute ' + m); setMute(m) }} level={level} /><GlassCallControl kind="camera" /><GlassCallControl kind="hand" /><GlassCallAction kind="leave" onAction={() => { setBegan(null); setTalk(false); finish('talk'); toast('You talked to Petra') }} /></GlassCallControls>
        : <GlassCallControls key="off" showLabels status={state}><GlassCallAction kind="decline" onAction={() => setTalk(false)} /><GlassCallAction kind="answer" onAction={async () => { await wait(700); if (calls++ === 0) throw new Error('line'); setBegan(Date.now()) }} onActionError={() => setState('The line broke. Try again.')} /></GlassCallControls>}</div></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </GlassSidebarProvider>
}
