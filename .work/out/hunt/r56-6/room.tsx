'use client'
import { useEffect, useMemo, useState } from 'react'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLeaderboard, type GlassLeaderboardEntry } from '@/components/liquid-glass/glass-leaderboard'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const MIN = 60_000
const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`
const TEAMS: Record<string, GlassLeaderboardEntry[]> = {
  'The Attic': [{ id: 'owls', name: 'The Night Owls', description: 'Team of 4', score: 2412, change: 1 }, { id: 'kin', name: 'Kinfolk', description: 'Team of 6', score: 2677, change: -1 }, { id: 'zero', name: 'Zero Clue', description: 'Team of 2', score: 3120, change: 0 }, { id: 'late', name: 'Late Again', description: 'Team of 3', score: null }],
  'The Vault': [{ id: 'kin', name: 'Kinfolk', description: 'Team of 6', score: 3010 }],
}
const HINTS = [['The clock', 'It is wrong, and always by the same hours.'], ['The painting', 'Count the birds, not the trees.'], ['The chest', 'The key is for something else.']]
const DIGITS = Array.from({ length: 10 }, (_, i) => i)
const WORDS: Record<string, number> = { dark: 14, clever: 22, 'the clock': 17, birds: 9, scary: 12, laughed: 11, cold: 3, 'a real key': 6, music: 5, hurry: 8, friends: 7 }
let tries = 0, books = 0
export const App = () => {
  const [page, setPage] = useState('book')
  const [news, setNews] = useToastNotifications({ from: (t: any) => (t.type === 'loading' ? null : { group: 'The house' }) })
  const [room, setRoom] = useState('The Attic')
  const [people, setPeople] = useState<number>(4)
  const [long, setLong] = useState<number | null>(60 * MIN)
  const [off, setOff] = useState(false)
  const [mine, setMine] = useState<{ team: string; room: string; people: number; long: number } | null>(null)
  const [hints, setHints] = useState<boolean[]>([false, false, false]), [paid, setPaid] = useState<boolean[]>([false, false, false])
  const [code, setCode] = useState([0, 0, 0])
  const [says, setSays] = useState('')
  const [boards, setBoards] = useState(TEAMS)
  const [which, setWhich] = useState('The Attic')
  const [words, setWords] = useState<Record<string, number> | null>(null)
  const [word, setWord] = useState('')
  const [read, setRead] = useState<number | null>(null)
  const [giveUp, setGiveUp] = useState(false), [fit, setFit] = useState(false)
  useEffect(() => { if (page === 'words' && !words) { const t = setTimeout(() => setWords(WORDS), 700); return () => clearTimeout(t) } }, [page, words])
  const price = people * 24 * (long ? long / (60 * MIN) : 1) * (off ? 0.8 : 1)
  const cloud = useMemo(() => Object.entries(words ?? {}).map(([label, value]) => ({ label, value, tone: value > 15 ? 'orange' as const : undefined })), [words])
  const used = paid.filter(Boolean).length
  const open = () => { log('code ' + code.join('')); if (code.join('') !== '714') { setSays('The lock does not move.'); return }
    setSays(''); const score = 2300 + used * 120; setBoards((b) => ({ ...b, [mine!.room]: [...b[mine!.room].map((t) => ({ ...t, me: false })), { id: 'mine', name: mine!.team, description: `Team of ${mine!.people}`, score, me: true }] })); setWhich(mine!.room); setPage('times'); toast.success('You are out!', { description: time(score) }) }
  return <div className="min-h-dvh pb-24" id="top">
    <GlassNavbar><GlassNavbarBrand href="#top">Locked In</GlassNavbarBrand><GlassNavbarLinks>{[['book', 'Book'], ['play', 'Play'], ['times', 'Times'], ['words', 'Words']].map(([v, n]) => <GlassNavbarLink key={v} href={`#${v}`} current={page === v} onClick={(e: any) => { e.preventDefault(); setPage(v) }}>{n}</GlassNavbarLink>)}</GlassNavbarLinks>
      <GlassNavbarActions><GlassThemeSwitcher compact variant="plain" size="sm" turn={(change, control) => { if (!sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change })) change() }} /><GlassNotificationBell variant="plain" size="sm" items={news} onItemsChange={setNews} /></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-4xl space-y-6 p-4">
      {page === 'book' && <div className="grid grid-cols-1 gap-6 md:grid-cols-2"><div className="space-y-5"><h1 className="text-2xl font-semibold">Book a room</h1>
        <GlassTabs aria-label="Room" value={room} onValueChange={setRoom} options={Object.keys(TEAMS).map((v) => ({ value: v, label: v }))} />
        <GlassForm className="space-y-5" onReset={() => { setPeople(4); setLong(60 * MIN) }} onSubmit={async (v: any) => { log('book ' + JSON.stringify(v)); await wait(600); if (!books++) throw new Error('offline'); setMine({ team: v.team, room, people, long: long! }); setHints([false, false, false]); setPaid([false, false, false]); setCode([0, 0, 0]); setPage('play'); toast.success('Booked', { description: `${v.team}, ${room}` }) }}>
          <GlassField name="team"><GlassFieldLabel>Name of the team</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">A team has a name.</GlassFieldError></GlassField>
          <GlassPanel className="grid grid-cols-2 gap-4 p-5"><GlassField name="people"><GlassFieldLabel>How many</GlassFieldLabel><GlassWheelPicker options={[2, 3, 4, 5, 6].map((n) => ({ value: n, label: `${n}`, disabled: room === 'The Vault' && n < 3 }))} value={people} onValueChange={(n: any) => { log('people ' + n); setPeople(n) }} className="w-full" /></GlassField>
            <GlassField name="long"><GlassFieldLabel>How long</GlassFieldLabel><GlassDurationPicker min={30 * MIN} max={120 * MIN} step={15} value={long} onValueChange={(v) => { log('long ' + v / MIN); setLong(v) }} className="w-full" /><GlassFieldHint>At most two hours.</GlassFieldHint></GlassField></GlassPanel>
          <p className="text-lg font-semibold" id="price">€{price.toFixed(2)}</p><GlassFormMessage failed="Nobody answers. Try again." /><div className="flex gap-3"><GlassFormSubmit>Book</GlassFormSubmit><GlassFormReset>Reset</GlassFormReset></div></GlassForm></div>
        <div className="space-y-5"><GlassCoupon offer="20% off" title="Before noon" description="Not at weekends" code="EARLY" expires="2027-06-30" applied={off} onAppliedChange={setOff} onApply={async () => { await wait(600); return tries++ > 0 }} /><GlassCoupon offer="A free hint" title="Last autumn" code="HINT1" expires="2026-11-30" onApply={() => {}} />
          {off && <GlassSoftButton onClick={() => setOff(false)}>Without the coupon</GlassSoftButton>}
          <GlassCardStack aria-label="Before you come" loop className="mx-auto max-w-72">{['Come ten minutes early', 'Leave your bags with us', 'Nobody is really locked in'].map((t) => <article key={t} className="flex h-24 items-end text-[17px] leading-6 font-semibold">{t}</article>)}</GlassCardStack></div></div>}
      {page === 'play' && (!mine ? <div className="space-y-3"><p>No room is booked.</p><GlassButton onClick={() => setPage('book')}>Book one</GlassButton></div> : <><h1 className="text-2xl font-semibold">{mine.team} in {mine.room}</h1>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">{HINTS.map(([t, h], i) => <GlassFlipCard key={t} aria-label={`Hint: ${t}`} className="h-40 w-full p-5" flipped={hints[i]} onFlippedChange={(f) => { log(`hint ${i} ${f}`); setHints((a) => a.map((x, j) => (j === i ? f : x))); if (f) setPaid((a) => a.map((x, j) => x || j === i)) }} front={<div className="flex h-full flex-col justify-between"><h3 className="pe-8 text-[17px] font-semibold">{t}</h3><p className="text-sm opacity-70">{paid[i] ? 'Seen' : 'Two minutes more'}</p></div>} back={<p className="pe-8 text-[15px] leading-6">{h}</p>} />)}</div>
        <p role="status" id="used">{used ? `${used * 2} minutes for hints` : 'No hints yet'}</p>
        <GlassPanel className="flex flex-col items-center gap-4 p-5"><h2 className="text-[17px] font-semibold">The lock</h2><GlassWheelPicker aria-label="Code">{code.map((d, i) => <GlassWheel key={i} aria-label={`Digit ${i + 1}`} loop options={DIGITS} value={d} onValueChange={(v: any) => { log(`d${i}=${v}`); setSays(''); setCode((c) => c.map((x, j) => (j === i ? v : x))) }} />)}</GlassWheelPicker>{says && <GlassAlert type="error" title={says} />}<div className="flex gap-3"><GlassButton onClick={open}>Open</GlassButton><GlassSoftButton size="lg" onClick={() => setGiveUp(true)}>Give up</GlassSoftButton></div></GlassPanel></>)}
      {page === 'times' && <><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-semibold">Best times</h1><GlassTabs aria-label="Room of the times" size="sm" value={which} onValueChange={setWhich} options={Object.keys(TEAMS).map((v) => ({ value: v, label: v }))} /></div><GlassLeaderboard aria-label={which} podium goodWhen="down" format={time} items={boards[which].map((t) => (t.me ? { ...t, onSelect: () => setFit(true) } : t))} /></>}
      {page === 'words' && <><h1 className="text-2xl font-semibold">In one word</h1><GlassCard className="p-5"><GlassWordCloud aria-label="What teams said" data={cloud} empty={words ? 'Nobody yet' : 'Fetching'} active={read} onActiveChange={(a) => { log('word ' + a); setRead(a) }} format={(n) => `${n} teams`} /></GlassCard>
        <form className="flex gap-3" onSubmit={(e) => { e.preventDefault(); const w = word.trim().toLowerCase(); if (!w) return; log('add ' + w); setWords((a) => ({ ...a, [w]: (a?.[w] ?? 0) + 5 })); setRead(null); setWord('') }}><GlassInput aria-label="Your word" inputMode="none" value={word} onChange={(e: any) => setWord(e.target.value)} className="min-w-0 flex-1" /><GlassButton type="submit">Add</GlassButton></form><GlassVirtualKeyboard className="mx-auto w-full" /></>}
    </main>
    <GlassDialog alert open={giveUp} onOpenChange={setGiveUp}><GlassDialogContent><GlassDialogTitle>Give up?</GlassDialogTitle><GlassDialogDescription>The door opens, and the time does not count.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Go on</GlassDialogClose><GlassDialogClose variant="destructive" onClick={() => { setMine(null); setPage('book') }}>Give up</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet open={fit} onOpenChange={setFit}><GlassSheetContent><GlassSheetTitle>Your team</GlassSheetTitle><GlassSheetBody className="space-y-5"><GlassDurationPicker aria-label="The time, by hand" units={['minutes', 'seconds']} value={(boards[which].find((t) => t.me)?.score ?? 0) * 1000} onValueChange={(v) => { log('fit ' + v); setBoards((b) => ({ ...b, [which]: b[which].map((t) => (t.me ? { ...t, score: v / 1000 } : t)) })) }} className="w-full" /><GlassLeaderboard aria-label="Near you" variant="bare" size="sm" goodWhen="down" max={2} format={time} items={boards[which]} /></GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
