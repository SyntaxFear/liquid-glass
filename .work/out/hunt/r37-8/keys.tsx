import { useMemo, useState, useSyncExternalStore } from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetClose, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

type Order = { id: string; client: string; job: string; status: 'New' | 'Printing' | 'Ready'; total: number; due: string; note: string }
type Mate = { email: string; name: string; role: string }
const W: any = typeof window === 'undefined' ? {} : window
W.wav = (() => { const n = 8000 * 4, b = new DataView(new ArrayBuffer(44 + n)), t = (o: number, x: string) => [...x].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); t(0, 'RIFF'); b.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); t(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128 + 3 * Math.sin(i / 9)); return URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' })) })()
const NAMES = ['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Lena Vogt', 'Omar Haddad', 'Inês Prata']
const JOBS = ['Menus, 200', 'Wedding cards', 'Posters A2', 'Catalogue', 'Stickers, round', 'Book, 48 pages']
const first = () => ({ me: '', orders: Array.from({ length: 23 }, (_, i): Order => ({ id: String(4100 + i), client: NAMES[i % 6], job: JOBS[(i * 5) % 6], status: (['New', 'Printing', 'Ready'] as const)[i % 3], total: 48 + ((i * 137) % 900), due: `2026-12-${String(8 + (i % 20)).padStart(2, '0')}`, note: '' })), team: [{ email: 'ana@nivim.shop', name: 'Ana Beridze', role: 'Owner' }, { email: 'kofi@nivim.shop', name: 'Kofi Mensah', role: 'Printer' }] as Mate[], prefs: { mail: true, open: false, days: 14, paper: 'recycled', view: 'week' }, alert: true })
let store = (() => { try { return JSON.parse(sessionStorage.shop) } catch { return first() } })()
const subs = new Set<() => void>()
const put = (next: any) => { store = { ...store, ...next }; sessionStorage.shop = JSON.stringify(store); subs.forEach((f) => f()) }
W.store = () => store; W.sent = []; W.fail = 0
/** The server: 300 to 700 ms, and it fails when told to. */
const server = async (what: string, body: any, then: () => void) => { await new Promise((r) => setTimeout(r, 300 + ((W.sent.length * 170) % 400))); W.sent.push([what, body]); if (W.fail-- > 0) throw new Error('503'); W.fail = Math.max(0, W.fail); then() }
const use = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => store) as ReturnType<typeof first>
const money = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR' }).format(n)
const TONE = { New: 'blue', Printing: 'orange', Ready: 'green' } as const

function Login() {
  return <main className="grid min-h-dvh place-items-center p-4"><GlassCard className="w-full max-w-sm p-6">
    <h1 className="text-2xl font-semibold">Nivim Print</h1><p className="mt-1 mb-5 text-sm opacity-70">Sign in to the shop.</p>
    <GlassForm onSubmit={async (v: { email: string; password: string }) => { let bad = false; await server('login', v, () => { bad = v.password !== 'paper'; if (!bad) put({ me: v.email }) }); if (bad) return { password: 'That is not the password.' } }}>
      <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your email.</GlassFieldError><GlassFieldError match="typeMismatch">Enter a whole address.</GlassFieldError></GlassField>
      <GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassInput type="password" required className="w-full" /><GlassFieldError match="valueMissing">Enter your password.</GlassFieldError></GlassField>
      <GlassField name="stay"><Checkbox label="Stay signed in" /></GlassField>
      <GlassFormMessage /><GlassFormSubmit pendingLabel="Signing in" successLabel="Signed in" className="w-full">Sign in</GlassFormSubmit>
    </GlassForm></GlassCard></main>
}

