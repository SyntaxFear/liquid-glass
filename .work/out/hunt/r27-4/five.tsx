import { useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import Form from '@/docs/demos/glass-wheel-picker-form'
export { Form }
export const Up = () => { const [a, A] = useState('abcd'.toUpperCase()), [b, B] = useState('ABCD'), [c, C] = useState('ABCD'); return <div className="w-80">
  <GlassCodeEditor aria-label="ed" value={a} onValueChange={(x) => A(x.toUpperCase())} rows={2} />
  <GlassInput aria-label="inp" value={b} onChange={(e: any) => B(e.target.value.toUpperCase())} />
  <GlassTextarea aria-label="ta" value={c} onChange={(e: any) => C(e.target.value.toUpperCase())} /></div> }
const tree = [{ value: 'far', label: 'Far', children: [] }]
export const Sync = () => <GlassCascader aria-label="Sync" options={tree} defaultValue={['far', 'q']} loadChildren={() => { throw new Error('no net') }} />
export const Fun = () => { const [n, set] = useState(4); const w = window as any; w.n = set; w.L ??= []; return <GlassFunnelChart aria-label="F" data={[{ label: 'A', value: 100 }, { label: 'B', value: 60 }, { label: 'C', value: 30 }, { label: 'D', value: 10 }].slice(0, n)} onActiveChange={(i: any) => w.L.push(i)} /> }
