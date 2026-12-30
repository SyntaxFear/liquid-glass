import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
export const Plain = () => <main className="p-4"><GlassSheet><GlassSheetTrigger>Go</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassSheetBody><GlassPopover defaultOpen onOpenChange={(o, d: any) => console.log('open', o, d?.reason)}><GlassPopoverTrigger>In</GlassPopoverTrigger><GlassPopoverContent>Inner words</GlassPopoverContent></GlassPopover></GlassSheetBody></GlassSheetContent></GlassSheet></main>
