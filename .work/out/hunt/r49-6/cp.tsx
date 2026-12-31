'use client'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { useState } from 'react'
const w = globalThis as any; w.shut = []
const In = () => { const [on, set] = useState(false); return <div className="grid justify-items-center gap-4 p-4"><GlassCopyButton value="LG-20418" iconOnly aria-label="Copy icon" /><GlassCopyButton value="LG-20418" data-word="" />
  <GlassButton data-play="" aria-pressed={on} onPointerDown={() => w.swap && setTimeout(() => set((v) => !v), w.swap)} icon={on ? <svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 1h14v14H1z" /></svg> : <svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 1l14 7-14 7z" /></svg>}>Play</GlassButton></div> }
export const Sheet = () => { const [o, s] = useState(true); return <GlassSheet open={o} onOpenChange={(v: boolean, d: any) => { w.shut.push(d?.reason ?? 'x'); s(v) }}><GlassSheetContent><GlassSheetTitle>Booking</GlassSheetTitle><In /></GlassSheetContent></GlassSheet> }
export const Dialog = () => { const [o, s] = useState(true); return <GlassDialog open={o} onOpenChange={(v: boolean, d: any) => { w.shut.push(d?.reason ?? 'x'); s(v) }}><GlassDialogContent><GlassDialogTitle>Booking</GlassDialogTitle><In /></GlassDialogContent></GlassDialog> }
export const Popover = () => { const [o, s] = useState(false); return <main className="p-20"><GlassPopover open={o} onOpenChange={(v: boolean, d: any) => { if (!v) w.shut.push(d?.reason ?? 'x'); s(v) }}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><In /></GlassPopoverContent></GlassPopover></main> }
