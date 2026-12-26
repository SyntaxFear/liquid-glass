// @ts-nocheck
import { useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, Calendar03Icon, CargoShipIcon, Delete02Icon, FileExportIcon, InboxIcon, Invoice01Icon, MailSend02Icon, Moon02Icon, Search01Icon, Settings01Icon, UserGroupIcon, Route01Icon } from '@hugeicons/core-free-icons'
import { wait, log } from './shared'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldHint, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const I = ({ i }) => <HugeiconsIcon icon={i} />
const names = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale', 'Tomasz Nowak', 'Chidi Okafor', 'Lucía Ortega']
const TONE = { Paid: 'green', Due: 'orange', Late: 'red' }
const start = Array.from({ length: 48 }, (_, i) => ({ id: String(4134 - i), customer: names[(i * 7) % 10], placed: new Date(Date.UTC(2026, 11, 22 - Math.floor(i / 2))).toISOString().slice(0, 10), status: ['Paid', 'Paid', 'Due', 'Paid', 'Late'][(i * 3) % 5], total: 24 + ((i * 137) % 860) }))
const spans = { week: { a: 214, b: 18420, c: 9, l: [22, 31, 28, 35, 30, 41, 27] }, month: { a: 962, b: 80310, c: 31, l: [180, 205, 198, 240, 232, 268] }, year: { a: 9870, b: 812600, c: 402, l: [410, 520, 760, 1080, 1240, 980, 1310, 1420] } }
const eur = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }
const months = Array.from({ length: 12 }, (_, i) => ({ month: `2026-${String(i + 1).padStart(2, '0')}-01`, freight: 212 + ((i * 173) % 400), port: 120 + ((i * 97) % 260) }))
const pages = [['Overview', InboxIcon], ['Orders', Invoice01Icon, 12], ['Calendar', Calendar03Icon], ['Messages', MailSend02Icon, 3]], office = [['Crew', UserGroupIcon], ['Settings', Settings01Icon]]
const week = [['kick', 'Kick-off', '14T10:00', '14T11:30', 'orange'], ['stand', 'Stand-up', '14T09:00', '14T09:15'], ['lunch', 'Lunch with Priya', '15T12:30', '15T14:00', 'green'], ['rev', 'Review', '16T09:00', '16T11:00'], ['tom', 'Interview, Tomás', '16T09:30', '16T10:30', 'red'], ['site', 'Site visit', '13T10:00', '13T13:00', 'orange']].map(([value, label, a, b, tone]) => ({ value, label, start: '2026-10-' + a, end: '2026-10-' + b, tone })).concat([{ value: 'porto', label: 'Mei is in Porto', start: '2026-10-14', end: '2026-10-16', tone: 'green' }])
const said = Array.from({ length: 16 }, (_, i) => ({ id: 's' + i, mine: i % 3 === 2, text: ['Did the crane come back?', 'Nearly. It stands at the gate and waits for a paper that nobody can find.', 'I will bring the paper and two coffees.', 'Good.'][i % 4], time: '14:' + (10 + i), reactions: i === 13 ? [{ emoji: '👍', count: 2 }] : [] }))

