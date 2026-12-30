import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
export { default as Demo } from '@/docs/demos/glass-calculator-field'
export const Named = () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>The title</GlassPopoverTitle><p>x</p></GlassPopoverContent></GlassPopover>
export const Plain = () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><p>x</p></GlassPopoverContent></GlassPopover>
