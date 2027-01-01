// A driving school's app: a tab bar; today (the lesson that runs: stopwatch and the car's battery, called off by holding), marks (radar per lesson, funnel of the school), the book (PDF with a talk beside it), me (terms in a sheet with a reading line, a move abroad, the boss's people).
import { useEffect, useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, InboxIcon, Route01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterEnd, GlassFooterLink } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().heard ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
let wrong = 0
async function openPdf({ src, password }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; if (src === '/rules.pdf') { await later(300); if (!wrong++) throw new Error('offline'); return pdf.getDocument({ url: '/guide.pdf' }).promise } return pdf.getDocument({ url: src, password }).promise }
const AXES = ['Mirrors', 'Parking', 'Roundabouts', 'Motorway', 'Night', 'Calm']
const LESSONS: Record<string, (number | null)[]> = { '1': [3, 2, 4, null, null, 5], '2': [5, 3, 6, 4, null, 6], '3': [7, 6, 7, 6, 5, 8] }
const icon = (i: any) => <HugeiconsIcon icon={i} />
export function App() {
  const [tab, setTab] = useState<string>('today')
  const [running, setRunning] = useState(false), [ms, setMs] = useState(0), [off, setOff] = useState(false)
  const [charge, setCharge] = useState(83)
  const [lesson, setLesson] = useState<string | null>('1'), [spoke, setSpoke] = useState<number | null>(null), [last, setLast] = useState<number | null>(null)
  const [book, setBook] = useState<string | null>('/guide.pdf'), [page, setPage] = useState(1)
  const [notes, setNotes] = useState<any[]>([{ id: 'x', author: 'Maka', time: '2027-01-01T08:00Z', body: 'Page 3 is the one they ask about.', likes: 2 }])
  const [terms, setTerms] = useState(false), [move, setMove] = useState(false), [home, setHome] = useState<{ country: string; zone: string } | null>(null), [boss, setBoss] = useState<string | null>(null)
  const [door, setDoor] = useState('linear-gradient(90deg, #ff3b30, #ffcc00)')
  useEffect(() => { if (!running) return; const t = setInterval(() => setCharge((c) => Math.max(0, c - 7)), 500); return () => clearInterval(t) }, [running])
  const marks = useMemo(() => AXES.map((of, i) => ({ of, me: LESSONS[lesson ?? '1'][i], need: 6 })), [lesson])
  return <div className="min-h-dvh pb-32">
    <GlassToaster />
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={(v: string) => { log('tab', v); setTab(v) }} items={[{ value: 'today', label: 'Today', icon: icon(Calendar03Icon) }, { value: 'marks', label: 'Marks', icon: icon(Route01Icon) }, { value: 'book', label: 'Book', icon: icon(InboxIcon) }, { value: 'me', label: 'Me', icon: icon(UserGroupIcon) }]} className="fixed bottom-6 left-1/2 z-10 -translate-x-1/2">
      <GlassTabBarPanel value="today"><div className="mx-auto flex max-w-xl flex-col gap-5 p-4"><h1 className="text-2xl font-semibold">Lesson 4, {off ? 'called off' : 'with Maka'}</h1>
        <GlassPanel className="flex items-center justify-between gap-4 p-4"><span>The car</span><GlassBattery size="md" aria-label="The car" value={charge} charging={!running && charge < 83} /></GlassPanel>
        {!off && <GlassPanel className="flex flex-col gap-4 p-4"><GlassStopwatch variant="plain" precision={0} lappable={false} aria-label="Driven" running={running} defaultValue={ms} onRunningChange={(r, t) => { log('run', r); setRunning(r); setMs(t) }} className="w-full" />
          <GlassHoldButton variant="soft" className="w-full" disabled={running} tone="orange" pendingLabel="Telling Maka" successLabel="Called off" duration={800} onConfirm={async () => { await later(500); setTimeout(() => setOff(true), 700) }}>Hold to call it off</GlassHoldButton></GlassPanel>}
        {off && <GlassButton onClick={() => setOff(false)}>Book it again</GlassButton>}</div></GlassTabBarPanel>
      <GlassTabBarPanel value="marks"><div className="mx-auto flex max-w-xl flex-col gap-5 p-4"><GlassSelect label="Lesson" value={lesson} onValueChange={setLesson} options={['1', '2', '3'].map((l) => ({ value: l, label: `Lesson ${l}` }))} />
        <GlassPanel className="p-4"><GlassRadarChart aria-label="Your marks" data={marks} x="of" series={[{ key: 'me', label: 'You' }, { key: 'need', label: 'For the exam' }]} max={10} active={spoke} onActiveChange={(i) => { setSpoke(i); if (i !== null) setLast(i) }} /></GlassPanel>
        <p data-testid="last">{last === null ? 'Point at a mark' : `${AXES[last]}: ${marks[last].me ?? 'not driven yet'}`}</p>{last !== null && <GlassButton className="self-start" onClick={() => toast(`${AXES[last]} is in the next lesson`)}>Practise it</GlassButton>}
        <GlassPanel className="p-4"><GlassFunnelChart aria-label="Of all who began" valueLabel="People" format={{ maximumFractionDigits: 0 }} data={[{ label: 'Began to learn', value: 380 }, { label: 'Passed the written exam', value: 351 }, { label: 'Passed on the road', value: 240, tone: 'green' }]} /></GlassPanel></div></GlassTabBarPanel>
      <GlassTabBarPanel value="book"><div className="mx-auto flex max-w-3xl flex-col gap-5 p-4"><GlassSelect label="Book" value={book} onValueChange={(b) => { setBook(b); setPage(1) }} options={[{ value: '/guide.pdf', label: 'The guide' }, { value: '/rules.pdf', label: 'The rules' }]} />
        <GlassPdfViewer src={book} load={openPdf} page={page} onPageChange={setPage} onError={(e) => log('pdf', String(e))} aria-label="Book" className="h-96" />
        <div className="flex items-center justify-between"><p>Page {page}</p><GlassLikeButton key={`${book}${page}`} icon={undefined} label="Mark the page" showLabel tone="yellow" /></div>
        <GlassCommentThread aria-label="Notes" comments={toCommentTree(notes)} maxDepth={0} lines={2} onSend={async (body, to) => { await later(300); setNotes((n) => [...n, { id: `n${n.length}`, parentId: to?.id, author: 'You', mine: true, body, time: new Date().toISOString() }]) }} onRemove={(c) => { const was = notes; setNotes((n) => n.filter((x) => x.id !== c.id)); toast('The note is gone', { action: { label: 'Undo', onAction: () => setNotes(was) } }) }} menu={(c) => null} /></div></GlassTabBarPanel>
      <GlassTabBarPanel value="me"><div className="mx-auto flex max-w-xl flex-col items-start gap-5 p-4"><p data-testid="home">{home ? `${home.country}, ${home.zone}` : 'Lives here'}</p><GlassButton onClick={() => setMove(true)}>I move abroad</GlassButton><GlassButton onClick={() => setTerms(true)}>The terms</GlassButton>
        <div className="flex items-center gap-4"><span className="h-10 w-24 rounded-xl" style={{ background: door }} /><GlassGradientPicker aria-label="Your door sign" showValue={false} value={door} onValueChange={setDoor} types={['linear']} /></div>
        <GlassOrgChart aria-label="The school" className="w-full" value={boss} onValueChange={setBoss} defaultExpanded={['lia']} items={[{ value: 'lia', label: 'Lia Gelashvili', description: 'Owns it', children: [{ value: 'maka', label: 'Maka Abashidze', description: 'Teaches', children: [{ value: 'you', label: 'You', description: 'Lesson 4' }, { value: 'tom', label: 'Tom Hart', description: 'Lesson 9' }] }, { value: 'free', label: 'Looking for somebody', disabled: true, icon: icon(UserGroupIcon) }] }]} />
        {boss && <GlassButton onClick={() => toast(`Called ${boss}`)}>Call {boss}</GlassButton>}</div></GlassTabBarPanel>
    </GlassTabBar>
    <GlassFooter><GlassFooterEnd>© 2027 First Gear <GlassFooterLink href="#privacy">Privacy</GlassFooterLink></GlassFooterEnd></GlassFooter>
    <GlassSheet open={terms} onOpenChange={setTerms}><GlassSheetContent className="h-[70dvh]"><GlassSheetTitle>The terms</GlassSheetTitle><div className="relative flex min-h-0 flex-col"><GlassSheetBody>{Array.from({ length: 24 }, (_, i) => <p key={i} className="pb-3">{i + 1}. Who comes late drives shorter, and who is ill says so the evening before.</p>)}</GlassSheetBody><GlassScrollProgress className="absolute" color="#34c759" /></div><GlassSheetFooter><GlassSheetClose variant="solid">I have read it</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog open={move} onOpenChange={setMove}><GlassDialogContent><GlassDialogTitle>Where to?</GlassDialogTitle><GlassDialogDescription>We tell the school there.</GlassDialogDescription><GlassForm className="flex flex-col gap-4 py-3" onSubmit={async (v: any) => { log('move', v); await later(400); setHome(v); setMove(false) }}>
      <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required className="w-full" /><GlassFieldError /></GlassField><GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker defaultValue="local" required className="w-full" /><GlassFieldError /></GlassField>
      <GlassFormMessage /><div className="flex gap-3"><GlassDialogClose>Not now</GlassDialogClose><GlassFormSubmit>Tell them</GlassFormSubmit></div></GlassForm></GlassDialogContent></GlassDialog>
  </div>
}
