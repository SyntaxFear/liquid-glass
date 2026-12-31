import { useState } from 'react'
import { GlassGradientPicker, GlassGradientPanel, parseGradient, formatGradient } from '@/components/liquid-glass/glass-gradient-picker'
import A from '@/docs/demos/glass-gradient-picker-basic'
import B from '@/docs/demos/glass-gradient-picker-panel'
import C from '@/docs/demos/glass-language-switcher-basic'
import D from '@/docs/demos/glass-language-switcher-footer'
export const All = () => <div className="grid grid-cols-1 gap-8 overflow-x-clip p-5 lg:grid-cols-2">{[A,B,C,D].map((X,i)=><div key={i} className="grid min-w-0 grid-cols-1 place-items-center overflow-clip py-6"><X/></div>)}</div>
const w = globalThis as any; w.heard = []; const say = (k: string) => (...a: any[]) => { w.heard.push([k, ...a]) }
const useProps = (first: any) => { const [p, set] = useState<any>(first); w.use = (n: any) => set((o: any) => ({ ...o, ...n })); return p }
export function Pick() { const p = useProps({}); return <><form id="ff" /><GlassGradientPicker aria-label="Cover" id="g" name="cover" form="ff" onValueChange={say('ch')} onValueCommit={say('co')} onOpenChange={say('open')} defaultValue="linear-gradient(90deg, red, blue)" {...p} /></> }
export function Panel() { const p = useProps({}); return <form id="ff"><GlassGradientPanel id="g" aria-label="Cover" name="cover" onValueChange={say('ch')} onValueCommit={say('co')} swatches={['#ff0000', { value: '#00ff00', label: 'Grass' }]} presets={['linear-gradient(red, blue)', { value: 'radial-gradient(circle at top, #fff, #000)', label: 'Spot' }, 'nonsense']} typeNames={{ linear: 'Gerade', radial: 'Rund', conic: 'Kegel' }} stopLabel="Farbe" addLabel="Dazu" removeLabel="Weg" angleLabel="Winkel" typeLabel="Art" presetsLabel="Vorlagen" areaLabel="Fläche" valueLabel="Wert" hueLabel="Ton" alphaLabel="Deckung" formatLabel="Schreibweise" pickLabel="Pipette" swatchesLabel="Felder" {...p} /></form> }
export const Looks = () => <div className="relative p-5"><div className="absolute left-0 top-40 size-72 rounded-full bg-[#ff9f0a]" /><div className="relative flex flex-wrap items-start gap-4">
 {(['hybrid','liquid','frosted'] as const).map((s, i) => <div key={s} className="flex items-center gap-2"><GlassGradientPicker surface={s} size={(['sm','md','lg'] as const)[i]} defaultValue="conic-gradient(from 45deg, red, gold, lime, red)" /><GlassGradientPicker surface={s} showValue={false} size={(['sm','md','lg'] as const)[i]} defaultValue="radial-gradient(#fff0, #f0f)" /></div>)}
 <GlassGradientPanel disabled /><GlassGradientPanel readOnly alpha={false} types={['radial']} className="w-60 rounded-2xl" presets={['linear-gradient(red, blue)', 'conic-gradient(red, blue)']} defaultValue="radial-gradient(#ff000080, blue)" /></div></div>
w.pf = [parseGradient, formatGradient]
