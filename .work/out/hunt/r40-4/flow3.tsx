import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
const names = ['ask', 'free', 'offer', 'answer', 'booked', 'paid', 'done']
export const Plain = () => <div className="p-4"><div id="h"><GlassFlowDiagram orientation="horizontal" aria-label="Across" nodes={names.map((id) => ({ id, label: 'Step ' + id }))} data={names.slice(1).map((to, i) => ({ from: names[i], to }))} /></div></div>
export const Told = () => <div className="p-4"><div id="h"><GlassFlowDiagram orientation="horizontal" aria-label="Across" nodes={names.map((id) => ({ id, label: 'Step ' + id, description: 'A line or two of what happens there, and who does it.' }))} data={names.slice(1).map((to, i) => ({ from: names[i], to }))} /></div></div>
