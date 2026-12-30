import { useState } from 'react'
import { houses } from './lay'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = (typeof window === 'undefined' ? {} : window) as any
const P = (p: any) => <GlassScatterPlot aria-label="Houses" data={houses} x="km" xLabel="Distance" y="price" yLabel="Price" label="name" group="place" {...p} />
export const Edge = () => <main className="py-6"><P onActiveChange={(v: any) => (w.log ??= []).push(v)} /></main>
export const Own = () => { const [a, set] = useState<number | null>(null); return <main className="p-6 text-center uppercase"><P active={a} onActiveChange={(v: any) => { set(v); (w.log ??= []).push(v) }} /><input type="range" aria-label="native" min={0} max={23} onChange={(e) => set(+e.target.value)} /><GlassButton onClick={() => { (w.log ??= []).push('b' + a) }}>Pick</GlassButton><P active={a} onActiveChange={set} height={160} /></main> }
export const Col = () => <main className="p-2"><div id="col" className="flex h-80 flex-col gap-4 overflow-y-auto text-xs leading-none"><P /><P size="price" /><div className="h-96 shrink-0" /></div></main>
export const Empty = () => { const [d, set] = useState<any[]>([]); return <main className="p-6"><P data={d} empty={<GlassButton onClick={() => set(houses)}>Fill</GlassButton>} /></main> }
