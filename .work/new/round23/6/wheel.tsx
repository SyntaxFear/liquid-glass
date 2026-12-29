import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const o = ['Strawberry', 'Bosnia and Herzegovina', 'Saint Vincent and the Grenadines', 'Same day delivery before noon']
export const Long = () => <div className="grid w-80 gap-2">{o.map((v) => <GlassWheelPicker key={v} intro={false} aria-label={v} options={o} defaultValue={v} />)}<GlassPanel><GlassWheelPicker intro={false} aria-label="x" options={o} defaultValue={o[2]} /></GlassPanel></div>
