'use client'
import { useRef, useState } from 'react'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
const w = globalThis as any; w.L = []
const In = () => { const n = useRef(0); const [c, set] = useState(98); return <div className="flex flex-col gap-3"><GlassSlideToConfirm onConfirm={async () => { w.L.push('slide'); await new Promise((r) => setTimeout(r, 300)); if (!n.current++) throw Error('x') }}>Slide to pay</GlassSlideToConfirm><GlassCopyButton value="abc" /><GlassLikeButton count={c} onPressedChange={(p: boolean) => { w.L.push('like'); set((x) => x + (p ? 1 : -1)) }} /><GlassFollowButton onPressedChange={async () => { w.L.push('follow'); await new Promise((r) => setTimeout(r, 400)) }} /></div> }
export const Sheet = () => <main className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><In /></GlassSheetContent></GlassSheet></main>
export const Popover = () => <main className="p-4"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-80"><In /></GlassPopoverContent></GlassPopover></main>
