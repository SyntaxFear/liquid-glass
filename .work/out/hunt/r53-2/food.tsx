import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const dot = <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
type Order = { id: string; dish: string; min: number; note: string; total: number }
export function Food() {
  const [orders, setOrders] = useState<Order[]>([]), [tab, setTab] = useState('orders'), [places, setPlaces] = useState([{ value: 'k1', name: 'Old Bakery', detail: 'Open' }, { value: 'k2', name: 'Pier Kitchen', detail: 'Closed' }]), [tip, setTip] = useState<number | null>(12.4), [n, setN] = useState(1)
  useEffect(() => { const t = setInterval(() => setOrders((a) => a.map((o) => ({ ...o, min: Math.max(0, o.min - 1) }))), 1000); return () => clearInterval(t) }, [])
  const add = () => { setOrders((a) => [...a, { id: `o${n}`, dish: ['Soup', 'Dumplings', 'Fish', 'Cake'][n % 4], min: 40 - n * 7, note: '', total: 10 + n }]); setN(n + 1) }
  w.first = (id: string) => setOrders((a) => [...a].sort((x) => (x.id === id ? -1 : 1))); w.gone = (id: string) => setOrders((a) => a.filter((o) => o.id !== id))
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><GlassToaster />
    <GlassDynamicIsland className="fixed inset-x-0 top-3 z-40" onExpandedChange={(id) => say('open', id)} activities={orders.map((o) => ({ id: o.id, label: `${o.dish} on its way`, leading: dot, minimal: <span className="text-xs">{o.min}</span>, trailing: `${o.min} min`, content: <><GlassPopoverTitle>{o.dish}</GlassPopoverTitle><GlassPopoverDescription>{o.min} minutes to the door.</GlassPopoverDescription><GlassInput aria-label="Note for the rider" className="w-full" /><GlassSoftButton size="lg" className="mt-3 w-full" onClick={() => { w.gone(o.id); toast('Called off') }}>Call off</GlassSoftButton></> }))} />
    <main className="mx-auto max-w-xl px-4 pt-14 pb-32"><GlassPageHeader className="top-14" title={tab === 'orders' ? 'Orders' : 'Till'} actions={<GlassWorkspaceSwitcher workspaces={places} label="Kitchen" align="end" onAdd={() => { setPlaces((p) => [...p, { value: `k${p.length + 1}`, name: `Kitchen ${p.length + 1}`, detail: 'New' }]); toast('Added') }} onValueChange={(v) => { say('kitchen', v); return new Promise((ok, no) => setTimeout(v === 'k2' ? no : ok, 1200)) }}><GlassMenuItem onSelect={() => setPlaces((p) => p.slice(1))}>Leave the first</GlassMenuItem></GlassWorkspaceSwitcher>} />
      {tab === 'orders' ? <><GlassButton onClick={add}>Order something</GlassButton><GlassItemGroup aria-label="Orders" className="mt-4">{orders.map((o) => <GlassItem key={o.id} title={o.dish} meta={`${o.min} min`} />)}</GlassItemGroup><GlassStopwatch className="mt-6" size="sm" precision={1} defaultRunning defaultValue={59500} aria-label="Shift" /></> : <><GlassCalculator value={tip} onValueChange={setTip} onResult={(r, s) => say(s, r)} /><p data-tip>Tip {tip ?? 'none'}</p><GlassButton onClick={() => setTip(5)}>Five</GlassButton></>}</main>
    <GlassTabBar aria-label="App" value={tab} onValueChange={setTab} items={[{ value: 'orders', label: 'Orders', icon: dot }, { value: 'till', label: 'Till', icon: dot }]} className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2" /></div>
}
