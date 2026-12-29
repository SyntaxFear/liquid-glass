import { useState } from 'react'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const w = globalThis as any
const say = (x: string) => (w.told ??= []).push(x)
export function Lock() { const [l, set] = useState(false); return <><GlassButton onClick={() => { say('lock'); set(true) }}>Lock the page</GlassButton><GlassLockScreen locked={l} onLockedChange={(x) => { say('open'); set(x) }} /></> }
export function Inline() { const [l, set] = useState(false); return <div className="relative h-[500px] w-80"><GlassButton onClick={() => { say('lock'); set(true) }}>Lock the page</GlassButton><GlassLockScreen inline locked={l} onLockedChange={(x) => { say('open'); set(x) }} /></div> }
export function Code() { const [l, set] = useState(false); return <><GlassButton onClick={() => { say('lock'); set(true) }}>Lock the page</GlassButton><GlassLockScreen locked={l} onLockedChange={(x) => { say('open'); set(x) }} check={(c) => new Promise((yes) => setTimeout(() => yes(c === '2468'), 80))} /></> }
export function Pay() { const [o, set] = useState(false); return <GlassDialog open={o} onOpenChange={(x) => { say(x ? 'dialog' : 'shut'); set(x) }}><GlassDialogTrigger>Pay</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Pay $20?</GlassDialogTitle><GlassSlideToConfirm onConfirm={() => { say('paid'); set(false) }}>Slide to pay</GlassSlideToConfirm></GlassDialogContent></GlassDialog> }
