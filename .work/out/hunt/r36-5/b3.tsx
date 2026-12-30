import { useState } from 'react'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
const G = 'linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)'
export const Grad = () => { const [v, setV] = useState(G), [here, setHere] = useState(true); (window as any).S = { setV, setHere }
  return <main className="p-6"><form id="f">{here && <><GlassGradientPicker name="a" aria-label="One" value={v} onValueChange={(x) => { log('a', x); setV(x) }} onValueCommit={(x) => log('A', x)} /><GlassGradientPicker name="b" aria-label="Two" defaultValue={G} onValueChange={(x) => log('b', x)} /><div className="mt-96" /><GlassGradientPanel name="c" aria-label="Pane" defaultValue={G} presets={[G, 'radial-gradient(circle, #fdf3e1, #ff8d28)']} onValueChange={(x) => log('c', x)} onValueCommit={(x) => log('C', x)} /></>}</form></main> }
const T = [{ id: 't', name: 'Travel', n: 1, children: [{ id: 'f', name: 'Flights', n: 2, children: [{ id: 'f1', name: 'Out', n: 5 }] }, { id: 'x', name: 'Taxis', n: 3 }] }, { id: 'l', name: 'Lazy', n: 9, children: [] }, { id: 'g', name: 'Gifts', n: 4 }]
const cols: any[] = [{ accessor: 'name', header: 'Trip' }, { accessor: 'n', header: 'N', align: 'end', width: 80 }]
let calls = 0
export const Tree = () => { const [d, setD] = useState<any[]>(T), [here, setHere] = useState(true), [e, setE] = useState<string[]>([]), [s, setS2] = useState<string[]>([]); (window as any).S = { setD, setHere, T, setE }
  return <main className="p-6">{here && <><GlassTreeTable<any> aria-label="Held" columns={cols} data={d} selectable expanded={e} onExpandedChange={(x) => { log('exp', x); setE(x) }} selected={s} onSelectedChange={(x) => { log('sel', x); setS2(x) }} loadChildren={(row) => { log('load', row.id); const n = ++calls; return new Promise((r, j) => setTimeout(() => n === 1 ? j(new Error('x')) : r([{ id: 'l' + n, name: 'Child ' + n, n }]), 300)) }} className="max-w-md" />
  <GlassTreeTable<any> aria-label="Free" columns={cols} data={d} selectable defaultExpanded={['t']} className="mt-4 max-w-md" /></>}</main> }
export const Wheel = () => { const [v, setV] = useState<any>(3), [here, setHere] = useState(true), [o, setO] = useState<any[]>([0, 1, 2, 3, 4, 5, 6, 7]); (window as any).S = { setV, setHere, setO }
  return <main className="p-6"><form id="f">{here && <><GlassWheelPicker aria-label="Held"><GlassWheel aria-label="A" name="a" options={o} value={v} onValueChange={(x) => { log('a', x); setV(x) }} /></GlassWheelPicker><GlassWheelPicker aria-label="Free" name="b" options={o} defaultValue={3} onValueChange={(x) => log('b', x)} /></>}</form></main> }
