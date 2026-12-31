import { Suspense, lazy, startTransition, useDeferredValue, useEffect, useState } from 'react'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
const log = (x: any) => ((window as any).log ??= []).push(x)
const useSet = (first: any) => { const [s, set] = useState<any>(first); useEffect(() => { (window as any).set = (x: any) => set((s: any) => ({ ...s, ...x })); (window as any).later = (x: any) => startTransition(() => set((s: any) => ({ ...s, ...x }))) }, []); return s }
/** A ship that is steered: the page draws it anew with every step. */
export const Joy = () => { const [at, set] = useState({ x: 100, y: 100 }), [v, setV] = useState({ x: 0, y: 0 }); const s = useSet({}); const d = useDeferredValue(at)
  return <div className="flex gap-6 p-6"><GlassJoystick label="Move" {...s} onValueChange={(v) => { log([v.x, v.y]); startTransition(() => setV(v)) }} onHold={({ x, y }, t) => { (window as any).held = ((window as any).held ?? 0) + t; set((a) => ({ x: a.x + x * 200 * t, y: a.y - y * 200 * t })) }} /><output id="at">{Math.round(d.x)},{Math.round(d.y)} {v.x},{v.y}</output></div> }
const A = 'quiet breakfast garden view staff parking pool wifi bed noise coffee lake walk dog kids price clean towels sauna bikes'.split(' ')
const words = (k: number, n = A.length) => A.slice(0, n).map((label, i) => ({ label, value: 10 + ((i * 37 + k * 23) % 90), tone: (['neutral', 'blue', 'green', 'orange', 'red'] as const)[(i + k) % 5] }))
export const Cloud = () => { const s = useSet({ data: [] }); const d = useDeferredValue(s.data); return <div id="wrap" style={{ width: s.width ?? 460 }}><GlassWordCloud id="c" aria-label="Guests" data={s.k === undefined ? d : words(s.k, s.n)} onActiveChange={(a) => log(a)} /></div> }
export const CloudParts = () => { const [n, set] = useState(0); useEffect(() => { const t = [setTimeout(() => set(6), 400), setTimeout(() => set(20), 1000)]; return () => t.forEach(clearTimeout) }, []); return <div style={{ width: 460 }}><GlassWordCloud id="c" aria-label="Guests" data={words(1, n)} /></div> }
export const Shop = () => { const s = useSet({ title: 'Enamel mug' }); return <div className="grid w-[560px] grid-cols-2 gap-4"><GlassProductCard id="p" href="#mug" price={24} originalPrice={32} rating={4.5} ratingCount={128} description="0.3 l" media={<div className="size-full bg-[#9ab]" />} badge="New" onAdd={(e) => { log('add'); if ((window as any).ms === 0) return; return new Promise((r, no) => setTimeout(() => ((window as any).fail ? no(new Error('x')) : r(1)), (window as any).ms ?? 600)) }} {...s} /><GlassProductCard id="q" title="Late" price={s.late ? 12 : null} rating={s.late ? 4 : null} ratingCount={s.late ? 3 : undefined} ratingLabel={(v) => `${v} von 5`} countLabel={(n) => `${n} Bewertungen`} media={s.late ? <div className="size-full bg-[#ba9]" /> : undefined} onAdd={() => log('q')} /></div> }
const items = [{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }, { id: 't', title: 'Tea towel', price: 12.5 }]
const R = () => { const s = useSet({ n: 2 }); return <GlassReceipt id="r" title="North & Pine" description="12 Harbour Street" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={items.slice(0, s.n)} adjustments={[{ label: 'Delivery', amount: 4.5 }]} payments={[{ label: 'Visa', amount: 65 }]} code={s.code} {...s.more}>Thank you</GlassReceipt> }
export const Rec = R
const LR = lazy(() => new Promise<any>((r) => setTimeout(() => r({ default: R }), 600)))
export const RecLazy = () => <Suspense fallback={<p>wait</p>}><LR /></Suspense>
export const Sky = () => { const s = useSet({ temperature: null, condition: 'cloudy' }); return <GlassWeatherCard id="w" place="Lisbon" {...s} /> }
