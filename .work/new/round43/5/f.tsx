import { useState } from 'react'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import Basic from '@/docs/demos/glass-treemap-basic'
import Flat from '@/docs/demos/glass-treemap-flat'
const W = window as any
const log = (k: string) => (...a: any[]) => { (W[k] ??= []).push(a) }
const spent = [
  { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }, { label: 'Deep', children: [{ label: 'a', value: 30 }, { label: 'b', value: 40 }] }] },
  { label: 'Food', tone: 'orange' as const, children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }, { label: 'None', value: 0 }] },
  { label: 'Alone', value: 200, color: 'teal' }, { label: 'Minus', value: -5 }, { label: 'Null', value: null },
]
export function Ends() {
  const [{ k, ...o }, set] = useState<any>({}); W.set = set
  return <div onClick={() => log('press')(1)}><GlassTreemap key={k} id="v" data-x="1" aria-label="Spent in October" data={spent} valueLabel="Spent" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} onActiveChange={log('act')} {...o} /></div>
}
export function Held() { const [a, setA] = useState<number | null>(1); return <div><GlassTreemap data={spent} active={a} onActiveChange={setA} /><output>{String(a)}</output><button onClick={() => setA(4)}>four</button></div> }
export const Pics = () => <div className="flex flex-col gap-8"><Basic /><Flat /><GlassTreemap data={[{ label: 'A', value: 5 }, { label: 'B', value: 3, tone: 'green' }, { label: 'C', value: 2, color: '#e11d48' }, { label: 'D', value: 1 }]} tone="purple" height={180} defaultActive={1} /><GlassTreemap data={spent} height={260} defaultActive={0} className="max-w-xs" /><GlassTreemap data={[{ label: 'One', value: 1 }]} height={90} /></div>
