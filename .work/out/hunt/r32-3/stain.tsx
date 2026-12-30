import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
/** `active` from the start: a page that opens on what has been reached. */
export const First = () => <main className="p-10"><GlassConfetti active><GlassButton>Goal reached</GlassButton></GlassConfetti><GlassCard className="mt-6 h-32 w-80 p-5">Saved</GlassCard></main>
/** The docs' own: a press reaches it. */
export const Press = () => { const [on, set] = useState(false); return <main className="p-10"><GlassConfetti active={on}><GlassButton data-go="" onClick={() => set(true)}>{on ? 'Start over' : 'Put 20 aside'}</GlassButton></GlassConfetti><GlassCard className="mt-6 h-32 w-80 p-5">Saved</GlassCard></main> }
export const Thrown = () => <main className="p-10"><GlassButton data-go="" onClick={(e) => void throwConfetti(e.currentTarget)}>Out of here</GlassButton><GlassCard className="mt-6 h-32 w-80 p-5">Saved</GlassCard></main>
/** A card of glass that comes with the paper: "Done!" */
export const Comes = () => { const [on, set] = useState(false); return <main className="p-10"><GlassButton data-go="" onClick={() => set(true)}>Send</GlassButton>{on && <GlassConfetti active><GlassCard className="mt-6 h-32 w-80 p-5">Done</GlassCard></GlassConfetti>}</main> }
