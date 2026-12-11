import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassAccordion } from '@/components/liquid-glass/glass-accordion'
import Sidebar from '../../../src/docs/demos/glass-sidebar-basic'
const C = ({ n, children, w = 270 }: any) => <div style={{ width: w }}><p style={{ font: '11px sans-serif', color: '#e0e', marginBottom: 6 }}>{n}</p>{children}</div>
const Row = ({ open }: any) => <GlassPanel className="p-1.5 text-sm leading-5"><GlassCollapsible defaultOpen={open}><GlassCollapsibleTrigger>What it costs</GlassCollapsibleTrigger><GlassCollapsibleContent>3 nights at 120, cleaning 45</GlassCollapsibleContent></GlassCollapsible></GlassPanel>
const T = ({ open }: any) => <GlassTrace open={open} duration={8000} steps={[{ id: 'a', title: 'Thought about the pass', detail: 'It may be icy in the morning.' }]} />
export default () => <div style={{ padding: 20, display: 'flex', gap: 24 }} className="text-[15px] text-neutral-900 dark:text-white">
  <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}><C n="Collapsible, shut"><Row /></C><C n="Collapsible, open"><Row open /></C><C n="Trace, shut"><T open={false} /></C><C n="Trace, open"><T open /></C></div>
  <C n="Sidebar: both groups open" w={760}><Sidebar /></C></div>
// [[data-open]>span>&]:rotate-180
