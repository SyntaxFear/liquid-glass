import { useEffect, useRef, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMap, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
const w = (typeof window === 'undefined' ? {} : window) as any
const cats = [{ id: 'necessary', label: 'Necessary', required: true }, { id: 'statistics', label: 'Statistics' }]
const Lines = ({ n = 60 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-1.5">Line {i + 1}</p>)}</>
/** Cookie settings in the footer AND in a dialog of settings. */
export const Cookies = () => { const { ask, forget } = useCookieConsent(); return <main className="p-4"><GlassButton onClick={ask}>Cookie settings</GlassButton><GlassButton onClick={forget}>Forget</GlassButton><GlassDialog><GlassDialogTrigger>Settings</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><GlassButton onClick={ask}>Cookies here</GlassButton></GlassDialogContent></GlassDialog><GlassCookieConsent categories={cats} /></main> }
/** A map the page moves: by steps, by its zoom. */
export const Follow = () => { const [v, setV] = useState<GlassMapView>({ lat: 41.7, lng: 44.8, zoom: 14 }); w.setV = setV; return <main className="p-4"><GlassMap aria-label="M" value={v} onValueChange={(x) => { (w.log ??= []).push(x); setV(x) }} places={[{ id: 'taxi', label: 'Taxi', lat: v.lat, lng: v.lng }]} className="h-80" /></main> }
export const Fixed = () => { const [v, setV] = useState<GlassMapView>({ lat: 41.7, lng: 44.8, zoom: 14 }); w.setV = setV; return <main className="p-4"><GlassMap aria-label="M" fixed value={v} places={[{ id: 'taxi', label: 'Taxi', lat: v.lat, lng: v.lng }]} className="h-80" /></main> }
/** A calculator beside an amount, in a popover and in a dialog; a keypad and a keyboard the same. */
export const Sums = () => { const [a, setA] = useState(''); return <main className="flex flex-col gap-4 p-4"><GlassInput aria-label="Amount" value={a} onChange={(e: any) => setA(e.target.value)} />
  <GlassPopover><GlassPopoverTrigger>Work it out</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Sum</GlassPopoverTitle><GlassInput aria-label="Note" /><GlassCalculator onResult={(n) => setA(String(n))} /></GlassPopoverContent></GlassPopover>
  <GlassNumberKeypad className="w-64" /><GlassCalculator className="w-64" /></main> }
export const Keys = () => { const f = useRef<HTMLInputElement>(null); return <main className="flex flex-col gap-4 p-4"><input ref={f} aria-label="Text" className="border" /><GlassVirtualKeyboard /></main> }
const off = () => { w.asked = (w.asked ?? 0) + 1; return new Promise((_, no) => setTimeout(() => no(new DOMException('', 'AbortError')), w.wait ?? 60)) }
export const Shop = () => <main className="grid max-w-3xl grid-cols-2 gap-4 p-4"><GlassCoupon offer="20%" title="Spring" code="SPRING" onApply={off} /><GlassProductCard title="Lamp" price={20} onAdd={off} /><GlassShoppingCart items={[{ id: 'a', title: 'Lamp', price: 20 }]} onCheckout={off} /><GlassPricingTable plans={[{ value: 'solo', title: 'Solo', price: 5 }, { value: 'team', title: 'Team', price: 9 }]} onChoose={off} /></main>
/** Back to Top: a panel that gets its lines later; a panel in which a box scrolls sideways. */
export const Late = () => { const [n, setN] = useState(0); useEffect(() => { const t = setTimeout(() => setN(90), 500); return () => clearTimeout(t) }, []); return <main className="p-6"><Lines n={90} /><aside data-pane="" className="fixed inset-y-0 end-0 z-10 w-96 overflow-y-auto bg-white p-6 text-black"><Lines n={n} /><GlassBackToTop /></aside></main> }
/** Cards, "Load more" over and under them, news on top. */
export const Board = () => { const [all, setAll] = useState(Array.from({ length: 9 }, (_, i) => i)); const h = [120, 200, 90, 160, 240, 110, 180, 140, 100]; return <main className="p-4"><GlassButton onClick={() => setTimeout(() => setAll((x) => [100 + x.length, ...x]), 600)}>Post</GlassButton><GlassMasonryGrid>{all.map((i) => <div key={i} data-c={i} style={{ height: h[i % 9] }} className="bg-white/50">{i}<button onClick={() => setAll((x) => x.filter((y) => y !== i))}>x{i}</button></div>)}</GlassMasonryGrid><GlassButton onClick={() => setTimeout(() => setAll((x) => [...x, x.length, x.length + 1, x.length + 2]), 600)}>More</GlassButton></main> }
