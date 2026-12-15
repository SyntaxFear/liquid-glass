import { useMemo, useState } from 'react'
import { Add01Icon, Calendar03Icon, ChartLineData01Icon, CompassIcon, Delete02Icon, KanbanIcon, MoreHorizontalIcon, Task01Icon } from '@hugeicons/core-free-icons'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassAreaChart, GlassBarChart, GlassDonutChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'
import { GlassField, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassTour, type GlassTourStep } from '@/components/liquid-glass/glass-tour'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { I, log, wait } from './shared'

const start: GlassEventCalendarEvent[] = [
  { value: 'a', label: 'Stand-up', start: '2026-12-21T09:00', end: '2026-12-21T09:30' }, { value: 'b', label: 'Site visit', start: '2026-12-22T10:00', end: '2026-12-22T12:30', tone: 'green' }, { value: 'c', label: 'Budget', start: '2026-12-22T11:00', end: '2026-12-22T12:00', tone: 'orange' },
  { value: 'd', label: 'Hand over', start: '2026-12-24T14:00', end: '2026-12-24T15:30', tone: 'red' }, { value: 'e', label: 'Holiday', start: '2026-12-24', end: '2026-12-27', tone: 'green' }, { value: 'f', label: 'Review', start: '2026-12-25T09:30', end: '2026-12-25T10:30' },
]
type Card = { value: string; label: string; column: string; who: string[]; due: string | null; done: number; tag?: string }
const cards0: Card[] = [['Dig the foundation', 'doing'], ['Order the timber', 'todo'], ['Permit for the crane', 'todo'], ['Paint samples', 'todo'], ['Electric plan', 'doing'], ['Draw the stairs', 'review'], ['Clear the plot', 'done']].map(([label, column], i) => ({ value: 't' + i, label, column, who: ['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka'].slice(0, 1 + (i % 3)), due: `2026-12-${22 + i}`, done: i * 15, tag: i % 2 ? 'Outside' : undefined }))
const steps: GlassTourStep[] = [{ title: 'Welcome', content: 'Three things to know.' }, { target: '#views', title: 'Three ways to look', content: 'A week, a board, and figures.', interactive: true }, { target: '#period', title: 'The period', content: 'Everything follows it.' }, { target: '#fab', title: 'Add', content: 'Tasks and events begin here.', side: 'top' }]
const weeks = Array.from({ length: 10 }, (_, i) => ({ week: `W${43 + i}`, planned: 20 + ((i * 7) % 15), done: 14 + ((i * 11) % 17) }))