function Today() {
  const s = use(), [day, setDay] = useState<string | null>('2026-12-10'), [words, set] = useState(''), [said, say] = useState<string[]>([])
  const due = s.orders.filter((o) => o.due === day), sum = due.reduce((n, o) => n + o.total, 0), ready = s.orders.filter((o) => o.status === 'Ready').length
  return <div className="grid gap-5 lg:grid-cols-3">
    <GlassAlert className="lg:col-span-3" tone="orange" title="The cutter is being serviced on Friday" open={s.alert} onOpenChange={(alert) => put({ alert })} dismissible actions={<GlassAlertAction onClick={() => toast('We told everybody')}>Tell the clients</GlassAlertAction>}>Orders with round corners take a day longer.</GlassAlert>
    <GlassCard className="flex flex-col gap-4 p-5"><h2 className="flex items-center gap-2 text-lg font-semibold">Due <GlassBadge>{String(due.length)} orders</GlassBadge></h2><GlassStat label="Worth" value={sum} format={{ style: 'currency', currency: 'EUR' }} /><Progress label="Ready" value={ready} max={s.orders.length} showValue />
      <GlassTooltip><GlassTooltipTrigger aria-label="Print the list">Print</GlassTooltipTrigger><GlassTooltipContent>Print the list of the day</GlassTooltipContent></GlassTooltip></GlassCard>
    <GlassCard className="p-5"><GlassCalendar variant="plain" aria-label="Day" value={day} onValueChange={(d: any) => setDay(d)} defaultMonth="2026-12" /></GlassCard>
    <GlassCard className="p-5"><h2 className="mb-3 text-lg font-semibold">The day</h2>{due.length ? <GlassTimeline items={due.map((o) => ({ id: o.id, title: o.job, body: o.client, time: o.due })) as any} /> : <GlassEmptyState size="sm" kind="done" title="Nothing is due" />}</GlassCard>
    <GlassCard className="flex flex-col gap-2 p-5 lg:col-span-3"><h2 className="text-lg font-semibold">Shop floor</h2>
      <GlassMessage name="Kofi Mensah" avatar={<GlassAvatar name="Kofi Mensah" aria-hidden />} time="09:12">The blue is out. Can the posters wait?</GlassMessage>
      <GlassMessage name="Kofi Mensah" avatar={<GlassAvatar name="Kofi Mensah" aria-hidden />} time="09:13"><GlassAudioPlayer label="Kofi, voice note" src={W.wav} duration={4} tone="current" className="w-56" /></GlassMessage>
      {said.map((t, i) => <GlassMessage key={i} from="me" time="09:20" status="sent">{t}</GlassMessage>)}
      <form className="mt-2 flex items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (!words.trim()) return; say([...said, words]); set('') }}><GlassTextarea aria-label="Message" placeholder="Write to the floor" value={words} onChange={(e) => set(e.target.value)} className="min-w-0 flex-1" /><GlassButton type="submit" material="tinted">Send</GlassButton></form>
    </GlassCard></div>
}

