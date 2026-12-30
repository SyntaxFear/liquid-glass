import { useState } from 'react'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => (w[n] ??= []).push(v)
const W = [{ label: 'garden', value: 16, tone: 'green' as const }, { label: 'quiet', value: 64 }, { label: 'breakfast', value: 41, tone: 'orange' as const }, { label: 'none', value: 0 }, { label: 'less', value: -3 }]
export const Cloud = () => { const [d, set] = useState(W); w.setW = set; return <GlassWordCloud id="wc" data-x="1" aria-label="Guests" data={d} onActiveChange={(i) => log('wa', i)} /> }
export const CloudMany = () => <GlassWordCloud aria-label="Many" height={120} className="w-64" wordLabel="Wort" valueLabel="Zahl" locale="de" format={{ minimumFractionDigits: 1 }} data={Array.from({ length: 80 }, (_, i) => ({ label: 'word' + i, value: 2000 - i * 20 }))} />
export const CloudNone = () => <GlassWordCloud aria-label="N" data={[]} empty="Leer" />
export const CloudActive = () => { const [a, set] = useState<number | null>(2); return <><GlassWordCloud aria-label="Guests" data={W} active={a} onActiveChange={set} format={(v) => v + 'x'} /><p id="a">{String(a)}</p></> }

const F = [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Side', to: 'Budget', value: 400 }, { from: 'Budget', to: 'Rent', value: 1400 }, { from: 'Budget', to: 'Food', value: 620 }, { from: 'Budget', to: 'Food', value: 100, tone: 'red' as const }, { from: 'Rent', to: 'Budget', value: 50 }, { from: 'Budget', to: 'Fun', value: null }]
export const Sankey = () => { const [d, set] = useState(F); w.setS = (k: number) => set(F.map((f) => ({ ...f, value: f.value === null ? null : f.value * (f.to === 'Rent' ? k : 1) }))); return <GlassSankeyChart id="sk" data-x="1" aria-label="A month's money" data={d} onActiveChange={(i) => log('sa', i)} /> }
export const SankeyWords = () => <GlassSankeyChart aria-label="Geld" height={200} className="w-full max-w-lg" locale="de" format={{ style: 'currency', currency: 'EUR' }} tone="green" inLabel="Ein" outLabel="Aus" ofSourceLabel="Anteil" fromLabel="Von" toLabel="Nach" valueLabel="Betrag" nodes={[{ id: 'Budget', label: 'Kasse', tone: 'orange' }, { id: 'Food', color: '#123456' }]} data={F} defaultActive="Budget" />
export const SankeyThin = () => <GlassSankeyChart aria-label="T" className="w-64" data={F} />
export const SankeyFull = () => <GlassSankeyChart aria-label="T" amounts={false} data={F} />
export const SankeyNone = () => <GlassSankeyChart aria-label="T" empty="Leer" data={[{ from: 'a', to: 'b', value: null }]} />
export const SankeyTone = () => <GlassSankeyChart aria-label="T" data={[{ from: 'a', to: 'b', value: 3 }, { from: 'a', to: 'c', value: 4 }]} nodes={[{ id: 'b', tone: 'red' }]} />

export const Calc = () => { const [off, set] = useState(false); w.offC = set; return <GlassCalculator id="calc" data-x="1" disabled={off} onValueChange={(v) => log('cv', v)} onResult={(v, s) => log('cr', [v, s])} /> }
export const CalcOwn = () => { const [v, set] = useState<number | null>(12); w.setC = set; return <GlassCalculator size="lg" locale="de" value={v} onValueChange={(n) => (log('cv', n), set(n))} onResult={(v, s) => log('cr', [v, s])} labels={{ calculator: 'Rechner', equals: 'Gleich', error: 'Geht nicht' }} /> }
export const CalcSm = () => <GlassCalculator size="sm" defaultValue={1290} />
export const CalcTall = () => <GlassCalculator className="h-120" />
