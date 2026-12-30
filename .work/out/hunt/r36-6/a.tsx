import { useState } from 'react'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const w = window as any
const log = (n: string) => (...v: any[]) => void (w[n] = [...(w[n] ?? []), v.length > 1 ? v : v[0]])
const ACTS = Array.from({ length: 10 }, (_, i) => ({ id: `a${i}`, name: `Action ${i}`, keys: i % 3 ? '' : `mod+${i}` }))
export const RecList = () => {
  const [all, set] = useState(ACTS); const [q, setQ] = useState('')
  w.sort = () => set((a) => [...a].reverse()); w.drop = (id: string) => set((a) => a.filter((x) => x.id !== id)); w.q = setQ; w.all = all
  return <main className="p-6"><h2>Shortcuts</h2><ul className="grid gap-2">{all.filter((a) => a.name.includes(q)).map((a) => <li key={a.id} className="flex items-center gap-4"><span className="w-24">{a.name}</span><GlassShortcutRecorder className="w-56" aria-label={a.name} value={a.keys} refuse={(k) => all.some((b) => b.id !== a.id && b.keys === k) && 'Taken'} onRecordingChange={(v) => log('rec')(a.id + v)} onValueChange={(keys) => { log('told')(a.id + '=' + keys); set((x) => x.map((b) => (b.id === a.id ? { ...b, keys } : b))) }} /></li>)}</ul></main>
}
export const Head = () => {
  const [route, go] = useState('list'); w.go = go
  return <main className="px-4">{route === 'list' ? <GlassPageHeader key="l" title="Orders" description="All of this week" actions={<GlassSoftButton size="lg">New</GlassSoftButton>}><p>chips</p></GlassPageHeader> : <GlassPageHeader title={route} back={<GlassPageHeaderBack href="#x">Orders</GlassPageHeaderBack>} />}<div style={{ height: 3000, background: '#0f3d86' }} />
    <GlassSheet side="right"><GlassSheetTrigger className="fixed bottom-2 left-2">open sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Detail</GlassSheetTitle><GlassSheetBody><GlassPageHeader title="Inside" level={2} actions={<GlassSoftButton size="lg">Edit</GlassSoftButton>} /><div style={{ height: 1600 }}>body</div></GlassSheetBody></GlassSheetContent></GlassSheet></main>
}
const T = [{ id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5, quantity: 1 }, { id: 'note', title: 'Notebook', price: 6.8, quantity: 1 }]
export const Cart = () => {
  const [items, set] = useState(T); const [lang, setLang] = useState<any>({}); w.items = items; w.set = set; w.lang = setLang
  return <main className="p-6"><GlassShoppingCart {...lang} className="max-w-sm" items={items} adjustments={[{ label: 'Delivery', amount: 4.5 }]} onQuantityChange={(id, quantity) => { log('qty')(id + quantity); set((a) => a.map((x) => (x.id === id ? { ...x, quantity } : x))) }} onRemove={(id) => { log('gone')(id); set((a) => a.filter((x) => x.id !== id)) }} onCheckout={async () => { log('paid')(1); await new Promise((r) => setTimeout(r, 300)); if (w.empties) set([]) }} /><button onClick={() => set(T)}>undo</button></main>
}
