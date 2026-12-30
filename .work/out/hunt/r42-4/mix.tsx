import { useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const w = window as any; const log = (...a: any[]) => (w.log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
export const Mini = () => {
  const [items, setItems] = useState(Array.from({ length: 12 }, (_, i) => ({ id: `${i}`, title: `Thing ${i + 1}`, price: 10 + i, quantity: 1 })))
  const c = (v: 'bare' | 'panel', cls: string) => <GlassShoppingCart variant={v} className={cls} title="Cart" items={items} onQuantityChange={(id, quantity) => setItems((a) => a.map((i) => (i.id === id ? { ...i, quantity } : i)))} onRemove={(id) => setItems((a) => a.filter((i) => i.id !== id))} onCheckout={() => new Promise((r) => setTimeout(r, 500))} />
  return <div className="flex flex-wrap gap-6 p-4"><GlassPopover><GlassPopoverTrigger>Mini cart</GlassPopoverTrigger><GlassPopoverContent className="w-88 max-w-[calc(100vw-1rem)]">{c('bare', 'max-h-96')}</GlassPopoverContent></GlassPopover>{c('panel', 'max-h-120 max-w-sm')}</div>
}
const opts = (n: number) => [{ value: 'home', label: 'Home', children: [{ value: 'kitchen', label: 'Kitchen and dining', children: Array.from({ length: n }, (_, i) => ({ value: `k${i}`, label: `Shelf ${i}` })) }, { value: 'bath', label: 'Bath' }] }, { value: 'garden', label: 'Garden' }]
export const Sheet = () => {
  const [cat, setCat] = useState<string[] | null>(null); const [g, setG] = useState('linear-gradient(90deg, #ff2d55, #6155f5)'); const [pad, setPad] = useState({ x: 20, y: 20 }); const [items, setItems] = useState(Array.from({ length: 14 }, (_, i) => ({ id: `${i}`, people: [{ name: `Person ${i}` }], action: 'did something', time: Date.now() - i * 36e5 })))
  const [tasks, setTasks] = useState<any[]>([{ value: 'a', label: 'Roof', start: '2026-10-12', end: '2026-10-16' }, { value: 'b', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'a' }])
  w.arrive = () => setItems((a) => [{ id: `n${a.length}`, people: [{ name: 'New person' }], action: 'came', time: Date.now() }, ...a]); w.setPad = setPad
  return <div className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody><div className="flex flex-col gap-5">
    <GlassField name="cat"><GlassFieldLabel>Category</GlassFieldLabel><GlassCascader className="w-full" options={opts(12)} value={cat} onValueChange={(v, o) => { log('cat', v, o.map((x) => x.label)); setCat(v) }} search="Search" /></GlassField>
    <GlassGradientPanel aria-label="Cover" className="w-full" value={g} onValueChange={setG} onValueCommit={(v) => log('g', v)} /><GlassGradientPicker aria-label="Second" />
    <GlassXYPad aria-label="Focus" className="w-full" value={pad} onValueChange={setPad} onValueCommit={(v) => log('pad', v)} />
    <GlassGanttChart aria-label="Plan" tasks={tasks} onTasksChange={(t) => { log('plan', t.map((x) => x.start + '/' + x.end)); setTasks(t) }} />
    <GlassActivityFeed aria-label="Activity" hold items={items} /></div></GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
