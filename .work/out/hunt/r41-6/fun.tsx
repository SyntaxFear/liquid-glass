import { useState } from 'react'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const steps = [{ label: 'Visited the site', value: 48210 }, { label: 'Looked at a plan', value: 12960 }, { label: 'Began a trial', value: 3874 }, { label: 'Paid', value: 962 }]
const many = Array.from({ length: 30 }, (_, i) => ({ label: `Step number ${i + 1}`, value: Math.round(9000 / (1 + i * 0.4)) }))
const people = Array.from({ length: 60 }, (_, i) => ({ id: i, age: 18 + ((i * 17) % 50), spent: Math.round(20 + ((i * 53) % 90) * (1 + (i % 4) / 3)), name: `Customer ${i + 1}`, plan: ['Free', 'Pro', 'Team'][i % 3] }))
export const Dash = () => { const [n, set] = useState('all'); const [act, setAct] = useState<number | null>(null)
  return <main className="mx-auto max-w-6xl p-4 md:p-8"><h1 className="mb-6 text-2xl font-semibold">Growth</h1>
   <div className="grid gap-6 md:grid-cols-2">
    <GlassPanel className="p-5"><h2 className="mb-4 text-[17px] font-semibold">From visit to paid</h2><GlassFunnelChart aria-label="From visit to paid" data={n === 'all' ? steps : steps.map((s) => ({ ...s, value: Math.round(s.value / 7) }))} xLabel="Step" valueLabel="People" onActiveChange={setAct} /><p data-act>{String(act)}</p></GlassPanel>
    <GlassPanel className="p-5"><h2 className="mb-4 text-[17px] font-semibold">Age and spending</h2><GlassScatterPlot aria-label="Age and spending" data={n === 'all' ? people : people.slice(0, 9)} x="age" xLabel="Age" y="spent" yLabel="Spent" format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} label="name" group="plan" groupLabel="Plan" height={300} /></GlassPanel>
   </div><div className="mt-6"><GlassTabs aria-label="Range" value={n} onValueChange={setN} options={[{ value: 'all', label: 'All' }, { value: 'week', label: 'Week' }]} /></div></main>
  function setN(v: string) { set(v) } }
export const Many = () => <main className="p-4"><GlassFunnelChart aria-label="Many" data={many} tone="green" /></main>
export const Odd = () => <main className="p-4 grid gap-6"><table><tbody><tr><td>Funnel</td><td className="w-full"><GlassFunnelChart aria-label="Cell" data={steps.slice(0, 3)} height={120} shares={false} /></td></tr></tbody></table><div className="prose max-w-none"><h2>In an article</h2><GlassFunnelChart aria-label="Prose" data={steps} color="#a21caf" {...({} as any)} /></div><GlassScatterPlot aria-label="Three" data={people.slice(0, 3)} x="age" y="spent" label="name" /></main>
