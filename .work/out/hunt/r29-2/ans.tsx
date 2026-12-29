// Pages that answer: radial menu, world clock, tilt card, user menu, wheel picker
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
const log = (...a: unknown[]) => void ((window as any).log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="7" /></svg>
const Ask = ({ open, set, title }: { open: boolean; set: (o: boolean) => void; title: string }) => <GlassDialog open={open} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>{title}</GlassDialogTitle><GlassInput aria-label="New name" className="w-full" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>

export const RadDialog = () => {
  const [open, set] = useState(false)
  return <main className="grid h-[600px] place-items-center"><GlassRadialMenu label="Add" items={['Rename', 'Note', 'Place'].map((label) => ({ label, icon: <Dot />, onSelect: () => (log(label), set(true)) }))} /><Ask open={open} set={set} title="Rename it" /></main>
}
export const RadSort = () => {
  const [all, set] = useState(['Photo', 'Note', 'Place', 'Date', 'Song'])
  return <main className="grid h-[600px] place-items-center"><GlassToaster /><GlassRadialMenu label="Add" items={all.map((label) => ({ label, icon: <Dot />, onSelect: () => (log(label), toast(`${label} added`), set((was) => [label, ...was.filter((one) => one !== label)])) }))} /></main>
}
export const RadGone = () => {
  const [all, set] = useState(['Photo', 'Note', 'Place', 'Date', 'Song'])
  return <main className="grid h-[600px] place-items-center"><GlassRadialMenu label="Add" items={all.map((label) => ({ label, icon: <Dot />, onSelect: () => (log(label), set((was) => was.filter((one) => one !== label))) }))} /><GlassInput aria-label="After" /></main>
}
export const RadRows = () => {
  const [rows, set] = useState(Array.from({ length: 12 }, (_, i) => ({ id: `r${i}`, name: `Trip ${i}` })))
  return <main className="mx-auto max-w-2xl p-6"><GlassToaster /><GlassDataTable aria-label="Trips" data={rows} pageSize={6} columns={[{ accessor: 'name', header: 'Name', sortable: true }, { accessor: 'id', header: 'What', cell: (row: any) => <GlassRadialMenu size="sm" label={`More ${row.name}`} items={['Delete', 'Star', 'Copy'].map((label) => ({ label, icon: <Dot />, onSelect: () => (log(label, row.name), label === 'Delete' && set((all) => all.filter((one) => one.id !== row.id))) }))} /> }]} /></main>
}
export const RadSorted = () => {
  const [items, set] = useState(['Ana', 'Ben', 'Cleo', 'Dan'].map((v) => ({ value: v, label: v })))
  return <main className="mx-auto max-w-md p-24"><GlassSortableList aria-label="People" items={items.map((one) => ({ ...one, trailing: <GlassRadialMenu size="sm" label={`More ${one.label}`} items={['Star', 'Copy'].map((label) => ({ label, icon: <Dot />, onSelect: () => log(label, one.label) }))} /> }))} onItemsChange={(next) => (log('moved'), set(next.map(({ value, label }: any) => ({ value, label }))))} /></main>
}
export const Clock = () => {
  const [cities, set] = useState(['America/New_York', 'Asia/Kolkata', 'Asia/Tokyo', 'Europe/Lisbon'].map((timeZone) => ({ timeZone })))
  const [asks, ask] = useState<{ timeZone: string } | null>(null)
  return <main className="mx-auto max-w-md p-6"><GlassToaster /><GlassWorldClock aria-label="Offices" cities={cities} onRemove={ask} /><GlassDialog open={!!asks} onOpenChange={(o) => !o && ask(null)}><GlassDialogContent><GlassDialogTitle>Take {asks?.timeZone} off?</GlassDialogTitle><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose onClick={() => { const at = cities.indexOf(asks!); set(cities.filter((one) => one !== asks)); toast('Taken off', { action: { label: 'Undo', onAction: () => set((now) => [...now.slice(0, at), asks!, ...now.slice(at)]) } }) }}>Remove it</GlassDialogClose></GlassDialogContent></GlassDialog></main>
}
export const Tilt = () => {
  const [open, set] = useState(false), [n, more] = useState(0)
  return <main className="mx-auto flex max-w-xl flex-col gap-4 p-6"><a href="#ticket" onClick={() => log('LINK')} data-link="" className="block w-72 rounded-[28px]"><GlassTiltCard className="h-44 p-5"><GlassTiltLayer>Whole card a link</GlassTiltLayer></GlassTiltCard></a><GlassTiltCard key={n % 2} className="h-52 w-72 p-5" data-card=""><GlassTiltLayer depth={50}><h3>Opera {n}</h3></GlassTiltLayer><GlassInput aria-label="Note" /><GlassButton onClick={() => (more(n + 1), set(true))}>Book</GlassButton></GlassTiltCard><Ask open={open} set={set} title="Seats" /></main>
}
const people = [{ value: 'studio', name: 'Mateo Silva', email: 'mateo@studio.example' }, { value: 'home', name: 'Mateo Silva', email: 'mateo@home.example' }, { value: 'club', name: 'Rowing Club', email: 'boats@club.example' }]
export const User = () => {
  const [who, set] = useState<string | null>('studio'), [open, go] = useState(false), [dark, turn] = useState(false)
  const user = people.find((one) => one.value === who) ?? null
  return <><GlassToaster /><div key={who} data-theme={dark ? 'dark' : undefined}><GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassNavbarActions><GlassUserMenu variant="plain" user={user}>{user ? <><GlassUserMenuAccounts accounts={people} value={who!} onValueChange={(v) => (log('to', v), set(v), toast(`Now ${v}`))} /><GlassMenuSeparator /><GlassMenuItem onSelect={() => go(true)}>Settings</GlassMenuItem><GlassMenuItem onSelect={() => turn(!dark)}>Dark</GlassMenuItem><GlassMenuItem onSelect={() => (log('out'), set(null))}>Sign out</GlassMenuItem></> : <GlassMenuItem onSelect={() => (log('in'), set('studio'))}>Sign in</GlassMenuItem>}</GlassUserMenu></GlassNavbarActions></GlassNavbar><main className="p-6"><GlassInput aria-label="After" /></main><Ask open={open} set={go} title="Settings" /></div></>
}
const MONTHS = ['January', 'February', 'March', 'April']
const long = (m: string) => [31, 28, 31, 30][MONTHS.indexOf(m)]
export const Birthday = () => {
  const [day, setDay] = useState(31), [month, setMonth] = useState('January'), [sent, tell] = useState('')
  return <main className="mx-auto max-w-md p-6"><GlassForm onSubmit={(v: any) => { log('sent', v); tell(JSON.stringify(v)) }}><GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassWheelPicker aria-label="Birthday"><GlassWheel aria-label="Day" name="day" options={Array.from({ length: long(month) }, (_, i) => i + 1)} value={day} onValueChange={(v) => (log('day', v), setDay(v))} /><GlassWheel aria-label="Month" name="month" options={MONTHS} value={month} onValueChange={(v) => (log('month', v), setMonth(v), setDay((was) => Math.min(was, long(v))))} /></GlassWheelPicker><GlassField name="after"><GlassFieldLabel>After</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassFormMessage sent="Thank you" /><GlassFormSubmit>Send</GlassFormSubmit></GlassForm><p data-sent="">{sent}</p></main>
}
export const WheelForm = () => {
  const [n, again] = useState(0), [kept, keep] = useState<number | null>(null)
  return <main className="mx-auto max-w-md p-6"><GlassToaster /><p data-kept="">{String(kept)}</p><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Timer {n}</GlassSheetTitle><GlassSheetBody><GlassForm onSubmit={(v: any) => { log('sent', v) }}><GlassField name="minutes"><GlassFieldLabel>Minutes</GlassFieldLabel><GlassWheelPicker options={[5, 10, 15, 20, 25, 30]} value={kept} required unit="min" onValueChange={(v) => (log('to', v), keep(v), again(n + 1), toast(`${v} min`), history.replaceState(null, '', `#${v}`))} /><GlassFieldError match="valueMissing">How long?</GlassFieldError></GlassField><GlassField name="after"><GlassFieldLabel>After</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassFormSubmit>Send</GlassFormSubmit><GlassButton type="reset">Reset</GlassButton></GlassForm><div className="h-[700px]" /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
}
