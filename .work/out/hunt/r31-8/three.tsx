import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = (typeof window === 'undefined' ? {} : window) as any
w.calls ??= []
/** Who is on it: some rows can be pressed, one is off, one only stands there. */
export const Rows = () => <main className="p-4"><GlassPopover><GlassPopoverTrigger>Team</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Team</GlassPopoverTitle><GlassItemGroup><GlassItem title="Amara" description="Harbour, pier four" onClick={() => w.calls.push('Amara')} /><GlassItem title="Joaquín" description="Not in today" disabled onClick={() => w.calls.push('Joaquín')} /><GlassItem title="Aiko" description="Only stands here" /></GlassItemGroup><GlassSelect label="Role" options={[{ value: 'a', label: 'Skipper' }, { value: 'b', label: 'Cook' }]} /></GlassPopoverContent></GlassPopover></main>
export const Band = () => <main className="p-4"><GlassPopover><GlassPopoverTrigger>News</GlassPopoverTrigger><GlassPopoverContent keepMounted className="w-72"><GlassPopoverTitle>News</GlassPopoverTitle><GlassMarquee><span className="px-4" data-word="">The boat leaves at six</span></GlassMarquee></GlassPopoverContent></GlassPopover></main>
/** Save: the button at work, then the popover shuts by itself. */
export const Save = () => { const [o, set] = useState(false), [n, count] = useState(0); return <main className="p-4"><GlassPopover open={o} onOpenChange={set}><GlassPopoverTrigger>Edit</GlassPopoverTrigger><GlassPopoverContent className="w-72"><GlassPopoverTitle>Name</GlassPopoverTitle><GlassButton onClick={async () => { await new Promise((r) => setTimeout(r, 700)); set(false) }}>Save</GlassButton><GlassSpinner /></GlassPopoverContent></GlassPopover><button className="mt-10 block" onClick={() => count(n + 1)}>Pressed {n}</button></main> }
export const Sub = () => <main className="p-4"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><div className="flex gap-0.5"><GlassButton>One</GlassButton><GlassButton>Two</GlassButton></div><GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>First <GlassSpinner /></GlassMenuItem><GlassMenuItem>Second</GlassMenuItem></GlassMenuContent></GlassMenu></GlassDialogContent></GlassDialog></main>
