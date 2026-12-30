import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
const Q = ['When do you open?', 'Where are you?', 'May I bring a dog?']
const Ask = ({ tiles }: { tiles?: boolean }) => <GlassAccordion {...(tiles ? { variant: 'tiles' as const } : {})}><GlassAccordionList>{Q.map((q) => <GlassAccordionItem key={q} value={q}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent><p>At nine, by the water, and yes: on a lead, in the garden and in the rooms on the ground floor.</p></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList></GlassAccordion>
const Rest = () => <><h2 className="mt-4 text-3xl font-bold">Rooms and prices for the summer</h2><p className="mt-2">Every room looks over the water. Breakfast is from seven to ten.</p></>
export const Pills = () => <main className="w-[460px] p-4"><Ask /><Rest /></main>
export const Tiled = () => <main className="w-[460px] p-4"><Ask tiles /><Rest /></main>
