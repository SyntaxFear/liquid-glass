'use client'
import { useState } from 'react'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCard } from '@/components/liquid-glass/glass-card'
export const Month = () => <div className="grid justify-items-start gap-3">
  {(['w-fit','w-auto','w-full','w-40','w-32','w-44','w-36','max-w-40',''] as const).map((c) => <GlassMonthPicker key={c} data-t={c} aria-label={c||'none'} className={c} defaultValue="2026-09" />)}
  <GlassMonthPicker data-t="ph" className="w-fit" placeholder="Choose the month you arrive" />
  <GlassMonthPicker data-t="ka" className="w-fit" locale="ka" defaultValue="2026-09" />
  <GlassMonthPicker data-t="uk" className="w-fit" locale="bg" defaultValue="2026-09" />
  <GlassMonthPicker data-t="es" className="w-fit" locale="es" defaultValue="2026-09" />
  <GlassMonthPicker data-t="es44" className="w-44" locale="es" defaultValue="2026-09" />
  <GlassMonthPicker data-t="de56" locale="ka" defaultValue="2026-09" />
  <div className="flex gap-2"><GlassMonthPicker data-t="row" className="flex-1" defaultValue="2026-09" /><b>to</b><GlassMonthPicker data-t="row2" className="flex-1" /></div>
</div>
const cities = ['Istanbul','Izmir','Ankara','Antalya','Tbilisi','Batumi'].map((l) => ({ value: l.toLowerCase(), label: l }))
export const Combo = () => { const [v, set] = useState<string | null>(null); return <div className="grid gap-3"><GlassCombobox aria-label="City" options={cities} value={v} onValueChange={set} /><GlassCombobox aria-label="Own" allowCustom options={cities} /><GlassInput aria-label="Next" /><output id="v">{String(v)}</output></div> }
const steps = Array.from({ length: 12 }, (_, i) => ({ id: `s${i}`, label: `Stage number ${i + 1}` }))
const ways = steps.slice(1).map((s, i) => ({ from: `s${i}`, to: s.id }))
function Flow0({ mine = false }) { const [a, set] = useState<string | null>('s0'); const [on, show] = useState(true); const n = Number((a ?? 's0').slice(1)); return <div className="max-w-xl"><button onClick={() => set(`s${Math.min(11, n + 1)}`)}>next</button> <button onClick={() => set('s0')}>reset</button> <button onClick={() => show(!on)}>toggle</button> <button onClick={() => { let k = 0; const t = setInterval(() => { set(`s${++k}`); if (k > 9) clearInterval(t) }, 150) }}>run</button><div style={{ display: on ? 'block' : 'none' }}><GlassFlowDiagram aria-label="Way" orientation="horizontal" nodes={steps} data={ways} active={a} onActiveChange={mine ? set : undefined} /></div><output id="a">{a}</output></div> }
export const Flow = () => <Flow0 />
export const FlowMine = () => <Flow0 mine />
