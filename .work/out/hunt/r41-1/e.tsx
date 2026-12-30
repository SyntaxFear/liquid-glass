import { useState } from 'react'
import { goods, ic, pics, seats } from './parts'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
const w = (typeof window === 'undefined' ? {} : window) as any
/** Tiles with the classes a developer gives them. */
export const Tiles = () => <main className="p-4"><GlassMasonryGrid columnWidth={200} data-g="">{['h-40', 'h-24 hidden md:block', 'h-32 md:hidden', 'h-20 mb-4', 'h-28', 'h-52 max-sm:h-24', 'h-24', 'h-36 sm:h-60', 'h-20'].map((c, i) => <div key={i} data-i={i} className={`rounded-xl bg-sky-300 ${c}`}>{i}</div>)}</GlassMasonryGrid></main>
export const Links = () => <main className="flex gap-6 p-10"><a href="#gone" data-a=""><GlassTiltCard className="w-64 p-5"><h3>Trip</h3><GlassTiltLayer depth={50} className="mt-6 w-fit"><button onClick={(e) => { e.preventDefault(); w.hit = (w.hit ?? 0) + 1 }}>Save</button></GlassTiltLayer></GlassTiltCard></a></main>
export const Fab = () => { const [n, set] = useState<string[]>([]); w.n = n; return <main className="h-[1600px] p-4"><button data-b="">Under</button><GlassRadialMenu label="New" className="fixed right-4 bottom-4 md:right-8 md:bottom-8" items={['Photo', 'Note', 'Place', 'Date'].map((label, i) => ({ label, icon: ic, disabled: i === 3, onSelect: () => set((x) => [...x, label]) }))} /></main> }
export const View = () => { const [a, set] = useState(0); w.a = a; return <main className="grid gap-4 p-4 md:grid-cols-2"><GlassViewer360 alt="Chair" images={pics} value={a} onValueChange={set} /><p>Angle {Math.round(a)}</p><div className="h-[900px]" /></main> }
export const Hall = () => { const [s, set] = useState<string[]>([]); w.s = s; return <form className="max-w-sm p-4" onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)].join(' ') }}><GlassSeatPicker name="seat" aria-label="Hall" rows={seats} max={2} value={s} onValueChange={set} /><GlassNumberKeypad name="pin" maxLength={4} className="mt-4" /><button>Go</button></form> }
export const Shop = () => { const [i, set] = useState(goods); return <main className="p-4"><button data-b="" onClick={() => set((x) => [...x, { id: 'n' + x.length, title: 'New one', price: 10, quantity: 1 } as any])}>Add</button><GlassShoppingCart items={i} className="fixed inset-x-4 bottom-4 max-h-80 md:static md:max-h-none md:max-w-md" onQuantityChange={(id, quantity) => set((x) => x.map((o) => (o.id === id ? { ...o, quantity } : o)))} onRemove={(id) => set((x) => x.filter((o) => o.id !== id))} onCheckout={() => {}} /></main> }