function NewOrder({ add, trigger }) {
  const [open, setOpen] = useState(false)
  return <GlassDialog open={open} onOpenChange={setOpen}>{trigger}<GlassDialogContent>
    <GlassDialogTitle>New Order</GlassDialogTitle><GlassDialogDescription>It goes to the yard as soon as you save it.</GlassDialogDescription>
    <GlassForm onSubmit={async (v) => { log('new', v); await wait(500); if (v.customer === 'Farah Aziz') return { customer: 'Farah has a bill to pay first.' }; add(v); setOpen(false); toast.success('Order added', { description: v.customer }) }}>
      <GlassField name="customer"><GlassFieldLabel>Customer</GlassFieldLabel><GlassCombobox required options={names.map((n) => ({ value: n, label: n }))} placeholder="Choose one" className="w-full" /><GlassFieldError match="valueMissing">Choose a customer.</GlassFieldError></GlassField>
      <GlassField name="total"><GlassFieldLabel>Total</GlassFieldLabel><GlassNumberInput defaultValue={120} min={1} format={eur} /></GlassField>
      <GlassField name="placed"><GlassFieldLabel>Ships</GlassFieldLabel><GlassDatePicker required className="w-full" /><GlassFieldError match="valueMissing">Choose a day.</GlassFieldError></GlassField>
      <GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea className="w-full" placeholder="For the yard" /></GlassField>
      <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose></GlassDialogFooter>
    </GlassForm></GlassDialogContent></GlassDialog>
}
function Overview() {
  const [span, setSpan] = useState('month'), n = spans[span]
  return <div className="flex flex-col gap-8">
    <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-semibold">Overview</h1><GlassTabs aria-label="Span" value={span} onValueChange={setSpan} options={['week', 'month', 'year'].map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }))} /></div>
    <GlassPanel className="p-6"><GlassStatGroup aria-label={'This ' + span}><GlassStat label="Containers" value={n.a} change={0.124} note={'from last ' + span} chart={<GlassSparkline data={n.l} className="h-7 w-14" />} /><GlassStat label="Income" value={n.b} format={eur} change={0.087} note={'from last ' + span} /><GlassStat label="Cancelled" value={n.c} change={-0.08} goodWhen="down" note={'from last ' + span} /></GlassStatGroup></GlassPanel>
    <div className="grid gap-6 lg:grid-cols-3"><GlassPanel className="p-5 lg:col-span-2"><h2 className="mb-4 font-semibold">Income by month</h2><GlassLineChart aria-label="Income by month" data={months} x="month" xLabel="Month" series={[{ key: 'freight', label: 'Freight' }, { key: 'port', label: 'Port' }]} height={240} /></GlassPanel>
      <GlassPanel className="p-5"><h2 className="mb-4 font-semibold">Where it goes</h2><GlassDonutChart aria-label="Where it goes" data={[{ label: 'Bergen', value: 42 }, { label: 'Porto', value: 31 }, { label: 'Batumi', value: 18 }, { label: 'Kobe', value: 9 }]} /></GlassPanel></div>
    <GlassPanel className="p-5"><h2 className="mb-4 font-semibold">Port and freight</h2><GlassBarChart aria-label="Port and freight" data={months.slice(0, 6)} x="month" xLabel="Month" series={[{ key: 'freight', label: 'Freight' }, { key: 'port', label: 'Port' }]} height={220} /></GlassPanel>
  </div>
}
function Orders({ rows, setRows }) {
  const none = { late: false, status: 'any', max: 900, when: null }, [f, setF] = useState(none), [d, setD] = useState(none), [edit, setEdit] = useState(null), [gone, setGone] = useState(null)
  const shown = useMemo(() => rows.filter((r) => (f.status === 'any' || r.status === f.status) && (!f.late || r.status === 'Late') && r.total <= f.max && (!f.when || (r.placed >= f.when[0] && r.placed <= f.when[1]))), [rows, f])
  const drop = (r) => { setRows((l) => l.filter((x) => x.id !== r.id)); toast('Order ' + r.id + ' deleted', { action: { label: 'Undo', onAction: () => setRows((l) => [r, ...l]) } }) }
  const columns = useMemo(() => [
    { accessor: 'customer', header: 'Customer', sortable: true, cell: (r) => <span className="flex items-center gap-2.5 font-medium"><GlassAvatar name={r.customer} size="sm" aria-hidden />{r.customer}</span> },
    { accessor: 'id', header: 'Order', sortable: true, hideable: true }, { accessor: 'placed', header: 'Placed', sortable: true, hideable: true },
    { accessor: 'status', header: 'Status', sortable: true, hideable: true, cell: (r) => <GlassChip size="sm" tone={TONE[r.status]} dot>{r.status}</GlassChip> },
    { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (r) => `€${r.total}` },
    { id: 'more', accessor: () => '', header: 'Actions', cell: (r) => <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="md" variant="bare" iconOnly aria-label={'More for ' + r.id}>···</GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => setEdit(r)}>Edit…</GlassMenuItem><GlassMenuItem onSelect={() => setRows((l) => l.map((x) => x.id === r.id ? { ...x, status: 'Paid' } : x))}>Mark as paid</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive onSelect={() => setGone(r)}>Delete…</GlassMenuItem></GlassMenuContent></GlassMenu> },
  ], [])
  const n = (f.status !== 'any') + f.late + (f.max < 900) + !!f.when
  return <div className="flex flex-col gap-6"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-semibold">Orders</h1><div className="flex gap-3">
    <GlassSheet side="right" onOpenChange={(o) => o && setD(f)}><GlassSheetTrigger>{n ? `Filters, ${n}` : 'Filters'}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Filters</GlassSheetTitle><GlassSheetDescription>Only what fits all of them is shown.</GlassSheetDescription><GlassSheetBody><div className="flex flex-col gap-6 py-2">
      <GlassField><GlassFieldLabel>Status</GlassFieldLabel><GlassSelect label="Status" className="w-full" value={d.status} onValueChange={(v) => setD((x) => ({ ...x, status: v }))} options={['any', 'Paid', 'Due', 'Late'].map((v) => ({ value: v, label: v === 'any' ? 'Any' : v }))} /></GlassField>
      <GlassField><GlassFieldLabel>Placed</GlassFieldLabel><GlassDateRangePicker className="w-full" value={d.when} onValueChange={(v) => setD((x) => ({ ...x, when: v }))} /></GlassField>
      <RangeSlider label="Up to" min={0} max={900} value={d.max} onChange={(v) => setD((x) => ({ ...x, max: v }))} />
      <Switch label="Only late ones" checked={d.late} onChange={(v) => setD((x) => ({ ...x, late: v }))} /></div></GlassSheetBody>
      <GlassSheetFooter><GlassSheetClose onClick={() => setF(none)}>Clear</GlassSheetClose><GlassSheetClose variant="solid" onClick={() => setF(d)}>Show</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <NewOrder add={(v) => setRows((l) => [{ id: String(5000 + l.length), customer: v.customer, placed: v.placed, status: 'Due', total: Number(v.total) }, ...l])} trigger={<GlassDialogTrigger material="tinted" className="bg-[#0088ff] text-white">New order</GlassDialogTrigger>} /></div></div>
    <GlassDataTable aria-label="Orders" columns={columns} data={shown} filterable selectable pageSize={10} selectionActions={(ids, clear) => <><GlassButtonGroupItem onClick={() => { setRows((l) => l.map((x) => ids.includes(x.id) ? { ...x, status: 'Paid' } : x)); toast.success(ids.length + ' marked as paid'); clear() }}>Paid</GlassButtonGroupItem><GlassButtonGroupItem onClick={() => { setRows((l) => l.filter((x) => !ids.includes(x.id))); clear() }}>Delete</GlassButtonGroupItem></>} />
    <GlassDialog open={!!edit} onOpenChange={(o) => !o && setEdit(null)}><GlassDialogContent><GlassDialogTitle>Edit Order</GlassDialogTitle>{edit && <GlassForm onSubmit={async (v) => { await wait(300); setRows((l) => l.map((x) => x.id === edit.id ? { ...x, customer: v.customer, total: Number(v.total), status: v.status } : x)); setEdit(null); toast.success('Saved') }}>
      <GlassField name="customer"><GlassFieldLabel>Customer</GlassFieldLabel><GlassInput required defaultValue={edit.customer} className="w-full" /><GlassFieldError match="valueMissing">Who is it for?</GlassFieldError></GlassField><GlassField name="total"><GlassFieldLabel>Total</GlassFieldLabel><GlassNumberInput defaultValue={edit.total} min={1} /></GlassField><GlassField name="status"><RadioGroup label="Status" name="status" value={edit.status} options={['Paid', 'Due', 'Late'].map((v) => ({ value: v, label: v }))} /></GlassField>
      <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose></GlassDialogFooter></GlassForm>}</GlassDialogContent></GlassDialog>
    <GlassDialog alert open={!!gone} onOpenChange={(o) => !o && setGone(null)}><GlassDialogContent><GlassDialogTitle>Delete the order?</GlassDialogTitle><GlassDialogDescription>{gone && `${gone.customer} will be told by mail.`}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose value="confirm" variant="destructive" onClick={() => drop(gone)}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
