import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const M = [5, 10, 15, 20, 30, 45, 60, 90, 120, 180]
const W = () => <GlassWheelPicker aria-label="Minutes" options={M} defaultValue={30} />
export const Pop = () => <main className="p-4"><GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind me</GlassPopoverTitle><W /></GlassPopoverContent></GlassPopover></main>
export const PopDur = () => <main className="p-4"><GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind me</GlassPopoverTitle><GlassDurationPicker aria-label="In" /></GlassPopoverContent></GlassPopover></main>
export const PopWords = () => <main className="p-4"><GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind me</GlassPopoverTitle><p>Words</p></GlassPopoverContent></GlassPopover></main>
export const PopSave = () => <main className="p-4"><GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind me</GlassPopoverTitle><W /><GlassButton>Save</GlassButton></GlassPopoverContent></GlassPopover></main>
export const Shee = () => <main className="p-4"><GlassSheet defaultOpen><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Remind me</GlassSheetTitle><GlassSheetBody><W /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Dia = () => <main className="p-4"><GlassDialog defaultOpen><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Remind me</GlassDialogTitle><W /></GlassDialogContent></GlassDialog></main>
export const Bare = () => <main className="p-4"><div data-glass-list="" className="overflow-auto"><W /></div></main>
