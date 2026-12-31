import { useState } from 'react'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import A from '@/docs/demos/glass-scatter-plot-basic'
import B from '@/docs/demos/glass-scatter-plot-bubbles'
import C from '@/docs/demos/glass-masonry-grid-basic'
import D from '@/docs/demos/glass-masonry-grid-pictures'
const w = globalThis as any; w.heard = []; const say = (k: string) => (...a: any[]) => { w.heard.push([k, a[0]]) }
const useProps = (first: any) => { const [p, set] = useState<any>(first); w.use = (n: any) => set((o: any) => ({ ...o, ...n })); return p }
type House = { km: number | null; price: number; name: string; place: string; beds: number }
const houses: House[] = [{ km: 2.4, price: 140, name: 'Mill House', place: 'In town', beds: 2 }, { km: 0.9, price: 210, name: 'Pier House', place: 'By the water', beds: 6 }, { km: 7.8, price: 65, name: 'Summit House', place: 'In the hills', beds: 1 }, { km: null, price: 9, name: 'None', place: 'In town', beds: 1 }]
w.fn = { x: (r: House) => (r.km ?? 0) * 1000, label: (r: House) => r.beds, children: (a: any) => <line id="mine" x1={a.x(0)} y1={a.y(0)} x2={a.right} y2={a.top} stroke="red" data-edges={JSON.stringify([a.left, a.right, a.top, a.bottom])} />, xFormat: (v: number) => `${v} m`, sizeFormat: { style: 'unit', unit: 'liter' }, empty: <b>Leer</b> }
export function Plot() { const p = useProps({}); return <div className="p-6"><GlassScatterPlot<House> id="p" aria-label="Houses" data={houses} x="km" y="price" label="name" onActiveChange={say('act')} {...p} /></div> }
export const Mas = () => { const p = useProps({}); return <GlassMasonryGrid id="m" className="w-[600px]" {...p}>{Array.from({ length: p.n ?? 7 }, (_, i) => <div key={i} data-t style={{ height: 40 + ((i * 53) % 90) }} className="bg-red-200">{i}</div>)}{null}{false}</GlassMasonryGrid> }
export const Looks = () => <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2">
 <GlassPanel className="p-4"><GlassScatterPlot aria-label="a" data={houses} x="km" xLabel="Distance" y="price" yLabel="A night" label="name" group="place" size="beds" sizeLabel="Beds" defaultActive={1} format={{ style: 'currency', currency: 'EUR' }} xFormat={{ style: 'unit', unit: 'kilometer' }} groups={[{ key: 'By the water', label: 'Water', tone: 'red' }, { key: 'nobody', label: 'Nobody', color: 'teal' }]} /></GlassPanel>
 <GlassPanel className="p-4"><GlassScatterPlot aria-label="b" data={Array.from({ length: 200 }, (_, i) => ({ a: Math.sin(i) * 50, b: Math.cos(i * 1.7) * 1e6, g: `g${i % 8}` }))} x="a" y="b" group="g" defaultActive={77} locale="de" /></GlassPanel>
 <GlassScatterPlot aria-label="c" data={[] as House[]} x="km" y="price" xLabel="x" height={200} /><GlassScatterPlot aria-label="d" data={[houses[0]]} x="km" y="price" legend group="place" height={200} min={-100} max={500} xMin={-5} xMax={20} /></div>
export const All = () => <div className="grid grid-cols-1 gap-8 overflow-x-clip p-5 lg:grid-cols-2">{[A,B,C,D].map((X,i)=><div key={i} className="grid min-w-0 grid-cols-1 place-items-center overflow-clip py-6"><X/></div>)}</div>
