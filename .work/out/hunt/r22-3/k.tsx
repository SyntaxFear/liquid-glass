import { useState } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
export const All = () => { const [n, set] = useState(0); (window as any).go = () => set((x) => x + 1); return <div className="flex flex-col gap-6">
  <GlassHeatmap aria-label="h" rows={['a', 'b']} columns={['x', 'y']} data={[[n, 4], [2, 1]]} />
  <GlassFlowDiagram aria-label="f" data={[{ from: 'A', to: 'B' }, ...(n ? [{ from: 'B', to: 'C' }] : [])]} />
  <GlassLeaderboard aria-label="l" items={[{ id: 'a', name: 'Ana', score: 5 }, { id: 'b', name: 'Bo', score: 4 + n * 3 }, { id: 'c', name: 'Cy', score: (undefined as any) }]} />
  <GlassPoll question="Q?" options={[{ value: 'a', label: 'One', votes: 3 }, { value: 'b', label: 'Two', votes: 1 }]} />
</div> }
export const Org = () => <GlassOrgChart aria-label="o" items={[{ value: 'ceo', label: 'Ana', children: [{ value: 'x', label: 'Bo' }] }]} />