export default function Plan() {
  const [view, setView] = useState('week'), [events, setEvents] = useState(start), [cards, setCards] = useState(cards0), [task, setTask] = useState<string | null>(null), [add, setAdd] = useState(false), [tour, setTour] = useState(false), [name, setName] = useState('The new boathouse'), [renaming, setRenaming] = useState(false), [side, setSide] = useState(true), [day, setDay] = useState<string | null>('2026-12-25'), [span, setSpan] = useState<any>(['2026-12-21', '2027-01-15'])
  const [subs, setSubs] = useState([{ value: '1', label: 'Measure' }, { value: '2', label: 'Call the office' }, { value: '3', label: 'Order' }])
  const [ask] = useState(() => createConfirm())
  const change = (v: string, p: Partial<GlassEventCalendarEvent>) => setEvents((a) => a.map((e) => (e.value === v ? { ...e, ...p } : e)))
  const set = (v: string, p: Partial<Card>) => setCards((a) => a.map((c) => (c.value === v ? { ...c, ...p } : c)))
  const del = (v: string) => { const was = cards; setCards((c) => c.filter((x) => x.value !== v)); log('del', v); toast('Task deleted', { action: { label: 'Undo', onAction: () => setCards(was) } }) }
  const open = cards.find((c) => c.value === task)
  return (
    <div className="flex h-dvh flex-col bg-[#f5f5f7] text-neutral-900 dark:bg-[#131416] dark:text-white">
      <header className="flex h-16 shrink-0 items-center gap-3 px-5">
        <GlassEditableText as="h1" label="Project" className="text-[20px] font-semibold" value={name} onValueChange={setName} editing={renaming} onEditingChange={setRenaming} />
        <GlassDropdownMenu><GlassDropdownMenuTrigger aria-label="Project menu" className="h-10 w-10 px-0">{I(MoreHorizontalIcon)}</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => setRenaming(true)}>Rename</GlassDropdownMenuItem><GlassDropdownMenuItem onSelect={() => setTour(true)}>Show me round</GlassDropdownMenuItem><GlassDropdownMenuItem onSelect={async () => { if (await ask()) toast('Gone') }}>Delete…</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
        <div id="views" className="mx-auto"><GlassTabs aria-label="View" value={view} onValueChange={setView} options={[{ value: 'week', label: 'Week' }, { value: 'board', label: 'Board' }, { value: 'figures', label: 'Figures' }]} /></div>
        <GlassToggle pressed={side} onPressedChange={setSide} icon={I(Task01Icon)} aria-label="Side" />
        <div id="period"><GlassDateRangePicker aria-label="Period" value={span} onValueChange={setSpan} presets={[{ label: 'This week', value: () => ['2026-12-21', '2026-12-27'] }]} /></div>
        <GlassAvatarGroup aria-label="Team" max={2} onMoreClick={() => toast('More')}>{['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Lena Fischer'].map((n) => <GlassAvatar key={n} name={n} />)}</GlassAvatarGroup>
      </header>
      <div className="flex min-h-0 flex-1 gap-4 px-5 pb-5">
        {side && <aside className="flex w-80 shrink-0 flex-col gap-4 overflow-y-auto"><GlassCalendar aria-label="Day" value={day} onValueChange={setDay as any} marks={[{ date: '2026-12-24', tone: 'red', label: 'Hand over' }]} /><GlassTreeView aria-label="Parts" className="min-h-0" defaultExpanded={['house']} items={[{ value: 'house', label: 'House', children: [{ value: 'roof', label: 'Roof' }, { value: 'walls', label: 'Walls' }] }, { value: 'pier', label: 'Pier' }]} /></aside>}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          {view === 'week' && <GlassEventCalendar aria-label="Week" className="h-full" events={events} onEventsChange={setEvents} onCreate={(slot) => ({ value: 'n' + Math.random().toString(36).slice(2), label: 'New event', ...slot })} now="2026-12-25T09:40" date={day ?? undefined} onDateChange={setDay as any} weekStartsOn={1} from="08:00" to="19:00"
            renderEvent={(e) => <div className="flex flex-col gap-3">
              <GlassInput aria-label="Name" className="w-full" value={e.label} onValueChange={(label) => change(e.value, { label })} />
              <GlassDatePicker aria-label="Day" className="w-full" value={e.start.slice(0, 10)} onValueChange={(d) => d && change(e.value, { start: d + e.start.slice(10), end: d + e.end.slice(10) })} />
              {e.start.length > 10 && <div className="grid grid-cols-2 gap-2"><GlassTimePicker aria-label="From" value={e.start.slice(11)} onValueChange={(t) => t && change(e.value, { start: e.start.slice(0, 11) + t })} /><GlassTimePicker aria-label="To" value={e.end.slice(11)} onValueChange={(t) => t && change(e.value, { end: e.end.slice(0, 11) + t })} /></div>}
              <GlassNativeSelect aria-label="Colour" className="w-full" value={e.tone ?? 'blue'} onValueChange={(t) => change(e.value, { tone: t as any })} options={['blue', 'green', 'orange', 'red'].map((v) => ({ value: v, label: v }))} />
              <div className="grid grid-cols-2 gap-2"><GlassPopconfirm tone="red" title="Delete it?" confirmLabel="Delete" onConfirm={async () => { await wait(400); setEvents((a) => a.filter((x) => x.value !== e.value)) }}>Delete</GlassPopconfirm><GlassPopoverClose variant="solid">Done</GlassPopoverClose></div>
            </div>} />}
          {view === 'board' && <GlassKanban aria-label="Tasks" className="h-full" columns={[{ value: 'todo', label: 'To do' }, { value: 'doing', label: 'Doing', limit: 3 }, { value: 'review', label: 'Review' }, { value: 'done', label: 'Done' }]} cards={cards} onCardsChange={(c) => { log('cards', c.map((x) => x.value + x.column)); setCards(c) }} onAdd={(column) => { setCards((c) => [...c, { value: 'n' + c.length, label: 'New task', column, who: [], due: null, done: 0 }]); }}
            renderCard={(c) => <div className="flex flex-col gap-2 p-3 text-sm">
              <div className="flex items-start gap-1"><button className="min-w-0 flex-1 text-start font-medium" onClick={() => setTask(c.value)}>{c.label}</button>
                <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="sm" variant="bare" iconOnly aria-label={`More for ${c.label}`}>{I(MoreHorizontalIcon)}</GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => setTask(c.value)}>Open</GlassMenuItem><GlassMenuSub><GlassMenuSubTrigger>Move to</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuRadioGroup value={c.column} onValueChange={(column) => set(c.value, { column })}>{['todo', 'doing', 'review', 'done'].map((v) => <GlassMenuRadioItem key={v} value={v}>{v}</GlassMenuRadioItem>)}</GlassMenuRadioGroup></GlassMenuSubContent></GlassMenuSub><GlassMenuSeparator /><GlassMenuItem destructive onSelect={() => del(c.value)}>{I(Delete02Icon)}Delete</GlassMenuItem></GlassMenuContent></GlassMenu></div>
              <div className="flex items-center gap-2"><GlassPopover><GlassPopoverTrigger className="h-8 px-3 text-xs">{I(Calendar03Icon)}{c.due?.slice(5) ?? 'No date'}</GlassPopoverTrigger><GlassPopoverContent className="w-auto"><GlassPopoverTitle>Due</GlassPopoverTitle><GlassCalendar aria-label="Due" variant="plain" value={c.due} onValueChange={(d) => set(c.value, { due: d as string })} /><GlassPopoverClose>Done</GlassPopoverClose></GlassPopoverContent></GlassPopover>{c.tag && <GlassChip size="sm">{c.tag}</GlassChip>}<GlassAvatarGroup aria-label="People" size="xs" className="ms-auto">{c.who.map((n) => <GlassAvatar key={n} name={n} />)}</GlassAvatarGroup></div>
            </div>} />}
          {view === 'figures' && <div className="grid gap-4 overflow-y-auto pb-24">
            <GlassStatGroup aria-label="So far" columns={3}><GlassStat label="Done" value={0.62} format={{ style: 'percent' }} change={0.08} /><GlassStat label="Spent" value={48200} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} change={0.12} goodWhen="down" chart={<GlassSparkline data={[2, 4, 5, 9, 11]} className="h-8 w-20" />} /><GlassStat label="Open tasks" value={cards.filter((c) => c.column !== 'done').length} /></GlassStatGroup>
            <div className="grid grid-cols-2 gap-4"><GlassPanel className="p-4"><h2 className="mb-3 font-semibold">Hours a week</h2><GlassBarChart aria-label="Hours" data={weeks} x="week" series={[{ key: 'planned', label: 'Planned' }, { key: 'done', label: 'Done' }]} height={220} /></GlassPanel><GlassPanel className="p-4"><h2 className="mb-3 font-semibold">Money</h2><GlassDonutChart aria-label="Money" totalLabel="Spent" data={[{ label: 'Timber', value: 20 }, { label: 'People', value: 24 }, { label: 'Crane', value: 9 }]} /></GlassPanel></div>
            <GlassPanel className="p-4"><h2 className="mb-3 font-semibold">Work left</h2><GlassAreaChart aria-label="Work left" data={weeks} x="week" series={[{ key: 'planned', label: 'Planned' }]} height={200} /></GlassPanel>
            <GlassAccordion variant="tiles"><GlassAccordionItem value="a"><GlassAccordionTrigger>Where do the figures come from?</GlassAccordionTrigger><GlassAccordionContent>From the board.</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
          </div>}
        </main>
      </div>
      <div id="fab" className="fixed end-6 bottom-6 size-14"><GlassFloatingActionButton className="static" label="Add" icon={I(Add01Icon)} actions={[{ label: 'Task', icon: I(Task01Icon), onSelect: () => setAdd(true) }, { label: 'Event', icon: I(Calendar03Icon), onSelect: () => { setView('week'); setEvents((e) => [...e, { value: 'x' + e.length, label: 'New event', start: '2026-12-23T10:00', end: '2026-12-23T11:00' }]) } }]} /></div>
      <GlassSheet side="end" open={!!open} onOpenChange={(o) => !o && setTask(null)}><GlassSheetContent><GlassSheetTitle>{open?.label}</GlassSheetTitle><GlassSheetBody>{open && <div className="flex flex-col gap-5">
        <GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" value={open.label} onValueChange={(label) => set(open.value, { label })} /></GlassField>
        <GlassFieldRow><GlassField><GlassFieldLabel>Stage</GlassFieldLabel><GlassNativeSelect className="w-full" value={open.column} onValueChange={(v) => set(open.value, { column: v! })} options={['todo', 'doing', 'review', 'done'].map((v) => ({ value: v, label: v }))} /></GlassField><GlassField><GlassFieldLabel>Due</GlassFieldLabel><GlassDatePicker className="w-full" value={open.due} onValueChange={(due) => set(open.value, { due })} /></GlassField></GlassFieldRow>
        <GlassField><GlassFieldLabel>People</GlassFieldLabel><GlassMultiSelect className="w-full" value={open.who} onValueChange={(who) => set(open.value, { who })} options={['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Lena Fischer'].map((v) => ({ value: v, label: v }))} /></GlassField>
        <Progress label="Done" value={open.done} showValue />
        <GlassSortableList aria-label="Steps" items={subs} onItemsChange={setSubs as any} />
        <GlassField><GlassFieldLabel>Notes</GlassFieldLabel><GlassTextarea className="w-full" rows={3} /></GlassField>
        <div className="flex gap-2"><GlassEmojiPicker aria-label="React" onEmojiSelect={(e) => toast(e)}>🙂</GlassEmojiPicker><GlassPopconfirm tone="red" title="Delete this task?" confirmLabel="Delete" onConfirm={async () => { await wait(400); del(open.value); setTask(null) }}>Delete</GlassPopconfirm></div>
      </div>}</GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassDialog open={add} onOpenChange={setAdd}><GlassDialogContent><GlassDialogTitle>New Task</GlassDialogTitle><form method="dialog" className="flex min-h-0 flex-col gap-5" onSubmit={(e) => { const f = new FormData(e.currentTarget); log('task', [...f.entries()].map(([k, v]) => [k, String(v)])); setView('board'); setCards((c) => [{ value: 'n' + c.length, label: String(f.get('name')), column: 'todo', who: [], due: String(f.get('due')) || null, done: 0 }, ...c]) }}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /></GlassField><GlassField name="due"><GlassFieldLabel>Due</GlassFieldLabel><GlassDatePicker className="w-full" /></GlassField><GlassField name="part"><GlassFieldLabel>Part</GlassFieldLabel><GlassCombobox className="w-full" options={['Roof', 'Walls', 'Pier'].map((v) => ({ value: v, label: v }))} /></GlassField><Switch label="Tell the team" checked /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" type="submit">Add</GlassDialogClose></GlassDialogFooter></form></GlassDialogContent></GlassDialog>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Delete the project?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassTour steps={steps} open={tour} onOpenChange={setTour} />
      <GlassToaster side="bottom" align="start" />
    </div>
  )
}
