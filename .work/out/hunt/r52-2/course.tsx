import { useEffect, useMemo, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const DECKS: Record<string, { word: string; means: string; skill: 'Reading' | 'Listening' | 'Speaking' | 'Grammar' }[]> = {
  sea: [{ word: 'Saudade', means: 'A longing for what is far away.', skill: 'Reading' }, { word: 'Maré', means: 'The tide.', skill: 'Listening' }, { word: 'Farol', means: 'A lighthouse.', skill: 'Speaking' }],
  food: [{ word: 'Pão', means: 'Bread.', skill: 'Grammar' }, { word: 'Sardinha', means: 'A sardine, best in June, eaten in the street on a slice of bread with a glass of something cold.', skill: 'Reading' }],
}
const FRIENDS = [{ id: 'ana', name: 'Ana Beridze', score: 40 }, { id: 'kwame', name: 'Kwame Mensah', score: 30 }, { id: 'yuki', name: 'Yuki Ono', score: 20 }, { id: 'jonas', name: 'Jonas Weber', score: 10 }, { id: 'lena', name: 'Lena Fischer', score: null }]
const SKILLS = ['Reading', 'Listening', 'Speaking', 'Grammar', 'Writing'] as const
const TEACHERS = [
  { id: 'rita', name: 'Rita Lopes', from: 'Porto', rating: 5, said: 'She lets you speak from the first minute and corrects you only once you have finished. After six weeks I ordered lunch without pointing, and the week after I sent it back.' },
  { id: 'davi', name: 'Davi Moraes', from: 'Recife', rating: 4, said: 'Funny, patient, never late.' },
  { id: 'ines', name: 'Inês Carvalho', from: 'Lisbon', rating: null, said: 'New here. Her first lesson with us was a very good one, and she writes down every word for you to take home afterwards, with a small drawing beside it.' },
]
const month = async (id: string, m: string) => { await wait(700); if (id === 'davi' && m === '2027-02') return []; return [4, 6, 12, 19, 27].flatMap((d) => ['09:00', '09:30', '14:00', '18:30'].map((t, i) => ({ value: `${m}-${String(d).padStart(2, '0')}T${t}`, disabled: i === 1 && d === 6 }))) }

export function Course() {
  const [page, setPage] = useState('learn'), [dark, setDark] = useState(false)
  const [deck, setDeck] = useState<string>('sea'), [at, setAt] = useState(0), [right, setRight] = useState<Record<string, boolean>>({})
  const [friends, setFriends] = useState<typeof FRIENDS | null>(null), [who, setWho] = useState<string | null>(null), [span, setSpan] = useState<'week' | 'all'>('week')
  const [goal, setGoal] = useState<{ minutes: number; hour: string } | null>(null), [goalOpen, setGoalOpen] = useState(false)
  const [teacher, setTeacher] = useState<string | null>(null), [lesson, setLesson] = useState<{ who: string; when: string } | null>(null)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { const t = setTimeout(() => setFriends(FRIENDS), 1500); return () => clearTimeout(t) }, [])
  const cards = DECKS[deck], card = cards[at], points = Object.values(right).filter(Boolean).length * 15
  const answer = (yes: boolean) => { const key = card.word, before = right; setRight({ ...right, [key]: yes }); setAt(at + 1); say('answer', key, yes); toast(yes ? '15 points' : 'It comes back tomorrow', { action: { label: 'Undo', onAction: () => { setRight(before); setAt(at) } } }) }
  const mine = SKILLS.map((s) => ({ of: s, me: s === 'Writing' ? null : 3 + Object.keys(right).filter((k) => right[k] && Object.values(DECKS).flat().find((c) => c.word === k)?.skill === s).length * 3, them: 0 }))
  const other = friends?.find((f) => f.id === who)
  const nav = (v: string) => (e: React.MouseEvent) => { e.preventDefault(); setPage(v) }
  return (
    <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassToaster />
      <GlassNavbar>
        <GlassNavbarBrand href="#learn" onClick={nav('learn')}>Lingua</GlassNavbarBrand>
        <GlassNavbarLinks>{[['learn', 'Learn'], ['friends', 'Friends'], ['teachers', 'Teachers']].map(([v, l]) => <GlassNavbarLink key={v} href={'#' + v} current={page === v} onClick={nav(v)}>{l}</GlassNavbarLink>)}</GlassNavbarLinks>
        <GlassNavbarActions><GlassNavbarAction onClick={() => setDark(!dark)}>Theme</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto max-w-4xl px-4 pt-8 pb-24">
        {page === 'learn' && <>
          <div className="mb-6 flex flex-wrap items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Learn</h1>
            <GlassSelect label="Deck" value={deck} onValueChange={(v) => { setDeck(v!); setAt(0) }} options={[{ value: 'sea', label: 'The sea' }, { value: 'food', label: 'Food' }]} />
            <GlassButton onClick={() => setGoalOpen(true)}>{goal ? `${goal.minutes} min at ${goal.hour}` : 'Set a goal'}</GlassButton></div>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              {card ? <GlassFlipCard key={deck + card.word} aria-label={card.word} className="h-64 w-full p-5" onFlippedChange={(f) => say('flip', card.word, f)}
                front={<div className="flex h-full flex-col"><p className="pe-8 text-sm opacity-70">{at + 1} of {cards.length}</p><h2 lang="pt" className="mt-auto text-3xl font-semibold">{card.word}</h2></div>}
                back={<div className="flex h-full flex-col"><p className="pe-8 text-[17px] font-semibold">{card.means}</p><div className="mt-auto flex gap-2"><GlassSoftButton onClick={() => answer(false)}>Not yet</GlassSoftButton><GlassSoftButton variant="solid" onClick={() => answer(true)}>I knew it</GlassSoftButton></div></div>} />
                : <div className="grid h-64 place-items-center text-center"><div><h2 className="text-xl font-semibold">That was the deck</h2><p className="mb-4">{points} points</p><GlassButton onClick={() => setAt(0)}>Once more</GlassButton></div></div>}
            </div>
            <GlassRadarChart aria-label="What you know, out of ten" data={mine} x="of" max={10} series={[{ key: 'me', label: 'You' }]} />
          </div>
          {lesson && <p className="mt-6" data-lesson>Lesson with {lesson.who} on {lesson.when}</p>}
        </>}
        {page === 'friends' && <>
          <div className="mb-6 flex flex-wrap items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Friends</h1><GlassTabs aria-label="Span" value={span} onValueChange={setSpan} options={[{ value: 'week', label: 'Week' }, { value: 'all', label: 'All time' }]} /></div>
          <GlassLeaderboard aria-label="Friends" podium max={4} className="mx-auto max-w-md" items={[...(friends ?? []).map((f) => ({ ...f, score: f.score === null ? null : f.score * (span === 'all' ? (f.id === 'jonas' ? 90 : 7) : 1), onSelect: () => { say('open', f.id); setWho(f.id) } })), { id: 'me', name: 'Mina Sato', score: points || null, me: true, onSelect: () => setPage('learn') }]} />
          <GlassButton className="mt-6" onClick={() => setFriends((a) => a && a.map((f) => (f.id === 'lena' ? { ...f, score: (f.score ?? 0) + 25 } : f)))}>Cheer Lena</GlassButton>
        </>}
        {page === 'teachers' && <>
          <h1 className="mb-6 text-2xl font-semibold">Teachers</h1>
          <div className="grid gap-4 md:grid-cols-3">{TEACHERS.map((t) => <GlassTestimonial key={t.id} name={t.name} description={t.from} rating={t.rating} lines={3} trailing={<GlassSoftButton size="sm" onClick={() => setTeacher(t.id)}>Book</GlassSoftButton>}>{t.said}</GlassTestimonial>)}</div>
        </>}
      </main>
      <GlassDialog open={!!other} onOpenChange={(o) => !o && setWho(null)}>
        <GlassDialogContent><GlassDialogTitle>{other?.name}</GlassDialogTitle><GlassDialogDescription>Beside you, out of ten.</GlassDialogDescription>
          <GlassRadarChart aria-label="The two of you" x="of" max={10} data={mine.map((m, i) => ({ ...m, them: 2 + ((i * 3 + (other?.name.length ?? 0)) % 8) }))} series={[{ key: 'me', label: 'You' }, { key: 'them', label: other?.name }]} />
          <GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent>
      </GlassDialog>
      <GlassDialog open={goalOpen} onOpenChange={setGoalOpen}>
        <GlassDialogContent><GlassDialogTitle>A goal for every day</GlassDialogTitle>
          <GlassForm onSubmit={async (v: any) => { say('send', v); await wait(500); setGoal({ minutes: Number(v.minutes), hour: `${v.hour}:${v.min}` }); setGoalOpen(false); toast('Goal saved') }}>
            <GlassField name="minutes"><GlassFieldLabel>Minutes a day</GlassFieldLabel><GlassWheelPicker required className="w-full" options={[5, 10, 15, 20, 30, 45, 60]} defaultValue={goal?.minutes ?? null} onValueChange={(v) => say('minutes', v)} /><GlassFieldError match="valueMissing">Choose how long.</GlassFieldError></GlassField>
            <GlassWheelPicker aria-label="At" className="w-full"><GlassWheel aria-label="Hour" name="hour" loop unit="h" options={Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))} defaultValue={goal?.hour.slice(0, 2) ?? '18'} /><GlassWheel aria-label="Minute" name="min" loop unit="min" options={['00', '15', '30', '45']} defaultValue={goal?.hour.slice(3) ?? '00'} /></GlassWheelPicker>
            <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Save</GlassFormSubmit></GlassDialogFooter>
          </GlassForm></GlassDialogContent>
      </GlassDialog>
      <Lesson key={teacher ?? 'none'} teacher={teacher} close={() => setTeacher(null)} booked={(who, when) => { setLesson({ who, when }); setTeacher(null); setPage('learn'); toast('Booked') }} />
    </div>
  )
}
function Lesson({ teacher, close, booked }: { teacher: string | null; close: () => void; booked: (who: string, when: string) => void }) {
  const t = TEACHERS.find((x) => x.id === teacher)
  const [slots, setSlots] = useState<{ value: string; disabled?: boolean }[]>([]), [loading, setLoading] = useState(true), [slot, setSlot] = useState<string | null>(null), [gone, setGone] = useState<string[]>([])
  const fetchMonth = (m: string) => { say('month', m); setLoading(true); month(teacher!, m).then((s) => { setSlots((a) => [...a.filter((x) => !x.value.startsWith(m)), ...s]); setLoading(false) }) }
  useEffect(() => { if (teacher) fetchMonth('2027-01') }, [])
  const free = useMemo(() => slots.filter((s) => !gone.includes(s.value)), [slots, gone])
  return <GlassSheet open={!!teacher} onOpenChange={(o) => !o && close()}><GlassSheetContent><GlassSheetTitle>A lesson with {t?.name}</GlassSheetTitle><GlassSheetBody>
    <GlassForm id="lesson" className="mx-auto max-w-xl" onSubmit={async (v: any) => { say('send', v); await wait(600); if (!gone.length) { setGone([v.when]); return { when: 'Somebody else has just taken that one.' } } booked(t!.name, v.when) }}>
      <GlassField name="when"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots variant="plain" className="w-full" required today="2027-01-03" min="2027-01-03" max="2027-04-30" slots={free} loading={loading} value={slot} onValueChange={(v) => { say('slot', v); setSlot(v) }} onMonthChange={fetchMonth}>Lisbon time</GlassBookingSlots><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError><GlassFieldError /></GlassField>
      <GlassField name="about"><GlassFieldLabel optional>What about</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
      <GlassFormMessage />
    </GlassForm></GlassSheetBody><GlassSheetFooter><GlassButton type="submit" form="lesson" material="tinted" className="bg-[#0088ff] text-white">Book</GlassButton></GlassSheetFooter></GlassSheetContent></GlassSheet>
}
