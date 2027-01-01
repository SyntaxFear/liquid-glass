'use client'
// A genealogist's desk: a tree of people, what is known of one, their pictures, and the register to look them up in.
import { useEffect, useMemo, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSidebar, GlassSidebarContent, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { applyFilters, GlassFilters, type GlassFilter } from '@/components/liquid-glass/glass-filters'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const toast = createToaster()
const pic = (c: string, d: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 90 60"><rect width="90" height="60" fill="${c}"/><circle cx="45" cy="26" r="12" fill="${d}"/><path d="M20 60c4-22 46-22 50 0z" fill="${d}"/></svg>`)}`
type P = { id: string; name: string; born: number; place: string; kind: string; parent?: string }
const people: P[] = [['ilia', 'Ilia Lomidze', 1871, 'Telavi', 'Found'], ['ana', 'Ana Lomidze', 1899, 'Telavi', 'Found', 'ilia'], ['giorgi', 'Giorgi Lomidze', 1903, 'Tbilisi', 'Unsure', 'ilia'], ['nino', 'Nino Beridze', 1926, 'Tbilisi', 'Found', 'ana'], ['levan', 'Levan Beridze', 1931, 'Gori', 'Missing', 'ana'], ['mara', 'Mara Silva', 1958, 'Porto', 'Found', 'nino'], ['tomas', 'Tomás Silva', 1984, 'Porto', 'Found', 'mara']].map(([id, name, born, place, kind, parent]) => ({ id, name, born, place, kind, parent }) as P)
const fields: any[] = [{ id: 'name', label: 'Name' }, { id: 'kind', label: 'State', type: 'options', options: ['Found', 'Unsure', 'Missing'].map((value) => ({ value, label: value })) }, { id: 'born', label: 'Born', type: 'number' }]
const columns: any[] = [{ accessor: 'name', header: 'Name', sortable: true, cell: (r: any) => <button className="underline" onClick={() => r.open()}>{r.name}</button> }, { accessor: 'born', header: 'Born', sortable: true, align: 'end' }, { accessor: 'place', header: 'Place' }, { accessor: 'kind', header: 'State', sortable: true }]
const branch = (list: P[], of?: string): any[] => list.filter((p) => p.parent === of).map((p) => { const c = branch(list, p.id); return { value: p.id, label: p.name, ...(c.length ? { children: c } : {}) } })
export function App() {
  const [list, setList] = useState(people); const [at, setAt] = useState('Tree'); const [who, setWho] = useState<string>('ana'); const [loaded, setLoaded] = useState(''); const [tags, setTags] = useState<Record<string, string[]>>({ ana: ['teacher'] }); const [filters, setFilters] = useState<GlassFilter[]>([]); const [adding, setAdding] = useState(false); const [n, setN] = useState(0); const [open, setOpen] = useState<string[]>(['ilia', 'ana'])
  useEffect(() => { const t = setTimeout(() => setLoaded(who), 900); return () => clearTimeout(t) }, [who])
  const p = list.find((x) => x.id === who) ?? list[0]; const line: P[] = []; for (let x: P | undefined = p; x; x = list.find((y) => y.id === x!.parent)) line.unshift(x)
  const shown = useMemo(() => applyFilters(list, filters, fields), [list, filters]); const kids = list.filter((x) => x.parent === p.id)
  const go = (id: string) => { setWho(id); setAt('Tree') }
  const save = async (v: any) => { await new Promise((r) => setTimeout(r, 500)); if (!n) { setN(1); throw new Error('The archive does not answer.') } const id = `p${Date.now()}`; setList((l) => [...l, { id, name: v.name, born: +v.born, place: 'Porto', kind: 'Unsure', parent: p.id }]); setOpen((o) => [...o, p.id]); setAdding(false); toast(`${v.name} added`) }
  return <GlassSidebarProvider storageKey="kin" className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <GlassSidebar className="w-56"><GlassSidebarHeader><p className="px-3 py-2 font-semibold">Kin</p></GlassSidebarHeader><GlassSidebarContent aria-label="Kin"><GlassSidebarMenu>{['Tree', 'Register', 'Pictures'].map((x) => <GlassSidebarMenuItem key={x}><GlassSidebarMenuButton current={x === at} onClick={() => setAt(x)}>{x}</GlassSidebarMenuButton>{x === 'Register' && <GlassSidebarMenuBadge>{list.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
    <GlassSidebarInset><div className="grid grid-cols-[minmax(0,1fr)] gap-5 p-4"><div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="text-2xl font-semibold">{at}</h1></div>
      {at === 'Tree' && <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <GlassContextMenu><GlassContextMenuTrigger className="h-fit rounded-[20px]"><GlassTreeView aria-label="Family" items={branch(list)} value={who} onValueChange={(v: any) => v && setWho(v)} expanded={open} onExpandedChange={setOpen} className="h-80 w-full" /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => setAdding(true)}>Add a child</GlassMenuItem><GlassMenuItem onSelect={() => setOpen([])}>Fold all</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => setAt('Register')}>Show in the register</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
        <GlassPanel className="p-5"><GlassSkeleton loading={loaded !== who} label="Loading" fallback={<><GlassSkeleton className="w-1/2 text-2xl" /><GlassSkeleton lines={6} className="mt-3 text-sm" /></>}>
          <GlassBreadcrumb>{line.slice(0, -1).map((x) => <GlassBreadcrumbItem key={x.id} href={`#${x.id}`} onClick={(e: any) => (e.preventDefault(), setWho(x.id))}>{x.name}</GlassBreadcrumbItem>)}<GlassBreadcrumbItem>{p.name}</GlassBreadcrumbItem></GlassBreadcrumb>
          <h2 className="mt-3 text-xl font-semibold">{p.name}</h2>
          <GlassHoverCard><p className="my-3 text-[15px] leading-6">{kids.length ? 'Children: ' : 'No children known.'}{kids.map((k, i) => <span key={k.id}>{i > 0 && ', '}<GlassHoverCardTrigger href={`#${k.id}`} payload={k} onClick={(e: any) => (e.preventDefault(), setWho(k.id))}>{k.name}</GlassHoverCardTrigger></span>)}</p><GlassHoverCardContent>{(k: P) => <div className="flex items-center gap-3"><GlassAvatar name={k.name} size="lg" aria-hidden /><div><p className="font-semibold">{k.name}</p><p className="text-sm opacity-70">{k.born}, {k.place}</p></div></div>}</GlassHoverCardContent></GlassHoverCard>
          <GlassTimeline aria-label="Life" items={[{ id: 'b', title: 'Born', timeLabel: String(p.born), body: p.place }, { id: 's', title: 'School', timeLabel: String(p.born + 7) }, { id: 'm', title: 'Moved', timeLabel: String(p.born + 30), active: true }] as any} />
          <GlassField className="mt-4"><GlassFieldLabel>Notes</GlassFieldLabel><GlassTagsInput value={tags[who] ?? []} onValueChange={(t) => setTags((o) => ({ ...o, [who]: t }))} placeholder="Add a note" className="w-full" /></GlassField>
          <GlassCollapsible className="mt-3"><GlassCollapsibleTrigger>Sources</GlassCollapsibleTrigger><GlassCollapsibleContent><p className="text-sm">Church book of Telavi, page 114.</p></GlassCollapsibleContent></GlassCollapsible>
          <div className="mt-4"><GlassSoftButton onClick={() => setAdding(true)}>Add a child</GlassSoftButton></div></GlassSkeleton></GlassPanel></div>}
      {at === 'Register' && <><GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={list.length} /><GlassDataTable aria-label="People" columns={columns} data={shown.map((x) => ({ ...x, open: () => go(x.id) }))} filterable selectable pageSize={5} /></>}
      {at === 'Pictures' && <><GlassLightbox><div className="grid grid-cols-3 gap-3">{[['#c9b79c', '#5b4636'], ['#a3b18a', '#344e41'], ['#bcd', '#345']].map(([a, b], i) => <GlassLightboxImage key={a} src={pic(a, b)} width={900} height={600} alt={`Portrait ${i + 1}`} className="aspect-square" />)}</div></GlassLightbox><GlassCompareSlider before={<img src={pic('#ccc', '#777')} alt="As found" />} after={<img src={pic('#c9b79c', '#5b4636')} alt="Restored" />} beforeLabel="Found" afterLabel="Restored" className="aspect-[3/2] max-w-xl" /></>}
    </div></GlassSidebarInset>
    <GlassDialog open={adding} onOpenChange={setAdding}><GlassDialogContent><GlassDialogTitle>A child of {p.name}</GlassDialogTitle><GlassDialogDescription>What you know is enough.</GlassDialogDescription><GlassForm onSubmit={save}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /></GlassField><GlassField name="born"><GlassFieldLabel>Born</GlassFieldLabel><GlassInput required inputMode="numeric" className="w-full" /></GlassField><GlassFormMessage /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Add</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassToaster toaster={toast} title="Notes" /></GlassSidebarProvider>
}
