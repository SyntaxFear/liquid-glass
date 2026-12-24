import { useState } from 'react'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const Count = ({ n }: { n: string }) => { const [c, set] = useState(0); return <GlassSoftButton data-count={n} onClick={() => set(c + 1)}><span key={c}>Count {c}</span></GlassSoftButton> }
export default () => <div className="p-10"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>In</GlassDialogTitle><Count n="a" /><GlassSheet><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Nested</GlassSheetTitle><Count n="b" /></GlassSheetContent></GlassSheet><GlassDialogClose>Shut</GlassDialogClose></GlassDialogContent></GlassDialog></div>
