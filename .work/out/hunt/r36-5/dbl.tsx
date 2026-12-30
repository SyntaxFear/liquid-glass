import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import Light from '@/docs/demos/glass-lightbox-basic'
export const Dlg = () => <main className="p-6"><GlassDialog><GlassDialogTrigger asChild><GlassButton>Go</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle></GlassDialogContent></GlassDialog></main>
export const Sht = () => <main className="p-6"><GlassSheet><GlassSheetTrigger asChild><GlassButton>Go</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle></GlassSheetContent></GlassSheet></main>
export const Box = () => <main className="p-6"><Light /></main>
