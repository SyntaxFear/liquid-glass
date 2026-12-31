import { Suspense, lazy, startTransition, useDeferredValue, useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, MusicNote03Icon, StarIcon, HeartIcon, CakeIcon, SunIcon } from '@hugeicons/core-free-icons'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassIconPicker, GlassIconPanel, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import GDemo from '@/docs/demos/glass-gradient-picker-basic'
import ThDemo from '@/docs/demos/glass-theme-switcher-basic'
import IcDemo from '@/docs/demos/glass-icon-picker-basic'
const W = window as any; W.log = []
const mode = () => W.mode ?? 'now'
const Burn = ({ of }: { of: unknown }) => { const t = performance.now(); while (performance.now() - t < (W.burn ?? 30)); return <i hidden>{String(of)}</i> }
export function useLate<T>(first: T, name = 'value') {
  const [v, set] = useState(first), d = useDeferredValue(v), shown = mode() === 'defer' ? d : v
  return [shown, (x: T) => { W.log.push([name, x]); const m = mode(); if (m === 'frame') requestAnimationFrame(() => set(x)); else if (m === 'trans') startTransition(() => set(x)); else if (m === 'ms') setTimeout(() => set(x), 120); else set(x) }] as const
}

const G3 = 'linear-gradient(90deg, #ff0000 0%, #00ff00 50%, #0000ff 100%)'
export function Grad() {
  const [v, set] = useLate(G3, 'g')
  W.v = v
  return <main className="grid gap-6 p-6"><GlassGradientPanel value={v} onValueChange={set} onValueCommit={(x) => W.log.push(['commit', x])} presets={[G3, 'radial-gradient(circle, #111111 0%, #eeeeee 100%)']} /><Burn of={v} /></main>
}
export function GradButton() {
  const [v, set] = useLate(G3, 'g'), [open, setOpen] = useLate(false, 'open'); W.v = v; W.setOpen = setOpen
  return <main className="p-6 pt-20 min-h-[640px]"><form onSubmit={(e) => { e.preventDefault(); W.log.push(['sent', new FormData(e.currentTarget).get('g')]) }}><GlassGradientPicker name="g" value={v} onValueChange={set} open={open} onOpenChange={setOpen} /><button>Send</button></form><Burn of={v} /></main>
}
const icons0 = ['clock', 'music', 'star', 'heart', 'cake', 'sun'], pics = [Clock01Icon, MusicNote03Icon, StarIcon, HeartIcon, CakeIcon, SunIcon]
const ICONS: GlassIcon[] = Array.from({ length: 180 }, (_, i) => ({ name: i < 6 ? icons0[i] : `${icons0[i % 6]}-${i}`, group: ['One', 'Two', 'Three'][Math.floor(i / 60)], icon: <HugeiconsIcon icon={pics[i % 6]} /> }))
export function Icon() {
  const [v, set] = useLate<string | null>('star', 'icon'), [icons, setIcons] = useState(ICONS); Object.assign(W, { setIcons, ICONS }); W.v = v
  return <main className="p-6 min-h-[600px]"><form onSubmit={(e) => { e.preventDefault(); W.log.push(['sent', new FormData(e.currentTarget).get('i')]) }}><GlassIconPicker name="i" icons={icons} value={v} onValueChange={set} /><button>Send</button></form><Burn of={v} /></main>
}
export function IconLater() {
  const [icons, set] = useState<GlassIcon[]>([])
  useEffect(() => { const a = setTimeout(() => set(ICONS.slice(60)), 1200), b = setTimeout(() => set(ICONS), 2400); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  return <main className="p-6"><GlassIconPicker icons={icons} defaultValue="star" onValueChange={(v) => W.log.push(['icon', v])} /></main>
}
export function Theme() {
  const [v, set] = useLate<string>('light', 'theme')
  W.v = v; useEffect(() => { document.documentElement.dataset.theme = v === 'system' ? 'light' : v }, [v])
  return <main className="grid justify-items-start gap-6 p-6"><GlassThemeSwitcher value={v} onValueChange={set} showLabel /><GlassThemeSwitcher compact value={v} onValueChange={set} /><Burn of={v} /></main>
}
export const ThemeOwn = () => <main className="grid justify-items-start gap-6 p-6"><GlassThemeSwitcher /><GlassThemeSwitcher compact /></main>
const LazyT = lazy(() => new Promise<any>((r) => setTimeout(() => r({ default: ThemeOwn }), 600)))
export const ThemeLazy = () => <Suspense fallback="wait"><LazyT /></Suspense>
export function Month() {
  const [v, set] = useLate<any>('2026-05', 'month'); W.v = v
  return <main className="p-6 min-h-[600px]"><form onSubmit={(e) => { e.preventDefault(); W.log.push(['sent', new FormData(e.currentTarget).get('m')]) }}><GlassMonthPicker aria-label="Month" name="m" value={v} onValueChange={set} /><button>Send</button></form><Burn of={v} /></main>
}
export const Demos = () => <main className="grid gap-6 p-6"><GDemo /><ThDemo /><IcDemo /></main>
