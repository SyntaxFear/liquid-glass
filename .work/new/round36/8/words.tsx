import Rte from '@/docs/demos/glass-rich-text-editor-basic'
import Foot from '@/docs/demos/glass-footer-basic'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassToaster, createToaster } from '@/components/liquid-glass/glass-toast'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
const T = createToaster()
export const Faq = () => (
  <section className="mx-auto max-w-2xl py-10 text-center text-neutral-900 dark:text-white">
    <h2 className="mb-6 text-3xl font-semibold">Questions, answered</h2>
    <GlassAccordion variant="tiles" defaultValue={['a']}>
      <GlassAccordionItem value="a"><GlassAccordionTrigger>When do you open?</GlassAccordionTrigger><GlassAccordionContent><p data-w="answer">From nine to six, every day but Monday. On the days before a holiday we close at four, and the last guests are let in an hour before that.</p></GlassAccordionContent></GlassAccordionItem>
      <GlassAccordionItem value="b"><GlassAccordionTrigger>Where do I park?</GlassAccordionTrigger><GlassAccordionContent>Behind the house.</GlassAccordionContent></GlassAccordionItem>
    </GlassAccordion>
    <GlassAccordion defaultValue={['a']} className="mt-8"><GlassAccordionList><GlassAccordionItem value="a"><GlassAccordionTrigger>Tickets</GlassAccordionTrigger><GlassAccordionContent><p data-w="card">They come by mail, and stand in the app.</p></GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion>
    <GlassAccordion variant="tiles" defaultValue={['a']} className="mt-8 text-center"><GlassAccordionItem value="a"><GlassAccordionTrigger>Asked for</GlassAccordionTrigger><GlassAccordionContent><p data-w="own">Centred.</p></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
  </section>
)
export const Row = () => (
  <GlassTable aria-label="Boards"><GlassTableBody><GlassTableRow><GlassTableCell>Launch plan</GlassTableCell><GlassTableCell className="text-right">
    <GlassDialog><GlassDialogTrigger size="sm">Delete</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle data-w="title">Delete Board?</GlassDialogTitle><GlassDialogDescription data-w="description">It goes for everyone on the team, and what is on it goes with it for good.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>
)
export const Root = () => (
  <div className="text-center text-neutral-900 dark:text-white"><GlassButton id="t" onClick={() => T('Message sent', { description: 'To the whole design team' })}>Send</GlassButton><GlassSelect label="Delivery" options={[{ value: 'a', label: 'Standard' }]} defaultValue="a" className="w-full" /><RadioGroup label="Speed" options={[{ value: 'a', label: 'Slow' }]} value="a" onChange={() => {}} /><GlassToaster toaster={T} /></div>
)
export const Demos = () => <div className="text-center"><Rte /><Foot /></div>
