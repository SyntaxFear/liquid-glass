import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const Lines = ({ n = 60 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-2">Line {i + 1}</p>)}</>
const n = () => +(new URLSearchParams(location.search).get('n') ?? 60)
/** n lines of page behind; the frames as the docs write them */
export const Beside = () => <main className="p-6"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody data-own=""><Lines /></GlassSheetBody><GlassBackToTop className="absolute" /></GlassSheetContent></GlassSheet><Lines n={n()} /></main>
export const Side = () => <main className="p-6"><GlassSheet side="right"><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody data-own=""><Lines /></GlassSheetBody><GlassBackToTop className="absolute" /></GlassSheetContent></GlassSheet><Lines n={n()} /></main>
export const Dialog = () => <main className="p-6"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle><div className="relative flex min-h-0 flex-col"><div className="h-80 overflow-y-auto" data-own=""><Lines /></div><GlassBackToTop className="absolute" /></div></GlassDialogContent></GlassDialog><Lines n={n()} /></main>
/** A fixed panel of one's own: a chat at the corner, a drawer. */
export const Fixed = () => <main className="p-6"><GlassButton>Open</GlassButton><div className="fixed end-4 bottom-4 h-96 w-80 overflow-clip rounded-3xl bg-white"><div className="h-full overflow-y-auto p-4" data-own=""><Lines /></div><GlassBackToTop className="absolute" /></div><Lines n={n()} /></main>
/** A box in the page. */
export const Box = () => <main className="p-6"><GlassButton>Open</GlassButton><div className="relative h-96 w-80 overflow-clip rounded-3xl bg-white"><div className="h-full overflow-y-auto p-4" data-own=""><Lines /></div><GlassBackToTop className="absolute" /></div><Lines n={n()} /></main>
/** Without a box of one's own: the dialog, the sheet's body and a popover scroll by themselves. */
export const Inside = () => <main className="p-6"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody data-own=""><Lines /><GlassBackToTop /></GlassSheetBody></GlassSheetContent></GlassSheet><Lines n={n()} /></main>
export const Pop = () => <main className="p-6"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Terms</GlassPopoverTitle><div className="relative overflow-clip"><div className="h-64 overflow-y-auto" data-own=""><Lines /></div><GlassBackToTop className="absolute" /></div></GlassPopoverContent></GlassPopover><Lines n={n()} /></main>
/** The page's own, as in the docs; in a fixed bar of the page's; in a shell that is fixed and scrolls. */
export const Own = () => <main className="p-6"><Lines n={90} /><GlassBackToTop /></main>
export const Bar = () => <main className="p-6"><Lines n={90} /><div className="fixed inset-x-0 bottom-0 flex h-16 justify-end bg-white/50"><GlassBackToTop className="bottom-20" /></div></main>
export const Stack = () => <main className="p-6"><Lines n={90} /><div className="fixed end-4 bottom-4 flex flex-col gap-2"><GlassBackToTop className="static" /><GlassButton>Write</GlassButton></div></main>
export const Shell = () => <div className="fixed inset-0 overflow-y-auto p-6" data-shell=""><Lines n={90} /><div className="h-40 overflow-y-auto"><Lines n={20} /></div><GlassBackToTop /></div>
export const App = () => <div className="-m-4 flex h-dvh"><nav className="w-40">Side</nav><main className="relative min-w-0 flex-1 overflow-y-auto p-6" data-shell=""><Lines n={90} /><GlassBackToTop /></main></div>
