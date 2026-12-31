import { useRef, useState } from 'react'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(a)
export function Pads() {
  const [v, setV] = useState({ x: 0.25, y: -3 }), [p, set] = useState<any>({}); const r = useRef<HTMLDivElement>(null)
  W.set = set; W.R = r; W.setV = setV
  return <form id="fo" className="grid justify-items-start gap-6 p-6 text-black sm:grid-cols-3 dark:text-white">
    <GlassXYPad aria-label="Filter" id="a" ref={r} data-x="1" title="t" x={{ label: 'Cutoff', name: 'cut' }} y={{ label: 'Resonance', name: 'res' }} onValueChange={(q) => log('a', q)} onValueCommit={(q) => log('A', q)} {...p} />
    <GlassXYPad aria-label="Ctl" id="b" value={v} defaultValue={{ x: 0, y: 0 }} x={{ label: 'Balance', min: -1, max: 1, step: 0.05, format: (n) => (n < 0 ? `L${-n}` : n > 0 ? `R${n}` : 'mid') }} y={{ label: 'Gain', min: -12, max: 12, step: 0.5, format: (n) => `${n} dB` }} onValueChange={(q) => { log('b', q); setV(q) }} onValueCommit={(q) => log('B', q)} color="#be185d" className="w-full h-40" />
    <GlassXYPad aria-label="Off" id="c" disabled defaultValue={{ x: 10, y: 90 }} x={{ name: 'offx' }} />
    <GlassXYPad aria-label="Read" id="d" readOnly defaultValue={{ x: 10, y: 90 }} x={{ name: 'rx' }} showValue={false} onValueChange={(q) => log('d', q)} />
    <GlassXYPad aria-label="Elsewhere" id="e" form="other" x={{ name: 'ex', min: 1000, max: 2000000, step: 1000, label: 'A very long name of an axis' }} y={{ name: 'ey', label: 'Another very long name' }} locale="de" />
    <GlassXYPad aria-label="Odd" id="f" value={{ x: 500, y: -5 }} />
    <button type="reset">Reset</button></form>
}
export const PadsO = () => <><form id="other" /><Pads /></>
const I = ({ n }: { n: number }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r={3 + n} /></svg>
const items = (n: number) => Array.from({ length: n }, (_, i) => ({ label: ['Photo', 'Note', 'Place', 'Audio', 'Film', 'Star', 'Heart', 'Moon', 'Sun', 'Rain', 'Wind', 'Snow'][i], icon: <I n={i % 7} />, disabled: i === 2, onSelect: () => log('sel', i) }))
export function Rad() {
  const [p, set] = useState<any>({}), [n, setN] = useState(5), [o, setO] = useState<any>(undefined); const r = useRef<HTMLButtonElement>(null)
  W.set = set; W.n = setN; W.R = r; W.o = setO
  return <div className="grid h-[600px] place-items-center"><GlassRadialMenu ref={r} id="m" data-x="1" title="T" label="Add" items={items(n)} open={o} onOpenChange={(q) => { log('open', q); if (o !== undefined && !W.refuse) setO(q) }} onClick={() => log('click')} {...p} /></div>
}
export const Rads = () => <div className="grid grid-cols-1 place-items-center bg-amber-100 text-black sm:grid-cols-3 dark:bg-indigo-950 dark:text-white">{([{ spread: 'top' }, { spread: 'start', size: 'md' }, { spread: 'bottom', size: 'sm', icon: <I n={5} /> }, { spread: 'end', surface: 'liquid', tint: 0.8 }, { radius: 110, material: 'tinted', buttonClassName: 'bg-[#0088ff] text-white' }, { n: 12, surface: 'frosted' }, { n: 1 }, { n: 2, tempo: 'quick' }, { n: 5, disabled: true }] as any[]).map(({ n = 5, ...p }, i) => <div key={i} className="grid h-80 w-80 place-items-center"><GlassRadialMenu label={'M' + i} items={items(n)} defaultOpen {...p} /></div>)}</div>
