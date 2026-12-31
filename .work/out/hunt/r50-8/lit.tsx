'use client'
import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const w = globalThis as any; w.said = 0; w.downs = []
addEventListener('pointerdown', (e: any) => w.downs.push([e.isTrusted, e.pointerId, e.button, e.target?.getAttribute?.('data-slot')]), true)
// A countdown in a button (Resend in 12 s): its words are another element at each tick.
const Resend = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), 250); return () => clearInterval(t) }, []); return <button data-k="" className="h-11 w-60 rounded-full bg-current/10" onClick={() => w.said++}><b key={n}>Code sent, again in {90 - (n % 60)}</b></button> }
const Bg = () => <main className="h-[760px] bg-[linear-gradient(90deg,#2563eb,#111)] p-4 text-white">Page</main>
export const Dia = () => <><Bg /><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Code</GlassDialogTitle><div className="h-24" /><Resend /></GlassDialogContent></GlassDialog></>
export const She = () => <><Bg /><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Code</GlassSheetTitle><div className="h-24" /><Resend /></GlassSheetContent></GlassSheet></>
export const Pop = () => <main className="h-[760px] bg-[linear-gradient(90deg,#2563eb,#111)] p-10"><GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><div className="h-24" /><Resend /></GlassPopoverContent></GlassPopover></main>
