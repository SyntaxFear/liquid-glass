// The three that stand on glass-reels.ts
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
export const Duration = () => <GlassDurationPicker aria-label="Length" defaultValue={5400000} intro={false} />
export const Wheel = () => <GlassWheelPicker aria-label="Size" options={['Small', 'Medium', 'Large', 'Huge']} defaultValue="Small" intro={false} />
export const DateReel = () => <GlassDateReel aria-label="Day" defaultValue="2026-05-12" />
