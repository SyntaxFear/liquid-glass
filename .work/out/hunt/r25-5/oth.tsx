import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassHoverCard, GlassHoverCardTrigger, GlassHoverCardContent } from '@/components/liquid-glass/glass-hover-card'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTooltip, GlassTooltipTrigger, GlassTooltipContent } from '@/components/liquid-glass/glass-tooltip'
const T = 'Brass, from a workshop in the old town. It can be dimmed.'
export const Oth = () => <div className="flex flex-col items-center gap-24 pt-24">
  <GlassPopover><GlassPopoverTrigger>pop</GlassPopoverTrigger><GlassPopoverContent side="right"><GlassPopoverTitle>{T}</GlassPopoverTitle></GlassPopoverContent></GlassPopover>
  <GlassHoverCard defaultOpen><GlassHoverCardTrigger href="#x">hover</GlassHoverCardTrigger><GlassHoverCardContent side="right">{T}</GlassHoverCardContent></GlassHoverCard>
  <GlassPopconfirm title={T} {...({ side: 'right' } as any)}><GlassButton>conf</GlassButton></GlassPopconfirm></div>
