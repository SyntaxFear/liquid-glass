import { useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { TASKS } from './g'

const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const put = (...v: any[]) => void w.log.push(v)
const seen = (f: HTMLFormElement | null | undefined) => (f ? [...new FormData(f)].map(([k, v]) => `${k}=${String(v).slice(0, 24)}`).join('&') : 'none')
const how = () => new URLSearchParams(location.search).get('how') ?? 'submit'
const kind = () => new URLSearchParams(location.search).get('kind') ?? 'poll'
const mine = () => new URLSearchParams(location.search).has('mine')

/** A part in a plain form or a GlassForm, sent from inside its own callback; `mine`: the page keeps the value. */
export const Sent = () => {
  const form = useRef<HTMLFormElement>(null), [v, set] = useState<any>(kind() === 'transfer' ? [] : null), [gone, go] = useState(false)
  const tell = (value: any, more?: any) => {
    put('callback', kind(), seen(form.current), more?.complete ?? '')
    if (mine()) how() === 'flush' ? flushSync(() => set(value)) : set(value)
    if (how() === 'gone') go(true)
    if (kind() === 'card' && !more.complete) return
    if (how() === 'submit') form.current?.requestSubmit()
    if (how() === 'later') setTimeout(() => form.current?.requestSubmit())
  }
  const own = mine() ? { value: v } : {}
  const part = {
    poll: <GlassPoll name="part" required question="Where?" options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }]} onValueChange={tell} {...own} />,
    pollmany: <GlassPoll multiple name="part" required question="Where?" options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }]} onValueChange={tell} {...(mine() ? { value: v ?? [] } : {})} />,
    transfer: <GlassTransferList name="part" required aria-label="T" options={['Tea', 'Coffee', 'Water'].map((label) => ({ value: label, label }))} onValueChange={tell} {...own} />,
    card: <GlassCardInput name="part" required aria-label="Card number" onValueChange={tell} {...own} />,
    drawing: <GlassDrawingCanvas name="part" required aria-label="Sketch" onValueChange={tell} {...own} />,
  }[kind()]
  return (
    <main className="p-6">
      <form ref={form} className="flex max-w-xl flex-col gap-4" onSubmit={(e: FormEvent<HTMLFormElement>) => (e.preventDefault(), put('sent', seen(e.currentTarget)))} onChange={(e) => put('form change', seen(e.currentTarget))} onInput={(e) => put('form input', seen(e.currentTarget))}>
        {!gone && part}
        <GlassButton type="submit">Send</GlassButton>
      </form>
    </main>
  )
}

export const Radial = () => {
  const [d, setD] = useState(false), [gone, go] = useState(false)
  return <main className="p-6"><form onSubmit={(e) => (e.preventDefault(), put('sent'))}><div className="grid h-60 place-items-center">
    {!gone && <GlassRadialMenu label="Add" onOpenChange={(o) => put('open', o)} items={[{ label: 'Photo', icon: <b>P</b>, onSelect: () => (put('photo', document.activeElement?.getAttribute('aria-label')), setD(true)) }, { label: 'Note', icon: <b>N</b>, onSelect: () => (put('note'), go(true)) }, { label: 'Off', icon: <b>O</b>, disabled: true, onSelect: () => put('off') }]} />}
  </div></form>
    <GlassDialog open={d} onOpenChange={setD}><GlassDialogContent><GlassDialogTitle>New photo</GlassDialogTitle><GlassInput aria-label="Name" /><div className="grid h-52 place-items-center"><GlassRadialMenu label="Inner" onOpenChange={(o) => put('inner', o)} items={[{ label: 'One', icon: <b>1</b>, onSelect: () => put('one') }, { label: 'Two', icon: <b>2</b>, onSelect: () => (put('two'), setD(false)) }]} /></div></GlassDialogContent></GlassDialog></main>
}

