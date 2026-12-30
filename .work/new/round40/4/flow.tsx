import { useState } from 'react'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
const names = ['ask', 'free', 'offer', 'answer', 'booked', 'paid', 'done']
const node = (id: string) => ({ id, label: id === 'done' ? 'The very last step of it' : id, description: `About ${id}: a line or two of what happens there, and who does it.` })
export const Ends = () => { const [n, set] = useState(7), [a, setA] = useState<string | null>(null); const use = names.slice(0, n); const ways = use.slice(1).map((to, i) => ({ from: use[i], to, label: i % 2 ? 'Yes' : undefined })); return <div className="flex flex-col gap-4 p-4">
  <button onClick={() => set(n - 1)}>less</button><button onClick={() => set(n + 1)}>more</button><output id="out">{String(a)}</output>
  <div id="h"><GlassFlowDiagram orientation="horizontal" aria-label="Across" nodes={use.map(node)} data={ways} active={a} onActiveChange={setA} /></div>
  <div id="v"><GlassFlowDiagram aria-label="Down" nodes={use.map(node)} data={[...ways, ...(n > 2 ? [{ from: use[n - 1], to: use[0], label: 'Again' }] : [])]} className="max-w-md mx-auto" /></div>
  <div id="self"><GlassFlowDiagram aria-label="Self" data={[{ from: 'Only', to: 'Only', label: 'Again' }]} /></div>
  <div id="none"><GlassFlowDiagram aria-label="None" data={[]} /></div>
</div> }
