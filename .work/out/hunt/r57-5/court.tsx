import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, File01Icon, Video01Icon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { formatFileSize, GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const text = (w: string, t = 'plain') => `data:text/${t},${encodeURIComponent(w)}`
const photo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1400" viewBox="0 0 90 140"><path fill="#9db7a5" d="M0 0h90v140H0z"/><path fill="#5c4a3a" d="M20 30h50v110H20z"/><circle cx="60" cy="88" r="3" fill="#e8c05a"/></svg>')}`
const wide = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="500" viewBox="0 0 180 50"><path fill="#c9d6e6" d="M0 0h180v50H0z"/><path fill="#7a2f2f" d="M30 20h120v25H30z"/></svg>')}`
type Ex = GlassQuickLookFile & { id: string }
const FILES: Ex[] = [
  { id: 'A', name: 'A, the door.svg', size: 812_000, src: photo, thumbnail: photo }, { id: 'B', name: 'B, the yard.svg', size: 420_000, src: wide, thumbnail: wide },
  { id: 'C', name: 'C, letter of 3 May.txt', size: 410, src: text('To whoever lives upstairs\n\nThe door was shut when I left. I am quite sure of it, because I came back to look.\n\n' + 'And again. '.repeat(60)) },
  { id: 'D', name: 'D, rent paid.csv', size: 96, src: text('Month,Paid,Euro\nMay,yes,640\nJune,no,0\n') }, { id: 'E', name: 'E, the recording.opus', size: 90_000 },
]
type Hearing = { who: string; day: string; zone: string | null }
const city = (z: string) => z.split('/').pop()!.replace(/_/g, ' ')
const timeIn = (day: string, zone: string) => { try { return new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', weekday: 'short' }).format(new Date(day + ':00Z')) } catch { return '?' } }

/** A small court: the calendar of a case, what was handed in, and a hearing with a witness far away. */
export function App() {
  const [at, setAt] = useState<'case' | 'files' | 'room'>('case'), [files, setFiles] = useState<Ex[] | null>(null), [look, setLook] = useState(0), [hearings, setHearings] = useState<Hearing[]>([]), [add, setAdd] = useState(false), [zone, setZone] = useState<string | null>(null), [day, setDay] = useState<string | null>('2026-11-05T09:00')
  const [call, setCall] = useState<'off' | 'rings' | { began: number }>('off'), [muted, setMuted] = useState(false), [cam, setCam] = useState(false), [level, setLevel] = useState(0), [side, setSide] = useState(false), [open, setOpen] = useState(false), [talk, setTalk] = useState<number[]>([]); const n = useRef(0)
  const [news, setNews] = useState<any[]>([{ id: 'x', group: 'Registry', title: 'Exhibit E is being copied', time: Date.now() - 60_000 }])
  useEffect(() => { const a = setTimeout(() => setFiles(FILES), 900), b = setTimeout(() => setFiles((f) => f && f.map((x) => (x.id === 'E' ? { ...x, src: '' } : x))), 9000); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  useEffect(() => { if (typeof call !== 'object' || muted) { setLevel(0); return } const t = setInterval(() => setLevel(Math.random()), 180); return () => clearInterval(t) }, [call, muted])
  const tasks = useMemo(() => [{ value: 'claim', label: 'The claim', start: '2026-09-14', end: '2026-09-25', progress: 100 }, { value: 'answer', label: 'The answer', start: '2026-09-28', end: '2026-10-23', progress: 70, after: 'claim' }, { value: 'files', label: 'Papers handed in', start: '2026-10-05', end: '2026-10-30', progress: files ? Math.min(100, files.length * 20) : 0, tone: 'purple' as const }, ...hearings.map((h, i) => ({ value: 'h' + i, label: `Hears ${h.who}`, start: h.day.slice(0, 10), milestone: true, after: 'answer', tone: 'orange' as const, description: h.zone ? `${timeIn(h.day, h.zone)} in ${city(h.zone)}` : '' })), { value: 'end', label: 'Judgment', start: '2026-11-27', milestone: true, tone: 'green' as const }], [files, hearings])
  const drop = (f: Ex) => { const was = files!; setFiles(was.filter((x) => x.id !== f.id)); toast(`Taken out: ${f.id}`, { action: { label: 'Undo', onAction: () => setFiles(was) } }) }
  const list = files && <GlassQuickLook files={files} index={look} onIndexChange={(i) => { log('look', i); setLook(i) }} open={open} onOpenChange={(o) => { log('open', o); setOpen(o) }} actions={(f) => <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Take out ${f.name}`} onClick={() => drop(f as Ex)}><Glyph name="trash" /></GlassSoftButton>}><GlassItemGroup>{files.map((f, i) => <GlassItem key={f.id} asChild title={f.name} meta={f.src === undefined ? 'Copying' : formatFileSize(f.size!, 'en')} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup></GlassQuickLook>
  return <div className="min-h-dvh bg-[#f4f4f1] pb-32 text-neutral-900 dark:bg-[#141517] dark:text-white"><GlassToaster />
    <GlassTabBar aria-label="Court" value={at} onValueChange={(v) => { setAt(v); scrollTo(0, 0) }} className="fixed bottom-5 left-1/2 z-30 -translate-x-1/2" items={[{ value: 'case', label: 'Case', icon: <HugeiconsIcon icon={Calendar03Icon} /> }, { value: 'files', label: 'Exhibits', icon: <HugeiconsIcon icon={File01Icon} /> }, { value: 'room', label: 'Room', icon: <HugeiconsIcon icon={Video01Icon} /> }]}>
      <GlassTabBarPanel value="case" className="mx-auto max-w-3xl p-4"><div className="my-6 flex items-center gap-3"><h1 className="me-auto text-xl font-semibold">Weiler against the house</h1><GlassButton onClick={() => setAdd(true)}>Call a witness</GlassButton><GlassButton onClick={() => setSide(true)}>News</GlassButton></div><GlassGanttChart aria-label="The case" tasks={tasks} now="2026-10-16" />
        <ul className="mt-6 flex flex-col gap-2">{hearings.map((h, i) => <li key={i} className="flex items-center gap-3"><span className="me-auto">{h.who}, {h.day.replace('T', ' ')}{h.zone ? `, there ${timeIn(h.day, h.zone)}` : ''}</span><GlassSoftButton onClick={() => { setAt('room'); setCall('rings') }}>Ring</GlassSoftButton></li>)}</ul></GlassTabBarPanel>
      <GlassTabBarPanel value="files" className="mx-auto max-w-xl p-4"><h1 className="my-6 text-xl font-semibold">Exhibits</h1>{(at === 'files' && list) || <p role="status">Fetching</p>}</GlassTabBarPanel>
      <GlassTabBarPanel value="room" className="mx-auto max-w-3xl p-4"><h1 className="my-6 text-xl font-semibold">Room 2</h1><div className="relative isolate h-96 overflow-hidden rounded-[28px] bg-[#33505c]"><span className="absolute start-1/3 top-16 -z-10 size-44 rounded-full bg-[#e2a57f]" /><span className="absolute inset-x-10 bottom-0 -z-10 h-32 bg-[#3d4f7c]" />
        {call === 'off' ? <div className="grid h-full place-items-center"><GlassButton onClick={() => setCall('rings')}>Ring the witness</GlassButton></div> : call === 'rings' ? <GlassCallControls key="rings" showLabels size="xl" status="They are ringing…" className="absolute inset-x-0 bottom-6"><GlassCallAction kind="decline" onAction={() => setCall('off')} /><GlassCallAction kind="answer" onAction={async () => { log('answer'); await wait(900); if (n.current++ === 0) throw new Error('line'); setCall({ began: Date.now() - 3_595_000 }) }} onActionError={() => toast.error('The line broke', { description: 'Try once more.' })} /></GlassCallControls>
          : <GlassCallControls key="call" startedAt={call.began} className="absolute inset-x-0 bottom-6 px-4"><GlassCallControl autoFocus kind="microphone" shortcut="mod+d" pressed={muted} onPressedChange={(p) => { log('mute', p); setMuted(p) }} level={level} /><GlassCallControl kind="camera" pressed={cam} onPressedChange={setCam} /><GlassCallControl kind="captions" /><GlassCallControl kind="hand" label="Exhibits" icon={<HugeiconsIcon icon={File01Icon} />} pressed={side} onPressedChange={setSide} tone="blue" /><GlassCallAction kind="leave" onAction={async () => { await wait(500); setCall('off'); setNews((l) => [{ id: 'c' + n.current++, group: 'Room 2', title: 'The hearing has ended', description: `${talk.length} spoke`, time: Date.now(), type: 'success' }, ...l]) }} /></GlassCallControls>}</div>
        <GlassPanel className="mt-4 p-4"><GlassStopwatch variant="plain" size="sm" precision={0} aria-label="Who speaks" running={typeof call === 'object' && !muted} onRunningChange={(r) => { log('speaks', r); if (typeof call === 'object') setMuted(!r) }} lapName={(k) => `Speaker ${k}`} lapLabel="Next speaker" laps={talk} onLapsChange={(l) => { log('laps', l.length); setTalk(l) }} disabled={typeof call !== 'object'} /></GlassPanel></GlassTabBarPanel>
    </GlassTabBar>
    <GlassSheet side="right" open={side} onOpenChange={setSide}><GlassSheetContent><GlassSheetTitle>{at === 'room' ? 'Exhibits' : 'News'}</GlassSheetTitle><GlassSheetBody>{at === 'room' ? list : <GlassNotificationCenter variant="bare" title={null} aria-label="News" items={news} onItemsChange={(x) => { log('news', x.length); setNews([...x]) }} />}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={add} onOpenChange={setAdd}><GlassDialogContent><GlassDialogTitle>Call a witness</GlassDialogTitle><GlassForm className="mt-4 flex flex-col gap-4" onSubmit={async (v: any) => { log('form', JSON.stringify(v)); await wait(600); if (v.zone === 'UTC') return { zone: 'Nobody lives there.' }; setHearings((h) => [...h, { who: v.who, day: v.day, zone: v.zone || null }]); setNews((l) => [{ id: 'w' + Date.now(), group: 'Calendar', title: `${v.who} is called`, time: Date.now() }, ...l]); setAdd(false); setZone(null) }}>
      <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who is it?</GlassFieldError></GlassField>
      <GlassField name="day"><GlassFieldLabel>Day, by the court's clock (UTC)</GlassFieldLabel><GlassDatePicker withTime required value={day} onValueChange={setDay} className="w-full" /></GlassField>
      <GlassField name="zone"><GlassFieldLabel>Where are they?</GlassFieldLabel><GlassTimeZonePicker required date={day?.slice(0, 10)} suggested={['local', 'America/Lima', 'Asia/Kolkata']} value={zone} onValueChange={(z) => { log('zone', z); setZone(z) }} className="w-full" /><GlassFieldHint>{zone && day ? `There it is ${timeIn(day, zone)}.` : 'So that nobody is woken.'}</GlassFieldHint><GlassFieldError match="valueMissing">Choose a place.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
      <div className="flex items-center justify-end gap-3"><GlassFormMessage /><GlassFormSubmit>Call them</GlassFormSubmit></div></GlassForm></GlassDialogContent></GlassDialog>
    <p data-s="" className="mx-auto mt-6 max-w-3xl px-4 text-xs break-all">{JSON.stringify({ at, files: files?.map((f) => f.id + (f.src === undefined ? '?' : '')).join(''), look, open, h: hearings.map((h) => h.zone), zone, day, call: typeof call === 'object' ? 'on' : call, muted, side, talk: talk.length, news: news.length })}</p>
  </div>
}
