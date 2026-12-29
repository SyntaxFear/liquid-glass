import { useEffect, useMemo, useState } from 'react'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassSidebar, GlassSidebarContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger, GlassSidebarFooter } from '@/components/liquid-glass/glass-sidebar'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const say = (x: unknown) => { ((window as any).said ??= []).push(x) }
type File = { id: string; name: string; size: number; kind: string; children?: File[] }
const MB = 1e6
const first: File[] = [
  { id: 'photos', name: 'Photos', size: 0, kind: '', children: [{ id: 'kazbek', name: 'Kazbek at six.jpg', size: 1200 * MB, kind: 'Photos' }, { id: 'jeep', name: 'The jeep.jpg', size: 900 * MB, kind: 'Photos' }, { id: 'summer', name: 'Summer', size: 0, kind: '', children: [{ id: 'boat', name: 'Boat.mov', size: 22100 * MB, kind: 'Films' }, { id: 'pier', name: 'Pier.mov', size: 7700 * MB, kind: 'Films' }] }] },
  { id: 'letters', name: 'Letters', size: 0, kind: '', children: [{ id: 'ada', name: 'Letter to Ada.txt', size: 400 * MB, kind: 'Papers' }] },
  { id: 'map', name: 'Map of the lakes.pdf', size: 2400 * MB, kind: 'Papers' },
]
const all = (files: File[]): File[] => files.flatMap((f) => (f.children ? all(f.children) : [f]))
const sum = (f: File): number => (f.children ? f.children.reduce((n, c) => n + sum(c), 0) : f.size)
const without = (files: File[], ids: string[]): File[] => files.filter((f) => !ids.includes(f.id)).map((f) => (f.children ? { ...f, children: without(f.children, ids) } : f))
const words = (n: number) => `${(n / 1e9).toFixed(1)} GB`
const work = ({ signal, progress }: { signal: AbortSignal; progress: (n: number | null) => void }, name: string) => new Promise<Blob>((done, fail) => { let n = 0; const t = setInterval(() => { n += 0.1; progress(n); if (n >= 1) { clearInterval(t); if (name === 'Pier.mov' && !(window as any).tried) { (window as any).tried = 1; fail(new Error('gone')) } else done(new Blob(['x'])) } }, 90); signal.addEventListener('abort', () => { clearInterval(t); say('stopped ' + name); fail(signal.reason) }) })

export const Drive = () => {
  const [page, setPage] = useState<'files' | 'history'>('files'), [files, setFiles] = useState(first), [selected, setSelected] = useState<string[]>([]), [asks, setAsks] = useState(false), [query, setQuery] = useState('')
  const [log, setLog] = useState(() => Array.from({ length: 3000 }, (_, i) => ({ id: 3000 - i, text: `Ana opened file ${3000 - i}`, done: false }))), [list] = useState(createVirtualListController)
  const columns = useMemo<GlassTreeTableColumn<File>[]>(() => [
    { accessor: 'name', header: 'Name' }, { id: 'size', header: 'Size', align: 'end', width: 84, cell: (f) => words(sum(f)) },
    { id: 'get', header: 'Get', align: 'end', width: 60, cell: (f) => !f.children && <GlassDownloadButton variant="soft" iconOnly size="sm" label={`Download ${f.name}`} filename={f.name} onDownload={(d) => work(d, f.name)} onDownloaded={() => say('saved ' + f.name)} /> },
  ], [])
  const kinds = useMemo(() => { const m = new Map<string, number>(); for (const f of all(files)) m.set(f.kind, (m.get(f.kind) ?? 0) + f.size); return [...m].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value) }, [files])
  const found = useMemo(() => log.filter((l) => l.text.includes(query)), [log, query])
  useEffect(() => { list.scrollTo(0, { align: 'start' }) }, [query])
  const remove = async () => { await new Promise((y) => setTimeout(y, 200)); setFiles((f) => without(f, selected)); setLog((l) => [{ id: 9000 + l.length, text: `You deleted ${selected.length}`, done: false }, ...l]); toast({ title: `${selected.length} deleted` } as any); setSelected([]); setAsks(false) }
  return (
    <GlassSidebarProvider storageKey="drive-t" className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassToaster />
      <GlassSidebar className="w-60"><GlassSidebarContent><GlassSidebarMenu>{(['files', 'history'] as const).map((p) => <GlassSidebarMenuItem key={p}><GlassSidebarMenuButton current={p === page} onClick={() => setPage(p)}><Glyph name={p === 'files' ? 'file' : 'clock'} />{p === 'files' ? 'Files' : 'History'}</GlassSidebarMenuButton>{p === 'history' && <GlassSidebarMenuBadge>{log.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent>
        <GlassSidebarFooter><GlassStorageMeter size="sm" tube={false} legend={false} label="Used" max={64e9} data={kinds} /></GlassSidebarFooter></GlassSidebar>
      <GlassSidebarInset><div className="mx-auto max-w-3xl p-4 pb-24">
        <GlassPageHeader title={page === 'files' ? 'Files' : 'History'} back={<GlassSidebarTrigger />} actions={<GlassDownloadButton variant="soft" size="lg" label="Everything" pendingLabel="Packing" filename="all.zip" resetAfter={1500} onDownload={(d) => work({ ...d, progress: () => {} }, 'all.zip')} onDownloaded={() => say('saved all')} />} />
        {page === 'files' ? <div className="grid gap-5">
          <GlassStorageMeter label="Harbour" max={64e9} data={kinds} className="max-w-none" />
          <GlassTreeTable aria-label="Files" columns={columns} data={files} selectable selected={selected} onSelectedChange={setSelected} defaultExpanded={['photos']} icon={(f) => <Glyph name={f.children ? 'folder' as any : 'file'} />} />
          <GlassActionBar count={selected.length} onClear={() => setSelected([])}><GlassToolbarButton label="Delete" icon={<Glyph name="trash" />} destructive onSelect={() => setAsks(true)} /></GlassActionBar>
        </div> : <div className="grid gap-4">
          <div className="flex gap-2"><GlassInput aria-label="Find" value={query} onValueChange={setQuery} className="min-w-0 grow" /><GlassSoftButton size="lg" onClick={() => list.scrollTo(found.length - 1, { align: 'end' })}>To the first</GlassSoftButton></div>
          <GlassVirtualList aria-label="History" items={found} itemKey={(l) => l.id} controller={list} className="h-96" empty="Nothing found">{(l) => <GlassItem title={l.text} meta={l.done ? 'Read' : `#${l.id}`} description={l.id % 7 ? undefined : 'From the phone, in the evening'} onClick={() => setLog((a) => a.map((x) => (x === l ? { ...l, done: !l.done } : x)))} actions={<GlassSoftButton size="sm" variant="bare" iconOnly aria-label={`Forget ${l.id}`} onClick={() => setLog((a) => a.filter((x) => x.id !== l.id))}><Glyph name="trash" /></GlassSoftButton>} />}</GlassVirtualList>
        </div>}
      </div></GlassSidebarInset>
      <GlassDialog alert open={asks} onOpenChange={setAsks}><GlassDialogContent><GlassDialogTitle>Delete {selected.length}?</GlassDialogTitle><GlassDialogDescription>They are gone for good.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="destructive" action={remove as any} onClick={(e: any) => { e.preventDefault(); void remove() }}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </GlassSidebarProvider>
  )
}
