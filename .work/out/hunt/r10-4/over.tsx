// @ts-nocheck
import * as React from 'react'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassMenubar, GlassMenubarMenu, GlassMenubarTrigger, GlassMenubarContent } from '@/components/liquid-glass/glass-menubar'
import { GlassHoverCard, GlassHoverCardTrigger, GlassHoverCardContent } from '@/components/liquid-glass/glass-hover-card'
import { GlassTooltip, GlassTooltipTrigger, GlassTooltipContent } from '@/components/liquid-glass/glass-tooltip'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const at = new URLSearchParams(location.search).get('at')
window.log = {}
const PIC = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="300" height="200" fill="#08f"/></svg>')
const T = {
  Dialog: (p, d) => <GlassDialog {...p}><GlassDialogTrigger disabled={d}>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Inside</GlassDialogTitle><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>,
  Sheet: (p, d) => <GlassSheet {...p}><GlassSheetTrigger disabled={d}>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Inside</GlassSheetTitle></GlassSheetContent></GlassSheet>,
  Popover: (p, d) => <GlassPopover {...p}><GlassPopoverTrigger disabled={d}>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Inside</GlassPopoverTitle><button>b</button></GlassPopoverContent></GlassPopover>,
  Menu: (p, d) => <GlassMenu {...p}><GlassMenuTrigger disabled={d}>Open</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Inside</GlassMenuItem><GlassMenuItem disabled>Off</GlassMenuItem></GlassMenuContent></GlassMenu>,
  Dropdown: (p, d) => <GlassDropdownMenu {...p}><GlassDropdownMenuTrigger disabled={d}>Open</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Inside</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>,
  Menubar: (p, d) => <GlassMenubar aria-label="m"><GlassMenubarMenu {...p}><GlassMenubarTrigger disabled={d}>Open</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem>Inside</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu></GlassMenubar>,
  Hover: (p, d) => <GlassHoverCard {...p} disabled={d}><GlassHoverCardTrigger href="#x">Open</GlassHoverCardTrigger><GlassHoverCardContent>Inside</GlassHoverCardContent></GlassHoverCard>,
  Tooltip: (p, d) => <GlassTooltip {...p} disabled={d}><GlassTooltipTrigger asChild><GlassButton>Open</GlassButton></GlassTooltipTrigger><GlassTooltipContent>Inside</GlassTooltipContent></GlassTooltip>,
  Popconfirm: (p, d) => <GlassPopconfirm {...p} disabled={d} title="Inside" confirmLabel="Yes">Open</GlassPopconfirm>,
  Emoji: (p, d) => <GlassEmojiPicker {...p} disabled={d} aria-label="Open" />,
  Command: (p, d) => <GlassCommandDialog {...p} items={[{ value: 'a', label: 'Inside' }]}><GlassDialogTrigger disabled={d}>Open</GlassDialogTrigger></GlassCommandDialog>,
  Window: (p) => <GlassFloatingWindow title="Inside" {...p}>words</GlassFloatingWindow>,
  Lightbox: (p) => <GlassLightbox {...p}><GlassLightboxImage src={PIC} width={300} height={200} alt="Open" className="w-24" /></GlassLightbox>,
  Tour: (p) => <GlassTour steps={[{ title: 'Inside', content: 'x' }]} {...p} />,
}
function One({ id }) {
  const [open, setOpen] = React.useState(undefined), [off, setOff] = React.useState(false), [gone, setGone] = React.useState(false)
  window.over = { ...window.over, [id]: { setOpen, setOff, setGone } }
  const p = { ...(open !== undefined ? { open } : { defaultOpen: false }), onOpenChange: (o) => { (window.log[id] ??= []).push(o) } }
  return <div data-cell={id} style={{ height: 60 }}>{!gone && T[id](p, off)}</div>
}
export const Over = () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,150px)', gap: 20, padding: 20 }} className="text-neutral-900 dark:text-white"><button id="before">before</button>{Object.keys(T).map((id) => <One key={id} id={id} />)}<div style={{ height: 1400 }} /></div>
