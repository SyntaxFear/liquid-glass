import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
const W = () => <GlassWheelPicker><GlassWheel aria-label="Hour" name="hour" options={[8, 9]} /><GlassWheel aria-label="Minute" name="minute" options={[0, 15]} /></GlassWheelPicker>
export function Three() { return <div><div id="a"><GlassField name="when"><GlassFieldLabel>At</GlassFieldLabel><W /></GlassField></div><div id="b"><W /></div><div id="c"><GlassField name="d"><GlassFieldLabel>How long</GlassFieldLabel><GlassDurationPicker /></GlassField></div><div id="d"><GlassField name="s"><GlassFieldLabel>Size</GlassFieldLabel><GlassWheelPicker options={['S', 'M']} /></GlassField></div></div> }
