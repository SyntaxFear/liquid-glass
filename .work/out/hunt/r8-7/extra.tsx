import { useMemo, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassFilters, applyFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarMenuSub, GlassSidebarMenuSubButton, GlassSidebarMenuSubItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const cities = ['Amsterdam', 'Athens', 'Barcelona', 'Lisbon', 'Oslo', 'Tbilisi'].map((c) => ({ value: c.slice(0, 3).toUpperCase(), label: c }))

function DialogForm() {
  const [open, setOpen] = useState(false)
  const [ask] = useState(() => createConfirm())
  const [notes, setNotes] = useState(true)
  return (
    <div className="p-10">
      <GlassToaster />
      <a href="#x">before</a>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogTrigger>New booking</GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>New booking</GlassDialogTitle>
          <GlassDialogDescription>Everyone on the trip sees it.</GlassDialogDescription>
          <GlassMenu>
            <GlassMenuTrigger asChild><GlassSoftButton>More</GlassSoftButton></GlassMenuTrigger>
            <GlassMenuContent>
              <GlassMenuItem onSelect={() => { toast('Copied', { description: 'The link is yours' }) }}>Copy link</GlassMenuItem>
              <GlassMenuCheckboxItem checked={notes} onCheckedChange={setNotes}>Notes</GlassMenuCheckboxItem>
              <GlassMenuSub>
                <GlassMenuSubTrigger>Move to</GlassMenuSubTrigger>
                <GlassMenuSubContent><GlassMenuItem>Work</GlassMenuItem><GlassMenuItem>Home</GlassMenuItem></GlassMenuSubContent>
              </GlassMenuSub>
              <GlassMenuSeparator />
              <GlassMenuItem destructive onSelect={async () => { if (await ask()) setOpen(false) }}>Delete</GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
          <GlassForm onSubmit={async (v: any) => { await wait(700); if (v.name === 'bad') return { name: 'That name is taken.' }; setOpen(false); toast('Booked', { description: 'We sent the papers', action: { label: 'Undo' } }) }}>
            <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldHint>As in the passport.</GlassFieldHint><GlassFieldError match="valueMissing">Enter a name.</GlassFieldError></GlassField>
            <GlassField name="speed"><GlassFieldLabel>Speed</GlassFieldLabel><GlassSelect label="Speed" name="speed" required options={[{ value: 'a', label: 'Slow' }, { value: 'b', label: 'Fast' }]} placeholder="Choose" /><GlassFieldError match="valueMissing">Choose a speed.</GlassFieldError></GlassField>
            <GlassField name="to"><GlassFieldLabel>To</GlassFieldLabel><GlassCombobox options={cities} required className="w-full" /><GlassFieldError match="valueMissing">Choose a city.</GlassFieldError></GlassField>
            <GlassField name="with"><GlassFieldLabel>With</GlassFieldLabel><GlassMultiSelect options={cities} className="w-full" /></GlassField>
            <GlassField name="due"><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker required className="w-full" /><GlassFieldError match="valueMissing">Choose a day.</GlassFieldError></GlassField>
            <GlassDialogFooter>
              <GlassDialogClose>Cancel</GlassDialogClose>
              <GlassFormSubmit>Book</GlassFormSubmit>
            </GlassDialogFooter>
            <GlassFormMessage />
          </GlassForm>
        </GlassDialogContent>
      </GlassDialog>
      <GlassDialog alert controller={ask.controller}>
        <GlassDialogContent>
          <GlassDialogTitle>Delete it?</GlassDialogTitle>
          <GlassDialogDescription>You cannot undo this.</GlassDialogDescription>
          <GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Delete</GlassDialogClose></GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <a href="#y">after</a>
    </div>
  )
}

type Order = { id: string; customer: string; placed: string; status: string; total: number }
const people = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Mei Chen']
const start: Order[] = Array.from({ length: 23 }, (_, i) => ({ id: String(4134 - i), customer: people[(i * 3) % 7], placed: `2026-12-${String(24 - i).padStart(2, '0')}`, status: ['Paid', 'Due', 'Late'][i % 3], total: 24 + ((i * 137) % 860) }))
const columns: GlassDataTableColumn<Order>[] = [
  { accessor: 'customer', header: 'Customer', sortable: true },
  { accessor: 'placed', header: 'Placed', sortable: true, hideable: true },
  { accessor: 'status', header: 'Status', sortable: true, hideable: true },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end' },
  { id: 'more', header: 'More', cell: (row: Order) => (
    <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton aria-label={`More for ${row.id}`}>…</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Open</GlassMenuItem><GlassMenuItem>Copy</GlassMenuItem></GlassMenuContent></GlassMenu>
  ) } as any,
]
const fields: GlassFilterField<Order>[] = [
  { id: 'customer', label: 'Customer' },
  { id: 'status', label: 'Status', type: 'options', options: ['Paid', 'Due', 'Late'].map((v) => ({ value: v, label: v })) },
  { id: 'placed', label: 'Placed', type: 'date' },
  { id: 'total', label: 'Total', type: 'number' },
]
function TableBar() {
  const [rows, setRows] = useState(start)
  const [filters, setFilters] = useState<GlassFilter[]>([])
  const [match, setMatch] = useState<any>('all')
  const [selected, setSelected] = useState<string[]>([])
  const [ask] = useState(() => createConfirm())
  const shown = useMemo(() => applyFilters(rows, filters, fields, match), [rows, filters, match])
  const remove = async () => { if (!(await ask())) return; setRows((r) => r.filter((o) => !selected.includes(o.id))); setSelected([]); toast(`${selected.length} deleted`) }
  return (
    <div className="flex min-h-[40rem] flex-col gap-4 p-6">
      <GlassToaster />
      <h1>Orders</h1>
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} match={match} onMatchChange={setMatch} results={shown.length} total={rows.length} />
      <GlassDataTable aria-label="Orders" columns={columns} data={shown} pageSize={6} selectable selected={selected} onSelectedChange={setSelected as any} empty={<GlassEmptyState size="sm" title="Nothing" />} />
      <GlassActionBar count={selected.length} onClear={() => setSelected([])}>
        <GlassToolbarButton label="Archive" onSelect={() => { setSelected([]); toast('Archived') }} />
        <GlassToolbarMenu label="Move"><GlassMenuItem onSelect={() => setSelected([])}>Work</GlassMenuItem><GlassMenuItem onSelect={() => setSelected([])}>Home</GlassMenuItem></GlassToolbarMenu>
        <GlassToolbarButton label="Delete" destructive onSelect={() => void remove()} />
      </GlassActionBar>
      <GlassDialog alert controller={ask.controller}>
        <GlassDialogContent><GlassDialogTitle>Delete these orders?</GlassDialogTitle><GlassDialogDescription>You cannot undo this.</GlassDialogDescription>
          <GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent>
      </GlassDialog>
      <button>after</button>
    </div>
  )
}

