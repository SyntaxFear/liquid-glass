import { useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
const Two = ({ auto }: { auto?: boolean }) => { const [a, setA] = useState(false), [b, setB] = useState(false); return <div><button id="one" onClick={() => setA(true)}>One</button><button id="two" onClick={() => setA(true)}>Two</button>
  <GlassDialog open={a} onOpenChange={setA}><GlassDialogContent><GlassDialogTitle>First</GlassDialogTitle><GlassInput aria-label="Name" autoFocus={auto} /><button id="in" onClick={() => setB(true)}>More</button><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
  <GlassDialog open={b} onOpenChange={setB}><GlassDialogContent><GlassDialogTitle>Second</GlassDialogTitle><GlassInput aria-label="Second" autoFocus={auto} /></GlassDialogContent></GlassDialog></div> }
export const Auto = () => <Two auto />
export const Plain = () => <Two />
