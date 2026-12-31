import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const D = (d: string) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={d} /></svg>
const ICONS = [
  { name: 'pen', icon: D('M4 20 16 8l3 3L7 23z'), group: 'Work', keywords: ['write'] }, { name: 'camera', icon: D('M3 8h4l2-3h6l2 3h4v11H3z'), group: 'Work' }, { name: 'chart', icon: D('M4 20V10m6 10V4m6 16v-7'), group: 'Work' }, { name: 'globe', icon: D('M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18'), group: 'Places' }, { name: 'map-pin', icon: D('M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z'), group: 'Places' }, { name: 'ball', icon: D('M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18'), group: 'Leisure' }]
const iconOf = (n?: string | null) => ICONS.find((i) => i.name === n)?.icon
type Row = { name: string; region: string; votes: number; turnout: number | null; lead: number; year: number }
const TOWNS: [string, string][] = [['Harbour', 'Coast'], ['Lighthouse Point', 'Coast'], ['Saltmarsh', 'Coast'], ['Old Mill', 'Hills'], ['Stonebridge', 'Hills'], ['Upper Valley', 'Hills'], ['Station', 'City'], ['Market', 'City'], ['University', 'City'], ['Docks', 'City']]
const load = async (n: number): Promise<Row[]> => { await wait(600); if (n === 2) throw new Error('down'); const k = n > 2 ? n - 1 : n; return TOWNS.map(([name, region], i) => ({ name, region, votes: k === 0 && i > 5 ? 0 : 800 * ((i * 7 + k * 3) % 11 + 1), turnout: k === 0 && i > 5 ? null : 40 + ((i * 13 + k * 5) % 45), lead: ((i * 17 + k * 7) % 40) - 18, year: 1 })) }
type Person = { value: string; label: string; description: string; boss: string | null; icon?: string }
const PEOPLE: Person[] = [{ value: 'nino', label: 'Nino Kapanadze', description: 'Editor', boss: null }, { value: 'tom', label: 'Tom Hale', description: 'News', boss: 'nino', icon: 'pen' }, { value: 'ira', label: 'Ira Volkova', description: 'Pictures', boss: 'nino', icon: 'camera' }, { value: 'sam', label: 'Sam Okoro', description: 'Politics', boss: 'tom' }, { value: 'bea', label: 'Bea Lindqvist', description: 'Courts', boss: 'tom' }, { value: 'leo', label: 'Leo Marchetti', description: 'Photographer', boss: 'ira' }]
const tree = (all: Person[], boss: string | null): GlassOrgItem[] => all.filter((p) => p.boss === boss).map((p) => ({ value: p.value, label: p.label, description: p.description, icon: iconOf(p.icon), children: tree(all, p.value) }))
const nf = new Intl.NumberFormat('en-US')

