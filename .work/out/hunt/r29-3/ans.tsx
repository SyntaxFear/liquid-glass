import { useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const four: GlassBrowserTab[] = [{ value: 'a', label: 'Trip notes' }, { value: 'b', label: 'Budget', unsaved: true }, { value: 'c', label: 'Photos', unsaved: true }, { value: 'd', label: 'Letters' }]

/** A dot for what is new in it: seen, it goes. */
export const Read = () => { const [tabs, set] = useState(four), [tab, go] = useState<string | null>('a'); return <div className="w-[700px] p-4"><GlassBrowserTabs aria-label="Chats" labels={{ unsaved: 'new' }} items={tabs} onItemsChange={set} value={tab} onValueChange={(v) => { go(v); set((all) => all.map((t) => (t.value === v ? { ...t, unsaved: false } : t))) }} /></div> }
/** The last one used stands first. */
export const Recent = () => { const [tabs, set] = useState(four), [tab, go] = useState<string | null>('a'); return <div className="w-[700px] p-4"><GlassBrowserTabs aria-label="Files" items={tabs} onItemsChange={set} value={tab} onValueChange={(v) => { go(v); set((all) => [...all].sort((a, b) => Number(b.value === v) - Number(a.value === v))) }} /></div> }
/** The plus asks for a name first. */
export const Named = ({ own = false }: { own?: boolean }) => { const [tabs, set] = useState(four), [tab, go] = useState<string | null>('a'), [ask, setAsk] = useState(false), [name, setName] = useState(''); return <div className="w-[700px] p-4"><GlassBrowserTabs aria-label="Files" items={tabs} onItemsChange={set} {...(own ? {} : { value: tab, onValueChange: go })} onAdd={() => setAsk(true)}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}>In {t.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs>
  <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>New file</GlassDialogTitle><GlassInput aria-label="Name" value={name} onValueChange={setName} /><GlassDialogClose onClick={() => { set((all) => [...all, { value: name, label: name }]); go(name) }}>Make</GlassDialogClose></GlassDialogContent></GlassDialog></div> }
export const NamedOwn = () => <Named own />
/** The last one closed shuts the sheet they are in. */
export const LastShuts = () => { const [open, setOpen] = useState(false), [tabs, set] = useState(four.slice(0, 2)); return <div className="p-4"><GlassSheet open={open} onOpenChange={(o) => (setOpen(o), o && set(four.slice(0, 2)))}><GlassSheetTrigger>Files</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Files</GlassSheetTitle><GlassSheetBody><GlassBrowserTabs aria-label="Files" items={tabs} onItemsChange={(next) => (set(next), next.length || setOpen(false))}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}>In {t.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs></GlassSheetBody></GlassSheetContent></GlassSheet></div> }

const things: GlassShoppingCartItem[] = [{ id: 'pack', title: 'Backpack', price: 84, quantity: 1, min: 0 }, { id: 'mug', title: 'Mug', price: 12, quantity: 2, min: 0 }, { id: 'rope', title: 'Rope', price: 30, quantity: 1, min: 0 }]
/** None of it takes it out; the dearest first. */
export const Sorted = () => { const [items, set] = useState(things); const [n, count] = useState(0); return <div className="max-w-md p-4"><GlassShoppingCart items={items} onQuantityChange={(id, quantity) => { count((n) => n + 1); set((all) => all.map((i) => (i.id === id ? { ...i, quantity } : i)).filter((i) => i.quantity !== 0).sort((a, b) => b.price! * b.quantity! - a.price! * a.quantity!)) }} onRemove={(id) => set((all) => all.filter((i) => i.id !== id))} /><output>{items.map((i) => i.id + i.quantity).join()} {n}</output></div> }
/** Paid: the cart is emptied and a thank you takes its place, in a sheet. */
export const Paid = () => { const [items, set] = useState(things), [step, go] = useState<'cart' | 'thanks'>('cart'); return <div className="p-4"><GlassSheet side="right"><GlassSheetTrigger>Cart {items.length}</GlassSheetTrigger><GlassSheetContent initialFocus="content"><GlassSheetTitle>{step === 'cart' ? 'Cart' : 'Thank you'}</GlassSheetTitle><GlassSheetBody>{step === 'cart' ? <GlassShoppingCart variant="bare" title={null} aria-label="Cart" items={items} onCheckout={async () => { await wait(300); set([]); go('thanks') }} /> : <p>It is on its way. <button type="button">Track it</button></p>}</GlassSheetBody></GlassSheetContent></GlassSheet></div> }

/** Asks in a dialog what a plan's change means. */
export const Plan = () => { const [mine, set] = useState('solo'), [ask, setAsk] = useState<string | null>(null), [plans, setPlans] = useState([{ value: 'solo', title: 'Solo', price: 5 }, { value: 'team', title: 'Team', price: 15 }, { value: 'studio', title: 'Studio', price: 45 }]); return <div className="p-4"><GlassPricingTable plans={plans} currentPlan={mine} onChoose={(p) => setAsk(p)} /><GlassDialog open={ask !== null} onOpenChange={(o) => o || setAsk(null)}><GlassDialogContent><GlassDialogTitle>Change to {ask}?</GlassDialogTitle><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { set(ask!); setPlans((all) => all.map((p) => ({ ...p }))) }}>Yes</GlassDialogClose></GlassDialogContent></GlassDialog></div> }

