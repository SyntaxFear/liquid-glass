import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.log = []
const wait = (ms: number) => new Promise<void>((y) => setTimeout(y, ms))
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 5h16v11H9l-5 4z" /></svg>
const JOBS: Record<string, { label: string; value: number | null }[]> = {
  all: [{ label: 'Applied', value: 1840 }, { label: 'Read by a person', value: 1212 }, { label: 'First talk', value: 310 }, { label: 'Day at the office', value: 84 }, { label: 'Offer', value: 21 }, { label: 'Signed', value: 17 }],
  cook: [{ label: 'Applied', value: 46 }, { label: 'First talk', value: 12 }, { label: 'Trial shift', value: 5 }, { label: 'Signed', value: 1 }],
  new: [{ label: 'Applied', value: 0 }, { label: 'First talk', value: null }, { label: 'Signed', value: null }],
}
// Hiring at a hotel group: all jobs or one, a list of the step one points at, and the step that is stuck in red.
export const Hiring = () => { const [job, setJob] = useState('all'), [at, setAt] = useState<number | null>(null), data = JOBS[job]
  return <main className="p-4"><GlassPanel className="mx-auto max-w-3xl p-5"><div className="mb-4 flex items-center gap-3"><h1 className="me-auto text-[17px] font-semibold">Hiring</h1><GlassSelect label="Job" value={job} onValueChange={(v: any) => { setJob(v); setAt(null) }} options={[{ value: 'all', label: 'All jobs' }, { value: 'cook', label: 'Cook' }, { value: 'new', label: 'Night porter' }]} /></div>
    <GlassFunnelChart aria-label="From the letter to the contract" valueLabel="People" data={data.map((d, i) => (i === 2 && job === 'all' ? { ...d, tone: 'red' as const } : d))} active={at} onActiveChange={(i) => { w.log.push(i); setAt(i) }} /><p id="at" className="mt-3 text-sm">{at === null ? 'Point at a step' : `${data[at]?.label}: ${data[at]?.value}`}</p></GlassPanel></main> }
const SETS: Record<string, { label: string; value: number }[]> = { short: [{ label: 'Seen', value: 9 }, { label: 'Tried', value: 5 }, { label: 'Paid', value: 2 }], big: [{ label: 'Impressions', value: 12480000 }, { label: 'Clicks', value: 348000 }, { label: 'Sign-ups', value: 20100 }, { label: 'Paid', value: 1240 }], long: [{ label: 'Opened the letter we sent', value: 12400 }, { label: 'Followed a link in it', value: 5180 }, { label: 'Bought something', value: 1240 }] }
export const Sizes = () => <div className="flex flex-wrap gap-6 p-4">{Object.entries(SETS).flatMap(([k, data]) => [undefined, 120, 320].flatMap((h) => [160, 200, 240, 280, 326, 400, 560].map((wd) => <div key={k + h + wd} data-c={`${k} ${h} ${wd}`} data-n={data.length} style={{ width: wd }}><GlassFunnelChart height={h} aria-label="x" data={data} /></div>)))}</div>
const GB = 1e9
// A family's cloud: what takes the room; hold to throw one away, upload more, look at another person's.
export const Cloud = () => { const [who, setWho] = useState<'me' | 'kid'>('me'), [toast] = useState(() => createToaster())
  const [all, setAll] = useState({ me: [{ label: 'Films', value: 61 * GB }, { label: 'Photos', value: 48 * GB }, { label: 'Backups', value: 22 * GB }, { label: 'Mail', value: 3.2 * GB }, { label: 'Notes', value: 12e6 }], kid: [{ label: 'Games', value: 9 * GB }, { label: 'Photos', value: 1 * GB }] })
  const data = all[who], put = (d: typeof data) => setAll((a) => ({ ...a, [who]: d }))
  return <main className="relative isolate min-h-dvh overflow-hidden bg-[#cfe6f5] p-4 dark:bg-[#12324a]"><span className="absolute top-40 left-10 -z-10 size-72 rounded-full bg-[#ffb03a]" /><GlassCard className="mx-auto flex max-w-md flex-col gap-4 p-5"><GlassTabs aria-label="Whose" value={who} onValueChange={setWho} options={[{ value: 'me', label: 'Mine' }, { value: 'kid', label: 'Leo' }]} />
    <GlassStorageMeter label={<span>Room <b>of the family</b></span>} max={(who === 'me' ? 200 : 15) * GB} data={data} />
    <GlassItemGroup variant="bare" aria-label="What is there" className="-mx-3.5 w-[calc(100%+1.75rem)] p-0">{data.map((d) => <GlassItem key={who + d.label} title={d.label} onClick={() => w.log.push('open ' + d.label)} actions={<GlassHoldButton variant="soft" size="sm" duration={600} pendingLabel="Deleting" onConfirm={async () => { w.log.push('del ' + d.label); await wait(300); put(data.filter((x) => x !== d)); toast(`${d.label} deleted`) }}>Hold to delete</GlassHoldButton>} />)}</GlassItemGroup>
    <GlassButton onClick={async () => { for (let i = 0; i < 12; i++) { await wait(80); setAll((a) => ({ ...a, [who]: a[who].map((x) => (x.label === 'Photos' ? { ...x, value: x.value + GB } : x)) })) } }}>Upload photos</GlassButton></GlassCard><GlassToaster toaster={toast} side="bottom" align="end" /></main> }