export function News() {
  const [page, setPage] = useState('night'), [dark, setDark] = useState(false)
  return (
    <GlassSidebarProvider storageKey="news" className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassToaster /><Theme dark={dark} />
      <GlassSidebar><GlassSidebarContent aria-label="Main"><GlassSidebarMenu>{[['night', 'Election night', 'chart'], ['desk', 'The desk', 'pen'], ['front', 'Front page', 'camera'], ['proof', 'Proofs', 'map-pin']].map(([v, l, i]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton href={'#' + v} current={page === v} onClick={(e) => { e.preventDefault(); setPage(v) }}>{iconOf(i)}{l}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
      <GlassSidebarInset className="min-w-0 p-4 md:p-6">
        <div className="mb-4 flex items-center gap-3"><GlassSidebarTrigger /><span className="flex-1" /><GlassButton size="sm" onClick={() => setDark(!dark)}>Theme</GlassButton></div>
        {page === 'night' && <Night />}{page === 'desk' && <Desk />}{page === 'front' && <Front />}{page === 'proof' && <Proof />}
      </GlassSidebarInset>
    </GlassSidebarProvider>
  )
}
function Theme({ dark }: { dark: boolean }) { useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark]); return null }
function Night() {
  const [n, setN] = useState(0), [rows, setRows] = useState<Row[] | null>(null), [failed, setFailed] = useState(false), [region, setRegion] = useState<string>('all'), [by, setBy] = useState<'map' | 'plot'>('map'), [tile, setTile] = useState<number | null>(null), [open, setOpen] = useState<Row | null>(null), [dot, setDot] = useState<number | null>(null)
  useEffect(() => { let on = true; load(n).then((r) => { if (on) { setRows(r); setFailed(false) } }, () => on && setFailed(true)); return () => { on = false } }, [n])
  const mine = useMemo(() => (rows ?? []).filter((r) => region === 'all' || r.region === region), [rows, region])
  const groups = [...new Set(mine.map((r) => r.region))].map((g) => ({ label: g, children: mine.filter((r) => r.region === g).map((r) => ({ label: r.name, value: r.votes })) }))
  const flat = groups.flatMap((g) => g.children)
  return <>
    <div className="mb-4 flex flex-wrap items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Election night</h1><GlassSelect aria-label="Region" value={region} onValueChange={(v) => setRegion(v!)} options={[{ value: 'all', label: 'Everywhere' }, ...['Coast', 'Hills', 'City'].map((v) => ({ value: v, label: v }))]} /><GlassButton onClick={() => setN(n + 1)}>Next count</GlassButton></div>
    {failed && <GlassAlert tone="red" className="mb-4" title="The count did not come through" actions={<GlassAlertAction onClick={() => setN(n + 1)}>Try again</GlassAlertAction>} />}
    <GlassTabs aria-label="View" value={by} onValueChange={setBy} options={[{ value: 'map', label: 'Votes' }, { value: 'plot', label: 'Turnout' }]} />
    <div className="mt-4" onClick={by === 'map' ? () => { if (tile !== null && flat[tile]) { say('press', flat[tile].label); setOpen(mine.find((r) => r.name === flat[tile].label)!) } } : undefined}>
      {!rows ? <GlassSkeleton shape="block" className="h-80 w-full" /> : by === 'map' ? <GlassTreemap aria-label="Votes counted" data={groups} valueLabel="Votes" active={tile} onActiveChange={(a) => { say('tile', a); setTile(a) }} />
        : <GlassScatterPlot aria-label="Turnout and lead" data={mine} x="turnout" xLabel="Turnout" xFormat={(v) => `${v}%`} y="lead" yLabel="Lead" size="votes" sizeLabel="Votes" label="name" group="region" groups={[{ key: 'Coast' }, { key: 'Hills' }, { key: 'City' }]} active={dot} onActiveChange={setDot} />}
    </div>
    {by === 'plot' && <div className="mt-4 flex items-center gap-3"><p data-dot className="flex-1">{dot !== null && mine[dot] ? mine[dot].name : 'Point at a district'}</p></div>}
    <GlassSheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}><GlassSheetContent><GlassSheetTitle>{open?.name}</GlassSheetTitle><GlassSheetBody><p>{open && nf.format(open.votes)} votes counted</p><GlassScatterPlot aria-label="In its region" data={mine.filter((r) => r.region === open?.region)} x="turnout" xLabel="Turnout" y="lead" yLabel="Lead" label="name" height={220} defaultActive={0} /></GlassSheetBody></GlassSheetContent></GlassSheet>
  </>
}
function Desk() {
  const [all, setAll] = useState<Person[] | null>(null), [who, setWho] = useState<string | null>(null), [open, setOpen] = useState<string[]>(['nino', 'tom', 'ira']), [add, setAdd] = useState(false), next = useRef(1)
  useEffect(() => { const t = setTimeout(() => setAll(PEOPLE), 500); return () => clearTimeout(t) }, [])
  const items = useMemo(() => tree(all ?? [], null), [all]), one = all?.find((p) => p.value === who), change = (c: Partial<Person>) => setAll((a) => a!.map((p) => (p.value === who ? { ...p, ...c } : p)))
  const under = (v: string): string[] => all!.filter((p) => p.boss === v).flatMap((p) => [p.value, ...under(p.value)])
  const remove = () => { const before = all!; const gone = one!; setAll(before.filter((p) => p !== gone).map((p) => (p.boss === gone.value ? { ...p, boss: gone.boss } : p))); setWho(null); toast(`${gone.label} left`, { action: { label: 'Undo', onAction: () => { setAll(before); setWho(gone.value) } } }) }
  return <>
    <div className="mb-4 flex items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">The desk</h1><GlassButton onClick={() => setAdd(true)}>Add</GlassButton></div>
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <GlassOrgChart aria-label="The desk" items={items} value={who} onValueChange={(v) => { say('who', v); setWho(v) }} expanded={open} onExpandedChange={(e) => { say('open', e); setOpen(e) }} empty="Nobody yet" />
      {one && <GlassPanel className="flex flex-col gap-4 p-4"><h2 className="text-[17px] font-semibold">{one.label}</h2>
        <div className="flex items-center gap-3"><GlassIconPicker aria-label="Icon" icons={ICONS} value={one.icon ?? null} onValueChange={(v) => { say('icon', v); change({ icon: v ?? undefined }) }} /><span className="text-sm">Icon in place of the picture</span></div>
        <GlassInput aria-label="Role" value={one.description} onChange={(e) => change({ description: e.target.value })} className="w-full" />
        {one.boss && <GlassSelect label="Reports to" className="w-full" value={one.boss} onValueChange={(v) => { change({ boss: v }); setOpen((o) => [...new Set([...o, v!])]) }} options={all!.filter((p) => p !== one && !under(one.value).includes(p.value)).map((p) => ({ value: p.value, label: p.label }))} />}
        {one.boss && <GlassButton onClick={remove}>Remove</GlassButton>}</GlassPanel>}
    </div>
    <GlassDialog open={add} onOpenChange={setAdd}><GlassDialogContent><GlassDialogTitle>Somebody new</GlassDialogTitle>
      <GlassForm onSubmit={async (v: any) => { say('send', v); await wait(500); if (v.name === 'Tom Hale') return { name: 'He is here already.' }; const id = 'new' + next.current++; setAll((a) => [...a!, { value: id, label: v.name, description: v.role || 'New', boss: who ?? 'nino', icon: v.icon }]); setOpen((o) => [...o, who ?? 'nino']); setWho(id); setAdd(false) }}>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who is it?</GlassFieldError><GlassFieldError /></GlassField>
        <GlassField name="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker icons={ICONS} required /><GlassFieldError match="valueMissing">Choose an icon.</GlassFieldError></GlassField>
        <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Add</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
  </>
}
const PHOTO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><path fill="#7cc4ea" d="M0 0h900v600H0z"/><circle cx="700" cy="140" r="60" fill="#ffd34d"/><path fill="#2f7d5f" d="M0 420 300 200l250 230 150-90 200 120v140H0z"/><path fill="#c0392b" d="M120 380h60v120h-60z"/></svg>')}`
const START = { title: 'A long night, and a close one', font: 'Georgia' as string | null, at: { x: 50, y: 50 }, icon: 'globe' as string | null }
function Front() {
  const [f, setF] = useState(START), [saved, setSaved] = useState(START), [past, setPast] = useState<(typeof START)[]>([]), [busy, setBusy] = useState(false), tries = useRef(0)
  const set = (c: Partial<typeof START>) => { setPast((p) => [...p, f]); setF({ ...f, ...c }) }
  const save = async () => { setBusy(true); await wait(700); setBusy(false); if (!tries.current++) return void toast('Not saved: the press room did not answer'); setSaved(f); toast('Sent to the press room') }
  return <>
    <div className="mb-4 flex flex-wrap items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Front page</h1><GlassButton disabled={!past.length} onClick={() => { setF(past.at(-1)!); setPast(past.slice(0, -1)) }}>Undo</GlassButton><GlassButton disabled={f === saved || busy} onClick={save}>{busy ? 'Sending' : 'Send'}</GlassButton></div>
    <div className="grid items-start gap-6 md:grid-cols-[1fr_20rem]">
      <article data-paper className="overflow-hidden rounded-[20px] border border-black/10 bg-white p-5 dark:border-white/12 dark:bg-[#1c1d20]"><p className="flex items-center gap-2 text-sm">{iconOf(f.icon)} The Harbour Post</p><h2 className="my-3 text-3xl font-semibold" style={{ fontFamily: f.font ?? undefined }}>{f.title}</h2><img alt="" src={PHOTO} className="h-40 w-full object-cover" style={{ objectPosition: `${f.at.x}% ${100 - f.at.y}%` }} /></article>
      <div className="flex flex-col gap-5">
        <GlassField><GlassFieldLabel>Headline font</GlassFieldLabel><GlassFontPicker className="w-full" suggested={['Georgia', 'Palatino']} value={f.font} onValueChange={(v) => { say('font', v); set({ font: v }) }} /></GlassField>
        <GlassField><GlassFieldLabel>Sign of the section</GlassFieldLabel><GlassIconPicker icons={ICONS} value={f.icon} onValueChange={(v) => { say('icon', v); set({ icon: v }) }} /></GlassField>
        <GlassXYPad aria-label="Middle of the picture" className="w-full" x={{ label: 'Across', format: (v) => `${v}%` }} y={{ label: 'Up', format: (v) => `${v}%` }} value={f.at} onValueChange={(at) => setF((o) => ({ ...o, at }))} onValueCommit={(at) => { say('commit', at); setPast((p) => [...p, { ...f, at: f.at }]) }} />
      </div>
    </div>
  </>
}
function Proof() {
  const [src, setSrc] = useState<string | null>('/guide.pdf'), [page, setPage] = useState(1), [pages, setPages] = useState(0), [notes, setNotes] = useState<Record<number, string>>({}), [note, setNote] = useState(false), [ok, setOk] = useState(false)
  return <>
    <div className="mb-4 flex flex-wrap items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Proofs</h1><GlassSelect aria-label="Proof" value={src} onValueChange={(v) => { setSrc(v); setPage(1); setPages(0) }} options={[{ value: '/guide.pdf', label: 'Travel section' }, { value: '/sports.pdf', label: 'Sports' }]} /></div>
    <div className="flex flex-col gap-4 md:flex-row"><GlassPdfViewer src={src} load={openPdf} page={page} onPageChange={(p) => { say('page', p); setPage(p) }} onLoad={(d) => setPages(d.numPages)} onError={() => say('pdf error')} aria-label="The proof" className="h-[34rem] md:flex-1" actions={<GlassToolbarButton label="Note" icon={iconOf('pen')} onSelect={() => setNote(true)} />} />
      <div className="md:w-60"><p data-at>Sheet {page} of {pages}</p><ul>{Object.entries(notes).map(([n, t]) => <li key={n}><button className="underline" onClick={() => setPage(+n)}>{n}: {t}</button></li>)}</ul><GlassButton className="mt-3" disabled={!pages} onClick={() => setOk(true)}>{ok ? 'Passed' : 'Pass it'}</GlassButton></div></div>
    <GlassDialog open={note} onOpenChange={setNote}><GlassDialogContent><GlassDialogTitle>Note on sheet {page}</GlassDialogTitle><GlassDialogDescription>The writer sees it at once.</GlassDialogDescription><GlassForm onSubmit={async (v: any) => { await wait(400); setNotes({ ...notes, [page]: v.text }); setNote(false) }}><GlassField name="text"><GlassFieldLabel>Note</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write something.</GlassFieldError></GlassField><GlassFormMessage /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Save</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
  </>
}
