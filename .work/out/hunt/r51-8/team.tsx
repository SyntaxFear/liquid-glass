'use client'
import { useEffect, useMemo, useState } from 'react'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
void GlassPopconfirm
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
type Card = { value: string; label: string; column: string; description?: string; tags?: string[]; who?: string[] }
const people = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka']
const start: Card[] = Array.from({ length: 11 }, (_, i) => ({ value: `t${i}`, label: `Task ${i + 1}`, column: ['todo', 'doing', 'done'][i % 3], description: 'Due Friday' }))
const Dot = () => <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><circle cx="12" cy="12" r="6" /></svg>
export function App() {
  const [cards, setCards] = useState<Card[] | null>(null)
  const [page, setPage] = useState('board')
  const [view, setView] = useState('board')
  const [n, setN] = useState(1)
  const [edit, setEdit] = useState<Card | null>(null)
  const [gone, setGone] = useState(false)
  const [tour, setTour] = useState(false)
  useEffect(() => { const t = setTimeout(() => setCards(start), 900); return () => clearTimeout(t) }, [])
  const list = cards ?? []
  const shown = useMemo(() => list.slice((n - 1) * 4, n * 4), [list, n])
  const remove = (id: string) => { const was = list; setCards(list.filter((c) => c.value !== id)); if ((n - 1) * 4 >= list.length - 1 && n > 1) setN(n - 1); toast('Task removed', { action: { label: 'Undo', onAction: () => setCards(was) } }) }
  const fresh = (column = 'todo') => setEdit({ value: '', label: '', column })
  return (
    <GlassSidebarProvider>
      <GlassSidebar><GlassSidebarContent><GlassSidebarMenu>
        {[['board', 'Board'], ['people', 'People'], ['archive', 'Archive']].map(([v, l]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={page === v} onClick={() => setPage(v)}><Dot /> {l}</GlassSidebarMenuButton>{v === 'board' && <GlassSidebarMenuBadge>{list.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}
      </GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
      <GlassSidebarInset>
        <div className="grid min-w-0 gap-4 p-4">
          <div className="flex items-center gap-3"><GlassSidebarTrigger />
            <GlassMenubar aria-label="Board">
              <GlassMenubarMenu><GlassMenubarTrigger>Task</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem onSelect={() => fresh()}>New task…</GlassMenuItem><GlassMenuItem shortcut="mod+e" onSelect={() => toast('Exported')}>Export <GlassMenuShortcut /></GlassMenuItem></GlassMenubarContent></GlassMenubarMenu>
              <GlassMenubarMenu><GlassMenubarTrigger>View</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem onSelect={() => setView('board')}>As a board</GlassMenuItem><GlassMenuItem onSelect={() => setView('list')}>As a list</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => setTour(true)}>Show me around</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu>
            </GlassMenubar>
            <span id="find"><GlassCommandDialog items={[{ value: 'new', label: 'New task', group: 'Tasks', shortcut: 'mod+shift+l', onSelect: () => fresh() }, { value: 'arch', label: 'Go to archive', group: 'Go', onSelect: () => setPage('archive') }, { value: 'open', label: 'Open a task', group: 'Go', loadItems: async (q: string) => { await wait(300); return list.filter((c) => c.label.toLowerCase().includes(q.toLowerCase())).map((c) => ({ value: 'o' + c.value, label: c.label, onSelect: () => setEdit(c) })) } }, { value: 'fail', label: 'Sync', group: 'Go', onSelect: async () => { await wait(400); toast.error('No connection') } }]}><GlassDialogTrigger>Search <GlassKbd keys="mod+k" size="sm" /></GlassDialogTrigger></GlassCommandDialog></span>
          </div>
          {page === 'board' && <>
            <div id="views"><GlassTabs aria-label="View" value={view} onValueChange={setView} options={[{ value: 'board', label: 'Board' }, { value: 'list', label: 'List' }]} /></div>
            <GlassAlert title="Two people are away" dismissible open={!gone} onOpenChange={(o) => setGone(!o)}>Ana and Yuki are back on Monday.</GlassAlert>
            {!cards ? <GlassSkeleton shape="block" className="h-80" /> : view === 'board' ? (
              <GlassKanban aria-label="Tasks" columns={[{ value: 'todo', label: 'To do' }, { value: 'doing', label: 'Doing', limit: 4 }, { value: 'done', label: 'Done' }]} cards={list} onCardsChange={(c) => setCards(c as Card[])} onAdd={(c) => fresh(c)} className="h-96"
                renderCard={(c) => <GlassContextMenu><GlassContextMenuTrigger className="p-3.5 text-sm"><b>{c.label}</b><p>{c.description}</p></GlassContextMenuTrigger><GlassContextMenuContent aria-label={c.label}><GlassMenuItem onSelect={() => setEdit(c as Card)}>Edit…</GlassMenuItem><GlassMenuItem destructive onSelect={() => remove(c.value)}>Delete</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>} />
            ) : list.length ? <>
              <GlassItemGroup aria-label="Tasks">{shown.map((c) => <GlassItem key={c.value} title={c.label} description={c.description} meta={c.column} onClick={() => setEdit(c)} swipeActions={[{ label: 'Delete', icon: <Dot />, tone: 'red', onSelect: () => remove(c.value) }, { label: 'Done', icon: <Dot />, onSelect: () => setCards(list.map((x) => (x.value === c.value ? { ...x, column: 'done' } : x))) }]} />)}</GlassItemGroup>
              <GlassPagination total={list.length} pageSize={4} page={n} onPageChange={setN} />
            </> : <GlassEmptyState title="No tasks"  />}
          </>}
          {page === 'people' && <GlassHoverCard><p>With {people.map((x) => <span key={x}><GlassHoverCardTrigger href="#" payload={x}>{x}</GlassHoverCardTrigger>, </span>)}</p><GlassHoverCardContent>{(x: unknown) => <div className="flex items-center gap-3"><GlassAvatar name={x as string} /> <div>{x as string}<br />Guide</div></div>}</GlassHoverCardContent></GlassHoverCard>}
          {page === 'archive' && <GlassEmptyState title="Nothing here yet" actions={<GlassEmptyStateAction onClick={() => setPage('board')}>To the board</GlassEmptyStateAction>}>What is done for a month comes here.</GlassEmptyState>}
        </div>
      </GlassSidebarInset>
      <GlassSheet side="right" open={!!edit} onOpenChange={(o) => !o && setEdit(null)}>
        <GlassSheetContent><GlassSheetTitle>{edit?.value ? edit.label : 'New task'}</GlassSheetTitle><GlassSheetBody>
          {edit && <GlassForm key={edit.value} summary="Check these" onSubmit={async (v: any) => { await wait(500); if (v.label === 'x') return { label: 'Too short.' }; const card = { ...edit, label: v.label, description: v.note, tags: [v.tags].flat(), value: edit.value || `n${Date.now()}` }; setCards(edit.value ? list.map((c) => (c.value === edit.value ? card : c)) : [...list, card]); setEdit(null); toast.success('Saved') }}>
            <GlassField name="label"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={edit.label} className="w-full" /><GlassFieldError match="valueMissing">Give it a name.</GlassFieldError></GlassField>
            <GlassField name="who"><GlassFieldLabel>Who</GlassFieldLabel><GlassMultiSelect required max={2} options={people.map((x) => ({ value: x, label: x }))} defaultValue={edit.value ? [people[0]] : []} className="w-full" /><GlassFieldError match="valueMissing">Somebody has to do it.</GlassFieldError></GlassField>
            <GlassField name="tags"><GlassFieldLabel>Tags</GlassFieldLabel><GlassTagsInput suggestions={['urgent', 'later', 'travel']} validate={(t) => (t.length > 10 ? 'Ten letters at most' : null)} className="w-full" /><GlassFieldError /></GlassField>
            <GlassField name="color"><GlassFieldLabel>Colour</GlassFieldLabel><GlassColorPicker swatches={['#ff383c', '#34c759']} /></GlassField>
            <GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea defaultValue={edit.description} className="w-full" /></GlassField>
            <GlassFormMessage /><GlassFormSubmit>Save</GlassFormSubmit>
          </GlassForm>}
        </GlassSheetBody></GlassSheetContent>
      </GlassSheet>
      <GlassTour open={tour} onOpenChange={setTour} steps={[{ title: 'Welcome', content: 'Two things.' }, { target: '#views', title: 'Two ways to look' }, { target: '#find', title: 'Find it all', content: 'Press it.', interactive: true }]} />
      <output data-state="" className="hidden">{JSON.stringify({ page, view, n, count: list.length, edit: edit?.label, cols: list.map((c) => c.column[1]).join('') })}</output>
      <GlassToaster />
      <GlassButton className="hidden">x</GlassButton>
    </GlassSidebarProvider>
  )
}
