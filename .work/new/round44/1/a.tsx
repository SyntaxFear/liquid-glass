import { Suspense, lazy, startTransition, useDeferredValue, useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, MusicNote03Icon } from '@hugeicons/core-free-icons'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassPopoverTitle, GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import IDemo from '@/docs/demos/glass-dynamic-island-basic'
import ICall from '@/docs/demos/glass-dynamic-island-call'
import TDemo from '@/docs/demos/glass-ticket-status'
import TGlass from '@/docs/demos/glass-ticket-glass'
import FDemo from '@/docs/demos/glass-font-picker-basic'
const W = window as any; W.log = []
const mode = () => W.mode ?? 'now'
const Burn = ({ of }: { of: unknown }) => { const t = performance.now(); while (performance.now() - t < (W.burn ?? 30)); return <i hidden>{String(of)}</i> }
export function useLate<T>(first: T, name = 'value') {
  const [v, set] = useState(first), d = useDeferredValue(v), shown = mode() === 'defer' ? d : v
  return [shown, (x: T) => { W.log.push([name, x]); const m = mode(); if (m === 'frame') requestAnimationFrame(() => set(x)); else if (m === 'trans') startTransition(() => set(x)); else if (m === 'ms') setTimeout(() => set(x), 120); else set(x) }] as const
}
export function Island() {
  const [m, setM] = useState(8), [on, setOn] = useState(['timer', 'song']), [open, setOpen] = useLate<string | null>(null)
  Object.assign(W, { setOn, setM, setOpen })
  const all: Record<string, GlassActivity> = {
    timer: { id: 'timer', label: 'Pasta timer', leading: <HugeiconsIcon icon={Clock01Icon} />, trailing: `${m} min`, content: <><GlassPopoverTitle>Pasta</GlassPopoverTitle><GlassPopoverDescription>{`Ready in ${m} minutes`}</GlassPopoverDescription><GlassSoftButton size="lg" onClick={() => setM(m + 5)}>More</GlassSoftButton><GlassSoftButton size="lg" onClick={() => setOn(on.filter((x) => x !== 'timer'))}>Stop</GlassSoftButton></> },
    song: { id: 'song', label: 'Now playing', leading: <HugeiconsIcon icon={MusicNote03Icon} />, trailing: 'Side B', content: <><GlassPopoverTitle>Side B</GlassPopoverTitle><GlassSoftButton size="lg" onClick={() => setOn(on.filter((x) => x !== 'song'))}>End</GlassSoftButton></> },
  }
  return <main className="min-h-[600px] bg-[linear-gradient(#e8e8ec,#e8e8ec)] p-6 dark:bg-[linear-gradient(#222,#222)]"><GlassDynamicIsland activities={on.map((id) => all[id])} expanded={open} onExpandedChange={setOpen} /><Burn of={open} /><p className="mt-40">words of the page</p></main>
}
export const IslandDemo = () => <main className="grid place-items-center p-6"><IDemo /><ICall /></main>
const LazyIsland = lazy(() => new Promise<any>((r) => setTimeout(() => r({ default: Island }), 700)))
export const IslandLazy = () => <Suspense fallback={<p>wait</p>}><LazyIsland /></Suspense>
const FONTS = [...['Inter', 'Karla', 'Manrope', 'Nunito', 'Outfit', 'Rubik', 'Sora', 'Work Sans'].map((family) => ({ family, category: 'Sans serif' })), ...['Bitter', 'EB Garamond', 'Lora', 'Merriweather', 'Playfair Display', 'Spectral'].map((family) => ({ family, category: 'Serif' })), ...['Fira Code', 'JetBrains Mono', 'Space Mono'].map((family) => ({ family, category: 'Monospace' }))]
export function Font() {
  const [f, set] = useLate<string | null>('Inter', 'font'), [fonts, setFonts] = useState<any[]>(W.fonts0 ?? FONTS)
  Object.assign(W, { setFonts, FONTS })
  return <main className="p-6"><form onSubmit={(e) => { e.preventDefault(); W.log.push(['sent', new FormData(e.currentTarget).get('font')]) }}><GlassFontPicker aria-label="Font" name="font" fonts={fonts} value={f} onValueChange={set} loadFont={(x) => new Promise((ok, no) => setTimeout(() => { W.log.push(['load', x]); x === 'Karla' && !W.karla ? (W.karla = 1, no(new Error('x'))) : ok(1) }, 300))} suggested={['Lora']} className="w-72" /><Burn of={f} /><button>Send</button></form></main>
}
export function FontLater() {
  const [fonts, setFonts] = useState<any[]>([])
  useEffect(() => { const a = setTimeout(() => setFonts(FONTS.slice(8)), 1200), b = setTimeout(() => setFonts(FONTS), 2200); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  return <main className="p-6"><GlassFontPicker aria-label="Font" fonts={fonts} defaultValue="Rubik" onValueChange={(v) => W.log.push(['font', v])} className="w-72" /></main>
}
export function Ticket() {
  const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x }))
  return <main className="p-6"><GlassTicket title="Harbour to Hill" details={[{ label: 'Leaves', value: '08:12' }]} code="https://coastrail.example/t/7710" number="CR-7710" {...p} /></main>
}
export const TicketDemo = () => <main className="grid gap-6 p-6"><TDemo /><TGlass /><FDemo /></main>
