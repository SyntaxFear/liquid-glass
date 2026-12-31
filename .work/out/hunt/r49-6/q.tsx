'use client'
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetBody } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
const w = globalThis as any; w.L = []; const log = (s: string) => () => { w.L.push(s) }
const Bar = () => { const [tab, set] = useState('home'); return <div className="fixed inset-x-0 bottom-0 flex justify-center p-4"><GlassTabBar aria-label="Sections" value={tab} onValueChange={(v: string) => { set(v); w.L.push('tab ' + v) }} items={[{ value: 'home', label: 'Home', icon: <b>H</b> }, { value: 'me', label: 'Me', icon: <b>M</b> }]} /></div> }
const Rows = ({ n }: { n: number }) => <div className="mt-4 grid gap-3">{Array.from({ length: n }, (_, i) => <button type="button" key={i} onClick={log('row ' + i)} className="h-24 rounded-2xl bg-black/5 p-4 text-start">Row {i + 1}</button>)}</div>
const Head = ({ title, sheet }: { title: string; sheet?: boolean }) => {
  const [kind, setKind] = useState<string | null>(null); const [q, setQ] = useState('')
  return <GlassPageHeader title={title} level={sheet ? 3 : 1} description="Six days on foot." back={<GlassPageHeaderBack asChild><button type="button" onClick={log('back')}>Trips</button></GlassPageHeaderBack>}
    actions={<><GlassMenu><GlassMenuTrigger aria-label="More">…</GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={log('rename')}>Rename</GlassMenuItem><GlassMenuItem onSelect={log('delete')}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu><GlassSoftButton size="lg" variant="solid" onClick={log('book')}>Book</GlassSoftButton></>}>
    <GlassInput aria-label="Search" type="search" value={q} onChange={(e: any) => setQ(e.target.value)} className="w-full" /><GlassChipGroup aria-label="Kind" className="mt-3">{['Hills', 'Water', 'Towns'].map((k) => <GlassChip key={k} pressed={kind === k} onPressedChange={(on: boolean) => { setKind(on ? k : null); w.L.push(k + on) }}>{k}</GlassChip>)}</GlassChipGroup>
  </GlassPageHeader>
}
export const App = () => <><main className="px-4 pb-28"><Head title="Svaneti" /><Rows n={14} /></main><Bar /></>
export const InSheet = () => <main className="p-4"><GlassSheet onOpenChange={(o: boolean) => w.L.push('sheet ' + o)}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent aria-label="Trip"><GlassSheetBody><Head title="Svaneti" sheet /><Rows n={12} /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
const text = (s: string) => `data:text/plain,${encodeURIComponent(s)}`
const files = [{ name: 'One.txt', size: 20, src: text('one\n'.repeat(80)) }, { name: 'Two.txt', size: 20, src: text('two') }, { name: 'Form.plan', size: 20, content: <div className="p-4"><div className="h-[500px]">A form of ours</div><label>Note <input data-note="" className="h-10 w-full rounded bg-white/50 px-2" /></label><button type="button" data-save="" onClick={log('save')} className="mt-3 h-10 w-full rounded bg-white/50">Save</button></div> }]
export const Look = () => {
  const [ask, setAsk] = useState(false); const [all, setAll] = useState(files)
  return <main className="p-4"><GlassSheet onOpenChange={(o: boolean) => w.L.push('sheet ' + o)}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Files</GlassSheetTitle>
    <GlassQuickLook files={all} actions={(file: any) => <><GlassShareSheet><GlassShareSheetTrigger asChild><GlassSoftButton size="lg" variant="bare" iconOnly aria-label="Share">S</GlassSoftButton></GlassShareSheetTrigger><GlassShareSheetContent title={file.name} url="https://a.example/x"><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Print" onSelect={log('print')} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" variant="bare" iconOnly aria-label="More">…</GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => setAsk(true)}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Delete {file.name}?</GlassDialogTitle><GlassButton onClick={() => { setAll(all.filter((f) => f !== file)); setAsk(false) }}>Yes, delete</GlassButton></GlassDialogContent></GlassDialog></>}>
      <div className="flex flex-wrap gap-2">{all.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook></GlassSheetContent></GlassSheet></main>
}
export const Pay = () => { // a result in a sheet, over the whole way of paying
  const [open, set] = useState(false); const [kind, setKind] = useState<'pending' | 'error' | 'done'>('pending'); const [n, setN] = useState(0)
  const pay = () => { setKind('pending'); setTimeout(() => { setN((k) => k + 1); setKind(n ? 'done' : 'error') }, 1200) }
  return <main className="p-4"><GlassButton onClick={() => { set(true); pay() }}>Pay</GlassButton>{['Sheet', 'Dialog'].map((k) => null)}
    <GlassSheet open={open} onOpenChange={(o: boolean) => { w.L.push('sheet ' + o); set(o) }}><GlassSheetContent aria-label="Payment"><GlassResultPage size="md" level={2} kind={kind} title={kind === 'pending' ? 'Waiting for your bank' : kind === 'error' ? 'Your card was refused' : 'Paid'} actions={kind === 'pending' ? undefined : kind === 'error' ? <><GlassResultPageAction onClick={pay}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => set(false)}>Not now</GlassResultPageAction></> : <GlassResultPageAction onClick={() => set(false)}>Close</GlassResultPageAction>}>{kind === 'pending' ? 'Leave this open.' : 'Your bank can say why.'}</GlassResultPage></GlassSheetContent></GlassSheet></main>
}
export const Whole = () => <><main className="px-4 pb-28"><GlassResultPage kind="done" title="You are going to Svaneti" actions={<><GlassResultPageAction onClick={log('trips')}>To my trips</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={log('again')}>Once more</GlassResultPageAction></>}>The tickets are on their way.</GlassResultPage><Rows n={6} /></main><Bar /></>
