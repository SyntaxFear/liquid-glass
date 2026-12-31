import { useState } from 'react'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassField } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import A from '@/docs/demos/glass-wheel-picker-basic'
import B from '@/docs/demos/glass-wheel-picker-options'
import C from '@/docs/demos/glass-wheel-picker-form'
const w = globalThis as any; w.heard = []; const say = (k: string) => (...a: any[]) => { w.heard.push([k, a[0]]) }
const useProps = (first: any) => { const [p, set] = useState<any>(first); w.use = (n: any) => set((o: any) => ({ ...o, ...n })); return p }
const mins = Array.from({ length: 60 }, (_, i) => ({ value: i, label: String(i).padStart(2, '0'), disabled: i === 3 }))
export function One() { const p = useProps({}); return <form id="ff" onSubmit={(e) => { e.preventDefault(); say('sent')([...new FormData(e.currentTarget)]) }}><GlassWheelPicker aria-label="Size" id="w" name="size" options={['Small', 'Medium', 'Large'] as any} onValueChange={say('ch')} onClick={() => say('click')(1)} {...p} /><button>Send</button></form> }
export function Two() { const p = useProps({}); const q = p.two ?? {}; return <form id="ff"><p id="lb">Cook for</p><GlassWheelPicker aria-labelledby="lb" className="w-80" {...p.pick}><GlassWheel aria-label="Hours" name="h" unit="hours" options={[0, 1, 2, 3]} onValueChange={say('h')} className="text-red-600" onKeyDown={() => say('key')(1)} ref={(e) => { w.el = e }} /><GlassWheel aria-label="Minutes" name="m" unit="min" loop options={mins} defaultValue={2} onValueChange={say('m')} {...q} /></GlassWheelPicker></form> }
export const Looks = () => <div className="relative p-5"><div className="absolute left-0 top-10 size-72 rounded-full bg-[#ff9f0a]" /><div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
 <GlassPanel className="grid place-items-center p-4"><GlassWheelPicker aria-label="a" intro={false} options={['Small','Medium','Large']} defaultValue={null} /></GlassPanel>
 <GlassPanel className="grid place-items-center p-4"><GlassWheelPicker aria-label="a" className="w-full" readOnly><GlassWheel aria-label="F" unit="feet" options={[4,5,6]} defaultValue={5} /><GlassWheel aria-label="I" unit="inches" options={[1,2,3,4]} disabled /></GlassWheelPicker></GlassPanel>
 <GlassField label="Kilos" hint="Without shoes" error="Say it"><GlassWheelPicker options={Array.from({length:200},(_,i)=>i*0.5)} defaultValue={70.5} unit="kg" /></GlassField>
 <GlassWheelPicker aria-label="a" disabled loop options={[{value:'x',label:'A much longer entry than others',disabled:true},{value:'y',label:'B'},{value:'z',label:'C'}]} defaultValue="y" />
 <GlassWheelPicker aria-label="empty" options={[]} /><GlassWheelPicker aria-label="one" options={['Only']} loop unit="one" /></div></div>
export const All = () => <div className="grid grid-cols-1 gap-8 overflow-x-clip p-5 lg:grid-cols-2">{[A,B,C].map((X,i)=><div key={i} className="grid min-w-0 grid-cols-1 place-items-center overflow-clip py-6"><X/></div>)}</div>
