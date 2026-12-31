// A gym's app on a phone (and on the desk): today's exercises in a pile, the week's board, how weight and reps go together, one's card, a pause, a voucher.
import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Home01Icon, StarIcon, UserIcon, MusicNote01Icon } from '@hugeicons/core-free-icons'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Ex = { id: string; name: string; what: string; points: number }
const DAY: Ex[] = [{ id: 'squat', name: 'Squats', what: 'Four sets of eight, at 60 kg', points: 40 }, { id: 'row', name: 'Rowing', what: '500 metres, three times', points: 60 }, { id: 'press', name: 'Bench press', what: 'Three sets of ten, at 45 kg', points: 30 }, { id: 'plank', name: 'Plank', what: 'A minute, three times', points: 20 }]
const PEOPLE = [{ id: 'ana', name: 'Ana Beridze', score: 220 }, { id: 'tom', name: 'Tom Okafor', score: 205 }, { id: 'me', name: 'Mina Sato', score: 150, me: true }, { id: 'jan', name: 'Jan de Vries', score: 180 }, { id: 'eka', name: 'Ekaterine Tskhvediani', score: 175 }, { id: 'li', name: 'Li Wei', score: 90 }, { id: 'new', name: 'Paul Neumann', score: null }]
type Set = { id: string; kg: number; reps: number; ex: string }
const month = (m: string): Set[] => Array.from({ length: 18 }, (_, i) => ({ id: `${['Squats', 'Bench press', 'Deadlift'][i % 3]} ${i + 1}`, ex: ['Squats', 'Bench press', 'Deadlift'][i % 3], kg: 40 + ((i * 17 + +m.slice(5) * 5) % 70), reps: 12 - Math.round(((i * 17 + +m.slice(5) * 5) % 70) / 9) }))
let loads = 0, coupons = 0, pauses = 0
export function App() {
  const [tab, setTab] = useState('today'), [day, setDay] = useState(DAY), [reps, setReps] = useState<Record<string, string>>({})
  const [people, setPeople] = useState(PEOPLE), [who, setWho] = useState<string | null>(null), [span, setSpan] = useState('week')
  const [rest, setRest] = useState<number | null>(null), [klass, setKlass] = useState(true), [open, setOpen] = useState<string | null>(null)
  const [m, setM] = useState<string | null>('2026-12'), [sets, setSets] = useState<Set[] | null>(null), [bad, setBad] = useState(false), [active, setActive] = useState<number | null>(null)
  const [pause, setPause] = useState(false), [paused, setPaused] = useState<string | null>(null), [from, setFrom] = useState<string | null>(null)
  const [tune, setTune] = useState([0, 0, 0, 0, 0, 0]), [music, setMusic] = useState(false), tuned = useRef(tune)
  useEffect(() => { if (rest === null) return; const t = setTimeout(() => setRest(rest > 1 ? rest - 1 : null), 1000); return () => clearTimeout(t) }, [rest])
  useEffect(() => { if (!m) { setSets([]); return } let off = false; setSets(null); setBad(false); setActive(null); wait(700).then(() => { if (off) return; loads++; if (m === '2026-10' && !(window as any).ten) { (window as any).ten = 1; setBad(true) } else setSets(m === '2026-09' ? [] : month(m)) }); return () => { off = true } }, [m, (window as any).again])
  const [, again] = useState(0)
  const done = (e: Ex) => { const at = day.findIndex((d) => d.id === e.id); setDay((d) => d.filter((x) => x.id !== e.id)); setPeople((p) => p.map((x) => x.id === 'me' ? { ...x, score: (x.score ?? 0) + e.points } : x)); setRest(90); toast(`${e.name} done`, { action: { label: 'Undo', onAction: () => { setDay((d) => [...d.slice(0, at), e, ...d.slice(at)]); setPeople((p) => p.map((x) => x.id === 'me' ? { ...x, score: (x.score ?? 0) - e.points } : x)); setRest(null) } } }) }
  const items = useMemo(() => people.map((p) => ({ ...p, score: p.score === null ? null : span === 'week' ? p.score : p.score * 4 - (p.id === 'ana' ? 300 : 0), change: p.id === 'me' ? 2 : p.id === 'tom' ? -1 : 0, onSelect: () => setWho(p.id) })), [people, span])
  const acts: GlassActivity[] = [...(rest !== null ? [{ id: 'rest', label: 'Rest', leading: <HugeiconsIcon icon={Clock01Icon} />, trailing: `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}`, content: <div className="flex items-center justify-between gap-3"><p>Rest for {rest} seconds</p><GlassSoftButton onClick={() => setRest((r) => (r ?? 0) + 30)}>30 more</GlassSoftButton><GlassSoftButton onClick={() => setRest(null)}>Skip</GlassSoftButton></div> }] : []), ...(klass ? [{ id: 'class', label: 'Yoga at six', leading: <HugeiconsIcon icon={StarIcon} />, trailing: '18:00', content: <div className="flex flex-col gap-3"><p>Yoga with Nino, hall 2</p><GlassSoftButton onClick={() => { setKlass(false); toast('You are not going') }}>I can't come</GlassSoftButton></div> }] : [])]
  const p = people.find((x) => x.id === who), a = active !== null ? sets?.[active] : null
  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 pb-32 text-neutral-900 dark:text-white">
      <GlassDynamicIsland className="fixed inset-x-0 bottom-28 z-40" activities={acts} expanded={open} onExpandedChange={(o) => { say('island ' + o); setOpen(o) }} />
      <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2" items={[{ value: 'today', label: 'Today', icon: <HugeiconsIcon icon={Home01Icon} /> }, { value: 'board', label: 'Board', icon: <HugeiconsIcon icon={StarIcon} /> }, { value: 'sets', label: 'Sets', icon: <HugeiconsIcon icon={Clock01Icon} /> }, { value: 'me', label: 'Me', icon: <HugeiconsIcon icon={UserIcon} /> }]}>
        <GlassTabBarPanel value="today">
          <GlassPageHeader title="Thursday" description={`${day.length} to do, and ${DAY.length - day.length} done.`} actions={<GlassSoftButton size="lg" onClick={() => setMusic(true)}>Music</GlassSoftButton>} />
          <GlassCardStack aria-label="Exercises" className="mx-auto mt-6 min-h-64 max-w-80" empty="All done for today" onValueChange={(v) => say('top ' + v)}>
            {day.map((e) => <article key={e.id} className="flex h-full flex-col gap-2"><h2 className="text-lg font-semibold">{e.name}</h2><p className="text-sm">{e.what}</p>
              <GlassField><GlassFieldLabel>Reps you made</GlassFieldLabel><GlassInput className="w-full" inputMode="numeric" value={reps[e.id] ?? ''} onValueChange={(v) => setReps((r) => ({ ...r, [e.id]: v }))} /></GlassField>
              <div className="mt-auto pt-3"><GlassSoftButton variant="solid" size="lg" className="w-full" onClick={() => done(e)}>Done, {e.points} points</GlassSoftButton></div></article>)}
          </GlassCardStack>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="board">
          <GlassPageHeader title="Board" description="Points of everybody in the gym." actions={<GlassSoftButton size="lg" onClick={() => setPeople((p) => p.map((x) => x.id === 'li' ? { ...x, score: 400 } : x))}>Refresh</GlassSoftButton>}><GlassTabs aria-label="Span" size="sm" value={span} onValueChange={setSpan} options={[{ value: 'week', label: 'This week' }, { value: 'month', label: 'This month' }]} /></GlassPageHeader>
          <GlassLeaderboard className="mt-6" aria-label="Points" podium max={4} items={items} />
        </GlassTabBarPanel>
        <GlassTabBarPanel value="sets">
          <GlassPageHeader title="Your sets" description="The heavier, the fewer." actions={<GlassMonthPicker size="lg" aria-label="Month" min="2026-01" max="2026-12" className="w-44" value={m} onValueChange={setM} />} />
          <GlassPanel className="mt-6 p-4">
            {bad ? <div className="grid h-72 place-content-center gap-3 text-center"><p>That month did not come.</p><GlassSoftButton onClick={() => { (window as any).again = Date.now(); again((n) => n + 1) }}>Try again</GlassSoftButton></div> : sets === null ? <div className="grid h-72 place-content-center" role="status">Loading</div>
              : <GlassScatterPlot aria-label="Sets by weight and reps" data={sets} x="kg" xLabel="Weight" xFormat={{ style: 'unit', unit: 'kilogram' }} y="reps" yLabel="Reps" label="id" group="ex" active={active} onActiveChange={(i) => { say('active ' + i); setActive(i) }} empty="Nothing lifted in this month" />}
            <p className="mt-2 text-sm" data-read>{a ? `${a.id}: ${a.reps} times ${a.kg} kg` : 'Point at a set'}</p>
          </GlassPanel>
        </GlassTabBarPanel>
        <GlassTabBarPanel value="me">
          <GlassPageHeader title="Mina" description={paused ?? 'Member since 2024'} back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setTab('today')}>Today</button></GlassPageHeaderBack>} />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <GlassTiltCard className="h-44 p-5"><GlassTiltLayer depth={40}><h2 className="text-xl font-semibold">Iron Yard</h2></GlassTiltLayer><p className="text-sm">Mina Sato, number 2041</p><GlassTiltLayer depth={16}><GlassSoftButton className="mt-8" onClick={() => setPause(true)}>Pause membership</GlassSoftButton></GlassTiltLayer></GlassTiltCard>
            <GlassCoupon offer="1 month" title="For a friend you bring" description="Not with other offers" code="FRIEND26" expires="2027-01-31" onApply={async (c) => { say('apply ' + c); await wait(500); return ++coupons > 1 }} onAppliedChange={(v) => { say('applied ' + v); toast.success('A month is yours') }} />
          </div>
        </GlassTabBarPanel>
      </GlassTabBar>
      <GlassSheet open={!!who} onOpenChange={(o) => { if (!o) setWho(null) }}><GlassSheetContent><GlassSheetTitle>{p?.name ?? 'Nobody'}</GlassSheetTitle><GlassSheetBody><p className="mb-3 text-sm">{p?.score ?? 0} points this week</p><GlassScatterPlot aria-label="Sets of this person" height={220} data={month('2026-11').slice(0, 9)} x="kg" xLabel="Weight" y="reps" yLabel="Reps" label="id" /></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={music} onOpenChange={setMusic}><GlassDialogContent><GlassDialogTitle>Music in the hall</GlassDialogTitle><GlassDialogDescription>Everybody hears it.</GlassDialogDescription>
        <GlassEqualizer aria-label="Music" className="w-full" value={tune} onValueChange={setTune} onValueCommit={(v) => say('tune ' + v.join())} />
        <GlassSelect label="Preset" className="w-full" placeholder="Your own" value={JSON.stringify(tune) === '[6,4,0,0,2,4]' ? 'lift' : null} onValueChange={(v) => { if (v) setTune([6, 4, 0, 0, 2, 4]) }} options={[{ value: 'lift', label: 'Lifting' }]} />
        <GlassDialogFooter><GlassDialogClose onClick={() => setTune(tuned.current)}>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { tuned.current = tune; toast.success('The hall sounds so now') }}>Use it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet side="right" open={pause} onOpenChange={setPause}><GlassSheetContent><GlassSheetTitle>Pause</GlassSheetTitle><GlassSheetBody>
        <GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(500); if (++pauses === 1) return { until: 'Three months at the most.' }; setPaused(`Away from ${v.from} to ${v.until}`); setPause(false); toast.success('See you in spring') }}>
          <GlassField name="from"><GlassFieldLabel>From</GlassFieldLabel><GlassMonthPicker required min="2027-01" className="w-full" value={from} onValueChange={setFrom} /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
          <GlassField name="until"><GlassFieldLabel>Until</GlassFieldLabel><GlassMonthPicker required min={from ?? '2027-01'} className="w-full" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError><GlassFieldError match="rangeUnderflow">That is before the first.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <GlassField name="where"><GlassFieldLabel>Where will you be?</GlassFieldLabel><GlassCountryPicker required suggested={['GE', 'TR']} className="w-full" /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
          <GlassFormMessage /><GlassFormSubmit>Pause it</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassToaster />
    </div>
  )
}
