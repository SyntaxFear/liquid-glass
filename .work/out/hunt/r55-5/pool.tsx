import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Medal01Icon, Key01Icon, UserIcon, DropletIcon, FishIcon, AnchorIcon, SailboatIcon, StarIcon } from '@hugeicons/core-free-icons'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetDescription, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const I = (icon: any) => <HugeiconsIcon icon={icon} />
const TABS = [{ value: 'clock', label: 'Clock', icon: I(Clock01Icon) }, { value: 'times', label: 'Times', icon: I(Medal01Icon) }, { value: 'lockers', label: 'Lockers', icon: I(Key01Icon) }, { value: 'me', label: 'Me', icon: I(UserIcon) }] as const
const ICONS: GlassIcon[] = [['droplet', DropletIcon, 'water'], ['fish', FishIcon, 'animal sea'], ['anchor', AnchorIcon, 'harbour'], ['sailboat', SailboatIcon, 'sea'], ['star', StarIcon, 'favourite']].map(([name, icon, w]: any) => ({ name, icon: <HugeiconsIcon icon={icon} />, keywords: w.split(' ') }))
const time = (ms: number) => `${Math.floor(ms / 60000)}:${((ms % 60000) / 1000).toFixed(1).padStart(4, '0')}`
type S = { id: string; name: string; country: string; icon: string | null; best: number | null; change?: number; me?: boolean; marks: number[] }
const BEGIN: S[] = [
  { id: 'nia', name: 'Nia Adeyemi', country: 'NG', icon: 'fish', best: 2400, change: 1, marks: [8, 6, 9, 5, 7] },
  { id: 'leo', name: 'Leo Marchetti', country: 'IT', icon: 'anchor', best: 2900, change: -1, marks: [6, 8, 5, 7, 8] },
  { id: 'sakura', name: 'Sakura Hayashi', country: 'JP', icon: null, best: 3600, change: 0, marks: [7, 7, 8, 9, 6] },
  { id: 'oskar', name: 'Oskar Lindqvist', country: 'SE', icon: 'star', best: 4100, marks: [5, 9, 4, 6, 7] },
  { id: 'me', name: 'Tea Kobalia', country: 'GE', icon: 'droplet', best: null, me: true, marks: [6, 5, 7, 4, 9] },
]
const WHAT = ['Start', 'Turn', 'Stroke', 'Breath', 'Finish']
const LOCKERS = ['A', 'B', 'C', 'D'].map((label) => ({ label, gap: label === 'C', seats: [1, 2, 3, 4, null, 5, 6, 7, 8].map((n) => (n ? { id: `${label}${n}`, tier: label < 'C' ? 'big' : 'small', detail: n === 8 ? 'Beside the showers' : undefined } : null)) }))
/** A swimming club's evening: the tablet at the edge of the pool, and the phone of who swims. */
export function App() {
  const [locked, setLocked] = useState(true); const [tab, setTab] = useState<(typeof TABS)[number]['value']>('clock'); const [all, setAll] = useState<S[] | null>(null); const [who, setWho] = useState<string | null>('me')
  const [laps, setLaps] = useState<number[]>([]); const [total, setTotal] = useState<number | null>(null); const [run, setRun] = useState(false); const [ask, setAsk] = useState(false); const [n, setN] = useState(0); const [pad, setPad] = useState(23)
  const [open, setOpen] = useState<string | null>(null); const [talk, setTalk] = useState<any[]>([{ id: 'a', on: 'nia', author: 'Coach Ruth', time: Date.now() - 9e6, body: 'The turn is late by half a stroke. Look at the black line, not at the wall.', likes: 2 }, { id: 'b', on: 'nia', parentId: 'a', author: 'Nia Adeyemi', time: Date.now() - 6e6, body: 'I will count.', likes: 0 }])
  const [lockers, setLockers] = useState<string[]>([]); const [taken, setTaken] = useState(['A2', 'A3', 'B6', 'C1', 'D4', 'D5'])
  const fail = useRef({ save: 0, code: 0, send: 0 })
  useEffect(() => { const t = setTimeout(() => setAll(BEGIN), 1500); return () => clearTimeout(t) }, [])
  useEffect(() => { if (tab !== 'lockers') return; const t = setTimeout(() => setTaken((x) => (x.includes('B3') ? x : [...x, 'B3'])), 4000); return () => clearTimeout(t) }, [tab])
  const one = all?.find((s) => s.id === open)
  const save = async () => { await wait(500); if (fail.current.save++ === 0) { toast.error('Not saved', { description: 'The board by the pool did not answer.' }); throw new Error('x') } const ms = total!; setAll((a) => { const before = a!; return before.map((s) => (s.id === who ? { ...s, best: s.best === null ? ms : Math.min(s.best, ms), change: 1 } : { ...s, change: 0 })) }); setPad((p) => Math.max(0, p - 4)); setN((x) => x + 1); setLaps([]); setTotal(null); toast.success('Saved', { description: `${time(ms)} for ${all!.find((s) => s.id === who)!.name}` }) }
  return <div className="min-h-dvh pb-32"><GlassToaster />
    <GlassLockScreen locked={locked} onLockedChange={(l) => { log('lock', l); setLocked(l) }} check={async (c) => { await wait(400); return c === '2468' }}><GlassItemGroup><GlassItem title="Lane 4" description={`${all ? all[0].name : 'Somebody'} is next`} meta="now" /><GlassItem title="Coach Ruth" description="Bring the long fins" meta="1 h" /></GlassItemGroup></GlassLockScreen>
    <main className="mx-auto flex max-w-xl flex-col gap-6 px-4 pt-6">
      <header className="flex items-center justify-between gap-3"><h1 className="text-[28px] leading-8 font-bold">{TABS.find((t) => t.value === tab)!.label}</h1><div className="flex items-center gap-3"><GlassBattery value={pad} aria-label="Touch pads, battery" /><GlassButton size="sm" onClick={() => setLocked(true)}>Lock</GlassButton></div></header>
      {tab === 'clock' && <><GlassSelect label="Who swims" disabled={!all || run} placeholder="Nobody" options={(all ?? []).map((s) => ({ value: s.id, label: s.name }))} value={who} onValueChange={(v) => setWho(v as string)} />
        <GlassStopwatch key={n} aria-label="100 metres" className="mx-auto" laps={laps} onLapsChange={(l) => { log('laps', l.length); setLaps(l) }} onRunningChange={(r, ms) => { log('run', r, ms > 0); setRun(r); setTotal(r ? null : ms) }} onReset={() => { log('reset'); setTotal(null) }} />
        <GlassButton material="tinted" disabled={total === null || !who} onClick={() => setAsk(true)}>{total === null ? 'Stop the clock to save' : `Save ${time(total)}`}</GlassButton></>}
      {tab === 'times' && (all ? <GlassLeaderboard aria-label="100 metres" podium max={3} goodWhen="down" format={time} items={all.map((s) => ({ id: s.id, name: s.name, score: s.best, change: s.change, me: s.me, description: new Intl.DisplayNames('en', { type: 'region' }).of(s.country), onSelect: () => setOpen(s.id) }))} /> : <GlassLeaderboard aria-label="100 metres" items={[]} />)}
      {tab === 'lockers' && <GlassForm onSubmit={async (v: any) => { log('form', v); await wait(600); if (taken.includes(lockers[0])) return { locker: 'Gone.' } }}><GlassField name="locker"><GlassFieldLabel>Your lockers</GlassFieldLabel><GlassSeatPicker stage="Door to the pool" max={2} rows={LOCKERS} taken={taken} tiers={[{ id: 'big', label: 'Long', price: '€2', tone: 'orange' }, { id: 'small', label: 'Short', price: '€1' }]} value={lockers} onValueChange={(v) => { log('lockers', v.join()); setLockers(v) }} /><GlassFieldHint>{lockers.length ? `€${lockers.reduce((s, l) => s + (l < 'C' ? 2 : 1), 0)} for the evening` : 'Two at the most'}</GlassFieldHint></GlassField><div className="flex items-center gap-4"><GlassFormMessage sent="They are yours until ten." /><GlassFormSubmit className="ms-auto" disabled={!lockers.length}>Take them</GlassFormSubmit></div></GlassForm>}
      {tab === 'me' && <><GlassPanel className="flex flex-col gap-5 p-5"><div className="flex items-center gap-3"><GlassIconPicker size="lg" aria-label="Your sign" icons={ICONS} value={all?.find((s) => s.me)?.icon ?? null} onValueChange={(icon) => { log('icon', icon); setAll((a) => a!.map((s) => (s.me ? { ...s, icon } : s))) }} /><div><p className="font-semibold">Tea Kobalia</p><p className="text-sm opacity-70">{all?.find((s) => s.me)?.country}</p></div></div>
        <GlassForm onSubmit={async (v: any) => { log('form', v); await wait(500); if (fail.current.code++ === 0) throw new Error('The club’s server is asleep'); setAll((a) => a!.map((s) => (s.me ? { ...s, country: v.country } : s))) }}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue="Tea Kobalia" className="w-full" /></GlassField><GlassField name="country"><GlassFieldLabel>You swim for</GlassFieldLabel><GlassCountryPicker required defaultValue="GE" suggested={['GE', 'NG', 'IT']} className="w-full" /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField><div className="flex items-center gap-4"><GlassFormMessage sent="Kept." /><GlassFormSubmit className="ms-auto">Keep it</GlassFormSubmit></div></GlassForm></GlassPanel><GlassThemeSwitcher showLabel /><GlassBattery size="lg" value={pad} charging={pad > 90} label="Touch pads" /></>}
      <p data-s="" className="text-xs break-all">{JSON.stringify({ locked, tab, who, laps: laps.length, total: total !== null, run, best: all?.map((s) => s.id + s.best).join(), pad, open, lockers: lockers.join(), talk: talk.length })}</p></main>
    <GlassTabBar aria-label="Main" items={TABS as any} value={tab} onValueChange={(t: any) => setTab(t)} className="fixed inset-x-4 bottom-4 z-20 mx-auto max-w-md" />
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Save this time?</GlassDialogTitle><GlassDialogDescription>{total !== null && `${time(total)} in ${laps.length + 1} lengths`}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" action={save}>Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet open={!!open} onOpenChange={(o) => { if (!o) setOpen(null) }}><GlassSheetContent><GlassSheetTitle>{one?.name ?? ''}</GlassSheetTitle><GlassSheetDescription>{one?.best ? `Best: ${time(one.best)}` : 'No time yet'}</GlassSheetDescription><GlassSheetBody className="flex flex-col gap-6 pb-4">
      {one && <><GlassRadarChart key={one.id} aria-label={`What the coach says of ${one.name}`} data={WHAT.map((of, i) => ({ of, mark: one.marks[i], mine: all!.find((s) => s.me)!.marks[i] }))} x="of" xLabel="Part" max={10} series={one.me ? [{ key: 'mark', label: 'You' }] : [{ key: 'mark', label: one.name }, { key: 'mine', label: 'You' }]} onActiveChange={(a) => log('radar', a)} />
        <GlassCommentThread aria-label="What is said" comments={toCommentTree(talk.filter((t) => t.on === one.id))} onSend={async (body, to) => { await wait(500); if (fail.current.send++ === 0) throw new Error('x'); log('send', body, to?.id ?? null); setTalk((t) => [...t, { id: `n${t.length}`, on: one.id, parentId: to?.id, author: 'Tea Kobalia', mine: true, time: Date.now(), body }]) }} onLike={({ id, likes = 0 }, liked) => setTalk((t) => t.map((x) => (x.id === id ? { ...x, liked, likes: likes + (liked ? 1 : -1) } : x)))} onEdit={({ id }, body) => setTalk((t) => t.map((x) => (x.id === id ? { ...x, body, edited: true } : x)))} onRemove={({ id }) => setTalk((t) => t.filter((x) => x.id !== id))} /></>}</GlassSheetBody></GlassSheetContent></GlassSheet>
  </div>
}