function Orders() {
  const s = use(), [q, setQ] = useState(''), [only, setOnly] = useState<string[]>([]), [open, setOpen] = useState<string | null>(null), [note, setNote] = useState(''), [busy, setBusy] = useState(false), [ask, setAsk] = useState<string[] | null>(null), [error, setError] = useState('')
  const rows = useMemo(() => s.orders.filter((o) => !only.length || only.includes(o.status)), [s.orders, only]), one = s.orders.find((o) => o.id === open)
  const show = (o: Order) => { setNote(o.note); setOpen(o.id) }
  const columns = useMemo<GlassDataTableColumn<Order>[]>(() => [{ accessor: 'id', header: 'Order', sortable: true, cell: (o) => <button className="cursor-pointer font-medium underline-offset-2 hover:underline" onClick={() => show(o)}>{o.id}</button> }, { accessor: 'client', header: 'Client', sortable: true }, { accessor: 'job', header: 'Job', hideable: true }, { accessor: 'status', header: 'Status', sortable: true, cell: (o) => <GlassChip size="sm" dot tone={TONE[o.status]}>{o.status}</GlassChip> }, { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (o) => money(o.total) }], [])
  const save = async () => { setBusy(true); try { await server('note', { id: open, note }, () => put({ orders: s.orders.map((o) => (o.id === open ? { ...o, note } : o)) })); toast.success('Saved'); setOpen(null) } catch { toast.error('Not saved', { description: 'The server did not answer.' }) } finally { setBusy(false) } }
  return <><div className="mb-4 flex flex-wrap items-center gap-3"><h1 className="me-auto text-2xl font-semibold">Orders</h1><GlassChipGroup aria-label="Status">{(['New', 'Printing', 'Ready'] as const).map((k) => <GlassChip key={k} pressed={only.includes(k)} onPressedChange={(on) => setOnly(on ? [...only, k] : only.filter((x) => x !== k))}>{k}</GlassChip>)}</GlassChipGroup></div>
    <GlassDataTable aria-label="Orders" columns={columns} data={rows} filterable filter={q} onFilterChange={setQ} selectable pageSize={8} stack selectionActions={(ids, clear) => <><GlassButtonGroupItem onClick={() => server('ready', ids, () => { put({ orders: store.orders.map((o: Order) => (ids.includes(o.id) ? { ...o, status: 'Ready' } : o)) }); clear() })}>Ready</GlassButtonGroupItem><GlassButtonGroupItem onClick={() => setAsk(ids)}>Delete</GlassButtonGroupItem></>} empty={<GlassEmptyState size="sm" title="No orders" actions={<GlassEmptyStateAction onClick={() => setOnly([])}>Show all</GlassEmptyStateAction>} />} />
    <GlassDialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><GlassDialogContent><GlassDialogTitle>Delete {ask?.length} orders?</GlassDialogTitle><GlassDialogDescription>{error || 'They are gone for everybody.'}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassButton onClick={async () => { const ids = ask!; try { setError(''); await server('delete', ids, () => put({ orders: store.orders.filter((o: Order) => !ids.includes(o.id)) })); setAsk(null); toast(`${ids.length} orders deleted`) } catch { setError('The server did not answer. Try again.') } }}>Delete</GlassButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet side="right" open={!!one} onOpenChange={(o) => !o && setOpen(null)}><GlassSheetContent><GlassSheetTitle>Order {one?.id}</GlassSheetTitle><GlassSheetDescription>{one?.client}, {one && money(one.total)}</GlassSheetDescription><GlassSheetBody>
      <div className="flex flex-col gap-5"><GlassSelect label="Status" options={['New', 'Printing', 'Ready'].map((v) => ({ value: v, label: v }))} value={one?.status ?? 'New'} onValueChange={(v) => put({ orders: s.orders.map((o) => (o.id === open ? { ...o, status: v } : o)) })} className="w-full" />
        <GlassField><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea value={note} onChange={(e) => setNote(e.target.value)} className="w-full" /><GlassFieldHint>Only the shop sees it.</GlassFieldHint></GlassField></div></GlassSheetBody>
      <GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassButton material="tinted" disabled={busy} onClick={save}>Save</GlassButton></GlassSheetFooter></GlassSheetContent></GlassSheet></>
}

const ROLES = [{ value: 'Printer', label: 'Printer' }, { value: 'Designer', label: 'Designer' }, { value: 'Driver', label: 'Driver' }]
const TOWNS = ['Tbilisi', 'Batumi', 'Kutaisi', 'Rustavi', 'Gori', 'Telavi'].map((t) => ({ value: t.toLowerCase(), label: t }))
function Team() {
  const s = use(), [open, setOpen] = useState(false), [step, setStep] = useState('who'), [d, set] = useState({ name: '', email: '', role: 'Printer', town: null as string | null }), [busy, setBusy] = useState(false)
  const go = async () => { setBusy(true); try { await server('invite', d, () => put({ team: [...store.team, { name: d.name, email: d.email, role: d.role }] })); setOpen(false); setStep('who'); set({ name: '', email: '', role: 'Printer', town: null }); toast.success('Invited', { description: d.email }) } catch { toast.error('Not sent') } finally { setBusy(false) } }
  return <><div className="mb-4 flex items-center"><h1 className="me-auto text-2xl font-semibold">Team</h1>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Invite</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Invite somebody</GlassDialogTitle>
      <GlassStepper aria-label="Invite" value={step} onValueChange={setStep} steps={[{ value: 'who', label: 'Who' }, { value: 'what', label: 'Work' }, { value: 'look', label: 'Check' }]}>
        <GlassStepperPanel value="who"><div className="flex flex-col gap-4 py-2"><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput value={d.name} onChange={(e) => set({ ...d, name: e.target.value })} className="w-full" /></GlassField><GlassField><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" value={d.email} onChange={(e) => set({ ...d, email: e.target.value })} className="w-full" /></GlassField></div></GlassStepperPanel>
        <GlassStepperPanel value="what"><div className="flex flex-col gap-4 py-2"><GlassSelect label="Role" options={ROLES} value={d.role} onValueChange={(role) => set({ ...d, role })} className="w-full" /><GlassField><GlassFieldLabel>Town</GlassFieldLabel><GlassCombobox options={TOWNS} value={d.town} onValueChange={(town) => set({ ...d, town })} className="w-full" /></GlassField></div></GlassStepperPanel>
        <GlassStepperPanel value="look"><p className="py-4" data-look="">{d.name}, {d.role} in {d.town ?? 'no town'}</p></GlassStepperPanel>
        <div className="flex justify-between"><GlassStepperPrevious />{step === 'look' ? <GlassButton material="tinted" disabled={busy} onClick={go}>Send invitation</GlassButton> : <GlassStepperNext disabled={step === 'who' && !d.name} />}</div>
      </GlassStepper></GlassDialogContent></GlassDialog></div>
    <GlassItemGroup aria-label="Team">{s.team.map((m) => <GlassItem key={m.email} media={<GlassAvatar name={m.name} size="lg" aria-hidden />} title={m.name} description={m.email} meta={m.role} swipeActions={[{ label: 'Remove', tone: 'red', removes: true, onSelect: () => server('remove', m.email, () => put({ team: store.team.filter((x: Mate) => x.email !== m.email) })) }] as any} />)}</GlassItemGroup></>
}

