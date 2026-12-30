import type { ReactNode } from 'react'
import { P, boat } from './parts'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
const T = 'Cotton, sewn by hand in Batumi. It is taken down and dried after each trip, and mended in the winter by the same two sisters.'
export const Tab = () => <main className="p-6 pb-60"><GlassTable aria-label="Bookings"><GlassTableHeader><GlassTableRow><GlassTableHead>What</GlassTableHead><GlassTableHead>More</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>
  {([['Popover', <GlassPopover><GlassPopoverTrigger>Popover</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>{T}</GlassPopoverDescription></GlassPopoverContent></GlassPopover>],
    ['Hover', <GlassHoverCard><GlassHoverCardTrigger href="#h">Hover</GlassHoverCardTrigger><GlassHoverCardContent className="w-72"><p>{T}</p></GlassHoverCardContent></GlassHoverCard>],
    ['Tip', <GlassTooltip><GlassTooltipTrigger asChild><button>Tip</button></GlassTooltipTrigger><GlassTooltipContent>{T}</GlassTooltipContent></GlassTooltip>],
    ['Dialog', <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><GlassDialogDescription>{T}</GlassDialogDescription></GlassDialogContent></GlassDialog>],
    ['Spot', <div className="w-40"><GlassHotspots><img src={boat} width={1200} height={800} alt="A boat" className="h-auto w-full" /><GlassHotspot x={50} y={40} label="Spot"><GlassPopoverDescription>{T}</GlassPopoverDescription></GlassHotspot></GlassHotspots></div>]] as [string, ReactNode][]).map(([k, x]) => <GlassTableRow key={k}><GlassTableCell>{k} row</GlassTableCell><GlassTableCell>{x}</GlassTableCell></GlassTableRow>)}
</GlassTableBody></GlassTable><div className="grid w-80 gap-3 pt-6">{P.hold()}</div></main>
