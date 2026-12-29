import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const w = globalThis as any; w.log = []
// Holding wipes a machine: what happens next opens while the finger is still down.
export const Next = () => { const [d, setD] = useState(false), [s, setS] = useState(false), [page, setPage] = useState(false)
  if (page) return <main className="p-10"><GlassButton className="h-40 w-96" onClick={() => w.log.push('BUY')}>Buy</GlassButton></main>
  return <main className="p-10"><div className="flex gap-4"><GlassHoldButton duration={400} resetAfter={300} onConfirm={() => setD(true)}>Hold to wipe</GlassHoldButton><GlassHoldButton duration={400} resetAfter={300} onConfirm={() => setS(true)}>Hold to share</GlassHoldButton><GlassHoldButton duration={400} onConfirm={() => setPage(true)}>Hold to go</GlassHoldButton></div>
    <GlassDialog open={d} onOpenChange={(o) => { w.log.push('dialog ' + o); setD(o) }}><GlassDialogContent><GlassDialogTitle>Your password</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet open={s} onOpenChange={(o) => { w.log.push('sheet ' + o); setS(o) }}><GlassSheetContent><GlassSheetTitle>Share</GlassSheetTitle></GlassSheetContent></GlassSheet></main> }
// The meter and the funnel in a sheet that is drawn up, with text at 20 px, and in one that turns dark.
export const Pull = () => { const [n, set] = useState(1); return <main className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>This month</GlassSheetTitle><GlassStorageMeter label="Minutes" size="lg" max={60} format={(v) => `${v} min`} valueLabel={(a, b) => `${a} used, ${b} in all`} data={[{ label: 'Calls', value: 12 * n }, { label: 'Notes', value: 7 }]} /><GlassFunnelChart aria-label="Calls" className="mt-4" data={[{ label: 'Rang', value: 30 * n }, { label: 'Answered', value: 21 }, { label: 'Paid', value: 4 }]} /><GlassButton onClick={() => set((x) => x + 1)}>Another call</GlassButton></GlassSheetContent></GlassSheet></main> }
