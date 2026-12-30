import { useState, type ReactNode } from 'react'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
const sq = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="${c}" d="M0 0h64v64H0z"/></svg>`)}`
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d={d} /></svg>
export const icons = Array.from({ length: 40 }, (_, i) => ({ name: `icon-${i}`, icon: <I d={`M4 ${4 + (i % 16)}h16M${4 + (i % 16)} 4v16`} />, group: i < 20 ? 'Lines' : 'More lines' }))
export async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const wait = () => new Promise((r) => setTimeout(r, 300))
const hour = Array.from({ length: 12 }, (_, i) => `${i * 2}:00`)
const code = `import { useState } from 'react'\n\nexport function Ferries({ pier = 2 }) {\n  const [open, setOpen] = useState(false)\n  return <Departure open={open} very="long line that goes on and on and on for ever and ever" />\n}`
const places = [{ label: 'Harbour', lat: 38.18, lng: -33.0, detail: 'Open until 20:00.' }, { label: 'Library', lat: 38.21, lng: -33.02 }]
const days = Array.from({ length: 120 }, (_, i) => ({ date: new Date(Date.UTC(2026, 5, 1 + i)).toISOString().slice(0, 10), value: i % 7 }))
const songs = [{ id: 'a', title: 'Night Tram', artist: 'Loma & Co', src: 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YQAAAAA=', duration: 200 }, { id: 'b', title: 'The Long Way Home Along the River', artist: 'The Harbour Clerks', src: '', duration: 185 }, { id: 'c', title: 'Salt', src: '', duration: 61 }]
type C = { c?: string }
function Cart({ c }: C) {
  const [items, set] = useState([{ id: 'mug', title: 'Enamel mug', description: 'Sea blue', media: <img src={sq('#f3c9a5')} alt="" />, price: 24, originalPrice: 32, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', description: 'Poppy red', price: 89.5, max: 3 }])
  return <GlassShoppingCart data-k="" items={items} onQuantityChange={(id, quantity) => set((a) => a.map((i) => (i.id === id ? { ...i, quantity } : i)))} onRemove={(id) => set((a) => a.filter((i) => i.id !== id))} adjustments={[{ label: 'Delivery', amount: 4.5 }]} onCheckout={wait} className={c} />
}
const K: Record<string, (p: C) => ReactNode> = {
  coupon: ({ c }) => <GlassCoupon data-k="" offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2099-01-31" onApply={wait} className={c} />,
  xy: ({ c }) => <GlassXYPad data-k="" aria-label="Filter" x={{ label: 'Cutoff' }} y={{ label: 'Resonance' }} defaultValue={{ x: 20, y: 80 }} className={c} />,
  code: ({ c }) => <GlassCodeEditor data-k="" title="ferries.tsx" lang="tsx" defaultValue={code} problems={[{ line: 2, message: 'Something is wrong' }]} className={c} />,
  draw: ({ c }) => <GlassDrawingCanvas data-k="" className={c} />,
  heat: ({ c }) => <GlassHeatmap data-k="" aria-label="Visitors" rows={['Mon', 'Tue', 'Wed']} columns={hour} data={[0, 1, 2].map((r) => hour.map((_, i) => (i + r) % 6))} className={c} />,
  days: ({ c }) => <GlassHeatmapDays data-k="" aria-label="Runs" data={days} className={c} />,
  cart: Cart,
  map: ({ c }) => <GlassMap data-k="" aria-label="Places" places={places} tiles={() => sq('#cfe6c3')} attribution="A town" className={c} />,
  grad: ({ c }) => <GlassGradientPicker data-k="" defaultValue="linear-gradient(90deg, #ff2d55, #6155f5)" className={c} />,
  gpan: ({ c }) => <GlassGradientPanel data-k="" defaultValue="linear-gradient(90deg, #ff2d55, #6155f5)" presets={['linear-gradient(90deg, #ff2d55, #6155f5)']} className={c} />,
  spot: ({ c }) => <GlassSpotlightCard data-k="" className={`p-5 ${c ?? ''}`}><h3 className="font-semibold">Fast</h3><p>It is there before you have asked for it.</p></GlassSpotlightCard>,
  lead: ({ c }) => <GlassLeaderboard data-k="" aria-label="This week" podium max={5} items={['Yuki Ono', 'Ana Beridze', 'Kwame Mensah', 'Priya Raman', 'Jonas Weber', 'Amara Osei', 'Mina Sato'].map((name, i) => ({ id: name, name, score: 1204 - i * 71, change: i - 3, me: i === 6 }))} className={c} />,
  icon: ({ c }) => <GlassIconPicker icons={icons} defaultValue="icon-3" className={c} />,
  ipan: ({ c }) => <GlassIconPanel data-k="" icons={icons} defaultValue="icon-3" className={c} />,
  prog: ({ c }) => <GlassScrollProgress data-k="" className={c} />,
  pdf: ({ c }) => <GlassPdfViewer data-k="" src="/guide.pdf" load={openPdf} aria-label="Guide" className={c} />,
  play: ({ c }) => <GlassPlaylist data-k="" tracks={songs} title="Harbour Evenings" className={c} />,
}
const TEXT = 'A long text beside it that says what this is about, how it is used and by whom, and goes on for a good while so that it would like all the room there is. '.repeat(3)
const L = ({ n, className, children }: { n: string; className: string; children: ReactNode }) => <div className="mb-8"><div data-lay={n} className={className}>{children}</div></div>
const mk = (k: string) => {
  const X = K[k]
  return function Lay() {
    const [shown, show] = useState(false)
    return (
      <main className="p-4 text-neutral-900 dark:text-white">
        <L n="block" className=""><X /></L>
        <L n="column" className="flex h-[420px] flex-col gap-4 overflow-y-auto"><p>one</p><X /><X /><p>{TEXT}</p></L>
        <L n="start" className="flex items-start gap-4"><X /><p data-text="">{TEXT}</p></L>
        <L n="between" className="flex justify-between"><X /><button type="button" data-text="">Next</button></L>
        <L n="grid2" className="grid grid-cols-2 gap-4"><X /><X /></L>
        <L n="gridauto" className="grid grid-cols-[1fr_auto] gap-4"><X /><span data-text="">Aside</span></L>
        <L n="gridauto2" className="grid grid-cols-[1fr_auto] gap-4"><p data-text="">{TEXT}</p><X /></L>
        <L n="cell" className=""><table><tbody><tr><td>Name</td><td><X /></td><td data-text="">after</td></tr></tbody></table></L>
        <L n="cols" className="columns-2 gap-4"><X /><X /><p>{TEXT}</p></L>
        <L n="words" className="text-center text-xs leading-none font-bold whitespace-nowrap uppercase italic"><X /></L>
        <L n="later" className=""><button type="button" id="show" onClick={() => show(true)}>Show</button><div hidden={!shown}><X /></div></L>
        <L n="center" className="flex flex-col items-center"><X /></L>
        <div className="h-[400px]" />
      </main>
    )
  }
}
const one = (k: string) => { const X = K[k]; return function One() { return <main className="mx-auto max-w-xl p-4 text-neutral-900 dark:text-white"><X /></main> } }
export const LayCoupon = mk('coupon'), LayXy = mk('xy'), LayCode = mk('code'), LayDraw = mk('draw'), LayHeat = mk('heat'), LayDays = mk('days'), LayCart = mk('cart'), LayMap = mk('map'), LayGrad = mk('grad'), LayGpan = mk('gpan'), LaySpot = mk('spot'), LayLead = mk('lead'), LayIcon = mk('icon'), LayIpan = mk('ipan'), LayPdf = mk('pdf'), LayPlay = mk('play')
export const Coupon = one('coupon'), Xy = one('xy'), Code = one('code'), Draw = one('draw'), Heat = one('heat'), Days = one('days'), Cart1 = one('cart'), Map1 = one('map'), Grad = one('grad'), Gpan = one('gpan'), Spot = one('spot'), Lead = one('lead'), Icon = one('icon'), Ipan = one('ipan'), Pdf = one('pdf'), Play = one('play'), Prog = one('prog')
