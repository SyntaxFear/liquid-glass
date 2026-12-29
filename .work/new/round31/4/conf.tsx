import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const say = (x: unknown) => { ((window as any).log ??= []).push([x, Math.round(performance.now() - ((window as any).t0 ?? 0))]) }
const S = ({ side }: { side: 'bottom' | 'right' | 'left' | 'top' }) => <GlassSheet side={side}><GlassSheetTrigger onClick={() => { (window as any).t0 = performance.now() }}>Finish run</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>5 km in 24:10</GlassSheetTitle><GlassSheetBody><GlassConfetti active onEnd={() => say('end')}><p>Your best yet</p></GlassConfetti></GlassSheetBody></GlassSheetContent></GlassSheet>
export const Bottom = () => <S side="bottom" />
export const Right = () => <S side="right" />
export const Left = () => <S side="left" />
export const Top = () => <S side="top" />
/** The state of the page opens it, the same state throws. */
export const State = () => { const [won, set] = useState(false); return <><GlassButton onClick={() => { (window as any).t0 = performance.now(); set(true) }}>Finish run</GlassButton><GlassSheet side="bottom" open={won} onOpenChange={set}><GlassSheetContent><GlassSheetTitle>Goal reached</GlassSheetTitle><GlassSheetBody><GlassConfetti active={won} onEnd={() => say('end')}><p>Your best yet</p></GlassConfetti></GlassSheetBody></GlassSheetContent></GlassSheet></> }
export const Dialog = () => <GlassDialog><GlassDialogTrigger>Finish run</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>5 km</GlassDialogTitle><GlassConfetti active onEnd={() => say('end')}><p>Your best yet</p></GlassConfetti></GlassDialogContent></GlassDialog>
export const Plain = () => { const [on, set] = useState(false); return <div className="grid h-80 place-items-center"><GlassConfetti active={on} onEnd={() => say('end')}><GlassButton onClick={() => set(true)}>Finish run</GlassButton></GlassConfetti></div> }
