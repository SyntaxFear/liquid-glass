// A science lab: runs of an instrument, each set up by a few lines of JSON; the files it wrote; what colleagues say about it; a report from month to month; a sample sent to another lab; news beside it all.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassSidebar, GlassSidebarContent, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassCodeEditor, type GlassCodeProblem } from '@/components/liquid-glass/glass-code-editor'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassCommentThread, type GlassComment } from '@/components/liquid-glass/glass-comment-thread'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const START = `{\n  "sample": "B-12",\n  "minutes": 20,\n  "heat": 37\n}`
type Run = { id: string; name: string; code: string; files: File[]; state: 'ready' | 'runs' | 'done' }
const read = (t: string): { ok?: any; problems: GlassCodeProblem[] } => { try { const v = JSON.parse(t), line = (k: string) => Math.max(1, t.split('\n').findIndex((l) => l.includes(`"${k}"`)) + 1), problems: GlassCodeProblem[] = []; if (!(v.heat <= 60)) problems.push({ line: line('heat'), message: 'The bath goes to 60 degrees.' }); if (!(v.minutes > 0)) problems.push({ line: line('minutes'), message: 'How long?' }); return problems.length ? { problems } : { ok: v, problems } } catch { return { problems: [{ line: t.split('\n').length, message: 'This is not JSON yet.' }] } } }
const put = (all: GlassComment[], id: string | undefined, c: GlassComment): GlassComment[] => (id ? all.map((x) => (x.id === id ? { ...x, replies: [...(x.replies ?? []), c] } : { ...x, replies: x.replies && put(x.replies, id, c) })) : [c, ...all])
export function App() {
  const [runs, setRuns] = useState<Run[]>([{ id: 'r1', name: 'Yeast, morning', code: START, files: [new File(['time,heat\n0,20\n5,31\n10,37\n'], 'yeast.csv', { type: 'text/csv' }), new File(['# Notes\n\nSmells of bread.\n'], 'notes.md')], state: 'done' }, { id: 'r2', name: 'Yeast, again', code: START.replace('20', '45'), files: [], state: 'ready' }])
  const [at, setAt] = useState('r1'), [part, setPart] = useState<'setup' | 'files' | 'talk'>('setup'), [page, setPage] = useState<'runs' | 'report' | 'send' | 'room'>('runs')
  const [news, setNews] = useState<readonly GlassNotification[]>([{ id: 'n0', group: 'Instruments', title: 'The bath is clean', type: 'success', time: Date.now() - 6e6 }])
  const [talk, setTalk] = useState<Record<string, GlassComment[]>>({ r1: [{ id: 'k', author: 'Dr. Okoro', body: 'Was the lid on?', time: Date.now() - 36e5, likes: 1 }] })
  const [first, setFirst] = useState<string | null>(null), [last, setLast] = useState<string | null>(null), [report, setReport] = useState<string | null>(null)
  const [del, setDel] = useState(false), [slot, setSlot] = useState<string | null>(null), [month, setMonth] = useState('2026-10'), [free, setFree] = useState<Record<string, string[]>>({ '2026-10': ['2026-10-16T09:00', '2026-10-16T13:00', '2026-10-20T10:30'] })
  const run = runs.find((r) => r.id === at), { ok, problems } = useMemo(() => read(run?.code ?? '{}'), [run?.code]), n = useRef(0), box = useRef<HTMLTextAreaElement>(null)
  const set = (id: string, p: Partial<Run>) => setRuns((a) => a.map((r) => (r.id === id ? { ...r, ...p } : r)))
  const tell = (x: Partial<GlassNotification> & { title: string }) => setNews((a) => [{ id: `n${++n.current}`, group: 'Runs', time: Date.now(), ...x }, ...a])
  const start = async (r: Run) => { set(r.id, { state: 'runs' }); await wait(1500); set(r.id, { state: 'done', files: [...r.files, new File([`time,heat\n0,20\n${ok.minutes},${ok.heat}\n`], `run-${r.files.length + 1}.csv`, { type: 'text/csv' })] }); tell({ title: `${r.name} is done`, description: 'One new file', type: 'success', onSelect: () => { setPage('runs'); setAt(r.id); setPart('files') } }) }
  useEffect(() => { if (free[month]) return; const t = setTimeout(() => setFree((f) => ({ ...f, [month]: [`${month}-03T09:00`, `${month}-03T15:00`] })), 800); return () => clearTimeout(t) }, [month, free])
  const link = (id: typeof page, name: string) => <GlassSidebarMenuItem><GlassSidebarMenuButton current={page === id} onClick={() => setPage(id)}>{name}</GlassSidebarMenuButton></GlassSidebarMenuItem>
  return (
    <GlassSidebarProvider storageKey="lab" className="min-h-dvh text-neutral-900 dark:text-white">
      <GlassSidebar className="w-56"><GlassSidebarHeader><p className="px-3 py-2 font-semibold">Lab 4</p></GlassSidebarHeader><GlassSidebarContent aria-label="Lab"><GlassSidebarMenu>{link('runs', 'Runs')}{link('report', 'Report')}{link('send', 'Send a sample')}{link('room', 'Book the bath')}</GlassSidebarMenu>
        <p className="px-3 pt-4 pb-1 text-xs">Runs</p><GlassSidebarMenu>{runs.map((r) => <GlassSidebarMenuItem key={r.id}><GlassSidebarMenuButton current={page === 'runs' && at === r.id} onClick={() => { setAt(r.id); setPage('runs') }}>{r.name}</GlassSidebarMenuButton>{!!r.files.length && <GlassSidebarMenuBadge>{r.files.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
      <main className="min-w-0 flex-1 p-4"><GlassSidebarTrigger /><div className="mt-3 grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_22rem]"><div className="min-w-0">
        {page === 'runs' && (run ? <><div className="mb-4 flex flex-wrap items-center gap-3"><h1 className="min-w-0 flex-1 truncate text-2xl font-semibold">{run.name}</h1>
          <GlassShareSheet><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title={run.name} description={`${run.files.length} files`} files={run.files} url={`/runs/${run.id}`}><GlassShareSheetRow label="Lab">{['Okoro', 'Lin'].map((x) => <GlassShareSheetTarget key={x} label={x} shape="circle" onSelect={async () => { await wait(400); tell({ title: `${x} has it` }) }} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
          <GlassButton onClick={() => setDel(true)}>Delete</GlassButton><GlassButton disabled={run.state === 'runs' || !!problems.length} onClick={() => start(run)}>{run.state === 'runs' ? 'Runs' : 'Start'}</GlassButton></div>
          <GlassTabs aria-label="Part" value={part} onValueChange={setPart} options={[{ value: 'setup', label: 'Setup' }, { value: 'files', label: `Files ${run.files.length}` }, { value: 'talk', label: 'Talk' }]} />
          <div className="mt-4">
            {part === 'setup' && <GlassCodeEditor ref={box} key={run.id} title="run.json" lang="json" value={run.code} onValueChange={(code) => set(run.id, { code })} readOnly={run.state === 'runs'} problems={problems} />}
            {part === 'files' && (run.files.length ? <GlassQuickLook files={run.files} actions={(_, i) => <GlassSoftButton size="lg" variant="bare" onClick={() => { const was = run.files; set(run.id, { files: was.filter((_, k) => k !== i) }); toast('File deleted', { action: { label: 'Undo', onAction: () => set(run.id, { files: was }) } }) }}>Delete</GlassSoftButton>}><div className="flex flex-wrap gap-2">{run.files.map((f, i) => <GlassQuickLookItem key={f.name + i} index={i} />)}</div></GlassQuickLook> : <p>No file yet. Start the run.</p>)}
            {part === 'talk' && <GlassPanel className="p-5"><GlassCommentThread key={run.id} aria-label={`Talk about ${run.name}`} comments={talk[run.id] ?? []} onSend={async (body, to) => { await wait(400); setTalk((t) => ({ ...t, [run.id]: put(t[run.id] ?? [], to?.id, { id: 'k' + ++n.current, author: 'Me', body, time: Date.now(), mine: true }) })) }} onLike={() => {}} /></GlassPanel>}
          </div></> : <p>Choose a run.</p>)}
        {page === 'report' && <form className="flex max-w-lg flex-col gap-4" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); say(`report ${f.get('from')} ${f.get('to')}`); setReport(`${f.get('from')} to ${f.get('to')}: 14 runs`) }}><h1 className="text-2xl font-semibold">Report</h1>
          <GlassFieldRow><GlassField name="from"><GlassFieldLabel>From</GlassFieldLabel><GlassMonthPicker required today="2026-10-16" max="2026-10" value={first} onValueChange={(v) => { setFirst(v); setReport(null) }} className="w-full" /><GlassFieldError match="valueMissing">From when?</GlassFieldError></GlassField><GlassField name="to"><GlassFieldLabel>To</GlassFieldLabel><GlassMonthPicker required today="2026-10-16" min={first ?? undefined} max="2026-10" value={last} onValueChange={(v) => { setLast(v); setReport(null) }} className="w-full" /><GlassFieldError match="valueMissing">Until when?</GlassFieldError><GlassFieldError match="rangeUnderflow">Before the first.</GlassFieldError></GlassField></GlassFieldRow>
          <GlassButton type="submit">Make it</GlassButton><p role="status">{report}</p></form>}
        {page === 'send' && <GlassForm className="max-w-lg" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(400); if (!read(v.sheet).ok) return { sheet: 'The other lab cannot read this.' }; tell({ title: 'A sample is on its way', description: v['lab.city'] }); setPage('runs') }}><h1 className="text-2xl font-semibold">Send a sample</h1><GlassAddressInput legend="The other lab" name="lab" required defaultValue={{ country: 'DE' }} suggested={['DE', 'FR']} /><GlassField name="sheet"><GlassFieldLabel>What is in it</GlassFieldLabel><GlassCodeEditor required lang="json" rows={4} placeholder="{ }" /></GlassField><GlassFormMessage /><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>}
        {page === 'room' && <><h1 className="mb-4 text-2xl font-semibold">Book the bath</h1><GlassBookingSlots aria-label="The bath" today="2026-10-15" min="2026-10-15" max="2026-12-31" slots={Object.values(free).flat()} loading={!free[month]} onMonthChange={(m) => { say('month ' + m); setMonth(m) }} value={slot} onValueChange={setSlot}>An hour each.</GlassBookingSlots>{slot && <GlassButton className="mt-4" onClick={() => { setFree((f) => ({ ...f, [slot.slice(0, 7)]: f[slot.slice(0, 7)].filter((s) => s !== slot) })); tell({ title: 'The bath is yours', description: slot.replace('T', ' at '), group: 'Instruments' }); setSlot(null) }}>Take {slot.slice(11)}</GlassButton>}</>}
      </div><GlassNotificationCenter className="w-full" items={news} onItemsChange={(x) => { say(`news ${x.length}/${x.filter((y) => !y.read).length}`); setNews(x) }} title="What happened" /></div></main>
      <GlassDialog open={del} onOpenChange={setDel}><GlassDialogContent><GlassDialogTitle>Delete {run?.name}?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const was = runs; setRuns(runs.filter((r) => r.id !== at)); setAt(runs.find((r) => r.id !== at)?.id ?? ''); toast('Run deleted', { action: { label: 'Undo', onAction: () => { setRuns(was); setAt(at) } } }) }}>Delete it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </GlassSidebarProvider>
  )
}