function App() {
  const [at, setAt] = useState('Inbox')
  const [dlg, setDlg] = useState(false)
  const page = (name: string) => ({ href: '#a', current: name === at, onClick: (e: any) => (e.preventDefault(), setAt(name)) })
  const items = [
    ...['Inbox', 'Routes', 'Crew'].map((n) => ({ value: n, label: `Go to ${n}`, group: 'Pages', onSelect: () => setAt(n) })),
    { value: 'save', label: 'Save the plan', group: 'Do', onSelect: async () => { await wait(800); toast('Saved', { description: 'All of it' }) } },
    { value: 'new', label: 'New trip', group: 'Do', onSelect: () => setDlg(true) },
    { value: 'err', label: 'Fail', group: 'Do', onSelect: () => { toast.error('It failed', { description: 'No network', action: { label: 'Try again' } }) } },
  ]
  return (
    <GlassSidebarProvider storageKey="r87" className="h-screen">
      <GlassToaster />
      <GlassSidebar>
        <GlassSidebarHeader>
          <GlassCommandDialog items={items as any}><GlassDialogTrigger>Search</GlassDialogTrigger></GlassCommandDialog>
        </GlassSidebarHeader>
        <GlassSidebarContent aria-label="Harbour">
          <GlassSidebarMenu>
            <GlassSidebarMenuItem><GlassSidebarMenuButton {...page('Inbox')}>Inbox</GlassSidebarMenuButton></GlassSidebarMenuItem>
            <GlassSidebarMenuItem collapsible defaultOpen><GlassSidebarMenuButton {...page('Routes')}>Routes</GlassSidebarMenuButton>
              <GlassSidebarMenuSub><GlassSidebarMenuSubItem><GlassSidebarMenuSubButton {...page('Porto')}>Porto</GlassSidebarMenuSubButton></GlassSidebarMenuSubItem></GlassSidebarMenuSub>
            </GlassSidebarMenuItem>
          </GlassSidebarMenu>
          <GlassSidebarGroup collapsible><GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton {...page('Crew')}>Crew</GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassMenu><GlassMenuTrigger asChild><GlassSidebarMenuButton size="lg">Ines Duarte</GlassSidebarMenuButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setDlg(true)}>Account</GlassMenuItem><GlassMenuItem>Sign out</GlassMenuItem></GlassMenuContent></GlassMenu>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <GlassSidebarInset>
        <GlassSidebarTrigger />
        <h1>{at}</h1>
        <GlassButton onClick={() => toast('Sent', { description: 'To everyone', action: { label: 'Undo' } })}>Send</GlassButton>
        <GlassPopconfirm title="Leave the trip?" confirmLabel="Leave" onConfirm={async () => { await wait(500); toast('You left') }}>Leave</GlassPopconfirm>
        <GlassSheet><GlassSheetTrigger>Details</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Details</GlassSheetTitle><GlassSelect label="Speed" options={[{ value: 'a', label: 'Slow' }, { value: 'b', label: 'Fast' }]} /></GlassSheetContent></GlassSheet>
        <GlassDialog open={dlg} onOpenChange={setDlg}><GlassDialogContent><GlassDialogTitle>New trip</GlassDialogTitle><GlassInput aria-label="Name of the trip" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      </GlassSidebarInset>
    </GlassSidebarProvider>
  )
}

