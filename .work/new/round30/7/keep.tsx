import { useState } from 'react'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
/** A popover shut while it still loads, over a page with words and a link. */
export const L = () => { const [n, set] = useState(0), menu = new URLSearchParams(location.search).get('m'); return <main className="p-6 text-neutral-900 dark:text-white">
  {menu ? <GlassMenu><GlassMenuTrigger>Open</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One <GlassSpinner /></GlassMenuItem></GlassMenuContent></GlassMenu>
  : <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent keepMounted><GlassPopoverTitle>Orders</GlassPopoverTitle><GlassSkeleton className="h-24 w-full" /></GlassPopoverContent></GlassPopover>}
  <p className="mt-6 w-80">The boat leaves at six from pier four, and the night train at nine from the main station. Bring a coat.</p><button onClick={() => set(n + 1)}>Pressed {n}</button></main> }