function Chat() {
  const [who, setWho] = useState(names[0]), [all, setAll] = useState(said), [typing, setTyping] = useState(false)
  const send = async ({ text }) => { log('send', text); const id = 'm' + Date.now(); setAll((l) => [...l, { id, mine: true, text, time: '15:00', status: 'sent', reactions: [] }]); setTyping(true); wait(1500).then(() => { setTyping(false); setAll((l) => [...l, { id: id + 'r', text: 'All right, at six at the gate.', time: '15:01', reactions: [] }]) }) }
  return <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]"><GlassItemGroup aria-label="Conversations">{names.slice(0, 4).map((p, i) => <GlassItem key={p} media={<GlassAvatar name={p} status="online" />} title={p} description={<span className="block truncate">{said[i].text}</span>} meta={'14:0' + i} selected={p === who} onClick={() => setWho(p)} />)}</GlassItemGroup>
    <div className="flex min-w-0 flex-col gap-3"><h1 className="text-2xl font-semibold">{who}</h1><GlassMessageScroller aria-label={'With ' + who} className="h-[26rem]"><GlassMarker sticky>Today</GlassMarker>
      {all.map((m) => <GlassMessage key={m.id} from={m.mine ? 'me' : 'them'} name={m.mine ? 'You' : who} avatar={m.mine ? undefined : <GlassAvatar name={who} aria-hidden />} time={m.time} status={m.status} reactions={m.reactions} onReact={(e) => setAll((l) => l.map((x) => x.id !== m.id ? x : { ...x, reactions: x.reactions.some((r) => r.emoji === e && r.mine) ? x.reactions.filter((r) => r.emoji !== e) : [...x.reactions, { emoji: e, count: 1, mine: true }] }))} actions={<GlassMessageAction asChild label="Copy"><GlassCopyButton value={m.text} variant="soft" size="sm" iconOnly /></GlassMessageAction>}>{m.text}</GlassMessage>)}
      {typing && <GlassMessage key="t" name={who} avatar={<GlassAvatar name={who} aria-hidden />} streaming />}</GlassMessageScroller>
      <GlassPromptInput placeholder={'Write to ' + who} onSend={send} /></div></div>
}
function Settings({ dark, setDark }) {
  return <div className="flex max-w-xl flex-col gap-6"><h1 className="text-2xl font-semibold">Settings</h1><GlassPanel className="p-6"><GlassForm onSubmit={async (v) => { log('settings', v); await wait(400); toast.success('Saved') }}>
    <GlassField name="company"><GlassFieldLabel>Company</GlassFieldLabel><GlassInput required defaultValue="Harbour" className="w-full" /><GlassFieldHint>It stands on every bill.</GlassFieldHint></GlassField>
    <GlassField name="city"><GlassFieldLabel>City</GlassFieldLabel><GlassSelect label="City" className="w-full" defaultValue="Porto" options={['Porto', 'Bergen', 'Batumi', 'Kobe'].map((v) => ({ value: v, label: v }))} /></GlassField>
    <GlassField name="about"><GlassFieldLabel>About</GlassFieldLabel><GlassTextarea className="w-full" defaultValue="Freight by sea since 1987." /></GlassField>
    <Switch label="Dark" checked={dark} onChange={setDark} /><Checkbox label="Mail me every Monday" /><GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white">Save changes</GlassButton></GlassForm></GlassPanel></div>
}
export function Admin() {
  const [at, setAt] = useState(new URLSearchParams(location.search).get('at') || 'Overview'), [dark, turn] = useState(document.documentElement.dataset.theme === 'dark'), [rows, setRows] = useState(start), [events, setEvents] = useState(week), [cmd, setCmd] = useState(false)
  const setDark = (v) => { turn(v); document.documentElement.dataset.theme = v ? 'dark' : 'light' }
  const go = (name) => ({ href: '#' + name, current: name === at, onClick: (e) => (e.preventDefault(), setAt(name)) })
  const links = (l) => l.map(([name, icon, n]) => <GlassSidebarMenuItem key={name}><GlassSidebarMenuButton {...go(name)}><I i={icon} />{name}</GlassSidebarMenuButton>{n && <GlassSidebarMenuBadge>{n}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)
  const items = [...pages, ...office].map(([name, icon]) => ({ value: name, label: 'Go to ' + name, group: 'Pages', icon: <I i={icon} />, onSelect: () => setAt(name) })).concat([{ value: 'theme', label: dark ? 'Light theme' : 'Dark theme', group: 'Do', icon: <I i={Moon02Icon} />, onSelect: () => setDark(!dark) }, { value: 'export', label: 'Export orders', description: 'Takes a moment', group: 'Do', icon: <I i={FileExportIcon} />, onSelect: async () => { await wait(1200); toast.success('Exported') } }])
  return <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50"><GlassToaster />
    <GlassNavbar variant="bar" skipTo="#main"><GlassNavbarBrand href="#top"><I i={CargoShipIcon} />Harbour</GlassNavbarBrand><GlassNavbarLinks aria-label="Harbour">{['Overview', 'Orders', 'Calendar'].map((n) => <GlassNavbarLink key={n} {...go(n)}>{n}</GlassNavbarLink>)}</GlassNavbarLinks>
      <GlassNavbarActions><GlassNavbarAction onClick={() => setCmd(true)}>Search</GlassNavbarAction><GlassNavbarAction onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <GlassCommandDialog items={items} open={cmd} onOpenChange={setCmd} />
    <GlassSidebarProvider><GlassSidebar className="sticky top-20 h-[calc(100dvh-6rem)] w-60"><GlassSidebarContent aria-label="Pages"><GlassSidebarMenu>{links(pages)}</GlassSidebarMenu><GlassSidebarGroup collapsible><GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>{links(office)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent>
      <GlassSidebarFooter><GlassMenu><GlassMenuTrigger asChild><GlassSidebarMenuButton size="lg" tooltip="Ines Duarte"><GlassAvatar name="Ines Duarte" className="size-8" aria-hidden /><span className="truncate">Ines Duarte</span></GlassSidebarMenuButton></GlassMenuTrigger><GlassMenuContent side="top"><GlassMenuItem onSelect={() => setAt('Settings')}>Settings</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem>Sign out</GlassMenuItem></GlassMenuContent></GlassMenu></GlassSidebarFooter><GlassSidebarRail /></GlassSidebar>
      <GlassSidebarInset id="main"><div className="min-w-0 p-4 sm:p-6"><GlassSidebarTrigger className="mb-4" />
        {at === 'Overview' && <Overview />}{at === 'Orders' && <Orders rows={rows} setRows={setRows} />}{at === 'Messages' && <Chat />}{at === 'Settings' && <Settings dark={dark} setDark={setDark} />}
        {at === 'Calendar' && <><h1 className="mb-5 text-2xl font-semibold">Calendar</h1><GlassEventCalendar events={events} onEventsChange={setEvents} onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New event', ...slot })} now="2026-10-14T10:24" weekStartsOn={1} hourCycle={24} /></>}
        {at === 'Crew' && <><h1 className="mb-5 text-2xl font-semibold">Crew</h1><GlassItemGroup aria-label="Crew">{names.map((p, i) => <GlassItem key={p} media={<GlassAvatar name={p} size="lg" />} title={p} description={['Crane', 'Gate', 'Yard'][i % 3]} actions={<GlassSoftButton size="sm" onClick={() => toast(p + ' was called')}>Call</GlassSoftButton>} />)}</GlassItemGroup></>}
      </div></GlassSidebarInset></GlassSidebarProvider></div>
}
