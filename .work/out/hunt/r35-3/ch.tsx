import { useState } from 'react'
import { C } from './comps'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const say = (x: unknown) => void ((window as any).said ??= []).push(x)
export const Type = () => <div className="flex flex-col gap-4 p-4">{['uppercase tracking-widest', 'text-center font-bold leading-none whitespace-nowrap', 'text-xs font-mono italic'].map((c) => <div key={c} className={c}><C.treemap /><C.cloud /></div>)}</div>
export const TypeG = () => <div className="flex flex-col gap-4 p-4">{['uppercase tracking-widest', 'text-center font-bold leading-none whitespace-nowrap', 'text-xs font-mono italic'].map((c) => <div key={c} className={c}><C.gantt /></div>)}</div>
const spent = [{ label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] }, { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Eating out', value: 210 }] }]
const ws = [['quiet', 64], ['breakfast', 41], ['garden', 33], ['the view', 27], ['friendly', 25], ['apricot jam', 19]].map(([label, value]) => ({ label: label as string, value: value as number }))
export const Tap = () => <div className="flex flex-col gap-4 p-4"><GlassTreemap aria-label="T" data={spent} onActiveChange={(i) => say('t' + i)} /><GlassWordCloud aria-label="W" data={ws} onActiveChange={(i) => say('w' + i)} /></div>
const b = <GlassSoftButton onClick={() => say('add')}>Add one</GlassSoftButton>
export const Empty = () => <div className="flex flex-col gap-2 p-4">{[b, <a key="a" href="#x">A link</a>, null, '', 0].map((e, i) => <div key={i} className="grid grid-cols-3 gap-2 border"><GlassTreemap aria-label="T" height={90} data={[]} empty={e} /><GlassWordCloud aria-label="W" height={90} data={[]} empty={e} /><GlassGanttChart aria-label="G" tasks={[]} empty={e} /></div>)}</div>
/** In tabs that hide the others. */
export const Shown = () => { const [at, set] = useState('a'); return <div className="p-4"><GlassTabs aria-label="v" value={at} onValueChange={set} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }, { value: 'c', label: 'Three' }]} />{(['treemap', 'cloud', 'gantt'] as const).map((n, i) => { const X = C[n]!; return <div key={n} hidden={'abc'[i] !== at}><X /></div> })}</div> }
