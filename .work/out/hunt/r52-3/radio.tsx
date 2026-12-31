// A radio station's studio: a listener calls in, the running order is code and a plan by hours, listeners' stories are answered, the shop's order is only read.
import { useEffect, useMemo, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, LibraryIcon, MusicNote03Icon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v?: T) => new Promise<T>((r) => setTimeout(r, ms, v as T))
const pic = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><circle cx="45" cy="70" r="24" fill="${b}"/></svg>`)}`
const ORDER = `[
  { "id": "news", "at": "18:00", "min": 10 },
  { "id": "song", "at": "18:10", "min": 20 },
  { "id": "talk", "at": "18:30", "min": 30 }
]`
type Item = { id: string; at: string; min: number }
const read = (text: string): { items?: Item[]; problems: { line: number; message: string }[] } => {
  try {
    const items = JSON.parse(text) as Item[]; const problems: { line: number; message: string }[] = []; const lines = text.split('\n')
    items.forEach((i) => { if (!(i.min > 0)) problems.push({ line: 1 + lines.findIndex((l) => l.includes(`"${i.id}"`)), message: `“${i.id}” needs more than no minutes` }) })
    return problems.length ? { problems } : { items, problems }
  } catch (e) { const at = Number(/position (\d+)/.exec(String(e))?.[1] ?? text.length); return { problems: [{ line: text.slice(0, at).split('\n').length, message: 'This cannot be read' }] } }
}
const add = (at: string, min: number) => { const [h, m] = at.split(':').map(Number); const t = h * 60 + m + min; return `2026-10-16T${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}` }
const TABS = [{ value: 'air', label: 'On air', icon: <HugeiconsIcon icon={MusicNote03Icon} /> }, { value: 'order', label: 'Order', icon: <HugeiconsIcon icon={LibraryIcon} /> }, { value: 'mail', label: 'Mail', icon: <HugeiconsIcon icon={FavouriteIcon} /> }, { value: 'more', label: 'More', icon: <HugeiconsIcon icon={UserIcon} /> }] as const
const PEOPLE = [{ id: 'mateo', name: 'Mateo', src: pic('#1c2447', '#f2b93b'), stories: [{ id: 'm1', alt: 'A tent', caption: 'Play something for us', src: pic('#1c2447', '#f2b93b') }, { id: 'm2', alt: 'A fire', src: pic('#3b1d1d', '#ef8a4c') }] }, { id: 'ines', name: 'Ines', src: pic('#0f3d3a', '#cfe3d6'), stories: [{ id: 'i1', alt: 'The harbour', src: pic('#0f3d3a', '#cfe3d6') }] }]
export function Radio() {
  const [tab, setTab] = useState<string>('air')
  const [text, setText] = useState(ORDER)
  const [good, setGood] = useState<Item[]>(() => read(ORDER).items!)
  const [call, setCall] = useState<'no' | 'rings' | 'on'>('no')
  const [began, setBegan] = useState<number | null>(null)
  const [muted, setMuted] = useState(false)
  const [hand, setHand] = useState(false)
  const [level, setLevel] = useState(0)
  const [tries, setTries] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [zone, setZone] = useState<string | null>('Europe/Lisbon')
  const [sheet, setSheet] = useState(false)
  const [notes, setNotes] = useState<string[]>([])
  const { problems, items } = useMemo(() => read(text), [text])
  useEffect(() => { if (items) setGood(items) }, [items])
  useEffect(() => { w().ring = () => { setCall('rings'); setTab('air') } }, [])
  useEffect(() => { if (call !== 'on' || muted) { setLevel(0); return } const t = setInterval(() => setLevel(Math.random()), 120); return () => clearInterval(t) }, [call, muted])
  useShortcut('mod+d', () => setMuted((m) => !m))
  const hang = () => { setCall('no'); setBegan(null); setMuted(false); setHand(false); toast('The call is over') }
  const tasks = good.map((i, n) => ({ value: i.id, label: i.id, start: `2026-10-16T${i.at}`, end: add(i.at, i.min), after: n ? good[n - 1].id : undefined }))
  return (
    <div className="flex min-h-dvh flex-col gap-5 bg-stage p-4 pb-32 text-neutral-900 dark:text-white">
      <GlassToaster />
      {tab === 'air' && <>
        <GlassPageHeader title="Evening air" description="From six to seven." actions={<GlassSoftButton size="lg" onClick={() => setSheet(true)}>Order</GlassSoftButton>} />
        <div className="relative h-80 overflow-hidden rounded-[28px] bg-gradient-to-br from-sky-700 to-orange-500">
          <p className="p-5 text-lg font-semibold text-white" data-testid="who">{call === 'no' ? 'Nobody is on the line' : 'Ana, from Porto'}</p>
          {call === 'rings' && <GlassCallControls key="in" status="Ana is calling" showLabels size="xl" className="absolute inset-x-0 bottom-6"><GlassCallAction kind="decline" onAction={() => setCall('no')} /><GlassCallAction kind="answer" onAction={async () => { log('answer'); await later(700); if (tries === 0) { setTries(1); throw new Error('line') } setBegan(Date.now()); setCall('on') }} onActionError={() => toast.error('The line broke')} /></GlassCallControls>}
          {call === 'on' && <GlassCallControls key="on" startedAt={began} className="absolute inset-x-0 bottom-6"><GlassCallControl kind="microphone" level={level} shortcut="mod+d" pressed={muted} onPressedChange={(v) => { log('muted', v); setMuted(v) }} /><GlassCallControl kind="hand" pressed={hand} onPressedChange={setHand} /><GlassCallControl kind="captions" disabled /><GlassCallAction kind="leave" onAction={hang} /></GlassCallControls>}
        </div>
        <div className="flex flex-wrap gap-6"><GlassAnalogClock seconds label="Studio" size="md" timeZone="Asia/Tbilisi" /><GlassAnalogClock label="Caller" size="md" timeZone={zone ?? undefined} /><GlassSelect label="The caller’s place" value={zone} onValueChange={setZone} options={[{ value: 'Europe/Lisbon', label: 'Lisbon' }, { value: 'Asia/Tokyo', label: 'Tokyo' }, { value: 'America/Lima', label: 'Lima' }]} /></div>
        <GlassButton onClick={() => { setCall('rings') }} disabled={call !== 'no'}>Let the phone ring</GlassButton>
      </>}
      {tab === 'order' && <>
        <GlassPageHeader title="Running order" description="Change the code, and the plan follows." actions={<GlassSoftButton size="lg" onClick={() => setText(ORDER)}>As it was</GlassSoftButton>} />
        <GlassForm className="max-w-2xl" onSubmit={async (v: any) => { log('sent', v); await later(500); if (String(v.order).includes('song')) return { order: 'The song is forbidden' } }}>
          <GlassField name="order"><GlassFieldLabel>Order</GlassFieldLabel><GlassCodeEditor title="order.json" lang="json" required value={text} onValueChange={(t) => { setText(t) }} problems={problems} /><GlassFieldHint>Minutes, from 1.</GlassFieldHint><GlassFieldError match="valueMissing">There is nothing to play.</GlassFieldError></GlassField>
          <div className="flex items-center gap-3"><GlassFormMessage sent="It is on" /><GlassFormSubmit className="ms-auto">Put it on air</GlassFormSubmit></div>
        </GlassForm>
        <GlassPanel className="p-4"><GlassGanttChart aria-label="Running order" now="2026-10-16T18:20" tasks={tasks} readOnly /></GlassPanel>
      </>}
      {tab === 'mail' && <>
        <GlassPageHeader title="From listeners" />
        <GlassStoryViewer people={PEOPLE} onSeen={(s, p) => log('seen', p.id, s.id)} onOpenChange={(o, d) => log('open', o, d.reason)} actions={(p) => <form className="w-full" onSubmit={(e) => { e.preventDefault(); const v = String(new FormData(e.currentTarget).get('a')); log('answer to', p.id, v); setAnswers((a) => ({ ...a, [p.id]: v })); e.currentTarget.reset(); toast(`Sent to ${p.name}`) }}><GlassInput name="a" size="lg" required aria-label={`Answer ${p.name}`} placeholder={`Answer ${p.name}`} className="w-full" /></form>} />
        <ul data-testid="answers">{Object.entries(answers).map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>
      </>}
      {tab === 'more' && <>
        <GlassPageHeader sticky={false} title="More" />
        <GlassPanel className="flex max-w-md items-center justify-between p-4"><span>Look</span><GlassThemeSwitcher variant="plain" /></GlassPanel>
        <GlassThemeSwitcher compact />
        <GlassCodeEditor aria-label="Notes" lang="text" lineNumbers={false} wrap rows={3} placeholder="Notes" className="max-w-md" onValueChange={(v) => setNotes([v])} /><p data-testid="notes">{notes[0]}</p>
        <GlassShoppingCart className="max-h-72 max-w-sm" title="Your shirts" items={[1, 2, 3, 4, 5].map((n) => ({ id: `s${n}`, title: `Shirt ${n}`, price: 20 + n, quantity: n }))} adjustments={[{ label: 'Post', amount: null }]} />
      </>}
      <div className="fixed inset-x-0 bottom-4 z-20 flex justify-center"><GlassTabBar items={TABS} aria-label="Studio" value={tab as any} onValueChange={(v: any) => { if (call === 'on' && v !== 'air') toast('The call goes on'); setTab(v) }} /></div>
      <GlassSheet side="bottom" open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Order</GlassSheetTitle><GlassSheetBody><GlassGanttChart aria-label="Order in a sheet" now="2026-10-16T18:20" tasks={tasks} readOnly /></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={call === 'rings' && tab !== 'air'} onOpenChange={() => setCall('no')}><GlassDialogContent><GlassDialogTitle>Ana is calling</GlassDialogTitle><GlassDialogDescription>From Porto.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </div>
  )
}
