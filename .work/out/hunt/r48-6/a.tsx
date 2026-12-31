import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const Dot = () => <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" /></svg>

const BEGIN: any[] = [
  { id: 'a', author: 'Ana', body: 'The bridge is closed until May.', likes: 2 }, { id: 'b', parentId: 'a', author: 'Mina', body: 'How long is that?', mine: true, likes: 1 },
  { id: 'c', parentId: 'a', author: 'Kwame', body: 'You see the lake.', likes: 9 }, { id: 'd', author: 'Mina', body: 'I bring breakfast.', mine: true, likes: 5 }, { id: 'e', author: 'Tomas', body: 'Bicycles?', likes: 0 }]
/** Comments under an article: an order chosen by a select, deleted with an Undo in a toast, a report in a dialog, more that fails once. */
export function Article() {
  const [toast] = useState(() => createToaster()); const [list, setList] = useState(BEGIN); const [sort, setSort] = useState<string | null>('old'); const [report, setReport] = useState<any>(null); const n = useRef(0); const tries = useRef(0); const [more, setMore] = useState(true)
  const change = (id: string, part: object) => setList((all) => all.map((o) => (o.id === id ? { ...o, ...part } : o)))
  const tree = toCommentTree(list); const shown = sort === 'top' ? [...tree].sort((a, b) => (b.likes ?? 0) - (a.likes ?? 0)) : sort === 'new' ? [...tree].reverse() : tree
  return <main className="flex w-full max-w-lg flex-col gap-4">
    <GlassSelect label="Order" value={sort} onValueChange={setSort} options={[{ value: 'old', label: 'Oldest' }, { value: 'new', label: 'Newest' }, { value: 'top', label: 'Most liked' }]} />
    <GlassPanel className="p-5"><GlassCommentThread aria-label="Comments" comments={shown}
      onSend={async (body, to) => { log('send', body, to?.id ?? null); await wait(300); if (n.current++ % 2 === 0) throw new Error('no net'); setList((all) => [...all, { id: 'n' + n.current, parentId: to?.id, author: 'Mina', body, mine: true }]) }}
      onLike={(c, liked) => { log('like', c.id, liked); change(c.id, { liked, likes: (c.likes ?? 0) + (liked ? 1 : -1) }) }}
      onEdit={async (c, body) => { log('edit', c.id, body); await wait(200); change(c.id, { body, edited: true }) }}
      onRemove={(c) => { log('remove', c.id); const was = list; setList((all) => all.filter((o) => o.id !== c.id)); toast('Comment deleted', { action: { label: 'Undo', onAction: () => { log('undo', c.id); setList(was) } } } as any) }}
      menu={(c) => <GlassMenuItem onSelect={() => { log('report', c.id); setReport(c) }}>Report</GlassMenuItem>}
      onLoadMore={more ? async () => { log('more'); await wait(300); if (tries.current++ === 0) throw new Error('x'); setList((all) => [...all, { id: 'f' + tries.current, author: 'Farah', body: 'Late one' }]); setMore(false) } : undefined} /></GlassPanel>
    <GlassDialog open={!!report} onOpenChange={(o) => !o && setReport(null)}><GlassDialogContent><GlassDialogTitle>Report {report?.author}</GlassDialogTitle><GlassDialogDescription>We read each one.</GlassDialogDescription><GlassTextarea aria-label="Why" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { log('sent', report?.id); toast('Thank you') }}>Send</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster toaster={toast} side="bottom" />
  </main>
}

const APPS = ['Mail', 'Calendar', 'Notes', 'Files']
/** A window with a dock, where a bar for chosen files and toasts come at the same edge, an app switcher that chooses the same app, a sheet with its settings. */
export function Desk() {
  const [toast] = useState(() => createToaster()); const [app, setApp] = useState<string>('Files'); const [open, setOpen] = useState<string[]>(['Files']); const [files, setFiles] = useState(['One', 'Two', 'Three', 'Four']); const [on, setOn] = useState<string[]>([]); const [set, setSet] = useState(false); const [bin, setBin] = useState(0)
  const go = (a: string) => { log('go', a); setApp(a); setOpen((s) => (s.includes(a) ? s : [...s, a])) }
  return <main className="min-h-[60rem] w-full">
    <GlassAppSwitcher apps={[...APPS, 'Maps'].map((a) => ({ value: a, label: a }))} value={app} onValueChange={(a) => go(a)} />
    <h1>{app}</h1>
    {app === 'Files' && <ul>{files.map((f) => <li key={f}><label><input type="checkbox" checked={on.includes(f)} onChange={() => setOn((s) => (s.includes(f) ? s.filter((x) => x !== f) : [...s, f]))} />{f}</label></li>)}</ul>}
    <GlassActionBar className="fixed inset-x-0" count={on.length} onClear={() => { log('clear'); setOn([]) }}><GlassToolbarButton label="Delete" icon={<Dot />} onSelect={() => { const was = files; const gone = on; log('del', gone.length); setFiles((s) => s.filter((f) => !gone.includes(f))); setBin((b) => b + gone.length); setOn([]); toast(gone.length + ' deleted', { action: { label: 'Undo', onAction: () => { log('undo'); setFiles(was); setBin((b) => b - gone.length) } } } as any) }} /></GlassActionBar>
    <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]" hidden={on.length > 0}>
      {APPS.map((a) => <GlassDockItem key={a} label={a} icon={<Dot />} running={open.includes(a)} aria-current={app === a ? 'page' : undefined} onSelect={() => { if (open.includes(a)) return void go(a); return wait(500).then(() => go(a)) }} />)}
      {open.filter((a) => !APPS.includes(a)).map((a) => <GlassDockItem key={a} label={a} icon={<Dot />} running onSelect={() => { log('quit', a); setOpen((s) => s.filter((x) => x !== a)); setApp('Mail') }} />)}
      <GlassDockSeparator />
      <GlassDockItem label="Settings" icon={<Dot />} onSelect={() => setSet(true)} />
      <GlassDockItem label="Bin" icon={<Dot />} badge={bin} badgeLabel={(n) => n + ' in it'} onSelect={() => { log('empty'); setBin(0) }} disabled={!bin} />
    </GlassDock>
    <GlassSheet open={set} onOpenChange={setSet}><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><GlassInput aria-label="Name" /></GlassSheetContent></GlassSheet>
    <GlassToaster toaster={toast} side="bottom" align="center" />
  </main>
}

