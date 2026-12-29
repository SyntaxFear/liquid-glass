import { useState } from 'react'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
const art = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><path fill="#8ecae6" d="M0 0h300v200H0z"/></svg>')}`
const k = () => new URLSearchParams(location.search).get('k')
const Hot = () => <GlassHotspots aria-label="The boat"><img src={art} width={300} height={200} alt="" className="h-auto w-full" /><GlassHotspot x={55} y={35} label="Sail"><GlassPopoverTitle>Sail</GlassPopoverTitle><p>Cotton.</p></GlassHotspot></GlassHotspots>
export const G = () => { const [news] = useState([]); if (k() === 'bell') return <main className="p-6"><GlassNotificationBell items={news} /></main>; return <main className="p-6"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Edit</GlassPopoverTitle>
  {k() === 'hot' && <Hot />}
  {k() === 'pop' && <GlassPopover><GlassPopoverTrigger>Sail</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Inner</GlassPopoverTitle></GlassPopoverContent></GlassPopover>}
  {k() === 'menu' && <GlassMenu><GlassMenuTrigger>Sail</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem></GlassMenuContent></GlassMenu>}
  {k() === 'input' && <GlassInput aria-label="A" />}
  {k() === 'skel' && <GlassSkeleton className="h-24 w-full" />}
  {k() === 'spin' && <GlassSpinner />}
  {k() === 'empty' && <GlassEmptyState icon={<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /></svg>} title="Nothing here" />}

  {k() === 'sel' && <GlassSelect label="Sail" options={[{ value: 'a', label: 'One' }]} />}
</GlassPopoverContent></GlassPopover></main> }
