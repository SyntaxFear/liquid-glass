import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
const w = (typeof window === 'undefined' ? {} : window) as any
w.said = []
const P = Array.from({ length: 24 }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="100%" height="100%" fill="hsl(${i * 15} 80% 50%)"/></svg>`)}`)
export const Fast = () => <GlassViewer360 className="w-60" alt="g" images={P} autoPlay duration={2} onValueChange={(v) => w.said.push([v, performance.now()])} />
export const Flow = () => <GlassFlowDiagram aria-label="P" defaultActive="a" nodes={[{ id: 'a', label: 'Anfang' }]} data={[{ from: 'a', to: 'b' }]} />
