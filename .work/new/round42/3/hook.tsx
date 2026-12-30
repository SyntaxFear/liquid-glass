import { useEffect, useRef, useState } from 'react'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = window as any
const tell = (k: string) => (...v: any) => { (w.told ??= []).push([k, ...v]) }
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const ago = (m: number) => new Date(Date.now() - m * 60000).toISOString()
const start = (): GlassNotification[] => [
  { id: 'm1', group: 'Machines', type: 'error', title: 'Press 4 has stopped', description: 'Oil at 104 °C', time: ago(1) }, { id: 'm2', group: 'Machines', type: 'warning', title: 'Press 2 is warm', time: ago(12) }, { id: 'm3', group: 'Machines', title: 'Belt changed', time: ago(300), read: true }, { id: 'm4', group: 'Machines', title: 'Night shift is over', time: ago(1700), read: true }, { id: 'm5', group: 'Machines', title: 'Report', href: '#report', time: ago(9000) },
  { id: 'p1', group: 'People', title: 'Ana asks for a day off', time: ago(3), actions: <GlassItemAction aria-label="Agree" onClick={() => tell('agree')()}>✓</GlassItemAction> }, { id: 'x', title: 'Welcome', time: ago(50000) }]
/** News from a server that takes a second and can be told of a change. */
export const Ops = () => {
  const [items, setItems] = useState<GlassNotification[] | undefined>(undefined)
  const [open, setOpen] = useState(false)
  const [load, setLoad] = useState<number | null>(null)
  const [step, setStep] = useState(0)
  useEffect(() => { void wait(1000).then(() => { setItems(start()); setLoad(62) }) }, [])
  useEffect(() => { const t = setInterval(() => setLoad((l) => (l == null ? l : 40 + ((l * 7) % 55))), 1000); return () => clearInterval(t) }, [])
  Object.assign(w, { items, setItems, setStep, setLoad, push: (n: any) => setItems((i) => [n, ...(i ?? [])]) })
  const change = (next: readonly GlassNotification[]) => { setItems([...next]); tell('put')(next.length) }
  const flows = [[{ from: 'Order', to: 'Press' }, { from: 'Press', to: 'Good?' }, { from: 'Good?', to: 'Pack', label: 'Yes' }, { from: 'Good?', to: 'Press', label: 'No' }], [{ from: 'Order', to: 'Press' }, { from: 'Press', to: 'Cool' }, { from: 'Cool', to: 'Good?' }, { from: 'Good?', to: 'Pack', label: 'Yes' }, { from: 'Good?', to: 'Melt', label: 'No' }, { from: 'Melt', to: 'Press' }], []]
  return <main className="min-h-dvh pb-16"><GlassNavbar><GlassNavbarBrand href="#top">Plant 3</GlassNavbarBrand><GlassNavbarActions><GlassNotificationBell variant="plain" items={items} onItemsChange={change} /><GlassButton onClick={() => setOpen(true)}>All news</GlassButton></GlassNavbarActions></GlassNavbar>
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 p-4 lg:grid-cols-[1fr_22rem]"><div className="flex min-w-0 flex-col gap-4"><GlassPanel className="flex flex-wrap justify-around gap-4 p-4">{[1, 2, 3].map((n) => <GlassGauge key={n} label={`Press ${n}`} value={load === null ? null : load + n} format={(v) => `${v} °C`} max={120} showRange target={90} zones={[{ from: 0, label: 'Normal', tone: 'green' }, { from: 60, label: 'Warm', tone: 'orange' }, { from: 90, label: 'Too hot', tone: 'red' }]} />)}</GlassPanel>
      <GlassFlowDiagram aria-label="The line" orientation="horizontal" data={flows[step]} nodes={[{ id: 'Press', tone: 'blue', description: 'At 80 degrees.' }]} onActiveChange={tell('step')} /></div>
      <GlassNotificationCenter items={items} onItemsChange={change} className="w-full" empty={items ? undefined : <p className="p-6 text-center">Loading</p>} /></div>
    <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>News</GlassSheetTitle><GlassSheetBody><GlassNotificationCenter variant="bare" title="Everything" items={items} onItemsChange={change} /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
}
/** The hook, with a server's news put into it as one would. */
export const Hook = () => { const [news, setNews] = useToastNotifications({ limit: 4, from: (t) => (t.title === 'Hush' ? null : { group: 'App' }) }); Object.assign(w, { news, setNews, toast })
  return <main className="p-6"><GlassNotificationBell size="lg" items={news} onItemsChange={setNews} labels={{ unread: (n) => `${n} neu` }} label="Nachrichten" readOnClose={false} /><GlassToaster /></main> }
type F = { id: string; name: string; size: number; children?: F[] }
const cols: GlassTreeTableColumn<F>[] = [{ accessor: 'name', header: 'Name' }, { accessor: 'size', header: 'Size', align: 'end', width: 80 }]
const base: F[] = [{ id: 'a', name: 'Alpha', size: 1, children: [] }, { id: 'b', name: 'Beta', size: 2, children: [{ id: 'b1', name: 'Boat', size: 3 }, { id: 'b2', name: 'Bus', size: 4, children: [{ id: 'b21', name: 'Red bus', size: 5 }] }] }, { id: 'c', name: 'Gamma', size: 6 }]
export const Tree = () => { const [d, setD] = useState(base); const [t, setT] = useState('t'); const n = useRef(0); w.setD = setD
  return <main className="flex flex-col gap-4 p-4"><GlassTabs aria-label="V" value={t} onValueChange={setT} options={[{ value: 't', label: 'Table' }, { value: 'w', label: 'Words' }]} />
    {t === 't' ? <><GlassTreeTable aria-label="One" data-testid="one" columns={cols} data={d} density="compact" stickyColumn selectable onSelectedChange={tell('sel')} loadChildren={async (r) => { await wait(400); if (!n.current++) throw new Error('x'); return [{ id: r.id + '1', name: 'Fetched', size: 9 }, { id: r.id + '2', name: 'Empty one', size: 0, children: [] }] }} className="max-w-md" /><GlassTreeTable aria-label="Two" columns={cols} data={d} defaultExpanded={['b', 'b2']} rowId={(r) => r.id} variant="bare" className="max-w-md" /></> : <GlassWordCloud aria-label="Names" data={d.flatMap((r) => [r, ...(r.children ?? [])]).map((r) => ({ label: r.name, value: r.size }))} defaultActive={0} onActiveChange={tell('word')} />}</main> }
