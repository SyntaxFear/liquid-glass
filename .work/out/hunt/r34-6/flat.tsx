import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const Long = ({ n = 60 }) => <>{Array.from({ length: n }, (_, i) => <p key={i}>Line {i} of a long set of terms.</p>)}</>
// The scroll box is a flex column, as a list of comments with `gap-4` is.
export const Column = () => <div id="b" className="flex h-96 flex-col gap-4 overflow-y-auto"><GlassScrollProgress id="l" className="sticky top-0" /><Long /></div>
export const Block = () => <div id="b" className="h-96 overflow-y-auto"><GlassScrollProgress id="l" className="sticky top-0" /><Long /></div>
