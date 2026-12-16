import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { Inside } from './parts'
const Acc = ({ n }: { n: string }) => <GlassAccordion>{['a','b'].map((v) => <GlassAccordionItem key={v} value={v}><GlassAccordionTrigger>Item {n + v}</GlassAccordionTrigger><GlassAccordionContent><Inside where={n + v} /></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>
export default () => <div className="p-10"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>In</GlassDialogTitle><Acc n="in" /><GlassDialogClose>Shut</GlassDialogClose></GlassDialogContent></GlassDialog><div className="mt-6" /><Acc n="pg" /></div>
