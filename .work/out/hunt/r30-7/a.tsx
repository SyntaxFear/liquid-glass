import { useMemo, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const q = () => new URLSearchParams(location.search)
const act = () => q().get('act') ?? ''
type X = { close: () => void; gone: () => void }
/** What the page sees inside a callback, and right after. */
const told = (x: X, name: string, v: any, set?: () => void) => {
  const f = document.querySelector('form')
  const see = () => (f ? [...new FormData(f)].map((e) => e.join('=')).join('&') : '')
  const who = () => { const e = document.activeElement as any; return e === document.body ? 'BODY' : (e.getAttribute('aria-label') || e.textContent || e.name || e.tagName).slice(0, 30) }
  const one: any = { name, v, form: see(), focus: who() }
  w.log.push(one)
  const a = act()
  if (a === 'flush' && set) flushSync(set); else set?.()
  one.set = see()
  if (a === 'submit') f?.requestSubmit()
  if (a === 'close') x.close()
  if (a === 'gone') x.gone()
  queueMicrotask(() => { one.soon = see() })
  setTimeout(() => { one.later = see(); one.focusLater = who() }, 60)
}
const bay = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1800" viewBox="0 0 100 200"><path fill="#f6b38b" d="M0 0h100v200H0z"/><path fill="#2f6f8f" d="M0 122h100v78H0z"/></svg>')}`
type P = { id: string; name: string; spent: number; children?: P[] }
const posts: P[] = [{ id: 'travel', name: 'Travel', spent: 1080, children: [{ id: 'trains', name: 'Trains', spent: 284 }, { id: 'taxis', name: 'Taxis', spent: 96 }] }, { id: 'food', name: 'Food', spent: 45, children: [{ id: 'market', name: 'Market', spent: 9 }] }, { id: 'gifts', name: 'Gifts', spent: 45 }]
const SLOTS = ['19T09:00', '19T09:30', '19T13:00', '20T09:00', '21T18:00', '21T18:30'].map((t) => `2026-10-${t}`)

const Country = ({ x }: { x: X }) => { const [v, set] = useState<string | null>(null); return <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker value={v} onValueChange={(n) => told(x, 'country', n, () => set(n))} suggested={['GE', 'TR']} className="w-full" /></GlassField> }
const Booking = ({ x }: { x: X }) => { const [v, set] = useState<string | null>(null); return <GlassBookingSlots aria-label="Visit" name="slot" variant={q().get('plain') ? 'plain' : 'glass'} today="2026-10-16" slots={SLOTS} value={v} onValueChange={(n) => told(x, 'slot', n, () => set(n))} onMonthChange={(m) => told(x, 'month', m)} /> }
const Nested = ({ n }: { n: string }) => (
  <span className="inline-flex items-center gap-1">
    {n}
    <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton size="sm">Dialog {n}</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit {n}</GlassDialogTitle><GlassInput aria-label="New name" /><GlassSelect label="Kind" options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
    <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="sm">Menu {n}</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => w.log.push({ name: 'item', v: n })}>Rename</GlassMenuItem><GlassMenuItem>Copy</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassPopover><GlassPopoverTrigger>Pop {n}</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>About {n}</GlassPopoverTitle><GlassInput aria-label="Note" /></GlassPopoverContent></GlassPopover>
  </span>
)
const Tree = ({ x }: { x: X }) => {
  const [open, setOpen] = useState<string[]>(['travel']), [sel, setSel] = useState<string[]>([])
  const nested = !!q().get('nested')
  const columns = useMemo<GlassTreeTableColumn<P>[]>(() => [{ accessor: 'name', header: 'Name' }, { accessor: 'spent', header: 'Spent', align: 'end' }, ...(nested ? [{ header: 'More', cell: (r: P) => <Nested n={r.name} /> }] : [])], [nested])
  return <GlassTreeTable aria-label="Budget" columns={columns} data={posts} selectable expanded={open} onExpandedChange={(n) => told(x, 'open', n, () => setOpen(n))} selected={sel} onSelectedChange={(n) => told(x, 'sel', n, () => setSel(n))} />
}
const PARTS: any = { country: Country, booking: Booking, tree: Tree }

export const Frame = () => {
  const [open, setOpen] = useState(false), [on, setOn] = useState(true)
  const f = q().get('f') ?? 'Page'
  const P = PARTS[q().get('part')!]
  const x = { close: () => setOpen(false), gone: () => setOn(false) }
  const inner = <form onSubmit={(e) => { e.preventDefault(); w.log.push({ name: 'sent', v: [...new FormData(e.currentTarget)].map((e) => e.join('=')).join('&') }) }} className="flex flex-col gap-3"><GlassInput aria-label="Before" />{on && <P x={x} />}<GlassInput aria-label="After" /></form>
  if (f === 'Popover') return <main className="p-6"><GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Edit</GlassPopoverTitle>{inner}</GlassPopoverContent></GlassPopover></main>
  if (f === 'Dialog') return <main className="p-6"><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle>{inner}</GlassDialogContent></GlassDialog></main>
  if (f === 'Sheet') return <main className="p-6"><GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody>{inner}</GlassSheetBody></GlassSheetContent></GlassSheet></main>
  return <main className="mx-auto max-w-2xl p-6">{inner}</main>
}

/** A page that locks itself after a time, with something of its own open. */
export const Idle = () => {
  const [locked, setLocked] = useState(false), n = useRef(0)
  w.lock = () => setLocked(true)
  return (
    <main className="flex flex-col gap-4 p-6">
      <GlassInput aria-label="Name" />
      <Nested n="Page" />
      <GlassSelect label="Fruit" options={[{ value: 'a', label: 'Apple' }, { value: 'b', label: 'Pear' }]} />
      <GlassTooltip><GlassTooltipTrigger>Tip</GlassTooltipTrigger><GlassTooltipContent>A tip</GlassTooltipContent></GlassTooltip>
      <GlassSheet><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>A sheet</GlassSheetTitle><GlassSheetBody><GlassInput aria-label="In sheet" /></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassLockScreen locked={locked} onLockedChange={(l) => { n.current++; w.log.push({ name: 'locked', v: l }); setLocked(l) }} wallpaper={bay} check={q().get('code') ? (c) => c === '2468' : undefined}
        end={<GlassDialog><GlassDialogTrigger size="lg">SOS</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Call for help</GlassDialogTitle><GlassInput aria-label="Number" /><GlassDialogClose>Shut</GlassDialogClose></GlassDialogContent></GlassDialog>}>
        <GlassItemGroup><GlassItem title="Ana" description="The jeep leaves at six" actions={<GlassPopover><GlassPopoverTrigger>Reply</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Reply to Ana</GlassPopoverTitle><GlassInput aria-label="Words" /></GlassPopoverContent></GlassPopover>} /></GlassItemGroup>
      </GlassLockScreen>
    </main>
  )
}