const MONEY = { month: [['Salary', 'Budget', 3200], ['Side', 'Budget', 400], ['Budget', 'Rent', 1400], ['Budget', 'Food', 620], ['Budget', 'Savings', 1580]], year: [['Salary', 'Budget', 38400], ['Budget', 'Rent', 16800], ['Budget', 'Food', 7000], ['Budget', 'Holiday', 3000], ['Budget', 'Savings', 11600]] } as any
/** Money of a month or a year: a table under it reads the same flow, a number changes one, a tab goes away and comes back. */
export function Money() {
  const [span, setSpan] = useState<any>('month'); const [tab, setTab] = useState<any>('flow'); const [read, setRead] = useState<any>(null); const [rent, setRent] = useState<number | null>(1400)
  const data = MONEY[span].map(([from, to, value]: any) => ({ from, to, value: to === 'Rent' && span === 'month' ? rent : value }))
  return <main className="flex w-full max-w-2xl flex-col gap-4">
    <GlassTabs aria-label="View" options={[{ value: 'flow', label: 'Flow' }, { value: 'note', label: 'Notes' }]} value={tab} onValueChange={setTab} />
    <GlassToggleGroup aria-label="Span" value={span} deselectable={false} onValueChange={(v) => v && setSpan(v)}><GlassToggleGroupItem value="month">Month</GlassToggleGroupItem><GlassToggleGroupItem value="year">Year</GlassToggleGroupItem></GlassToggleGroup>
    <GlassNumberInput label="Rent" value={rent} onValueChange={(v: any) => setRent(v)} min={0} step={100} />
    {tab === 'flow' ? <><GlassSankeyChart aria-label="Money" data={data} active={read} onActiveChange={(a) => { log('read', a); setRead(a) }} />
      <GlassTable><GlassTableBody>{data.map((f: any, i: number) => <GlassTableRow key={i} selected={read === i} onClick={() => setRead(read === i ? null : i)}><GlassTableCell>{f.from} to {f.to}</GlassTableCell><GlassTableCell numeric>{f.value}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></> : <p>Notes</p>}
    <output data-v="">{String(read)}</output>
  </main>
}

/** An app whose island tells of an upload and a ride one ends by a slide; a banner over the page at the same edge; what ends comes again. */
export function Ride() {
  const [acts, setActs] = useState<string[]>([]); const [sent, setSent] = useState(20); const [ex, setEx] = useState<string | null>(null); const [ask, setAsk] = useState(false); const [news, setNews] = useState(false); const tries = useRef(0)
  useEffect(() => { if (!acts.includes('up') || sent >= 100) return; const t = setInterval(() => setSent((s) => Math.min(100, s + 7)), 400); return () => clearInterval(t) }, [acts, sent])
  const end = (id: string) => setActs((s) => s.filter((x) => x !== id))
  return <main className="w-full pt-24">
    <GlassBanner sticky open={news} onOpenChange={(o) => { log('news', o); setNews(o) }} dismissible action={<GlassBannerAction onClick={() => setAsk(true)}>Look</GlassBannerAction>}>Rides are free today</GlassBanner>
    <GlassDynamicIsland className="fixed inset-x-0 top-4 z-40" expanded={ex} onExpandedChange={(e) => { log('ex', e); setEx(e) }} activities={acts.map((id) => id === 'ride' ? { id, label: 'Ride', leading: <Dot />, trailing: '4 min', content: <div className="flex flex-col gap-3"><p>Your car is near</p><GlassSlideToConfirm errorLabel="Try once more" onConfirm={async () => { log('slid'); await wait(400); if (tries.current++ % 2 === 0) throw new Error('no'); end('ride') }}>Slide to cancel</GlassSlideToConfirm><GlassSoftButton onClick={() => setAsk(true)}>Write to the driver</GlassSoftButton></div> }
      : { id, label: 'Upload', leading: <Dot />, trailing: sent + '%', content: <div className="flex items-center gap-3"><GlassProgressCircle value={sent} label="Upload" /><GlassSoftButton onClick={() => { log('stop'); end('up') }}>Stop</GlassSoftButton></div> })} />
    <div className="flex flex-wrap gap-2"><GlassButton onClick={() => setActs((s) => [...s.filter((x) => x !== 'ride'), 'ride'])}>Ride</GlassButton><GlassButton onClick={() => { setSent(20); setActs((s) => [...s.filter((x) => x !== 'up'), 'up']) }}>Send file</GlassButton><GlassButton onClick={() => setNews(true)}>News</GlassButton><GlassButton onClick={() => setEx('ride')}>Open ride</GlassButton></div>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Message</GlassDialogTitle><GlassInput aria-label="Words" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <div className="h-[80rem]" />
  </main>
}