export const Meters = () => <div className="flex flex-wrap gap-6 p-4">{[140, 180, 240, 300, 360].flatMap((wd) => [1, 2].map((k) => <div key={wd + '' + k} style={{ width: wd }}><GlassStorageMeter label={k === 1 ? 'iPhone' : 'Seats in your plan'} max={k === 1 ? 128 * GB : 50} format={k === 1 ? undefined : (v) => `${v}`} data={k === 1 ? [{ label: 'Photos', value: 41.2 * GB }, { label: 'Apps', value: 22.8 * GB }] : [{ label: 'Working', value: 31 }, { label: 'Invited, not here yet', value: 6 }]} /></div>))}</div>
// A doctor's video hour: devices in a menu, words in a sheet, reactions in a popover, a call that ends and begins again.
export const Doctor = () => { const [at, setAt] = useState<number | null>(null), [muted, setMuted] = useState(false), [chat, setChat] = useState(false), [level, setLevel] = useState(0)
  useEffect(() => { if (at === null) return; const t = setInterval(() => setLevel(Math.random()), 120); return () => clearInterval(t) }, [at])
  return <main className="relative isolate h-dvh overflow-hidden bg-[#2b6d86]"><span className="absolute top-20 left-1/4 -z-10 size-80 rounded-full bg-[#ffb03a]" />
    <GlassCallControls startedAt={at} status={at === null ? 'Dr. Osei is waiting' : undefined} className="absolute inset-x-0 bottom-6">
      {at === null ? <GlassCallAction kind="answer" label="Join" onAction={async () => { await wait(400); setAt(Date.now()) }} /> : <>
        <GlassCallControl kind="microphone" pressed={muted} onPressedChange={setMuted} level={level} shortcut="mod+d" />
        <GlassCallControl kind="camera" />
        <GlassMenu><GlassMenuTrigger asChild><GlassCallControl label="Devices" pressed={false} icon={<Dot />} /></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => w.log.push('usb')}>USB headset</GlassMenuItem><GlassMenuItem>Built in</GlassMenuItem></GlassMenuContent></GlassMenu>
        <GlassPopover><GlassPopoverTrigger aria-label="React" className="size-12 px-0!"><Dot /></GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>React</GlassPopoverTitle><GlassButton onClick={() => w.log.push('heart')}>Heart</GlassButton></GlassPopoverContent></GlassPopover>
        <GlassCallControl label="Chat" icon={<Dot />} pressed={chat} onPressedChange={setChat} />
        <GlassCallAction onAction={() => setAt(null)} /></>}
    </GlassCallControls>
    <GlassSheet open={chat} onOpenChange={setChat} side="right"><GlassSheetContent><GlassSheetTitle>Chat</GlassSheetTitle><GlassSheetBody><GlassInput aria-label="Say" /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassSheet><GlassSheetTrigger className="absolute top-4 left-4">Notes</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Notes</GlassSheetTitle><GlassHoldButton variant="soft" duration={500} onConfirm={() => w.log.push('wiped')} resetAfter={600}>Hold to clear</GlassHoldButton></GlassSheetContent></GlassSheet></main> }
