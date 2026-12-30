import { useState, useSyncExternalStore } from 'react'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const w = window as any
type Order = { id: number; name: string }
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const row = (n: number, from = 0): Order[] => Array.from({ length: n }, (_, i) => ({ id: from + i, name: `Order ${from + i}` }))
/** As zustand's and redux's: who shows it is told as it is set. */
function store<T extends object>(first: T) { let s = first; const hear = new Set<() => void>(); return { get: () => s, set: (x: Partial<T>) => { s = { ...s, ...x }; hear.forEach((h) => h()) }, use: () => useSyncExternalStore((h) => (hear.add(h), () => void hear.delete(h)), () => s) } }
const orders = store({ items: [] as Order[], more: true })
/** The orders of a new customer: the server has none. */
export function New() {
  const { items, more } = orders.use()
  const load = async () => { await wait(300); w.asked = (w.asked ?? 0) + 1; orders.set({ items: [], more: false }) }
  return <GlassVirtualList aria-label="Orders" items={items} itemKey={(o) => o.id} onReachEnd={more ? load : undefined} className="h-72 max-w-sm">{(o) => <GlassItem title={o.name} />}</GlassVirtualList>
}
/** All are there, then a search finds none. With useState, and something done after the list has them. */
export function Search() {
  const [items, setItems] = useState<Order[]>([]), [more, setMore] = useState(true), [q, setQ] = useState('')
  const load = async () => { await wait(300); setItems((all) => [...all, ...row(20, all.length)]); setMore(items.length < 20); await wait(30) }
  const found = items.filter((o) => o.name.includes(q))
  return <><input aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} /><GlassVirtualList aria-label="Orders" items={found} itemKey={(o) => o.id} onReachEnd={more ? load : undefined} className="h-72 max-w-sm">{(o) => <GlassItem title={o.name} />}</GlassVirtualList></>
}
/** The same store, and more of them come: what worked must go on working. */
const long = store({ items: [] as Order[], more: true })
export function Long() {
  const { items, more } = long.use()
  const load = async () => { w.asked = (w.asked ?? 0) + 1; await wait(200); if (w.fail) { w.fail = false; throw new Error('net') } const all = [...long.get().items, ...row(20, long.get().items.length)]; long.set({ items: all, more: all.length < 60 }) }
  return <><button data-new="" onClick={() => long.set({ items: [], more: true })}>new</button><GlassVirtualList aria-label="Orders" items={items} itemKey={(o) => o.id} onReachEnd={more ? load : undefined} className="h-72 max-w-sm">{(o) => <GlassItem title={o.name} />}</GlassVirtualList></>
}