function Settings() {
  const s = use(), p = s.prefs, set = (x: any) => put({ prefs: { ...store.prefs, ...x } })
  return <div className="max-w-2xl"><h1 className="mb-4 text-2xl font-semibold">Settings</h1><GlassAccordion defaultValue={['mail']} multiple>
    <GlassAccordionItem value="mail"><GlassAccordionTrigger>Mail</GlassAccordionTrigger><GlassAccordionContent><div className="flex flex-col gap-4"><GlassField orientation="horizontal"><GlassFieldLabel>Weekly summary</GlassFieldLabel><GlassFieldHint>Every Monday, at nine</GlassFieldHint><Switch checked={p.mail} onChange={(mail) => set({ mail })} /></GlassField><GlassField orientation="horizontal"><GlassFieldLabel>New orders</GlassFieldLabel><Switch checked={p.open} onChange={(open) => set({ open })} /></GlassField></div></GlassAccordionContent></GlassAccordionItem>
    <GlassAccordionItem value="work"><GlassAccordionTrigger>Work</GlassAccordionTrigger><GlassAccordionContent><div className="flex flex-col gap-5"><RangeSlider label="Days to pay" min={0} max={60} value={p.days} onChange={(days) => set({ days })} showValue /><RadioGroup label="Paper" options={[{ value: 'recycled', label: 'Recycled' }, { value: 'white', label: 'White' }] as any} value={p.paper} onChange={(paper) => set({ paper })} /><GlassTabs aria-label="Calendar" value={p.view} onValueChange={(view) => set({ view })} options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} /></div></GlassAccordionContent></GlassAccordionItem>
  </GlassAccordion></div>
}

const PAGES: any = { today: ['Today', Today], orders: ['Orders', Orders], team: ['Team', Team], settings: ['Settings', Settings] }
export function App() {
  const s = use(), at = useSyncExternalStore((f) => (addEventListener('hashchange', f), () => removeEventListener('hashchange', f)), () => location.hash.slice(1) || 'today'), Page = (PAGES[at] ?? PAGES.today)[1]
  if (!s.me) return <><Login /><GlassToaster /></>
  return <><GlassBanner dismissible storageKey="nivim-winter">We close on the 31st at two.</GlassBanner>
    <GlassNavbar><GlassNavbarBrand href="#today">Nivim</GlassNavbarBrand><GlassNavbarLinks>{Object.keys(PAGES).map((k) => <GlassNavbarLink key={k} href={'#' + k} current={at === k}>{PAGES[k][0]}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions>
      <GlassPopover><GlassPopoverTrigger>Help</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Call Ana</GlassPopoverTitle><p className="text-sm">+995 555 010 203</p><GlassPopoverClose>Done</GlassPopoverClose></GlassPopoverContent></GlassPopover>
      <GlassDropdownMenu><GlassDropdownMenuTrigger aria-label="Account">Ana</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => (document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')}>Dark or light</GlassDropdownMenuItem><GlassDropdownMenuItem onSelect={() => put({ me: '' })}>Sign out</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto w-full max-w-5xl p-4 pb-24"><Page key={at} /></main><GlassToaster /></>
}
