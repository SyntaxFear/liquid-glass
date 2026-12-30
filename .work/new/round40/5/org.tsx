import { useState } from 'react'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
const people = [{ value: 'ada', label: 'Ada Moreno', description: 'Founder', children: [{ value: 'ben', label: 'Ben Okoye', description: 'Design', children: [{ value: 'cat', label: 'Cat Lindqvist' }, { value: 'eva', label: 'Eva Sund' }] }, { value: 'dan', label: 'Dan Ito', description: 'Code', children: [{ value: 'finn', label: 'Finn Aas' }] }, { value: 'gus', label: 'Gus Hill', description: 'Shop' }] }]
const one = [{ value: 'ada', label: 'Ada Moreno', description: 'Founder' }]
export const Pad = () => { const [c, set] = useState('p-6'); (window as any).cls = set; return <div data-box=""><GlassOrgChart className={c} aria-label="People" items={people} /></div> }
export const Ends = () => { const [items, set] = useState<any>(people); const [v, setV] = useState<string | null>(null); (window as any).items = (k: string) => set(k === 'one' ? one : k === 'none' ? [] : k === 'last' ? [{ ...people[0], children: people[0].children.slice(0, 2) }] : people)
  return <div><button>before</button><GlassOrgChart aria-label="People" items={items} value={v} onValueChange={setV} /><button data-after="">after</button><output>{String(v)}</output></div> }
