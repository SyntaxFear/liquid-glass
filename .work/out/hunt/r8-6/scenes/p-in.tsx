import type { ReactNode } from 'react'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassStepper, GlassStepperPanel } from '@/components/liquid-glass/glass-stepper'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassAspectRatio } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
export const Text = () => <><h2>Two nights in Kazbegi</h2><p>The <strong>jeep</strong> leaves at six from <a href="#a">the square</a>; type <code>gate 4</code>.</p><ul><li>Bread and cheese</li><li>A warm coat<ul><li>and gloves</li></ul></li></ul><blockquote><p>Take the lower berth.</p></blockquote><ol><li>Tea</li><li>Road</li></ol><ul className="contains-task-list"><li><input type="checkbox" defaultChecked /> Tickets</li><li><input type="checkbox" /> Boots</li></ul><table><thead><tr><th>Day</th><th>Bus</th></tr></thead><tbody><tr><td>Friday</td><td>07:40</td></tr></tbody></table><hr /><h3>After</h3><p>Sleep.</p></>
const P = () => <GlassProse size="sm"><Text /></GlassProse>
const W: Record<string, () => ReactNode> = {
  bare: () => <P />,
  card: () => <GlassCard className="p-5"><P /></GlassCard>,
  panel: () => <GlassPanel className="p-5"><P /></GlassPanel>,
  message: () => <GlassMessage name="Ana"><P /></GlassMessage>,
  answer: () => <GlassMessage variant="plain"><Text /></GlassMessage>,
  timeline: () => <GlassTimeline aria-label="t" items={[{ id: 'a', title: 'Packed', body: <P /> }, { id: 'b', title: 'Sent' }]} />,
  trace: () => <GlassTrace defaultOpen steps={[{ id: 'a', kind: 'think', title: 'Thought', status: 'done', detail: <P /> }] as any} />,
  collapsible: () => <GlassCollapsible defaultOpen><GlassCollapsibleTrigger>More</GlassCollapsibleTrigger><GlassCollapsibleContent><P /></GlassCollapsibleContent></GlassCollapsible>,
  readmore: () => <GlassReadMore lines={9}><P /></GlassReadMore>,
  accordion: () => <GlassAccordion variant="tiles" defaultValue={['h']}><GlassAccordionItem value="h"><GlassAccordionTrigger>When?</GlassAccordionTrigger><GlassAccordionContent><P /></GlassAccordionContent></GlassAccordionItem></GlassAccordion>,
  stepper: () => <GlassStepper aria-label="s" value="a" steps={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]}><GlassStepperPanel value="a"><P /></GlassStepperPanel></GlassStepper>,
  alert: () => <GlassAlert title="Mind"><P /></GlassAlert>,
  description: () => <GlassDescriptionList><GlassDescriptionItem label="Note"><P /></GlassDescriptionItem></GlassDescriptionList>,
  item: () => <GlassItemGroup aria-label="i"><GlassItem title="Note" description={<P />} /></GlassItemGroup>,
  table: () => <GlassTable><GlassTableBody><GlassTableRow><GlassTableCell><P /></GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>,
  scroll: () => <GlassScrollArea aria-label="s" className="h-80"><P /></GlassScrollArea>,
  aspect: () => <GlassAspectRatio ratio={2 / 3}><P /></GlassAspectRatio>,
  sortable: () => <GlassSortableList aria-label="s" items={[{ id: 'a', label: <P /> }] as any} onItemsChange={() => {}} />,
}
export default function S() { return <div className="grid grid-cols-6 items-start gap-x-6 gap-y-8 p-5 text-sm leading-6 text-neutral-900 dark:text-white">
  {Object.entries(W).map(([k, F]) => <div key={k} data-k={k} className="min-w-0"><p className="mb-1 text-xs opacity-60">{k}</p><F /></div>)}
  {Object.entries(W).map(([k, F]) => <div key={k} data-k={'prose > ' + k} className="min-w-0"><p className="mb-1 text-xs opacity-60">prose &gt; {k}</p><GlassProse size="sm"><F /></GlassProse></div>)}
</div> }
