// A quiz host's desk: the card with the question, the hall that votes, and the teams that play from other cities.
import { useEffect, useRef, useState } from 'react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const QUESTIONS = [
  { q: 'Which river runs through five capitals?', a: 'The Danube', why: 'Vienna, Bratislava, Budapest and Belgrade: four, and nobody noticed.', from: 'Water', options: ['The Rhine', 'The Danube', 'The Volga'] },
  { q: 'How many strings has a kora?', a: '21', why: 'Eleven for one hand, ten for the other.', from: 'Music', options: ['12', '21', '47'] },
  { q: 'What does a lepidopterist look for?', a: 'Butterflies', why: 'And moths, if it is late.', from: 'Words', options: ['Stamps', 'Butterflies', 'Caves'] },
]
const CITIES = ['America/New_York', 'Europe/Lisbon', 'Asia/Kolkata', 'Asia/Tokyo', 'Pacific/Auckland', 'America/Sao_Paulo']
export function App() {
  const [tab, setTab] = useState<'stage' | 'hall' | 'teams'>('stage'), [n, setN] = useState(0), [flipped, setFlipped] = useState(false), [score, setScore] = useState({ Herons: 0, Foxes: 0 }), [over, setOver] = useState(false), [pause, setPause] = useState(false)
  const [votes, setVotes] = useState([0, 0, 0]), [mine, setMine] = useState<Record<number, string>>({}), [always, setAlways] = useState(false)
  const [teams, setTeams] = useState<GlassWorldClockCity[]>([{ timeZone: 'Europe/Lisbon', name: 'Herons' }, { timeZone: 'Asia/Tokyo', name: 'Foxes' }, { timeZone: 'Asia/Kolkata' }]), [when, setWhen] = useState<string | null>('now'), [adding, setAdding] = useState(false), [zone, setZone] = useState<string | null>(null)
  const last = useRef<(() => void) | null>(null), q = QUESTIONS[n], end = n === QUESTIONS.length - 1
  // The hall votes while the card shows its front.
  useEffect(() => { if (flipped) return; const t = setInterval(() => setVotes((v) => v.map((x, i) => x + [1, 3, 0][i])), 500); return () => clearInterval(t) }, [flipped, n])
  const next = () => { say('next'); if (end) return setOver(true); setN(n + 1); setFlipped(false); setVotes([0, 0, 0]) }
  const point = (team: 'Herons' | 'Foxes') => { setScore((s) => ({ ...s, [team]: s[team] + 1 })); last.current = () => setScore((s) => ({ ...s, [team]: s[team] - 1 })); toast(`A point for the ${team}`, { action: { label: 'Undo', onAction: () => last.current?.() } }) }
  return (
    <div className="min-h-dvh pb-28 text-neutral-900 dark:text-white">
      <GlassTabBar aria-label="Quiz" value={tab} onValueChange={setTab} items={[{ value: 'stage', label: 'Stage', icon: <I d="M4 5h16v11H4zM9 20h6" /> }, { value: 'hall', label: 'Hall', icon: <I d="M5 20V10m7 10V4m7 16v-7" /> }, { value: 'teams', label: 'Teams', icon: <I d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18" /> }]} className="fixed bottom-4 left-1/2 z-10 -translate-x-1/2">
        <GlassTabBarPanel value="stage"><main className="mx-auto flex max-w-xl flex-col gap-5 p-4">
          <div className="flex items-center gap-2"><h1 className="flex-1 text-2xl font-semibold">Question {n + 1} of {QUESTIONS.length}</h1><GlassChipGroup aria-label="Score"><GlassChip tone="blue">Herons {score.Herons}</GlassChip><GlassChip tone="orange">Foxes {score.Foxes}</GlassChip></GlassChipGroup></div>
          <GlassFlipCard key={n} aria-label={`Question ${n + 1}`} className="h-64 w-full p-6" flipped={flipped} onFlippedChange={(f) => { say('flip ' + f); setFlipped(f) }} toggleLabel="Show the answer"
            front={<div className="flex h-full flex-col justify-between"><p className="text-sm opacity-70">{q.from}</p><p className="text-[26px] leading-8 font-semibold">{q.q}</p></div>}
            back={<div className="flex h-full flex-col justify-between"><p className="text-sm opacity-70">Answer</p><div><p className="text-[26px] font-semibold">{q.a}</p><p className="mt-1 text-sm">{q.why}</p></div><div className="flex gap-2"><GlassSoftButton onClick={() => point('Herons')}>Herons</GlassSoftButton><GlassSoftButton onClick={() => point('Foxes')}>Foxes</GlassSoftButton></div></div>} />
          <p className="text-sm opacity-70">The hall has given {votes.reduce((a, b) => a + b, 0)} answers.</p>
          <GlassRadialMenu label="Run the show" className="fixed right-4 bottom-24 z-10" items={[{ label: flipped ? 'Hide' : 'Reveal', icon: <I d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12" />, onSelect: () => setFlipped(!flipped) }, { label: end ? 'Finish' : 'Next', icon: <I d="m6 5 9 7-9 7M18 5v14" />, onSelect: next }, { label: 'Pause', icon: <I d="M8 5v14M16 5v14" />, onSelect: () => setPause(true) }, { label: 'Back', icon: <I d="m18 5-9 7 9 7M6 5v14" />, disabled: !n, onSelect: () => { setN(n - 1); setFlipped(true) } }]} />
        </main></GlassTabBarPanel>
        <GlassTabBarPanel value="hall"><main className="mx-auto flex max-w-xl flex-col gap-5 p-4"><h1 className="text-2xl font-semibold">The hall</h1>
          <GlassPoll key={n} question={q.q} options={q.options.map((label, i) => ({ value: label, label, votes: votes[i], icon: flipped && label === q.a ? <I d="m5 12 5 5 9-10" /> : undefined }))} value={mine[n] ?? null} onValueChange={(v) => { say('vote ' + v); setMine({ ...mine, [n]: v as string }) }} results={always ? 'always' : 'voted'} ended={flipped} note={flipped ? `It was ${q.a}` : 'Until the card is turned'} />
          <Switch label="Show the shares at once" checked={always} onChange={setAlways} /></main></GlassTabBarPanel>
        <GlassTabBarPanel value="teams"><main className="mx-auto flex max-w-xl flex-col gap-5 p-4"><h1 className="text-2xl font-semibold">Teams</h1><div className="flex items-end gap-3"><GlassSelect label="Time of" value={when} onValueChange={setWhen} options={[{ value: 'now', label: 'Now' }, { value: '2026-03-20T19:00Z', label: 'Semi-final' }, { value: '2026-04-17T19:30Z', label: 'Final' }]} className="w-44" /><div className="flex-1" /><GlassButton onClick={() => { setZone(null); setAdding(true) }}>Add</GlassButton></div>
          <GlassWorldClock aria-label="Teams" cities={teams} at={when === 'now' ? undefined : when!} onRemove={(gone) => { say('gone ' + (gone.name ?? gone.timeZone)); const was = teams; setTeams(teams.filter((t) => t !== gone)); toast(`${gone.name ?? 'A team'} left`, { action: { label: 'Undo', onAction: () => setTeams(was) } }) }} emptyLabel="Nobody plays" /></main></GlassTabBarPanel>
      </GlassTabBar>
      <GlassDialog open={adding} onOpenChange={setAdding}><GlassDialogContent><GlassDialogTitle>Add a team</GlassDialogTitle><GlassSelect label="Where they play" placeholder="Choose a city" search="Find a city" value={zone} onValueChange={setZone} options={CITIES.filter((c) => !teams.some((t) => t.timeZone === c)).map((c) => ({ value: c, label: c.split('/')[1].replace('_', ' ') }))} className="w-full" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" disabled={!zone} action={async () => { await wait(600); setTeams((t) => [...t, { timeZone: zone! }]) }}>Add</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog alert open={pause} onOpenChange={setPause}><GlassDialogContent><GlassDialogTitle>A short pause</GlassDialogTitle><GlassDialogDescription>The hall hears music.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose variant="solid">Go on</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog open={over} onOpenChange={setOver}><GlassDialogContent><GlassDialogTitle>{score.Herons === score.Foxes ? 'A draw' : `The ${score.Herons > score.Foxes ? 'Herons' : 'Foxes'} win`}</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setN(0); setFlipped(false); setVotes([0, 0, 0]); setMine({}); setScore({ Herons: 0, Foxes: 0 }) }}>Play again</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
