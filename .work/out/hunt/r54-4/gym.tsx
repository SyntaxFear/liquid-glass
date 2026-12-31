// A gym's app: Today (streak, strap, next class), Log (sets on wheels), Me (the fitness test), Coaches and the poll.
import { useEffect, useRef, useState } from 'react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetClose, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const KG = Array.from({ length: 41 }, (_, i) => i * 2.5), LB = Array.from({ length: 41 }, (_, i) => i * 5), REPS = Array.from({ length: 30 }, (_, i) => i + 1)
const TEST = [{ of: 'Strength', march: 5, june: 7 }, { of: 'Stamina', march: 4, june: 6.5 }, { of: 'Balance', march: 6, june: 6 }, { of: 'Reach', march: 3, june: 5 }, { of: 'Speed', march: 5, june: null }]
type Set1 = { id: number; lift: string; weight: number; unit: string; reps: number }
export function App() {
  const [tab, setTab] = useState<'today' | 'log' | 'me' | 'people'>('today')
  const [sets, setSets] = useState<Set1[]>([{ id: 1, lift: 'Squat', weight: 40, unit: 'kg', reps: 8 }])
  const [adding, setAdding] = useState<string | null>(null), [edit, setEdit] = useState<Set1 | null>(null)
  const [unit, setUnit] = useState('kg'), [strap, setStrap] = useState<{ v: number | null; c: boolean }>({ v: null, c: false })
  const [who, setWho] = useState<'both' | 'june'>('both'), [test, setTest] = useState<typeof TEST | []>([]), [at, setAt] = useState<number | null>(null)
  const [vote, setVote] = useState<string | null>(null), [ended, setEnded] = useState(false)
  const [fol, setFol] = useState<Record<string, boolean>>({ Ida: true }), n = useRef(0), tries = useRef(0)
  const goal = 4
  useEffect(() => { const t = setTimeout(() => setStrap({ v: 14, c: false }), 1500), u = setTimeout(() => setTest(TEST), 1800); return () => { clearTimeout(t); clearTimeout(u) } }, [])
  const start = (lift: string) => { say('add ' + lift); setEdit(null); setAdding(lift) }
  return (
    <div className="min-h-dvh pb-32 text-neutral-900 dark:text-white">
      <main className="mx-auto max-w-2xl px-4 pt-6">
        <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 z-10 -translate-x-1/2"
          items={[{ value: 'today', label: 'Today', icon: <I d="M4 12h16M12 4v16" /> }, { value: 'log', label: 'Log', icon: <I d="M4 6h16M4 12h16M4 18h16" /> }, { value: 'me', label: 'Me', icon: <I d="M12 3l8 6-3 11H7L4 9z" /> }, { value: 'people', label: 'People', icon: <I d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 15-5 16 0" /> }]}>
          <GlassTabBarPanel value="today"><h1 className="mb-4 text-2xl font-semibold">Today</h1>
            <div className="grid gap-4 sm:grid-cols-2">
              <GlassPanel className="flex flex-col items-center gap-3 p-5"><GlassConfetti active={sets.length >= goal} onEnd={() => say('confetti over')}><GlassProgressCircle size="lg" value={(Math.min(sets.length, goal) / goal) * 100} label="Sets today" /></GlassConfetti><p role="status">{sets.length >= goal ? 'All your sets are done' : `${goal - sets.length} to go`}</p></GlassPanel>
              <GlassPanel className="flex flex-col items-center gap-4 p-5"><GlassAnalogClock variant="bare" size="md" at="2026-07-01T18:30Z" timeZone="Europe/London" label="Spin with Ida" /><GlassBattery size="md" value={strap.v} charging={strap.c} label="Heart strap" /><GlassSoftButton size="sm" onClick={() => setStrap((s) => ({ v: s.c ? 100 : s.v, c: !s.c }))}>{strap.c ? 'Unplug' : 'Plug in'}</GlassSoftButton></GlassPanel>
            </div></GlassTabBarPanel>
          <GlassTabBarPanel value="log"><div className="mb-4 flex items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Log</h1><GlassTabs aria-label="Unit" value={unit} onValueChange={setUnit} options={[{ value: 'kg', label: 'kg' }, { value: 'lb', label: 'lb' }]} /></div>
            <GlassItemGroup>{sets.map((s) => <GlassItem key={s.id} title={s.lift} description={`${s.weight} ${s.unit} × ${s.reps}`} actions={<><GlassSoftButton size="sm" aria-label={`Change ${s.lift} ${s.id}`} onClick={() => { setEdit(s); setAdding(s.lift) }}>Change</GlassSoftButton><GlassSoftButton size="sm" aria-label={`Delete ${s.lift} ${s.id}`} onClick={() => { const was = sets; setSets(sets.filter((x) => x !== s)); toast('Set deleted', { action: { label: 'Undo', onAction: () => setSets(was) } }) }}>Delete</GlassSoftButton></>} />)}</GlassItemGroup>
            <div className="mt-24 flex justify-center"><GlassRadialMenu label="Log a set" items={[{ label: 'Squat', icon: <I d="M4 12h16" />, onSelect: () => start('Squat') }, { label: 'Bench', icon: <I d="M12 4v16" />, onSelect: () => start('Bench') }, { label: 'Row', icon: <I d="M4 4l16 16" />, onSelect: () => start('Row') }, { label: 'Swim', icon: <I d="M4 20L20 4" />, disabled: true, onSelect: () => start('Swim') }]} /></div></GlassTabBarPanel>
          <GlassTabBarPanel value="me"><div className="mb-4 flex items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Fitness test</h1><GlassTabs aria-label="Which" value={who} onValueChange={setWho} options={[{ value: 'both', label: 'Both' }, { value: 'june', label: 'June' }]} /></div>
            <GlassPanel className="p-4"><GlassRadarChart aria-label="Your fitness test" data={test as typeof TEST} x="of" max={10} active={at} onActiveChange={(i) => { say('spoke ' + i); setAt(i) }} series={who === 'both' ? [{ key: 'june', label: 'June' }, { key: 'march', label: 'March' }] : [{ key: 'june', label: 'June' }]} empty="Not here yet" /></GlassPanel>
            <GlassPanel className="mt-4 p-4"><p role="status">{at == null ? 'Point at a corner to see what helps.' : `To get better at ${TEST[at].of}: ask Ida.`}</p><div className="mt-3 flex flex-wrap gap-2">{TEST.map((t, i) => <GlassSoftButton key={t.of} size="sm" onClick={() => setAt(i)}>{t.of}</GlassSoftButton>)}<GlassSoftButton size="sm" onClick={() => setTest((t) => t.map((x) => (x.of === 'Speed' ? { ...x, june: 9 } : x)) as any)}>Enter my speed</GlassSoftButton></div></GlassPanel></GlassTabBarPanel>
          <GlassTabBarPanel value="people"><h1 className="mb-4 text-2xl font-semibold">People</h1>
            <GlassPanel className="p-2"><ul>{['Ida', 'Bo', 'Mara'].map((c) => <li key={c} className="flex items-center gap-3 p-2"><GlassAvatar name={c} /><span className="flex-1">{c}</span><GlassFollowButton variant="soft" size="sm" aria-label={`Follow ${c}`} pressed={!!fol[c]} onPressedChange={async (on) => { say(`follow ${c} ${on}`); if (c === 'Mara' && ++n.current === 1) { await wait(500); throw new Error('no') } setFol((f) => ({ ...f, [c]: on })) }} onPressError={() => toast.error('Could not follow Mara')} /></li>)}</ul></GlassPanel>
            <GlassPanel className="mt-4 p-5"><GlassPoll question="Which class on Friday?" options={[{ value: 'spin', label: 'Spin', votes: 12 }, { value: 'yoga', label: 'Yoga', votes: 7 }, { value: 'box', label: 'Boxing', votes: 3, disabled: ended }]} value={vote} ended={ended} note={ended ? 'Closed' : 'Until tonight'} onValueChange={(v) => { say('vote ' + v); setVote(v as string); if (v === 'box') setTimeout(() => { setVote(null); toast.error('Boxing is full') }, 400) }} /><div className="mt-3 flex gap-2"><GlassSoftButton size="sm" disabled={!vote || ended} onClick={() => setVote(null)}>Take my vote back</GlassSoftButton><GlassSoftButton size="sm" onClick={() => setEnded(!ended)}>{ended ? 'Open again' : 'Close it'}</GlassSoftButton></div></GlassPanel></GlassTabBarPanel>
        </GlassTabBar>
      </main>
      <GlassSheet open={!!adding} onOpenChange={(o) => !o && setAdding(null)}><GlassSheetContent><GlassSheetTitle>{edit ? 'Change the set' : `New set: ${adding}`}</GlassSheetTitle><GlassSheetBody>
        <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(500); if (!edit && ++tries.current === 1) return { reps: 'The gym could not be reached. Send it again.' }; const next = { lift: adding!, weight: Number(v.weight), reps: Number(v.reps), unit }; setSets((s) => (edit ? s.map((x) => (x.id === edit.id ? { ...x, ...next } : x)) : [...s, { id: Date.now() % 1e6, ...next }])); setAdding(null); toast.success(edit ? 'Changed' : 'Set logged') }}>
          <GlassField name="weight"><GlassFieldLabel>Weight</GlassFieldLabel><GlassWheelPicker className="w-full" unit={unit} options={unit === 'kg' ? KG : LB} defaultValue={edit?.weight ?? 40} onValueChange={(v) => say('w ' + v)} /></GlassField>
          <GlassField name="reps"><GlassFieldLabel>Times</GlassFieldLabel><GlassWheelPicker className="w-full" options={REPS} required defaultValue={edit?.reps ?? null} onValueChange={(v) => say('r ' + v)} /><GlassFieldError match="valueMissing">How many times?</GlassFieldError></GlassField>
          <GlassFormMessage /><GlassFormSubmit>Save the set</GlassFormSubmit></GlassForm></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Not now</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassToaster />
    </div>
  )
}
