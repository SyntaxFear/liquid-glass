import { useState, useCallback } from 'react'
import { GlassCountryPicker, useCountryOptions, COUNTRIES } from '@/components/liquid-glass/glass-country-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import A from '@/docs/demos/glass-country-picker-basic'
import B from '@/docs/demos/glass-country-picker-form'
import C from '@/docs/demos/glass-country-picker-several'
import D from '@/docs/demos/glass-equalizer-basic'
import E from '@/docs/demos/glass-equalizer-presets'
import F from '@/docs/demos/glass-equalizer-three'
const w = globalThis as any; w.heard = []; const say = (k: string) => (...a: any[]) => { w.heard.push([k, a[0]]) }
const useProps = (first: any) => { const [p, set] = useState<any>(first); w.use = (n: any) => set((o: any) => ({ ...o, ...n })); return p }
export function Land() { const p = useProps({}); return <><form id="ff" onSubmit={(e) => { e.preventDefault(); say('sent')([...new FormData(e.currentTarget)]) }}><button>Send</button></form><GlassCountryPicker form="ff" name="c" aria-label="Country" id="c" onBlur={() => say('blur')(1)} title="tt" onValueChange={say('ch')} {...p} /></> }
export function Hook() { const p = useProps({ countries: ['de', 'FR', 'XX', 'GE'], suggested: ['ge'], suggestedLabel: 'Hier', allLabel: 'Alle', locale: 'de' }); const o = useCountryOptions(p); w.n = COUNTRIES.length; return <GlassCombobox aria-label="Own" {...o} /> }
export function Eq() { const p = useProps({}); const ref = useCallback((e: any) => { say('ref')(e ? 1 : 0) }, []); return <form id="ff"><GlassEqualizer aria-label="Eq" id="e" title="t" name="g" ref={ref} onValueChange={say('ch')} onValueCommit={say('co')} {...p} /></form> }
w.fn = { format: (v: number) => `${v}%`, start: <i>S</i>, announcement: () => 'da', empty: <b>leer</b> }
export const Looks = () => <div className="relative p-5"><div className="absolute left-0 top-10 size-72 rounded-full bg-[#ff9f0a]" /><div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
 {(['hybrid','liquid','frosted'] as const).map((s, i) => <GlassCountryPicker key={s} aria-label="c" surface={s} size={(['sm','md','lg'] as const)[i]} defaultValue={i ? 'ge' : null} className="w-full" />)}
 <GlassPanel className="p-4"><GlassEqualizer aria-label="a" className="w-full" defaultValue={[3, -4, 12, -12, 0, 6]} color="#ff2d55" /></GlassPanel>
 <GlassEqualizer aria-label="b" bands={['Bass', { label: 'Mitte', detail: 'M' }, 'Höhe']} min={0} max={100} step={5} defaultValue={[20, 80, 50]} curve={false} format={(v) => `${v}%`} className="h-60 w-full" />
 <GlassEqualizer aria-label="c" disabled bands={Array.from({ length: 31 }, (_, i) => `${i}`)} defaultValue={Array.from({ length: 31 }, (_, i) => Math.round(Math.sin(i / 3) * 10))} /><GlassEqualizer aria-label="d" showValue={false} readOnly defaultValue={[1, 2, 3, 4, 5, 6]} /></div></div>
export const All = () => <div className="grid grid-cols-1 gap-8 overflow-x-clip p-5 lg:grid-cols-2">{[A,B,C,D,E,F].map((X,i)=><div key={i} className="grid min-w-0 grid-cols-1 place-items-center overflow-clip py-6"><X/></div>)}</div>
