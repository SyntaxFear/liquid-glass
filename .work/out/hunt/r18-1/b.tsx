import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent } from '@/components/liquid-glass/glass-popover'
const Own = ({ id, ...p }: any) => <button id={id} {...p} className="rounded-md border border-current/20 px-3 py-1.5 text-sm">{id}</button>
const Words = () => <p>Some words of the page that stand here to be read.</p>
export function Cold() { return <main className="flex min-h-dvh flex-wrap items-start gap-6 bg-stage p-24 text-neutral-900 dark:text-white">
  <GlassMenu><GlassMenuTrigger asChild><Own id="menu" /></GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One of them</GlassMenuItem><GlassMenuItem>Two of them</GlassMenuItem><GlassMenuItem>Three</GlassMenuItem></GlassMenuContent></GlassMenu>
  <GlassContextMenu><GlassContextMenuTrigger asChild><Own id="context" /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem>One of them</GlassMenuItem><GlassMenuItem>Two of them</GlassMenuItem><GlassMenuItem>Three</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
  <GlassPopconfirm asChild title="Delete this row?" confirmLabel="Delete" onConfirm={() => {}}><Own id="confirm" /></GlassPopconfirm>
  <GlassEmojiPicker asChild aria-label="e" onEmojiSelect={() => {}}><Own id="emoji" /></GlassEmojiPicker>
  <GlassTooltip><GlassTooltipTrigger asChild><Own id="tip" /></GlassTooltipTrigger><GlassTooltipContent>A tip</GlassTooltipContent></GlassTooltip>
  <GlassHoverCard><GlassHoverCardTrigger asChild><a id="hover" href="#x">hover</a></GlassHoverCardTrigger><GlassHoverCardContent><Words /></GlassHoverCardContent></GlassHoverCard>
  <GlassDialog><GlassDialogTrigger asChild><Own id="dialog" /></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><Words /></GlassDialogContent></GlassDialog>
  <GlassSheet><GlassSheetTrigger asChild><Own id="sheet" /></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><Words /></GlassSheetContent></GlassSheet>
  <GlassPopover defaultOpen={new URLSearchParams(location.search).get('at') === 'pop'}><span id="pop">pop</span><GlassPopoverContent><Words /></GlassPopoverContent></GlassPopover></main> }
