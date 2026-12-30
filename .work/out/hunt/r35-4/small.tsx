export { Product } from './sl'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const W = ({ c }: any) => <div className="flex items-start gap-4"><p>The road goes along the river until the bridge, and from there it climbs for an hour through the wood to a village where nobody asks what time it is.</p><GlassWheelPicker intro={false} aria-label="Remind me in" className={c}><GlassWheel aria-label="Hours" unit="hours" options={[0, 1, 2]} /><GlassWheel aria-label="Minutes" unit="min" options={[0, 30]} /></GlassWheelPicker></div>
export const Row = () => <main className="flex flex-col gap-4 p-4"><W /><W c="shrink-0" /></main>
