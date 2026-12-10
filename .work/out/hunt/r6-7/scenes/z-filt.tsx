import { useState } from 'react'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
export default function S() { const [v, set] = useState<any>([{ field: 'a', operator: 'is', value: ['x'] }, { field: 'b', operator: 'is', value: ['y'] }, { field: 'a', operator: 'is-not', value: ['y'] }]); (window as any).setF = set
  const o = [{ value: 'x', label: 'Ex' }, { value: 'y', label: 'Why' }]
  return <div className="w-[760px] p-6"><GlassFilters aria-label="F" fields={[{ id: 'a', label: 'Alpha', type: 'options', options: o }, { id: 'b', label: 'Beta', type: 'options', options: o }] as any} value={v} onValueChange={set} /></div> }
