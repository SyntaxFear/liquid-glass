'use client'
import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
/** A kiosk: the keyboard comes when it is asked for. */
export const Kiosk = () => { const [on, set] = useState(false); return <main className="mx-auto max-w-xl space-y-4 p-6"><GlassInput aria-label="Name" inputMode="none" className="w-full" /><GlassSoftButton aria-expanded={on} onClick={() => set(!on)}>Keyboard</GlassSoftButton>{on && <GlassVirtualKeyboard className="w-full" />}
  <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Another</GlassDialogTitle><GlassButton>First</GlassButton><GlassInput aria-label="Inner" className="w-full" /><GlassVirtualKeyboard className="w-full" /></GlassDialogContent></GlassDialog></main> }
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
/** Questions one after the other, all written on the screen's keyboard. */
export const Cards = () => { const [a, set] = useState<Record<string, string>>({}); return <main className="mx-auto max-w-xl space-y-4 p-6"><GlassCardStack aria-label="Questions" className="h-52">{['Name', 'Street', 'Town'].map((q) => <article key={q} className="h-32"><GlassInput aria-label={q} inputMode="none" value={a[q] ?? ''} onChange={(e: any) => { const v = e.target.value; set((o) => ({ ...o, [q]: v })) }} className="w-full" /></article>)}</GlassCardStack><p id="all">{JSON.stringify(a)}</p><GlassVirtualKeyboard className="w-full" /></main> }
export const Flip = () => { const [v, set] = useState(''); return <main className="mx-auto max-w-xl space-y-4 p-6"><GlassFlipCard aria-label="Table" pressable={false} className="h-40 w-full p-5" front={<p>Front</p>} back={<GlassInput aria-label="Name" value={v} onChange={(e: any) => set(e.target.value)} className="w-60" />} /><p id="all">{v}</p><GlassVirtualKeyboard className="w-full" /></main> }
export const Hidden = () => { const [v, set] = useState(''), [on, show] = useState(true); return <main className="mx-auto max-w-xl space-y-4 p-6"><div hidden={!on}><GlassInput aria-label="Name" value={v} onChange={(e: any) => set(e.target.value)} className="w-60" /></div><GlassSoftButton onClick={() => show(!on)}>Other</GlassSoftButton><p id="all">{v}</p><GlassVirtualKeyboard className="w-full" /></main> }