export const Clock = () => {
  const [all, set] = useState([{ timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo' }, { timeZone: 'America/New_York' }]), [ask, setAsk] = useState<any>(null)
  return <main className="p-6"><GlassWorldClock aria-label="Offices" className="max-w-md" cities={all} onRemove={(c) => (put('remove', c.timeZone, document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.tagName), setAsk(c))} />
    <GlassDialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><GlassDialogContent><GlassDialogTitle>Take it off?</GlassDialogTitle><GlassSoftButton onClick={() => (set((a) => a.filter((o) => o !== ask)), setAsk(null))}>Yes</GlassSoftButton></GlassDialogContent></GlassDialog></main>
}

export const Party = () => {
  const [on, set] = useState(false), [n, count] = useState(0), [d, setD] = useState(false)
  return <main className="flex gap-4 p-6"><GlassConfetti active={on} count={10} onEnd={() => (put('end', n), set(false), count(n + 1))}><GlassButton onClick={() => set(true)}>Win {n}</GlassButton></GlassConfetti>
    <GlassDialog open={d} onOpenChange={setD}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassSoftButton onClick={(e) => (setD(false), void throwConfetti(e.currentTarget, { count: 20 }).then(() => put('thrown')))}>Finish</GlassSoftButton></GlassDialogContent></GlassDialog></main>
}

export const Tabs = () => {
  const [tabs, setTabs] = useState([{ value: 'a', label: 'Trip notes' }, { value: 'b', label: 'Budget', unsaved: true }, { value: 'c', label: 'Photos' }]), [tab, setTab] = useState<string | null>('a')
  const [ask, setAsk] = useState<null | ((v: boolean) => void)>(null), [name, setName] = useState(false)
  return <main className="p-6"><GlassBrowserTabs aria-label="Files" items={tabs} onItemsChange={(t) => (put('items', t.map((x) => x.value).join('')), flushSync(() => setTabs(t)))} value={tab} onValueChange={(t) => (put('tab', t), flushSync(() => setTab(t)))} onAdd={() => setName(true)} onClose={(i) => (put('close', i.value), i.unsaved ? new Promise<boolean>((r) => setAsk(() => r)) : undefined)}>
    {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="p-3">What {t.label} says. <GlassInput aria-label={`In ${t.label}`} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs>
    <GlassDialog open={!!ask} onOpenChange={(o) => { if (!o) { ask?.(false); setAsk(null) } }}><GlassDialogContent><GlassDialogTitle>Close it?</GlassDialogTitle><GlassSoftButton onClick={() => (ask?.(true), setAsk(null))}>Discard</GlassSoftButton></GlassDialogContent></GlassDialog>
    <GlassDialog open={name} onOpenChange={setName}><GlassDialogContent><GlassDialogTitle>New file</GlassDialogTitle><form onSubmit={(e) => { e.preventDefault(); const label = String(new FormData(e.currentTarget).get('n')); setTabs((a) => [...a, { value: label, label }]); setTab(label); setName(false) }}><GlassInput name="n" aria-label="Name" /></form></GlassDialogContent></GlassDialog></main>
}

export const Likes = () => {
  const [all, set] = useState(['One', 'Two', 'Three']), [d, setD] = useState(false)
  return <main className="p-6"><ul>{all.map((n) => <li key={n}>{n} <GlassLikeButton variant="soft" defaultPressed label={`Like ${n}`} count={4} onPressedChange={(on) => { put('like', n, on); if (!on) set((a) => a.filter((x) => x !== n)) }} /></li>)}</ul>
    <GlassLikeButton label="Guest" count={9} onPressedChange={(_, details) => { details.cancel(); put('guest'); setD(true) }} />
    <GlassLikeButton label="Fails" count={9} onPressError={() => (put('error'), setD(true))} onPressedChange={async () => { await new Promise((r) => setTimeout(r, 200)); throw new Error('no') }} />
    <GlassDialog open={d} onOpenChange={setD}><GlassDialogContent><GlassDialogTitle>Sign in</GlassDialogTitle><GlassLikeButton label="In it" count={1} onPressedChange={() => setD(false)} /></GlassDialogContent></GlassDialog></main>
}

export const Gantt = () => {
  const [tasks, set] = useState<any[]>(TASKS), [ask, setAsk] = useState<any>(null)
  return <main className="p-6"><GlassGanttChart aria-label="The house" tasks={tasks} onTaskChange={(t, o) => put('task', t.value, o.start, t.start)} onTasksChange={(t) => (put('tasks', t.map((x) => x.start).join()), setAsk(t))} onActiveChange={(a) => put('active', a)} />
    <GlassDialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><GlassDialogContent><GlassDialogTitle>Move it?</GlassDialogTitle><GlassSoftButton onClick={() => (set(ask), setAsk(null))}>Yes</GlassSoftButton></GlassDialogContent></GlassDialog></main>
}

export const Read = () => {
  const [at, set] = useState<number | null>(null)
  return <main className="p-6"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>Marks</GlassPopoverTitle><GlassRadarChart aria-label="Marks" data={[{ of: 'Quiet', a: 8 }, { of: 'Kitchen', a: 7 }, { of: 'Beds', a: 9 }]} x="of" series={[{ key: 'a', label: 'Lisbon' }]} max={10} active={at} onActiveChange={(a) => (put('active', a), flushSync(() => set(a)))} /><p>{at === null ? 'none' : `row ${at}`}</p></GlassPopoverContent></GlassPopover></main>
}
