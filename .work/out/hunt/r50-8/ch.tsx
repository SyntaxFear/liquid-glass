'use client'
import { useEffect, useState } from 'react'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTooltip, GlassTooltipTrigger, GlassTooltipContent } from '@/components/liquid-glass/glass-tooltip'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
const w = globalThis as any; w.said = []
// An app whose pages stay in the page, one shown by class
export const Pages = () => { const [tab, set] = useState('a'); w.tab = set; const by = w.location.hash; return <main className="h-[2000px] p-4">
  <section className={tab === 'a' ? '' : 'hidden'}><p>Mail</p><GlassActionBar count={2} onClear={() => {}}><button>Archive</button></GlassActionBar></section>
  <section className={tab === 'b' ? '' : 'hidden'}><p>Notes</p></section>
  <GlassFloatingActionButton icon={<b>+</b>} aria-label="Add" /></main> }
const Tick = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), 200); return () => clearInterval(t) }, []); return <b key={n}>Working {n % 9}</b> }
export const ToastOver = () => { useEffect(() => { toast(<Tick />, { duration: Infinity, description: 'x' }) }, []); return <main><GlassToaster gather={false} /><GlassDialog defaultOpen onOpenChange={(o: boolean) => w.said.push('dialog ' + o)}><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><p>Body</p></GlassDialogContent></GlassDialog></main> }
export const InSheet = () => { const [v, set] = useState<string | null>(null); return <main><GlassSheet defaultOpen onOpenChange={(o: boolean) => w.said.push('sheet ' + o)}><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><div className="h-10" /><button className="h-11 w-60" data-tick="" onClick={() => w.said.push('tick')}><Tick /></button><GlassPopover onOpenChange={(o: boolean) => w.said.push('pop ' + o)}><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent><button className="h-11 w-full" data-in="" onClick={() => w.said.push('in')}><Tick /></button></GlassPopoverContent></GlassPopover><div className="h-10" /><GlassSelect label="S" value={v} onValueChange={set} options={['a', 'b', 'c'].map((x) => ({ value: x, label: x }))} /></GlassSheetContent></GlassSheet></main> }
export const Tips = () => <main className="flex flex-col items-start gap-12 p-24"><GlassTooltip delay={100}><GlassTooltipTrigger asChild><span tabIndex={0} data-a=""><GlassCounter value={1284} /></span></GlassTooltipTrigger><GlassTooltipContent>Exactly 1,284</GlassTooltipContent></GlassTooltip><p data-text="">Sold <GlassNumberTicker value={48213} /> tickets</p></main>
// tailwind reads the patched classes from here
export const tw = 'max-md:in-[body:has([data-glass-foot]:not([hidden]_*,.hidden_*,[style*="display:_none"],[style*="display:_none"]_*))]:invisible max-md:in-[body:has([data-glass-foot]:not([hidden]_*,.hidden_*,[style*="display:_none"],[style*="display:_none"]_*))]:opacity-0'