/** Hold: a dialog, its own words, off for good. */
export const Hold = () => { const [n, set] = useState(3), [open, setOpen] = useState(false), [off, setOff] = useState(false); return <div className="flex flex-col items-start gap-4 p-4"><GlassHoldButton duration={300} resetAfter={400} onConfirm={() => set((n) => n - 1)}>{`Hold to delete ${n}`}</GlassHoldButton><GlassHoldButton duration={300} resetAfter={400} onConfirm={() => setOpen(true)}>Hold to ask</GlassHoldButton><GlassHoldButton duration={300} disabled={off} onConfirm={() => setOff(true)}>Hold once</GlassHoldButton><GlassInput aria-label="After" /><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Asked</GlassDialogTitle><GlassDialogClose>Shut</GlassDialogClose></GlassDialogContent></GlassDialog></div> }

/** A file for each language; what was fetched is ticked off and goes to the end. */
export const Down = () => { const [files, set] = useState(['one', 'two', 'three']); const [got, add] = useState<string[]>([]); return <GlassPanel className="m-4 w-96 p-3"><ul>{files.map((f) => <li key={f} className="flex justify-between p-2">{f}<GlassDownloadButton variant="soft" label={`Get ${f}`} filename={f + '.txt'} onDownload={async ({ progress }) => { for (let i = 0; i < 5; i++) { progress(i / 5); await wait(100) } return new Blob([f]) }} onDownloaded={() => { add((g) => [...g, f]); set((all) => [...all.filter((x) => x !== f), f]) }} /></li>)}</ul><output>{got.join()}</output></GlassPanel> }

/** Only the last three laps are kept by the page. */
export const Three = () => { const [laps, set] = useState<number[]>([]); return <div className="p-4"><GlassStopwatch laps={laps} onLapsChange={(l) => set(l.slice(-3))} /><output>{laps.map(Math.round).join()}</output></div> }

/** Notes: filtered by a tab over them, folded in place, opened in a dialog, more of them at the end. */
export const Notes = () => { const [kind, set] = useState('all'), [n, more] = useState(8), [open, setOpen] = useState<number | null>(null), [gone, drop] = useState<number[]>([]); return <div className="p-4"><GlassTabs aria-label="Kind" value={kind} onValueChange={set} options={[{ value: 'all', label: 'All' }, { value: 'odd', label: 'Odd' }]} /><GlassMasonryGrid className="mt-3">{Array.from({ length: n }, (_, i) => i).filter((i) => !gone.includes(i) && (kind === 'all' || i % 2)).map((i) => <GlassPanel key={i} className="p-3"><div style={{ height: 40 + ((i * 37) % 90) }}>Note {i}</div><button type="button" onClick={() => setOpen(i)}>Open {i}</button> <button type="button" onClick={() => drop((g) => [...g, i])}>Drop {i}</button></GlassPanel>)}</GlassMasonryGrid><GlassButton onClick={() => more(n + 6)}>More</GlassButton><GlassDialog open={open !== null} onOpenChange={(o) => o || setOpen(null)}><GlassDialogContent><GlassDialogTitle>Note {open}</GlassDialogTitle><GlassDialogClose>Shut</GlassDialogClose></GlassDialogContent></GlassDialog></div> }
