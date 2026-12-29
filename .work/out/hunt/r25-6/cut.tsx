import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetBody } from '@/components/liquid-glass/glass-sheet'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
const In = ({ n = 1 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="text-sm">Show this column in the list?</p>)}<GlassSoftButton>Save</GlassSoftButton></>
export const Pop = () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent aria-label="x" className="w-60"><In /></GlassPopoverContent></GlassPopover>
export const Long = () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent aria-label="x" className="w-60"><In n={40} /></GlassPopoverContent></GlassPopover>
export const Dia = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><In /></GlassDialogContent></GlassDialog>
export const She = () => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassSheetBody><In /></GlassSheetBody></GlassSheetContent></GlassSheet>
export const App = () => <GlassAppSwitcher apps={['Write', 'Count', 'Plan', 'Draw'].map((l) => ({ value: l, label: l }))} defaultValue="Write" columns={2}><GlassSoftButton>All apps</GlassSoftButton></GlassAppSwitcher>
