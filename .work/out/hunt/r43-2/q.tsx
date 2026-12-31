import { useState } from 'react'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import A from '@/docs/demos/glass-product-card-basic'
import B from '@/docs/demos/glass-product-card-options'
import C from '@/docs/demos/glass-product-card-grid'
import D from '@/docs/demos/glass-product-card-glass'
import E from '@/docs/demos/glass-ticket-basic'
import F from '@/docs/demos/glass-ticket-status'
import G from '@/docs/demos/glass-ticket-glass'
export const All = () => <div className="grid grid-cols-1 gap-8 overflow-x-clip p-5 lg:grid-cols-2">{[A,B,C,D,E,F,G].map((X,i)=><div key={i} className="grid min-w-0 grid-cols-1 place-items-center overflow-clip py-6"><X/></div>)}</div>
const w = globalThis as any; w.heard = []; const say = (k: string) => (...a: any[]) => { w.heard.push([k, a.length]) }
const useProps = (first: any) => { const [p, set] = useState<any>(first); w.use = (n: any) => set((o: any) => ({ ...o, ...n })); return p }
const pic = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="300" height="200" fill="#e87"/><circle cx="150" cy="100" r="60" fill="#247"/></svg>')
export function Card() { const p = useProps({}); return <div className="w-72 p-4"><GlassProductCard title="Enamel mug" description="Sea blue" href="#mug" target="_self" rel="nofollow" media={<GlassImage src={pic} alt="" />} price={24} originalPrice={32} currency="EUR" onAdd={() => { say('add')(1); return w.ans?.() }} mediaAction={<GlassToggle size="sm" iconOnly aria-label="Keep" onClick={say('keep')}>K</GlassToggle>} data-x="1" id="card" onClick={say('card')} {...p} /></div> }
w.kids = <button onClick={say('kid')}>Kid</button>; w.act = <GlassSoftButton size="lg" onClick={say('act')}>Choose</GlassSoftButton>
export function Tick() { const p = useProps({}); return <div className="w-[36rem] max-w-full p-4"><GlassTicket id="t" title="Night" description="Hall" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }]} code="https://x.example/1" number="NT-1" {...p} /></div> }
export const Looks = () => <div className="relative p-5"><div className="absolute left-0 top-40 size-72 rounded-full bg-[#ff9f0a]" /><div className="absolute right-0 top-0 h-96 w-1/2 bg-[#0a84ff]" /><div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
 <GlassProductCard variant="glass" title="Aluminium water bottle" rating={4.5} ratingCount={1284} ratio="4 / 3" media={<GlassImage src={pic} alt="" />} soldOut badge="New" price={1299.5} originalPrice={1500} currency="GEL" locale="ka" onAdd={() => {}} />
 <GlassProductCard title={<h3>Nothing but a name</h3>} price={null} onAdd={() => {}} badge="−25%" mediaAction={<GlassToggle size="sm" iconOnly aria-label="Keep">♡</GlassToggle>} />
 <GlassProductCard variant="glass" title="Two buttons" description="of mine" price={0} originalPrice={3} actions={<><GlassSoftButton size="lg">One</GlassSoftButton><GlassSoftButton size="lg" variant="solid">Two</GlassSoftButton></>}>Free delivery</GlassProductCard></div>
 <div className="relative mt-6 grid grid-cols-1 gap-6 md:grid-cols-2"><GlassTicket variant="glass" title="Harbour to Hill" status="cancelled" code="abc" number="X-1" details={[{ label: 'Passenger', value: 'Maria Magdalena' }, { label: 'Seat', value: 'C 12', wide: true }]}><GlassSoftButton>Refund</GlassSoftButton></GlassTicket><GlassTicket title="No stub" description="Only words" /><GlassTicket className="rounded-lg" title="Only a number" number="4711" status="expired" /><GlassTicket variant="glass" title="Valid" code="valid" /></div><GlassButton>r</GlassButton></div>
