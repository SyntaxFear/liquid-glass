import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Page, long } from './parts'
export default () => <Page><GlassPopover onOpenChange={(o, d) => console.log('LOG', o, d.reason, d.event?.type)}><GlassPopoverTrigger>Popover</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Trip</GlassPopoverTitle><p>Three days by the sea</p><GlassSoftButton onClick={() => toast('Saved', { description: 'All of it' })}>Say</GlassSoftButton></GlassPopoverContent></GlassPopover>
<GlassButton onClick={() => toast('Long', { description: long.repeat(24), duration: Infinity })}>LongToast</GlassButton>
<GlassButton onClick={() => toast('Short', { description: long, duration: Infinity })}>ShortToast</GlassButton>
<GlassSelect label="City" options={[{ value: 'a', label: 'Gori' }, { value: 'b', label: 'Poti' }]} /><GlassToaster /></Page>
