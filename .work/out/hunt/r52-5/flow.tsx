import { useState } from 'react'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const PATH = [{ from: 'Letters', to: 'Greetings' }, { from: 'Greetings', to: 'Test' }, { from: 'Test', to: 'Verbs', label: 'Passed' }, { from: 'Test', to: 'Greetings', label: 'Again' }, { from: 'Verbs', to: 'Stories' }]
export function App() { const [step, set] = useState<string | null>('Verbs'); return <div className="p-4"><GlassFlowDiagram aria-label="Course" orientation="horizontal" className="w-full" data={PATH} active={step} onActiveChange={set} /><GlassButton onClick={() => set('Letters')}>First</GlassButton><GlassButton onClick={() => set('Stories')}>Last</GlassButton><p data-s="">{step}</p></div> }
