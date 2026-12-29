import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const log = (...v: any[]) => void w.log.push(v)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const data = (f: HTMLFormElement | null) => (f ? [...new FormData(f)].map((x) => x.join('=')).join('&') : '')

/* flip card */
export function FlipNest() {
  const [got, setGot] = useState('')
  return (
    <div className="flex flex-col gap-4">
      <GlassFlipCard aria-label="Card" className="h-72 w-80 p-5" onFlippedChange={(f) => log('flip', f)} front={<h3 className="pe-8">Front</h3>} back={
        <div className="flex flex-col items-start gap-3"><p className="pe-8">Back {got}</p>
          <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Edit</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit it</GlassDialogTitle><GlassInput aria-label="Text" onValueChange={setGot} /><GlassSelect label="Kind" options={[{ value: 'a', label: 'Noun' }, { value: 'b', label: 'Verb' }]} defaultValue="a" /><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
          <GlassPopover><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>About it</GlassPopoverTitle><p>Some words.</p><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>Menu</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => log('one')}>One</GlassMenuItem><GlassMenuItem>Two</GlassMenuItem></GlassMenuContent></GlassMenu></GlassPopoverContent></GlassPopover>
          <GlassTooltip><GlassTooltipTrigger asChild><GlassSoftButton>Tip</GlassSoftButton></GlassTooltipTrigger><GlassTooltipContent>A tip</GlassTooltipContent></GlassTooltip>
        </div>} />
    </div>
  )
}
export function FlipSend() {
  const form = useRef<HTMLFormElement>(null)
  const [on, setOn] = useState(false)
  return <form ref={form} onSubmit={(e) => { e.preventDefault(); log('sent', data(e.currentTarget)) }}><GlassFlipCard aria-label="Card" name-x="" className="h-52 w-72 p-5" flipped={on} onFlippedChange={(f) => { flushSync(() => setOn(f)); log('flip', f, document.activeElement?.getAttribute('aria-label')); if (!f) form.current!.requestSubmit() }} front={<div className="pe-8"><GlassInput aria-label="Q" name="q" defaultValue="one" /></div>} back={<div className="pe-8"><GlassInput aria-label="A" name="a" defaultValue="two" /></div>} /></form>
}
export function FlipCloses() {
  const [open, setOpen] = useState(false)
  return <GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Turn</GlassPopoverTitle><GlassFlipCard aria-label="Card" className="h-40 w-64 p-5" onFlippedChange={(f) => { log('flip', f); setOpen(false) }} front="Front" back="Back" /></GlassPopoverContent></GlassPopover>
}
/* follow button */
export function FollowAsk() {
  const [ask] = useState(() => createConfirm())
  const [on, setOn] = useState(true)
  return <div><GlassFollowButton aria-label="Follow Ana" pressed={on} onPressedChange={async (next) => { log('press', next); if (!next && !(await ask())) return; setOn(next) }} />
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Unfollow Ana?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose value="confirm" variant="destructive">Unfollow</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
export function FollowGone() {
  const [all, setAll] = useState(['Ana', 'Bo', 'Cy'])
  return <GlassPanel className="p-4">{all.map((n) => <div key={n} className="flex items-center gap-3 p-2"><span className="flex-1">{n}</span><GlassFollowButton variant="soft" aria-label={`Follow ${n}`} defaultPressed onPressedChange={async (p) => { log(n, p); await wait(300); setAll((a) => a.filter((x) => x !== n)) }} /></div>)}</GlassPanel>
}
/* pricing table */
const plans = [{ value: 'solo', title: 'Solo', price: 8, features: ['1 seat'] }, { value: 'team', title: 'Team', price: 16, highlighted: true, features: ['10 seats'] }]
export function PriceDialog() {
  const [plan, setPlan] = useState<string>(); const [mine, setMine] = useState('solo'); const over = useRef<() => void>(null)
  return <><GlassPricingTable plans={plans} periods={[{ value: 'm', label: 'Monthly' }, { value: 'y', label: 'Yearly' }]} currentPlan={mine} onChoose={(p, per) => { log('choose', p, per); setPlan(p); return new Promise<void>((r) => { over.current = r }) }} />
    <GlassDialog open={!!plan} onOpenChange={(o) => { if (!o) { setPlan(undefined); over.current?.() } }}><GlassDialogContent><GlassDialogTitle>Pay for it</GlassDialogTitle><GlassInput aria-label="Card" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setMine(plan!)}>Pay</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></>
}
export function PriceIn() {
  const [open, setOpen] = useState(false); const [mine, setMine] = useState('solo')
  return <><p>Plan {mine}</p><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Change plan</GlassDialogTrigger><GlassDialogContent className="max-w-2xl!"><GlassDialogTitle>Plans</GlassDialogTitle><GlassPricingTable plans={plans} currentPlan={mine} onChoose={async (p) => { await wait(500); flushSync(() => setMine(p)); setOpen(false) }} /></GlassDialogContent></GlassDialog></>
}
/* cart */
const things = [{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5 }, { id: 'book', title: 'Field notebook', price: 6.8 }] as any[]
export function CartAsk() {
  const [ask] = useState(() => createConfirm()); const [items, setItems] = useState(things)
  return <div><GlassShoppingCart items={items} className="max-w-sm" onQuantityChange={(id, quantity) => { flushSync(() => setItems((a) => a.map((x) => (x.id === id ? { ...x, quantity } : x)))); log('q', id, quantity) }} onRemove={async (id) => { log('rm', id); if (await ask()) setItems((a) => a.filter((x) => x.id !== id)) }} onCheckout={() => log('pay')}>
    <GlassSelect label="Delivery" options={[{ value: 'a', label: 'Post' }, { value: 'b', label: 'Bike' }]} defaultValue="a" onValueChange={(v) => log('sel', v)} /></GlassShoppingCart>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Take it out?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose value="confirm" variant="destructive">Take out</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
export function Shop() {
  const [open, setOpen] = useState(false); const [items, setItems] = useState<any[]>([]); const [thanks, setThanks] = useState(false)
  return <div><GlassProductCard className="max-w-64" title="Enamel mug" href="#mug" price={24} onAdd={async () => { await wait(250); flushSync(() => setItems((a) => (a.length ? a.map((x) => ({ ...x, quantity: x.quantity + 1 })) : [{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 1 }]))); setOpen(true) }} mediaAction={<GlassPopover><GlassPopoverTrigger>Save</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Lists</GlassPopoverTitle><GlassSoftButton onClick={() => log('list')}>Wishes</GlassSoftButton></GlassPopoverContent></GlassPopover>} />
    <GlassSheet side="right" open={open} onOpenChange={setOpen}><GlassSheetContent initialFocus="content"><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody><GlassShoppingCart variant="bare" title={null} aria-label="Cart" items={items} onQuantityChange={(id, quantity) => setItems((a) => a.map((x) => (x.id === id ? { ...x, quantity } : x)))} onRemove={(id) => { setItems((a) => a.filter((x) => x.id !== id)); setOpen(false) }} onCheckout={async () => { await wait(400); setOpen(false); setThanks(true); setItems([]) }} /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={thanks} onOpenChange={setThanks}><GlassDialogContent><GlassDialogTitle>Thank you</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
/* stopwatch */
export function WatchSave() {
  const [ms, setMs] = useState<number | null>(null); const [runs, setRuns] = useState(false); const [laps, setLaps] = useState<number[]>([])
  return <div><GlassStopwatch aria-label="Run" running={runs} laps={laps} onLapsChange={(l) => { flushSync(() => setLaps(l)); log('laps', l.length) }} onReset={() => log('reset')} onRunningChange={(r, t) => { flushSync(() => setRuns(r)); log('run', r, Math.round(t), document.querySelector('[role=timer]')!.textContent); if (!r) setMs(t) }} />
    <GlassDialog open={ms !== null} onOpenChange={(o) => o || setMs(null)}><GlassDialogContent><GlassDialogTitle>Keep it?</GlassDialogTitle><p data-ms="">{Math.round(ms ?? 0)}</p><GlassDialogFooter><GlassDialogClose>Go on</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><GlassButton>After</GlassButton></div>
}
