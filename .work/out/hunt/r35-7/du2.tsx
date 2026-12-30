import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = (typeof window === 'undefined' ? {} : window) as any
export const A = () => <main className="p-6"><GlassDurationPicker id="d" aria-label="A" defaultValue={5400000} step={5} intro={false} onValueChange={(v) => (w.log ??= []).push(v / 60000)} /></main>
export const Pop = () => <main className="flex items-center justify-between gap-4 p-4"><p>Remind me about the food in the oven, and ring three times.</p><GlassPopover><GlassPopoverTrigger>In</GlassPopoverTrigger><GlassPopoverContent><GlassDurationPicker id="d" aria-label="A" defaultValue={5400000} /></GlassPopoverContent></GlassPopover></main>