function Letters({ popconfirm = false, own = false }: { popconfirm?: boolean; own?: boolean }) {
  const [rows, setRows] = useState(['Ana', 'Mateo', 'Yuki', 'Kwame', 'Mei'])
  const [on, setOn] = useState<string[]>([])
  const [ask] = useState(() => createConfirm())
  const go = () => { setRows((r) => r.filter((x) => !on.includes(x))); setOn([]) }
  const remove = async () => { if (await ask()) go() }
  return (
    <div className="p-6"><a href="#x">before</a>
      <ul>{rows.map((r) => <li key={r}><label><input type="checkbox" checked={on.includes(r)} onChange={() => setOn(on.includes(r) ? on.filter((x) => x !== r) : [...on, r])} />{r}</label></li>)}</ul>
      <GlassActionBar count={on.length} onClear={() => setOn([])}><GlassToolbarButton label="Delete" destructive onSelect={() => void remove()} /></GlassActionBar>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Delete these?</GlassDialogTitle><GlassDialogDescription>For good.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <a href="#y">after</a>
    </div>
  )
}
function OwnBar() {
  const [rows, setRows] = useState(start)
  const [ask] = useState(() => createConfirm())
  return (<div className="p-6"><a href="#x">before</a>
    <GlassDataTable aria-label="Orders" columns={columns.slice(0, 4)} data={rows} pageSize={6} selectable selectionActions={(sel, clear) => <GlassButtonGroupItem onClick={async () => { if (!(await ask())) return; setRows((r) => r.filter((o) => !sel.includes(o.id))); clear() }}>Delete</GlassButtonGroupItem>} />
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Delete these?</GlassDialogTitle><GlassDialogDescription>For good.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <a href="#y">after</a></div>)
}
export default { Letters, OwnBar, DialogForm, TableBar, App } as Record<string, any>
