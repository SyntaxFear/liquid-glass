import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const Lines = () => <>{Array.from({ length: 40 }, (_, i) => <p key={i} className="py-3">Line {i + 1}</p>)}</>
export const Beside = () => <main><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody><Lines /></GlassSheetBody><GlassBackToTop className="absolute" /></GlassSheetContent></GlassSheet></main>
export const Right = () => <main><GlassSheet defaultOpen side="right"><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody><Lines /></GlassSheetBody><GlassBackToTop className="absolute" /></GlassSheetContent></GlassSheet></main>
export const Head = () => <main><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody><GlassPageHeader title="Terms" /><Lines /></GlassSheetBody><GlassBackToTop className="absolute" /></GlassSheetContent></GlassSheet></main>
export const Inside = () => <main><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody><Lines /><GlassBackToTop /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Dialog = () => <main><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle><div className="relative flex min-h-0 flex-col"><div className="min-h-0 overflow-y-auto"><Lines /></div><GlassBackToTop className="absolute" /></div></GlassDialogContent></GlassDialog></main>
export const HeadPage = () => <main className="p-4"><GlassPageHeader title="Terms" /><Lines /><GlassBackToTop /></main>
