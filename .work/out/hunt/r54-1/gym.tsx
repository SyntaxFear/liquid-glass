import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const MIN = 60_000
const wav = (s: number) => { const n = 8000 * s, b = new DataView(new ArrayBuffer(44 + n)); const w = (o: number, t: string) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); b.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' })) }
const songs = [['row', 'Row On', 'Kite Club', 4], ['lift', 'Lift Off', 'Kite Club', 5], ['gone', 'Lost File', 'Nobody', 0], ['cool', 'Cool Down', 'Mira Sol', 6]].map(([id, title, artist, s]: any) => ({ id, title, artist, src: s ? wav(s) : '/none.wav', duration: s || 180 }))
type Ex = { id: string; name: string; rest: number | null; laps: number[]; ms: number; run: boolean; since: number }
let fails = 1
export function Gym() {
  const [page, setPage] = useState('Today'), [night, setNight] = useState(document.documentElement.dataset.theme === 'dark'), [exs, setExs] = useState<Ex[] | null>(null), [ex, setEx] = useState('row'), [pulse, setPulse] = useState<number | null>(null), [tracks, setTracks] = useState<any[]>([]), [song, setSong] = useState<string | null>(null)
  const [plan, setPlan] = useState(false), [warm, setWarm] = useState<number | null>(null), [member, setMember] = useState<any>(null), [bill, setBill] = useState(false), [group, setGroup] = useState(true), [feed, setFeed] = useState<any[]>([{ id: '0', people: [{ name: 'Coach Vera' }], action: 'put up your plan', time: Date.now() - 3 * 86400e3 }]), n = useRef(1)
  useEffect(() => { document.documentElement.dataset.theme = night ? 'dark' : 'light' }, [night])
  useEffect(() => { const t = setTimeout(() => { setExs([{ id: 'row', name: 'Rowing', rest: 90_000, laps: [], ms: 0, run: false, since: 0 }, { id: 'bench', name: 'Bench', rest: null, laps: [61_000, 58_500, 64_200], ms: 183_700, run: false, since: 0 }]); setTracks(songs) }, 600); return () => clearTimeout(t) }, [])
  W.pulse = setPulse
  const e = exs?.find((x) => x.id === ex), put = (id: string, c: Partial<Ex>) => setExs((all) => all!.map((x) => (x.id === id ? { ...x, ...c } : x)))
  const tell = (action: string, group?: string) => setFeed((f) => [{ id: String(n.current++), people: [{ name: 'You' }], action, group, time: Date.now() }, ...f])
  const total = useMemo(() => exs?.reduce((s, x) => s + x.laps.length, 0) ?? 0, [exs])
  return <GlassSidebarProvider className="h-screen bg-[#f4f4f6] text-neutral-900 dark:bg-[#18191c] dark:text-white">
    <GlassSidebar className="w-48"><GlassSidebarContent aria-label="Gym"><GlassSidebarMenu>{['Today', 'Music', 'Diary', 'Member'].map((x) => <GlassSidebarMenuItem key={x}><GlassSidebarMenuButton href={'#' + x} current={x === page} onClick={(ev: any) => { ev.preventDefault(); setPage(x) }}>{x}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
    <main className="grid min-w-0 flex-1 grid-cols-1 content-start gap-4 overflow-y-auto p-4">
      <div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="me-auto text-xl font-semibold">{page}</h1><Switch label="Night" checked={night} onChange={setNight} /></div>
      {page === 'Today' && (!e ? <p>Your plan is coming…</p> : <><GlassTabs aria-label="Exercise" className="min-w-0" value={ex} onValueChange={setEx} options={exs!.map((x) => ({ value: x.id, label: x.name }))} />
        <div className="flex flex-wrap items-start gap-4">
          <GlassStopwatch key={e.id} aria-label={e.name} defaultValue={e.ms + (e.run ? Date.now() - e.since : 0)} running={e.run} laps={e.laps} onRunningChange={(run, ms) => { log('run', run, Math.round(ms / 100)); put(e.id, { run, ms, since: Date.now() }); if (!run) tell(`did ${e.name}`, 'did') }} onLapsChange={(laps) => { log('laps', laps.length); put(e.id, { laps }) }} onReset={() => { log('reset'); put(e.id, { ms: 0 }) }} />
          <GlassPanel className="flex flex-wrap items-center justify-center gap-6 p-4">
            <GlassGauge label="Pulse" value={pulse} min={40} max={200} target={140} targetLabel="Aim" zones={[{ from: 40, label: 'Easy', tone: 'green' }, { from: 130, label: 'Work', tone: 'orange' }, { from: 170, label: 'Too hard', tone: 'red' }]} showRange />
            <GlassGauge label="Rounds" value={total} max={8} format={(v) => `${v} of 8`} size="lg" /></GlassPanel></div>
        <div className="flex flex-wrap items-center gap-3"><p>Rest: {e.rest == null ? 'not set' : `${Math.floor(e.rest / MIN)} min ${(e.rest % MIN) / 1000} s`}</p><GlassSoftButton onClick={() => { setWarm(e.rest); setPlan(true) }}>Change the rest</GlassSoftButton></div></>)}
      {page === 'Music' && <GlassPlaylist className="w-full max-w-md" title="For today" tracks={tracks} value={song} onValueChange={(s) => { log('song', s); setSong(s) }} trackActions={(t) => [{ label: 'Take off', icon: '×', tone: 'red', onSelect: () => { setTracks((ts) => ts.filter((x) => x.id !== t.id)); toast(`${t.title} is off`, { action: { label: 'Undo', onAction: () => setTracks(songs) } }) } } as any]} />}
      {page === 'Diary' && <><Switch label="Under days" checked={group} onChange={setGroup} /><GlassActivityFeed aria-label="Diary" groupByDay={group} items={feed} onLoadMore={feed.length > 12 ? undefined : async () => { await wait(500); if (fails-- > 0) { toast('No line'); return } setFeed((f) => [...f, ...Array.from({ length: 8 }, (_, i) => ({ id: `old${i}`, people: [{ name: ['Vera', 'Luka', 'Sana'][i % 3] }], action: i < 4 ? 'liked your week' : 'wrote to you', group: i < 4 ? 'like' : undefined, time: Date.now() - (5 + i) * 86400e3, body: i === 6 ? 'Three rounds more next week, and sleep.' : undefined }))]) }} /></>}
      {page === 'Member' && (member ? <GlassPanel className="grid max-w-md gap-2 p-4"><p>Card {member.card}, {member.plan}</p><p>Born {member.born}</p><div className="flex gap-2"><GlassSoftButton onClick={() => setBill(true)}>Last bill</GlassSoftButton><GlassSoftButton onClick={() => setMember(null)}>Change</GlassSoftButton></div></GlassPanel> : <GlassPanel className="max-w-md p-5"><GlassForm onSubmit={async (v: any) => { log('join', JSON.stringify(v)); await wait(400); if (v.born.startsWith('30')) return { born: 'There is no such day.' }; setMember(v); toast('You are in') }}>
        <GlassField name="card"><GlassFieldLabel>Card number</GlassFieldLabel><GlassMaskedInput mask="GYM-####-@" uppercase literals required className="w-full" /><GlassFieldError match="valueMissing">It is on your card.</GlassFieldError><GlassFieldError match="customError">Four digits and a letter.</GlassFieldError></GlassField>
        <GlassField name="born"><GlassFieldLabel>Born</GlassFieldLabel><GlassMaskedInput mask="##/##/####" placeholder="DD/MM/YYYY" literals required inputMode="numeric" className="w-full" /><GlassFieldError match="valueMissing">When were you born?</GlassFieldError></GlassField>
        <GlassField name="visit"><GlassFieldLabel>How long you stay</GlassFieldLabel><GlassDurationPicker required step={15} max={3 * 60 * MIN} /><GlassFieldError match="valueMissing">Roughly, how long?</GlassFieldError></GlassField>
        <GlassSelect name="plan" label="Plan" defaultValue="month" options={[{ value: 'month', label: 'By the month' }, { value: 'day', label: 'By the day' }]} />
        <GlassFormMessage /><GlassFormSubmit pendingLabel="Saving">Join</GlassFormSubmit></GlassForm></GlassPanel>)}
    </main>
    <GlassSheet open={plan} onOpenChange={setPlan}><GlassSheetContent><GlassSheetTitle>Rest between rounds</GlassSheetTitle><GlassSheetBody><div className="grid justify-items-center gap-4"><GlassDurationPicker aria-label="Rest" units={['minutes', 'seconds']} step={5} min={15_000} max={5 * MIN} value={warm} onValueChange={(v) => { log('rest', v); setWarm(v) }} /><div className="flex gap-2">{[30, 60, 90].map((s) => <GlassSoftButton key={s} onClick={() => setWarm(s * 1000)}>{s} s</GlassSoftButton>)}</div><GlassButton onClick={() => { put(ex, { rest: warm }); setPlan(false) }}>Keep</GlassButton></div></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={bill} onOpenChange={setBill}><GlassDialogContent><GlassDialogTitle>December</GlassDialogTitle><GlassReceipt variant="bare" className="w-full" title="Kite Gym" items={[{ id: 'm', title: 'A month', price: 39 }, { id: 't', title: 'Towel', price: 1.5, quantity: 6 }]} adjustments={[{ label: 'Student', amount: -9.6 }, { label: 'Card fee', amount: 'Free' }]} payments={[{ label: 'By bank', amount: 38.4 }]} code="https://kite.example/12" /></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </GlassSidebarProvider>
}
