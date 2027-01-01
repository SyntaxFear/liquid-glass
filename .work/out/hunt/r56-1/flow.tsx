import { useState } from 'react'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const ORDER = [{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }]
const ASK = [{ from: 'Well today?', to: 'Over 50 kg?', label: 'Yes' }, { from: 'Well today?', to: 'Come later', label: 'No' }, { from: 'Over 50 kg?', to: 'Last time?', label: 'Yes' }, { from: 'Over 50 kg?', to: 'Give money', label: 'No' }, { from: 'Last time?', to: 'Welcome', label: 'Long ago' }, { from: 'Last time?', to: 'Come later', label: 'Lately' }]
const WORK = [{ from: 'Draft', to: 'Review' }, { from: 'Review', to: 'Draft', label: 'Changes' }, { from: 'Review', to: 'Print', label: 'Good' }]
const Scene = ({ data, steps }: any) => { const [at, set] = useState(-1); return <div className="grid w-96 gap-4"><GlassButton onClick={() => set(at + 1)}>Next step</GlassButton><p>{steps[at] ?? 'none'}</p><GlassFlowDiagram aria-label="It" data={data} nodes={at < 0 ? [] : [{ id: steps[at], tone: 'blue' }]} /></div> }
export const Shop = () => <Scene data={ORDER} steps={['Order', 'In stock?', 'Reorder', 'In stock?', 'Pack']} />
export const May = () => <Scene data={ASK} steps={['Well today?', 'Over 50 kg?', 'Give money', 'Last time?', 'Come later']} />
export const Work = () => <Scene data={WORK} steps={['Draft', 'Review', 'Draft', 'Review', 'Print']} />
/** All of them named: the order of `nodes` holds, as the docs say. */
export const Own = () => <div className="w-96"><GlassFlowDiagram aria-label="It" data={ASK} nodes={['Well today?', 'Over 50 kg?', 'Give money', 'Last time?', 'Come later', 'Welcome'].map((id) => ({ id }))} /></div>
