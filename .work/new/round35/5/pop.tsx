import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
const T = 'Cotton, sewn by hand in Batumi. It is taken down and dried after each trip, and mended in the winter by the same two sisters.'
const In = ({ c = '' }) => <GlassPopoverContent className={c}><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>{T}</GlassPopoverDescription></GlassPopoverContent>
export const Pop = () => <main className="p-6 pb-60"><GlassTable aria-label="Bookings"><GlassTableBody><GlassTableRow><GlassTableCell>Row</GlassTableCell><GlassTableCell numeric><GlassPopover><GlassPopoverTrigger>Cell</GlassPopoverTrigger><In /></GlassPopover></GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>
  <GlassPopover><GlassPopoverTrigger>Centred</GlassPopoverTrigger><In c="text-center" /></GlassPopover></main>
