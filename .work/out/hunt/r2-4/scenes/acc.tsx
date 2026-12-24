import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { Inside } from './parts'
export default () => <div className="p-10"><GlassAccordion>{['a','b'].map((v) => <GlassAccordionItem key={v} value={v}><GlassAccordionTrigger>Item {v}</GlassAccordionTrigger><GlassAccordionContent><Inside where={'acc' + v} /></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion></div>
