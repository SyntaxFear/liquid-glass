import { useState } from 'react'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
const many = Array.from({ length: 24 }, (_, i) => ({ value: 'r' + i, label: 'Region ' + (i + 1), children: Array.from({ length: i === 23 ? 20 : 3 }, (_, k) => ({ value: 'c' + k, label: `City ${i + 1}.${k + 1}`, children: k === 0 ? undefined : [{ value: 'only', label: `Only place ${i + 1}.${k + 1}` }] })) }))
export const Ends = () => { const [v, set] = useState<string[] | null>(null), [o, setO] = useState(many); (window as any).cut = () => set2(); const set2 = () => setO((a) => a.slice(0, -1)); return <div className="flex flex-col gap-4 p-4"><output id="out">{JSON.stringify(v)}</output>
  <GlassCascader id="a" aria-label="Place" options={o} value={v} onValueChange={set} search="Search" className="max-w-md mx-auto" />
  <GlassCascader id="b" aria-label="One" options={[{ value: 'x', label: 'The only one' }]} /><GlassCascader id="c" aria-label="None" options={[]} /><GlassCascader id="d" aria-label="Off" options={[{ value: 'x', label: 'Off', disabled: true }, { value: 'y', label: 'Empty', children: [] }]} anyLevel />
</div> }
