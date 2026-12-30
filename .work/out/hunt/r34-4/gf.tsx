import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassColorPanel } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
export const Two = () => <div className="flex gap-6 p-8"><GlassField><GlassFieldLabel>Poster</GlassFieldLabel><GlassGradientPanel id="g" /></GlassField><GlassField><GlassFieldLabel>Ink</GlassFieldLabel><GlassColorPanel id="c" /></GlassField></div>
