'use client'
// A newsroom's desk: sections, stories late, a story written, its picture cut, the front page put in order, published (fails once).
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField, type GlassFilterMatch } from '@/components/liquid-glass/glass-filters'
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#f6b38b"/><circle cx="800" cy="300" r="120" fill="#fff1c9"/><path d="M0 500h1200v300H0z" fill="#2f6f8f"/></svg>')}`
type Story = { id: string; title: string; section: string; status: 'Draft' | 'Review' | 'Live'; words: number; body: string; due: string | null }
const S = ['city', 'courts', 'sport', 'culture']
const start: Story[] = Array.from({ length: 18 }, (_, i) => ({ id: `s${i}`, title: ['Harbour bridge shut', 'New tram line', 'Cup final tonight', 'Old cinema saved'][i % 4] + ` ${i + 1}`, section: S[i % 4], status: (['Draft', 'Review', 'Live'] as const)[i % 3], words: 120 + i * 37, body: `<p>The first line of story ${i + 1}.</p>`, due: null }))
const TONE = { Draft: 'neutral', Review: 'orange', Live: 'green' } as const
const fields: GlassFilterField<Story>[] = [{ id: 'title', label: 'Title' }, { id: 'status', label: 'Status', type: 'options', options: ['Draft', 'Review', 'Live'].map((v) => ({ value: v, label: v })) }, { id: 'words', label: 'Words', type: 'number' }]
export function App() {
  const [all, setAll] = useState<Story[] | null>(null)
  const [section, setSection] = useState<string | null>('all')
  const [tab, setTab] = useState('stories')
  const [open, setOpen] = useState<string | null>(null)
  const [filters, setFilters] = useState<GlassFilter[]>([])
  const [match, setMatch] = useState<GlassFilterMatch>('all')
  const [picked, setPicked] = useState<string[]>([])
  const [photo, setPhoto] = useState<string | null>(null)
  const [cut, setCut] = useState<string | null>(null)
  const [front, setFront] = useState<{ value: string; label: string }[]>([])
  const [dark, setDark] = useState(false)
  const failed = useRef(false)
  const cropper = useRef<GlassImageCropperHandle>(null)
  useEffect(() => { const t = setTimeout(() => setAll(start), 700); return () => clearTimeout(t) }, [])
  const mine = useMemo(() => (all ?? []).filter((s) => section === 'all' || section === 'local' ? section === 'all' || ['city', 'courts'].includes(s.section) : s.section === section), [all, section])
  const shown = useMemo(() => applyFilters(mine, filters, fields, match), [mine, filters, match])
  const story = all?.find((s) => s.id === open) ?? null
  const put = (id: string, now: Partial<Story>) => setAll((a) => a!.map((s) => (s.id === id ? { ...s, ...now } : s)))
  const count = (x: string) => all?.filter((s) => s.section === x).length
  const publish = async (how: string) => {
    await wait(500)
    if (!failed.current) { failed.current = true; toast.error('The server did not answer'); throw new Error('no answer') }
    if (how === 'review') { put(story!.id, { status: 'Review' }); return }
    const was = front
    put(story!.id, { status: 'Live' }); setFront((f) => [{ value: story!.id, label: story!.title }, ...f.filter((x) => x.value !== story!.id)])
    toast.success('Published', { action: { label: 'Undo', onAction: () => { put(story!.id, { status: 'Draft' }); setFront(was) } } })
  }
  const columns: GlassDataTableColumn<Story>[] = [
    { accessor: 'title', header: 'Title', sortable: true, cell: (s) => <button type="button" className="cursor-pointer font-medium hover:underline" onClick={() => setOpen(s.id)}>{s.title}</button> },
    { accessor: 'status', header: 'Status', sortable: true, hideable: true, cell: (s) => <GlassChip size="sm" dot tone={TONE[s.status]}>{s.status}</GlassChip> },
    { accessor: 'words', header: 'Words', sortable: true, align: 'end', hideable: true },
  ]
  return <>
    <GlassNavbar><GlassNavbarBrand href="#">Tide Daily</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={() => { document.documentElement.dataset.theme = dark ? 'light' : 'dark'; setDark(!dark) }}>{dark ? 'Light' : 'Dark'}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-6 p-4 md:grid-cols-[14rem_minmax(0,1fr)]">
      <GlassTreeView aria-label="Sections" value={section} onValueChange={(v) => { setSection(v); setOpen(null) }} defaultExpanded={['local']} items={[{ value: 'all', label: 'All stories', trailing: all?.length }, { value: 'local', label: 'Local', children: [{ value: 'city', label: 'City', trailing: count('city') }, { value: 'courts', label: 'Courts', trailing: count('courts') }] }, { value: 'sport', label: 'Sport', trailing: count('sport') }, { value: 'culture', label: 'Culture', trailing: count('culture') }]} />
      <div className="grid min-w-0 content-start gap-5">
        <GlassBreadcrumb><GlassBreadcrumbItem href="#" onClick={(e: any) => { e.preventDefault(); setOpen(null) }}>Stories</GlassBreadcrumbItem>{story ? <><GlassBreadcrumbItem href="#" onClick={(e: any) => { e.preventDefault(); setOpen(null) }}>{story.section}</GlassBreadcrumbItem><GlassBreadcrumbItem>{story.title}</GlassBreadcrumbItem></> : <GlassBreadcrumbItem>{section ?? 'all'}</GlassBreadcrumbItem>}</GlassBreadcrumb>
        {!story ? <>
          <GlassTabs aria-label="View" value={tab} onValueChange={setTab} options={[{ value: 'stories', label: 'Stories' }, { value: 'front', label: 'Front page' }]} />
          {tab === 'stories' ? <>
            <GlassStatGroup aria-label="Today"><GlassStat label="Stories" value={shown.length} /><GlassStat label="Live" value={shown.filter((s) => s.status === 'Live').length} /></GlassStatGroup>
            <GlassFilters fields={fields} value={filters} onValueChange={setFilters} match={match} onMatchChange={setMatch} results={shown.length} total={mine.length} />
            <GlassDataTable aria-label="Stories" columns={columns} data={shown} rowId={(s) => s.id} loading={!all} filterable selectable selected={picked} onSelectedChange={setPicked} pageSize={6}
              selectionActions={(sel, clear) => <GlassPopconfirm size="sm" title={`Delete ${sel.length}?`} confirmLabel="Delete" tone="red" onConfirm={async () => { await wait(300); const was = all!; setAll(was.filter((s) => !sel.includes(s.id))); clear(); toast(`${sel.length} deleted`, { action: { label: 'Undo', onAction: () => setAll(was) } }) }}>Delete</GlassPopconfirm>} />
          </> : <GlassSortableList aria-label="Front page" items={front} onItemsChange={setFront} empty="Nothing is live yet" className="max-w-md" />}
        </> : <>
          <GlassEditableText as="h1" label="Title" required value={story.title} onSave={async (t) => { await wait(300); put(story.id, { title: t }) }} className="text-3xl font-semibold tracking-tight" />
          <div className="flex flex-wrap items-center gap-3"><GlassAvatarGroup aria-label="Writers"><GlassAvatar name="Ana Beridze" /><GlassAvatar name="Kofi Mensah" /></GlassAvatarGroup><GlassToggle>Follow</GlassToggle></div>
          <GlassRichTextEditor aria-label="Story" value={story.body} onValueChange={(b) => put(story.id, { body: b, words: b.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length })} rows={6} maxRows={12} className="w-full" />
          <GlassFileUpload accept="image/*" maxFiles={1} hint="One picture" upload={async (f, { onProgress }) => { onProgress(0.5); await wait(400); return URL.createObjectURL(f) }} onUploaded={() => setPhoto(pic)} />
          {cut && <img src={cut} alt="The cut" className="w-60 rounded-xl" />}
          <GlassField name="due"><GlassFieldLabel>Goes out</GlassFieldLabel><GlassDatePicker withTime value={story.due} onValueChange={(d) => put(story.id, { due: d })} className="w-72 max-w-full" /></GlassField>
          <GlassDescriptionList className="max-w-md"><GlassDescriptionItem label="Status">{story.status}</GlassDescriptionItem><GlassDescriptionItem label="Words">{story.words}</GlassDescriptionItem><GlassDescriptionItem label="Goes out">{story.due}</GlassDescriptionItem><GlassDescriptionItem label="Link" copy>{`tide.example/${story.id}`}</GlassDescriptionItem></GlassDescriptionList>
          <div className="flex flex-wrap gap-3"><GlassSplitButton aria-label="Publish" actions={[{ value: 'now', label: 'Publish' }, { value: 'review', label: 'Send to review' }]} onAction={publish} pendingLabel="Sending" /><GlassButton onClick={() => setOpen(null)}>Back</GlassButton></div>
        </>}
      </div>
    </main>
    <GlassDialog open={!!photo} onOpenChange={(o) => !o && setPhoto(null)}><GlassDialogContent><GlassDialogTitle>Cut the picture</GlassDialogTitle>{photo && <GlassImageCropper ref={cropper} src={photo} alt="The harbour" aspect={16 / 9} />}<GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassButton material="tinted" className="bg-blue-600 text-white" onClick={async () => { const b = await cropper.current?.getCropped(); if (b) setCut(URL.createObjectURL(b)); setPhoto(null) }}>Use it</GlassButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <output data-state="" className="hidden">{JSON.stringify({ section, tab, open, n: shown.length, all: all?.length, filters, picked, photo: !!photo, cut: !!cut, front: front.map((f) => f.value), st: story && [story.title, story.status, story.words, story.due, story.body.slice(0, 80)] })}</output>
    <GlassToaster />
  </>
}
